import BootScene from './scenes/BootScene.js';
import MenuScene from './scenes/MenuScene.js';
import GameScene from './scenes/GameScene.js';
import GameOverScene from './scenes/GameOverScene.js';
import { GAME_CANVAS_WIDTH, GAME_CANVAS_HEIGHT } from './textures.js';

 
// ── LAUNCH ───────────────────────────────
 const config = {
  type: Phaser.AUTO,
  width: GAME_CANVAS_WIDTH,
  height: GAME_CANVAS_HEIGHT,
  backgroundColor: '#000011',
  parent: 'game-container',
  physics: {
    default: 'arcade',
    arcade: { gravity: { y: 0 }, debug: false }
  },
  scene: [BootScene, MenuScene, GameScene, GameOverScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  }
};

new Phaser.Game(config);