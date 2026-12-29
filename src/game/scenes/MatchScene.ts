import Phaser from 'phaser';
import { GameConfig, PitchWidthPx, PitchHeightPx } from '../core/GameConfig';
import { Ball } from '../entities/Ball';
import { Player } from '../entities/Player';
import { Goal } from '../entities/Goal';
import { Goalkeeper } from '../entities/Goalkeeper';
import { Input } from '../systems/Input';
import { computeAiVelocity } from '../systems/AI';
import { Formation442 } from '../data/Team';
import { placeFormation } from '../systems/Formation';
import { distance } from '../core/Math';
import {
  createMatch,
  recordGoal,
  toKickoff,
  toPlay,
  toHalftime,
  toFulltime,
  type MatchData,
} from '../systems/MatchState';
import { PauseController } from '../systems/PauseController';
import { StatsTracker } from '../systems/Stats';
import { isShotOnTarget } from '../systems/ShotOnTarget';
import { MatchClock } from '../systems/Clock';
import { Hud } from '../systems/Hud';
import { Toast } from '../systems/Toast';
import { decideGkAction } from '../systems/GoalkeeperAI';
import { tryCatch } from '../systems/GoalkeeperCatch';
import { clearBall } from '../systems/GoalkeeperClear';
import { tryKick } from '../systems/Kick';
import { findPassTarget } from '../systems/Pass';
import { findSwitchTarget } from '../systems/Switch';

declare global {
  interface Window {
    __PHASER_GAME__?: Phaser.Game;
  }
}

type FormationSlot = { pos: { x: number; y: number } };

const FULL_TIME_GAME_MIN = 90;
const MATCH_REAL_MS = 5 * 60 * 1000;

export class MatchScene extends Phaser.Scene {
  private ball!: Ball;
  private activePlayer!: Player;
  private homePlayers: Player[] = [];
  private awayPlayers: Player[] = [];
  private homeSlots: FormationSlot[] = [];
  private awaySlots: FormationSlot[] = [];
  private homeGk!: Goalkeeper;
  private awayGk!: Goalkeeper;

  private inputSystem!: Input;
  private leftGoal!: Goal;
  private rightGoal!: Goal;

  private match: MatchData = createMatch();
  private clock = new MatchClock(MATCH_REAL_MS, FULL_TIME_GAME_MIN);
  private hud!: Hud;
  private toast!: Toast;

  private powerBarBg!: Phaser.GameObjects.Graphics;
  private powerBarFill!: Phaser.GameObjects.Graphics;
  private phaseTimerMs = 0;
  private halftimeShown = false;
  private gkHoldingMs = 0;
  private pause!: PauseController;
  private stats = new StatsTracker();

  constructor() {
    super(GameConfig.sceneKeys.match);
  }

  public create(): void {
    this.drawPitch();

    const cx = PitchWidthPx / 2;
    const cy = PitchHeightPx / 2;

    this.leftGoal = new Goal(this, 'left', PitchWidthPx, PitchHeightPx);
    this.rightGoal = new Goal(this, 'right', PitchWidthPx, PitchHeightPx);

    this.ball = new Ball(this, cx, cy);

    const pitch = { widthPx: PitchWidthPx, heightPx: PitchHeightPx };
    const homePlacements = placeFormation(Formation442, 'home', pitch, 120);
    const awayPlacements = placeFormation(Formation442, 'away', pitch, 120);

    this.homeSlots = homePlacements.slice(1).map((p) => ({ pos: p.pos }));
    this.awaySlots = awayPlacements.slice(1).map((p) => ({ pos: p.pos }));

    const homeOutfield = homePlacements.slice(1);
    const awayOutfield = awayPlacements.slice(1);

    this.homeGk = new Goalkeeper(this, 'left', PitchWidthPx, PitchHeightPx);
    this.awayGk = new Goalkeeper(this, 'right', PitchWidthPx, PitchHeightPx);

    const startIdx = this.findClosestSlotToBall(this.homeSlots, cx, cy);
    this.homePlayers = homeOutfield.map((p, i) => {
      const isActive = i === startIdx;
      const player = new Player(this, p.pos.x, p.pos.y, 'home-' + i, 'home', i + 2);
      player.setActive(isActive);
      if (isActive) this.activePlayer = player;
      return player;
    });

    this.awayPlayers = awayOutfield.map((p, i) => {
      return new Player(this, p.pos.x, p.pos.y, 'away-' + i, 'away', i + 2);
    });

    this.inputSystem = new Input(this);

    const cam = this.cameras.main;
    cam.setBounds(0, 0, PitchWidthPx, PitchHeightPx);
    cam.startFollow(this.ball.sprite, true, GameConfig.camera.lerp, GameConfig.camera.lerp);

    this.buildWalls();
    this.buildPowerBar();
    this.hud = new Hud(this);
    this.toast = new Toast(this);

    this.hud.setScore(0, 0);
    this.hud.setClock(this.clock.display());

    this.match = toKickoff(this.match);
    this.pause = new PauseController(this, { onRestart: () => this.scene.restart(), onMenu: () => this.scene.restart() });
    this.phaseTimerMs = 1500;
    this.toast.show({ text: 'KICK-OFF', durationMs: 1200 });
  }

