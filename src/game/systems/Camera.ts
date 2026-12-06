import Phaser from 'phaser';
import { GameConfig, PitchWidthPx, PitchHeightPx } from '../core/GameConfig';

export function attachCamera(
  scene: Phaser.Scene,
  target: Phaser.GameObjects.GameObject
): Phaser.Cameras.Scene2D.Camera {
  const cam = scene.cameras.main;
  cam.setBounds(0, 0, PitchWidthPx, PitchHeightPx);
  cam.startFollow(target, true, GameConfig.camera.lerp, GameConfig.camera.lerp);
  return cam;
}

export function shakeOnGoal(scene: Phaser.Scene): void {
  scene.cameras.main.shake(300, 0.008);
}
