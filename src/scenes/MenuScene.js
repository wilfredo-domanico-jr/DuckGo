import { GAME_CANVAS_WIDTH, GAME_CANVAS_HEIGHT } from '../textures.js';

export default class MenuScene extends Phaser.Scene {
  constructor() { 
    super('Menu'); 
  }

  create() {
    this._buildBackground();

    // Game Title
    this.add.text(GAME_CANVAS_WIDTH / 2, 140, '🦆 SPACE QUACK', {
      fontSize: '40px',
      fontFamily: 'Courier New',
      color: '#f5c518',
      stroke: '#000',
      strokeThickness: 6,
      shadow: { offsetX: 3, offsetY: 3, color: '#ff8800', blur: 12, fill: true }
    }).setOrigin(0.5);

    this.add.text(GAME_CANVAS_WIDTH / 2, 190, 'FLAPPY DUCK IN SPACE', {
      fontSize: '16px',
      fontFamily: 'Courier New',
      color: '#88ddff',
      stroke: '#000',
      strokeThickness: 3,
    }).setOrigin(0.5);

    // Animated Duck Preview
   const previewDuck = this.add.image(GAME_CANVAS_WIDTH / 2, 320, 'duck').setScale(0.2);
    this.tweens.add({
      targets: previewDuck,
      y: 340,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Best Score Display
    const savedBestScore = localStorage.getItem('spaceQuackBest') || 0;
    this.add.text(GAME_CANVAS_WIDTH / 2, 430, `BEST: ${savedBestScore}`, {
      fontSize: '20px',
      fontFamily: 'Courier New',
      color: '#ffffff',
      stroke: '#000',
      strokeThickness: 4,
    }).setOrigin(0.5);

    // Launch Prompt
    const launchPrompt = this.add.text(GAME_CANVAS_WIDTH / 2, 510, '[ CLICK or SPACE to LAUNCH ]', {
      fontSize: '16px',
      fontFamily: 'Courier New',
      color: '#aaffaa',
      stroke: '#000',
      strokeThickness: 3,
    }).setOrigin(0.5);
    
    this.tweens.add({ 
      targets: launchPrompt, 
      alpha: 0, 
      duration: 600, 
      yoyo: true, 
      repeat: -1 
    });

    this.add.text(GAME_CANVAS_WIDTH / 2, GAME_CANVAS_HEIGHT - 20, 'v1.0 • Made with Phaser 3', {
      fontSize: '11px', 
      fontFamily: 'Courier New', 
      color: '#444466'
    }).setOrigin(0.5);

    const startMission = () => this.scene.start('Game');
    this.input.keyboard.on('keydown-SPACE', startMission);
    this.input.on('pointerdown', startMission);
  }

  _buildBackground() {
    const spaceBackground = this.add.graphics();
    spaceBackground.fillGradientStyle(0x000022, 0x000022, 0x000044, 0x000044, 1);
    spaceBackground.fillRect(0, 0, GAME_CANVAS_WIDTH, GAME_CANVAS_HEIGHT);

    // Static Stars
    for (let i = 0; i < 160; i++) {
      const starX = Phaser.Math.Between(0, GAME_CANVAS_WIDTH);
      const starY = Phaser.Math.Between(0, GAME_CANVAS_HEIGHT);
      const starAlpha = Phaser.Math.FloatBetween(0.3, 1);
      
      this.add.image(starX, starY, 'star')
        .setAlpha(starAlpha)
        .setScale(Phaser.Math.FloatBetween(0.4, 1.1));
    }

    // Distant Planets
    this.add.image(80, 180, 'planet1').setAlpha(0.7);
    this.add.image(GAME_CANVAS_WIDTH - 60, 260, 'planet2').setAlpha(0.6);
  }
}