  private findClosestSlotToBall(slots: FormationSlot[], bx: number, by: number): number {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      if (!slot) continue;
      const d = distance({ x: bx, y: by }, slot.pos);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  }

  private buildWalls(): void {
    const t = 40;
    const W = PitchWidthPx;
    const H = PitchHeightPx;
    const rTop = this.rightGoal.mouthTopY;
    const rBottom = this.rightGoal.mouthBottomY;
    const lTop = this.leftGoal.mouthTopY;
    const lBottom = this.leftGoal.mouthBottomY;

    this.matter.world.add(this.matter.bodies.rectangle(W / 2, -t / 2, W + t * 2, t, { isStatic: true }));
    this.matter.world.add(this.matter.bodies.rectangle(W / 2, H + t / 2, W + t * 2, t, { isStatic: true }));
    this.matter.world.add(this.matter.bodies.rectangle(-t / 2, lTop / 2, t, lTop, { isStatic: true }));
    this.matter.world.add(this.matter.bodies.rectangle(-t / 2, lBottom + (H - lBottom) / 2, t, H - lBottom, { isStatic: true }));
    this.matter.world.add(this.matter.bodies.rectangle(-80, H / 2, t, lBottom - lTop + t, { isStatic: true }));
    this.matter.world.add(this.matter.bodies.rectangle(W + t / 2, rTop / 2, t, rTop, { isStatic: true }));
    this.matter.world.add(this.matter.bodies.rectangle(W + t / 2, rBottom + (H - rBottom) / 2, t, H - rBottom, { isStatic: true }));
    this.matter.world.add(this.matter.bodies.rectangle(W + 80, H / 2, t, rBottom - rTop + t, { isStatic: true }));
  }

  private buildPowerBar(): void {
    const w = GameConfig.kick.powerBarWidth;
    const h = GameConfig.kick.powerBarHeight;
    this.powerBarBg = this.add.graphics();
    this.powerBarBg.fillStyle(0x000000, 0.5);
    this.powerBarBg.fillRoundedRect(-w / 2 - 2, -h / 2 - 2, w + 4, h + 4, 4);
    this.powerBarBg.setScrollFactor(0);
    this.powerBarBg.setDepth(1000);
    this.powerBarBg.setVisible(false);

    this.powerBarFill = this.add.graphics();
    this.powerBarFill.setScrollFactor(0);
    this.powerBarFill.setDepth(1001);
    this.powerBarFill.setVisible(false);

    this.positionPowerBar();
    this.scale.on('resize', () => this.positionPowerBar());
  }

  private positionPowerBar(): void {
    const cam = this.cameras.main;
    this.powerBarBg.setPosition(cam.width / 2, cam.height - 40);
    this.powerBarFill.setPosition(cam.width / 2 - GameConfig.kick.powerBarWidth / 2, cam.height - 40);
  }

  private updatePowerBar(): void {
    const charging = this.inputSystem.isCharging();
    this.powerBarBg.setVisible(charging);
    this.powerBarFill.setVisible(charging);
    if (!charging) return;

    const ratio = this.inputSystem.getChargeRatio();
    const w = GameConfig.kick.powerBarWidth;
    const h = GameConfig.kick.powerBarHeight;
    const color = ratio < 0.5 ? 0x3fb950 : ratio < 0.85 ? 0xf59e0b : 0xef4444;

    this.powerBarFill.clear();
    this.powerBarFill.fillStyle(color, 1);
    this.powerBarFill.fillRoundedRect(0, -h / 2, Math.max(1, Math.floor(w * ratio)), h, 3);
  }

