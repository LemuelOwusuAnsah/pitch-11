import Phaser from 'phaser';
import { GameConfig } from '../core/GameConfig';
import type { Vec2 } from '../core/Math';
import { clamp } from '../core/Math';

export type GkSide = 'left' | 'right';

export class Goalkeeper {
  public readonly sprite: Phaser.Physics.Matter.Sprite;
  public readonly side: GkSide;
  public readonly homeY: number;
  private readonly baseX: number;
  private readonly diveDepth: number;

  constructor(scene: Phaser.Scene, side: GkSide, pitchWidthPx: number, pitchHeightPx: number) {
    this.side = side;
    this.homeY = pitchHeightPx / 2;
    this.baseX = side === 'left' ? 40 : pitchWidthPx - 40;
    this.diveDepth = 50;

    const key = 'gk-' + side;
    if (!scene.textures.exists(key)) {
      const size = 28;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('2d context unavailable');
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
      ctx.fillStyle = '#facc15';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#000000';
      ctx.stroke();
      scene.textures.addCanvas(key, canvas);
    }

    this.sprite = scene.matter.add.sprite(this.baseX, this.homeY, key);
    this.sprite.setCircle(14);
    this.sprite.setFixedRotation();
    this.sprite.setFrictionAir(0.2);
    this.sprite.setDensity(0.01);
    const body = this.sprite.body as MatterJS.BodyType;
    body.label = 'gk:' + side;
  }

  public track(ballPos: Vec2): void {
    const targetY = clamp(ballPos.y, this.homeY - this.diveDepth * 2, this.homeY + this.diveDepth * 2);
    const dy = targetY - this.sprite.y;
    this.sprite.setVelocity(0, dy * 0.15);
  }

  public diveToward(ballPos: Vec2): void {
    const dx = this.side === 'left' ? this.baseX - this.diveDepth * 0.2 : this.baseX + this.diveDepth * 0.2;
    const dy = clamp(ballPos.y, this.homeY - this.diveDepth * 3, this.homeY + this.diveDepth * 3);
    this.sprite.setVelocity((dx - this.sprite.x) * 0.3, (dy - this.sprite.y) * 0.5);
  }

  public reset(): void {
    this.sprite.setPosition(this.baseX, this.homeY);
    this.sprite.setVelocity(0, 0);
  }

  public get x(): number {
    return this.sprite.x;
  }

  public get y(): number {
    return this.sprite.y;
  }

  public canCatch(ballPos: Vec2, ballSpeed: number): boolean {
    const d = Math.hypot(ballPos.x - this.x, ballPos.y - this.y);
    return d < GameConfig.player.radius + 20 && ballSpeed < 6;
  }
}
