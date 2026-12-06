import Phaser from 'phaser';

export type HudStyle = {
  fontFamily: string;
  fontSize: string;
  color: string;
  fontStyle: string;
};

const DEFAULT_STYLE: HudStyle = {
  fontFamily: 'system-ui, -apple-system, sans-serif',
  fontSize: '22px',
  color: '#ffffff',
  fontStyle: 'bold',
};

export class Hud {
  public readonly home: Phaser.GameObjects.Text;
  public readonly away: Phaser.GameObjects.Text;
  public readonly divider: Phaser.GameObjects.Text;
  public readonly clock: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene) {
    const style = { ...DEFAULT_STYLE };
    this.home = scene.add.text(0, 0, '0', style).setOrigin(0.5).setScrollFactor(0).setDepth(2000);
    this.divider = scene.add.text(0, 0, '\u2013', style).setOrigin(0.5).setScrollFactor(0).setDepth(2000);
    this.away = scene.add.text(0, 0, '0', style).setOrigin(0.5).setScrollFactor(0).setDepth(2000);
    this.clock = scene.add.text(0, 0, "00'", { ...DEFAULT_STYLE, fontSize: '16px' }).setOrigin(0.5).setScrollFactor(0).setDepth(2000);
    this.position(scene);
    scene.scale.on('resize', () => this.position(scene));
  }

  public position(scene: Phaser.Scene): void {
    const cam = scene.cameras.main;
    const cx = cam.width / 2;
    this.home.setPosition(cx - 40, 32);
    this.divider.setPosition(cx, 32);
    this.away.setPosition(cx + 40, 32);
    this.clock.setPosition(cx, 58);
  }

  public setScore(home: number, away: number): void {
    this.home.setText(String(home));
    this.away.setText(String(away));
  }

  public setClock(display: string): void {
    this.clock.setText(display);
  }

  public setVisible(visible: boolean): void {
    this.home.setVisible(visible);
    this.away.setVisible(visible);
    this.divider.setVisible(visible);
    this.clock.setVisible(visible);
  }
}
