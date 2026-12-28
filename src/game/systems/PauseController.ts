import Phaser from 'phaser';
import { PauseMenu, type PauseAction } from './PauseMenu';

export type PauseControllerHandlers = {
  onRestart: () => void;
  onMenu: () => void;
};

export class PauseController {
  private readonly scene: Phaser.Scene;
  private readonly menu: PauseMenu;

  constructor(scene: Phaser.Scene, handlers: PauseControllerHandlers) {
    this.scene = scene;
    this.menu = new PauseMenu(scene);
    this.menu.setOnAction((action: PauseAction) => this.handle(action, handlers));
  }

  private handle(action: PauseAction, handlers: PauseControllerHandlers): void {
    if (action === 'resume') {
      this.menu.hide();
      return;
    }
    if (action === 'restart') {
      this.menu.hide();
      handlers.onRestart();
      return;
    }
    if (action === 'menu') {
      this.menu.hide();
      handlers.onMenu();
    }
  }

  public isPaused(): boolean {
    return this.menu.isVisible();
  }

  public toggle(): void {
    this.menu.toggle();
  }

  public destroy(): void {
    void this.scene;
    this.menu.hide();
  }
}
