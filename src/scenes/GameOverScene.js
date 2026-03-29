import { GAME_CANVAS_WIDTH, GAME_CANVAS_HEIGHT, AUDIO_KEYS } from '../textures.js';

export default class GameOverScene extends Phaser.Scene {
  constructor() {
    super('GameOver');
  }

  init(data) {
    this.finalScore = data.score || 0;
  }

  create() {
    
    this.gameOverMusic = this.sound.add(AUDIO_KEYS.GAME_OVER_BGM, { 
      volume: 0.6, 
      loop: false 
    });
    this.gameOverMusic.play();

    // Dark overlay
    this.add.rectangle(
      GAME_CANVAS_WIDTH / 2, 
      GAME_CANVAS_HEIGHT / 2, 
      GAME_CANVAS_WIDTH, 
      GAME_CANVAS_HEIGHT, 
      0x000000, 
      0.75
    );

    this.add.text(GAME_CANVAS_WIDTH / 2, 160, 'GAME OVER', {
      fontSize: '46px',
      fontFamily: 'Courier New',
      color: '#ff4444',
      stroke: '#000',
      strokeThickness: 7,
      shadow: { offsetX: 3, offsetY: 3, color: '#ff0000', blur: 15, fill: true }
    }).setOrigin(0.5);

    this.add.text(GAME_CANVAS_WIDTH / 2, 240, `SCORE: ${this.finalScore}`, {
      fontSize: '30px',
      fontFamily: 'Courier New',
      color: '#f5c518',
      stroke: '#000',
      strokeThickness: 5,
    }).setOrigin(0.5);

    const bestScore = localStorage.getItem('spaceQuackBest') || 0;
    const isNewRecord = parseInt(bestScore) === this.finalScore && this.finalScore > 0;

    this.add.text(GAME_CANVAS_WIDTH / 2, 295, `BEST: ${bestScore}${isNewRecord ? '  ★ NEW!' : ''}`, {
      fontSize: '20px',
      fontFamily: 'Courier New',
      color: isNewRecord ? '#aaffaa' : '#8888aa',
      stroke: '#000',
      strokeThickness: 4,
    }).setOrigin(0.5);

    const deadDuck = this.add.image(GAME_CANVAS_WIDTH / 2, 390, 'duck')
      .setAngle(90)
      .setAlpha(0.7)
      .setScale(0.2);

    this.tweens.add({
      targets: deadDuck,
      scaleX: 0.22,
      scaleX: 0.22,
      alpha: 0.4,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    const quips = [
      "Houston, we have a problem.",
      "One small flap for duck...",
      "The stars weren't ready.",
      "Quack. Just quack.",
      "Space is hard, okay?",
      "RIP brave astro-duck 🦆",
    ];

    this.add.text(GAME_CANVAS_WIDTH / 2, 470, quips[this.finalScore % quips.length], {
      fontSize: '14px',
      fontFamily: 'Courier New',
      color: '#aaaacc',
      stroke: '#000',
      strokeThickness: 3,
    }).setOrigin(0.5);

    const retryButton = this.add.text(GAME_CANVAS_WIDTH / 2, 545, '[ RETRY MISSION ]', {
      fontSize: '22px',
      fontFamily: 'Courier New',
      color: '#aaffaa',
      stroke: '#000',
      strokeThickness: 4,
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    retryButton.on('pointerover', () => retryButton.setColor('#ffffff'));
    retryButton.on('pointerout', () => retryButton.setColor('#aaffaa'));
    
    this.tweens.add({
      targets: retryButton,
      alpha: 0.5,
      duration: 700,
      yoyo: true,
      repeat: -1
    });

    // 2. Scene Transition Logic with Audio Cleanup
    const handleRestart = () => {
      this.gameOverMusic.stop(); // Stop music before restarting
      this.scene.start('Game');
    };

    const handleBackToMenu = () => {
      this.gameOverMusic.stop(); // Stop music before going to menu
      this.scene.start('Menu');
    };

    retryButton.on('pointerdown', handleRestart);
    this.input.keyboard.on('keydown-SPACE', handleRestart);
    this.input.keyboard.on('keydown-ESC', handleBackToMenu);

    this.add.text(GAME_CANVAS_WIDTH / 2, 600, 'SPACE / CLICK to retry  •  ESC for menu', {
      fontSize: '11px',
      fontFamily: 'Courier New',
      color: '#445566'
    }).setOrigin(0.5);
  }
}