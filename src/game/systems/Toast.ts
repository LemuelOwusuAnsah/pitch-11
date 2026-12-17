import Phaser from 'phaser';

export type ToastOptions = {
  text: string;
  durationMs?: number;
  color?: string;
  y?: number;
};

export class Toast {
  private readonly scene: Phaser.Scene;
  private current: Phaser.GameObjects.Text | null = null;
  private timer: Phaser.Time.TimerEvent | null = null;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  public show(opts: ToastOptions): void {
    this.dismiss();
    const cam = this.scene.cameras.main;
    const y = opts.y ?? cam.height * 0.35;
    const style = {
      fontFamily: 'system-ui, -apple-system, sans-serif',
      fontSize: '48px',
      color: opts.color ?? '#ffffff',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 6,
    } as const;
    const text = this.scene.add
      .text(cam.width / 2, y, opts.text, style)
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(5000);

    this.current = text;
    this.timer = this.scene.time.delayedCall(opts.durationMs ?? 1400, () => {
      this.dismiss();
    });
  }

  public dismiss(): void {
    if (this.timer) {
      this.timer.remove(false);
      this.timer = null;
    }
    if (this.current) {
      this.current.destroy();
      this.current = null;
    }
  }
}
