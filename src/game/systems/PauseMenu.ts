import Phaser from 'phaser';

export type PauseAction = 'resume' | 'restart' | 'menu';

export class PauseMenu {
  private readonly scene: Phaser.Scene;
  private readonly container: Phaser.GameObjects.Container;
  private visible = false;
  private onAction: ((action: PauseAction) => void) | null = null;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    const cam = scene.cameras.main;

    const overlay = scene.add
      .rectangle(0, 0, cam.width, cam.height, 0x000000, 0.6)
      .setOrigin(0)
      .setScrollFactor(0)
      .setInteractive();

    const title = scene.add
      .text(cam.width / 2, cam.height / 2 - 90, 'PAUSED', {
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: '42px',
        color: '#ffffff',
        fontStyle: 'bold',
      })
      .setOrigin(0.5)
      .setScrollFactor(0);

    const resumeBtn = this.makeButton(cam.width / 2, cam.height / 2 - 10, 'Resume', 'resume');
    const restartBtn = this.makeButton(cam.width / 2, cam.height / 2 + 60, 'Restart match', 'restart');
    const menuBtn = this.makeButton(cam.width / 2, cam.height / 2 + 130, 'Return to menu', 'menu');

    this.container = scene.add.container(0, 0, [overlay, title, resumeBtn, restartBtn, menuBtn]);
    this.container.setDepth(9000);
    this.container.setScrollFactor(0);
    this.container.setVisible(false);

    const kb = scene.input.keyboard;
    if (kb) {
      kb.on('keydown-P', () => this.toggle());
      kb.on('keydown-ESC', () => this.toggle());
    }
  }

  private makeButton(x: number, y: number, label: string, action: PauseAction): Phaser.GameObjects.Text {
    const btn = this.scene.add
      .text(x, y, label, {
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: '20px',
        color: '#ffffff',
        backgroundColor: '#1e88e5',
        padding: { x: 24, y: 12 },
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setInteractive({ useHandCursor: true });

    btn.on('pointerover', () => btn.setBackgroundColor('#42a5f5'));
    btn.on('pointerout', () => btn.setBackgroundColor('#1e88e5'));
    btn.on('pointerdown', () => {
      if (this.onAction) this.onAction(action);
    });

    return btn;
  }

  public setOnAction(handler: (action: PauseAction) => void): void {
    this.onAction = handler;
  }

  public toggle(): void {
    this.visible ? this.hide() : this.show();
  }

  public show(): void {
    this.visible = true;
    this.container.setVisible(true);
    this.scene.physics.world.pause();
  }

  public hide(): void {
    this.visible = false;
    this.container.setVisible(false);
    this.scene.physics.world.resume();
  }

  public isVisible(): boolean {
    return this.visible;
  }
}