  public update(_time: number, delta: number): void {
    if (this.pause.isPaused()) return;
    if (this.match.phase === 'kickoff') {
      this.phaseTimerMs -= delta;
      this.freezeAll();
      if (this.phaseTimerMs <= 0) {
        this.match = toPlay(this.match);
        this.clock.start();
      }
      return;
    }

    if (this.match.phase === 'goal') {
      this.phaseTimerMs -= delta;
      this.freezeAll();
      if (this.phaseTimerMs <= 0) {
        this.resetPositions();
        this.match = toKickoff(this.match);
        this.phaseTimerMs = 1500;
        this.toast.show({ text: 'KICK-OFF', durationMs: 1000 });
      }
      return;
    }

    if (this.match.phase === 'halftime') {
      this.phaseTimerMs -= delta;
      this.freezeAll();
      if (this.phaseTimerMs <= 0) {
        this.match = toPlay(this.match);
        this.clock.start();
      }
      return;
    }

    if (this.match.phase === 'fulltime') {
      this.freezeAll();
      return;
    }

    this.clock.tick(delta);
    this.hud.setClock(this.clock.display());

    if (!this.halftimeShown && this.clock.gameMinute() >= 45) {
      this.halftimeShown = true;
      this.clock.stop();
      this.match = toHalftime(this.match);
      this.phaseTimerMs = 2000;
      this.toast.show({ text: 'HALF-TIME', durationMs: 1800 });
      return;
    }

    if (this.clock.isFinished()) {
      this.match = toFulltime(this.match);
      this.toast.show({ text: 'FULL-TIME', color: '#ef4444', durationMs: 4000 });
      return;
    }

    if (this.inputSystem.consumeSwitch()) {
      this.switchPlayer();
    }

    const move = this.inputSystem.getMoveVector();
    const sprinting = this.inputSystem.isSprinting();
    const speed = GameConfig.movement.baseSpeed * (sprinting ? GameConfig.movement.sprintMultiplier : 1);
    this.activePlayer.setVelocity(move.x * speed, move.y * speed);

    this.updateHomeAi();
    this.updateAwayAi();
    this.updateGoalkeepers(delta);
    this.ball.update();
    this.homePlayers.forEach((p) => p.update());
    this.awayPlayers.forEach((p) => p.update());

    this.handleKick();
    this.handlePass();
    this.updatePowerBar();

    if (!this.isGoalCooldownActive()) {
      this.checkGoals();
    }
  }

  private isGoalCooldownActive(): boolean {
    return this.match.phase !== 'play';
  }

  private freezeAll(): void {
    this.activePlayer.setVelocity(0, 0);
    this.homePlayers.forEach((p) => p.setVelocity(0, 0));
    this.awayPlayers.forEach((p) => p.setVelocity(0, 0));
    this.homeGk.sprite.setVelocity(0, 0);
    this.awayGk.sprite.setVelocity(0, 0);
    this.homePlayers.forEach((p) => p.update());
    this.awayPlayers.forEach((p) => p.update());
  }

  private switchPlayer(): void {
    const target = findSwitchTarget(this.homePlayers, this.activePlayer, this.ball.position());
    if (!target) return;
    this.activePlayer.setActive(false);
    this.activePlayer = target;
    this.activePlayer.setActive(true);
  }

  private updateHomeAi(): void {
    const ballPos = this.ball.position();
    const activePos = { x: this.activePlayer.x, y: this.activePlayer.y };
    const nearestIdx = this.findNearest(this.homePlayers, ballPos, true);
    for (let i = 0; i < this.homePlayers.length; i++) {
      const p = this.homePlayers[i];
      const slot = this.homeSlots[i];
      if (!p || !slot || p === this.activePlayer) continue;
      const out = computeAiVelocity({
        playerPos: { x: p.x, y: p.y },
        formationTarget: slot.pos,
        ballPos,
        activePlayerPos: activePos,
        isNearestToBall: i === nearestIdx,
        speed: GameConfig.movement.aiSpeed,
      });
      p.setVelocity(out.vx, out.vy);
    }
  }

  private updateAwayAi(): void {
    const ballPos = this.ball.position();
    const noActive = { x: -10000, y: -10000 };
    const nearestIdx = this.findNearest(this.awayPlayers, ballPos, false);
    for (let i = 0; i < this.awayPlayers.length; i++) {
      const p = this.awayPlayers[i];
      const slot = this.awaySlots[i];
      if (!p || !slot) continue;
      const out = computeAiVelocity({
        playerPos: { x: p.x, y: p.y },
        formationTarget: slot.pos,
        ballPos,
        activePlayerPos: noActive,
        isNearestToBall: i === nearestIdx,
        speed: GameConfig.movement.aiSpeed,
      });
      p.setVelocity(out.vx, out.vy);
    }
  }

  private updateGoalkeepers(delta: number): void {
    this.updateGk(this.homeGk, this.leftGoal, delta);
    this.updateGk(this.awayGk, this.rightGoal, delta);
  }

  private updateGk(gk: Goalkeeper, goal: Goal, delta: number): void {
    if (this.gkHoldingMs > 0) {
      this.gkHoldingMs -= delta;
      const cleared = clearBall(gk, this.ball);
      if (cleared === 'cleared') {
        this.gkHoldingMs = 0;
      }
      return;
    }

    const caught = tryCatch(gk, this.ball);
    if (caught === 'caught') {
      this.gkHoldingMs = 700;
      return;
    }

    const action = decideGkAction(gk, this.ball);
    if (action === 'dive') {
      gk.diveToward(this.ball.position());
    } else if (action === 'track') {
      gk.track(this.ball.position());
    } else {
      gk.track(this.ball.position());
    }

    void goal;
  }

  private findNearest(players: Player[], ballPos: { x: number; y: number }, skipActive: boolean): number {
    let best = -1;
    let bestDist = Infinity;
    for (let i = 0; i < players.length; i++) {
      const p = players[i];
      if (!p) continue;
      if (skipActive && p === this.activePlayer) continue;
      const d = distance({ x: p.x, y: p.y }, ballPos);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  }

  private checkGoals(): void {
    const pos = this.ball.position();
    if (this.rightGoal.checkBall(pos.x, pos.y)) {
      this.onGoal('home');
      return;
    }
    if (this.leftGoal.checkBall(pos.x, pos.y)) {
      this.onGoal('away');
    }
  }

  private handleKick(): void {
    const kick = this.inputSystem.consumeKick();
    if (!kick) return;
    if (tryKick(this.ball, this.activePlayer, kick.aim, kick.power, GameConfig.kick.possessionRadius) === 'kicked') {
      const onTarget = isShotOnTarget(this.ball, this.rightGoal).onTarget;
      this.stats.shot('home', onTarget);
    }
  }

  private handlePass(): void {
    const aim = this.inputSystem.consumePass();
    if (!aim) return;
    const from = { x: this.activePlayer.x, y: this.activePlayer.y };
    const coneHalf = (GameConfig.pass.coneDeg * Math.PI) / 360;
    const target = findPassTarget(
      from,
      aim,
      this.homePlayers,
      this.activePlayer,
      GameConfig.pass.radius,
      coneHalf
    );
    const dist = distance(from, { x: this.ball.x, y: this.ball.y });
    if (dist > GameConfig.kick.possessionRadius) return;
    if (target) {
      this.ball.kick(target.x - this.ball.x, target.y - this.ball.y, GameConfig.pass.speed);
      this.stats.pass('home', true);
    } else {
      this.ball.kick(aim.x - this.activePlayer.x, aim.y - this.activePlayer.y, GameConfig.pass.speed);
      this.stats.pass('home', false);
    }
  }

  private onGoal(scoringSide: 'home' | 'away'): void {
    this.match = recordGoal(this.match, scoringSide);
    this.hud.setScore(this.match.score.home, this.match.score.away);
    this.toast.show({
      text: 'GOAL! ' + (scoringSide === 'home' ? 'HOME' : 'AWAY'),
      color: '#facc15',
      durationMs: 1500,
    });
    this.cameras.main.shake(300, 0.008);
    this.phaseTimerMs = 1800;
  }

  private resetPositions(): void {
    this.ball.reset(PitchWidthPx / 2, PitchHeightPx / 2);

    for (let i = 0; i < this.homePlayers.length; i++) {
      const p = this.homePlayers[i];
      const slot = this.homeSlots[i];
      if (!p || !slot) continue;
      p.sprite.setPosition(slot.pos.x, slot.pos.y);
      p.sprite.setVelocity(0, 0);
      p.sprite.setAngularVelocity(0);
      p.update();
    }

    for (let i = 0; i < this.awayPlayers.length; i++) {
      const p = this.awayPlayers[i];
      const slot = this.awaySlots[i];
      if (!p || !slot) continue;
      p.sprite.setPosition(slot.pos.x, slot.pos.y);
      p.sprite.setVelocity(0, 0);
      p.sprite.setAngularVelocity(0);
      p.update();
    }

    this.homeGk.reset();
    this.awayGk.reset();
    this.gkHoldingMs = 0;
  }

  private drawPitch(): void {
    const g = this.add.graphics();
    for (let x = 0; x < PitchWidthPx; x += 100) {
      const isLight = Math.floor(x / 100) % 2 === 0;
      g.fillStyle(isLight ? GameConfig.colors.pitchLight : GameConfig.colors.pitchDark, 1);
      g.fillRect(x, 0, 100, PitchHeightPx);
    }
    g.lineStyle(4, GameConfig.colors.pitchLine, 1);
    g.strokeRect(0, 0, PitchWidthPx, PitchHeightPx);
    g.beginPath();
    g.moveTo(PitchWidthPx / 2, 0);
    g.lineTo(PitchWidthPx / 2, PitchHeightPx);
    g.strokePath();
    g.strokeCircle(PitchWidthPx / 2, PitchHeightPx / 2, 91 * GameConfig.pitch.pixelsPerMeter);
  }
}
