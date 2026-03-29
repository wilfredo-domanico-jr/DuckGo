import { 
  GAME_CANVAS_WIDTH, 
  GAME_CANVAS_HEIGHT, 
  WORLD_GRAVITY_Y, 
  PLAYER_FLAP_IMPULSE, 
  OBSTACLE_PIPE_WIDTH, 
  OBSTACLE_GAP_HEIGHT, 
  SCROLL_SPEED_X,
  AUDIO_KEYS
} from '../textures.js';

export default class GameScene extends Phaser.Scene {
  constructor() { 
    super('Game'); 
  }

  create() {

    
    this._startBackgroundMusic();


    this.currentScore = 0;
    this.isGameOver = false;
    this.hasGameStarted = false;
    this.obstacleTimer = null;

    this._buildBackground();
    this._buildStarfield();
    this._buildObstacles();
    this._buildPlayer();
    this._buildUserInterface();
    this._buildInputControls();

    this.engineParticles = this.add.particles(0, 0, 'particle', {
      lifespan: 300,
      speed: { min: 60, max: 120 },
      scale: { start: 0.6, end: 0 },
      angle: { min: 160, max: 200 },
      alpha: { start: 0.9, end: 0 },
      tint: [0xff6600, 0xffaa00, 0xffff00],
      frequency: 40,
      quantity: 2,
    });
    this.engineParticles.startFollow(this.playerDuck, -28, 4);
  }

  _startBackgroundMusic() {
 
    this.backgroundMusic = this.sound.add(AUDIO_KEYS.GAME_BGM, { 
      volume: 0.6, 
      loop: true 
    });
    
    this.backgroundMusic.play();
  }

  _buildBackground() {
    const backgroundGradient = this.add.graphics();
    backgroundGradient.fillGradientStyle(0x000011, 0x000011, 0x00002a, 0x00002a, 1);
    backgroundGradient.fillRect(0, 0, GAME_CANVAS_WIDTH, GAME_CANVAS_HEIGHT);

    const nebulaEffect = this.add.graphics();
    nebulaEffect.fillStyle(0x330066, 0.12); nebulaEffect.fillEllipse(100, 200, 300, 200);
    nebulaEffect.fillStyle(0x002244, 0.15); nebulaEffect.fillEllipse(380, 500, 260, 180);
    nebulaEffect.fillStyle(0x220033, 0.10); nebulaEffect.fillEllipse(300, 150, 220, 150);

    this.decorativePlanets = [
      this.add.image(Phaser.Math.Between(60, GAME_CANVAS_WIDTH - 60), Phaser.Math.Between(80, GAME_CANVAS_HEIGHT - 80), 'planet1').setAlpha(0.45).setScale(0.9),
      this.add.image(Phaser.Math.Between(60, GAME_CANVAS_WIDTH - 60), Phaser.Math.Between(80, GAME_CANVAS_HEIGHT - 80), 'planet4').setAlpha(0.35).setScale(0.7),
      this.add.image(Phaser.Math.Between(60, GAME_CANVAS_WIDTH - 60), Phaser.Math.Between(80, GAME_CANVAS_HEIGHT - 80), 'planet3').setAlpha(0.4).setScale(0.6),
    ];
  }

  _buildStarfield() {
    this.parallaxStarLayers = [];
    const layerSpeeds = [20, 50, 90];
    const layerCounts = [60, 40, 25];

    for (let layerIndex = 0; layerIndex < 3; layerIndex++) {
      const starList = [];
      for (let i = 0; i < layerCounts[layerIndex]; i++) {
        const starSprite = this.add.image(
          Phaser.Math.Between(0, GAME_CANVAS_WIDTH),
          Phaser.Math.Between(0, GAME_CANVAS_HEIGHT),
          'star'
        ).setAlpha(Phaser.Math.FloatBetween(0.2 + layerIndex * 0.2, 0.5 + layerIndex * 0.3))
          .setScale(Phaser.Math.FloatBetween(0.3 + layerIndex * 0.3, 0.7 + layerIndex * 0.3));
        
        starList.push({ sprite: starSprite, speed: layerSpeeds[layerIndex] });
      }
      this.parallaxStarLayers.push(starList);
    }
  }

  _buildPlayer() {
    this.playerDuck = this.physics.add.sprite(120, GAME_CANVAS_HEIGHT / 2, 'duck');
    
    this.playerDuck.setScale(0.1);
    this.playerDuck.body.setSize(180, 140);
    // Offset the box to center it on the tiny duck
    this.playerDuck.body.setOffset(50, 40);
    this.playerDuck.body.setGravityY(WORLD_GRAVITY_Y);
    this.playerDuck.body.setAllowGravity(false);
  }

  _buildObstacles() {
    this.obstaclePipes = this.physics.add.group();
    this.obstacleCaps = this.physics.add.group();
  }

  _buildUserInterface() {
    this.scoreDisplay = this.add.text(GAME_CANVAS_WIDTH / 2, 40, '0', {
      fontSize: '52px',
      fontFamily: 'Courier New',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 6,
    }).setOrigin(0.5).setDepth(20);

    this.launchHint = this.add.text(GAME_CANVAS_WIDTH / 2, GAME_CANVAS_HEIGHT / 2 + 80, 'CLICK or SPACE to LAUNCH', {
      fontSize: '18px',
      fontFamily: 'Courier New',
      color: '#aaffaa',
      stroke: '#000',
      strokeThickness: 3,
    }).setOrigin(0.5).setDepth(20);
    
    this.tweens.add({ targets: this.launchHint, alpha: 0, duration: 600, yoyo: true, repeat: -1 });
  }

  _buildInputControls() {
    this.input.keyboard.on('keydown-SPACE', () => this._handleFlap());
    this.input.on('pointerdown', () => this._handleFlap());
  }

  _handleFlap() {
    if (this.isGameOver) return;

    if (!this.hasGameStarted) {
      this.hasGameStarted = true;
      this.playerDuck.body.setAllowGravity(true);
      this.launchHint.setVisible(false);
      this.obstacleTimer = this.time.addEvent({
        delay: 1600,
        callback: this._spawnObstacle,
        callbackScope: this,
        loop: true
      });
      this._spawnObstacle();
    }

    this.playerDuck.body.setVelocityY(PLAYER_FLAP_IMPULSE);

    this.tweens.killTweensOf(this.playerDuck);
    this.playerDuck.setAngle(-28);
    // this.tweens.add({ targets: this.playerDuck, angle: 0, duration: 350, ease: 'Quad.easeOut' });
    // this.tweens.add({ targets: this.playerDuck, scaleX: 1.15, scaleY: 0.85, duration: 80, yoyo: true });
  }

 _spawnObstacle() {
  const minHeightY = 100;
  const maxHeightY = GAME_CANVAS_HEIGHT - 100 - OBSTACLE_GAP_HEIGHT;
  const gapCenterY = Phaser.Math.Between(minHeightY, maxHeightY);
  const spawnX = GAME_CANVAS_WIDTH + OBSTACLE_PIPE_WIDTH / 2 + 20;

  // --- TOP PIPE ---
  // Position it at the very top (y:0) and set its height to reach the gap
  const topPipe = this.obstaclePipes.create(spawnX, 0, 'pipe');
  topPipe.setOrigin(0.5, 0); // Origin at top-center
  topPipe.setDisplaySize(OBSTACLE_PIPE_WIDTH, gapCenterY);
  topPipe.body.setVelocityX(-SCROLL_SPEED_X);
  topPipe.body.setAllowGravity(false);
  topPipe.hasBeenScored = false;

  // --- BOTTOM PIPE ---
  // Start it exactly where the gap ends
  const bottomStartY = gapCenterY + OBSTACLE_GAP_HEIGHT;
  const bottomHeight = GAME_CANVAS_HEIGHT - bottomStartY;
  
  const bottomPipe = this.obstaclePipes.create(spawnX, bottomStartY, 'pipe');
  bottomPipe.setOrigin(0.5, 0); // Origin at top-center (of the bottom section)
  bottomPipe.setDisplaySize(OBSTACLE_PIPE_WIDTH, bottomHeight);
  bottomPipe.body.setVelocityX(-SCROLL_SPEED_X);
  bottomPipe.body.setAllowGravity(false);
  
  topPipe.pairedPipe = bottomPipe;

  // --- CAPS ---
  // Place caps exactly at the edges of the gap
  const capTop = this.obstacleCaps.create(spawnX, gapCenterY, 'pipecap');
  capTop.setOrigin(0.5, 1); // Flush against the bottom of the top pipe
  capTop.body.setVelocityX(-SCROLL_SPEED_X);

  const capBottom = this.obstacleCaps.create(spawnX, bottomStartY, 'pipecap');
  capBottom.setOrigin(0.5, 0); // Flush against the top of the bottom pipe
  capBottom.body.setVelocityX(-SCROLL_SPEED_X);
}

  _triggerGameOver() {
    if (this.isGameOver) return;
    this.isGameOver = true;


   // AUDIO CLEANUP: Stop the music immediately on death
    if (this.backgroundMusic) {
      this.backgroundMusic.stop();
    }
    if (this.obstacleTimer) this.obstacleTimer.remove();
    this.engineParticles.stop();

    const deathFlash = this.add.image(GAME_CANVAS_WIDTH / 2, GAME_CANVAS_HEIGHT / 2, 'flash').setAlpha(0).setDepth(30);
    this.tweens.add({ targets: deathFlash, alpha: 0.7, duration: 60, yoyo: true, onComplete: () => deathFlash.destroy() });

    this.obstaclePipes.getChildren().forEach(pipe => pipe.body.setVelocityX(0));
    this.obstacleCaps.getChildren().forEach(cap => cap.body.setVelocityX(0));

    this.physics.world.disable(this.playerDuck);
    this.tweens.add({ targets: this.playerDuck, angle: 720, scaleX: 0, scaleY: 0, alpha: 0, duration: 600, ease: 'Quad.easeIn' });

    const localBest = parseInt(localStorage.getItem('spaceQuackBest') || '0');
    if (this.currentScore > localBest) localStorage.setItem('spaceQuackBest', this.currentScore);

    this.time.delayedCall(900, () => this.scene.start('GameOver', { score: this.currentScore }));
  }

  update(time, delta) {
    const deltaTime = delta / 1000;

    if (!this.hasGameStarted || this.isGameOver) {
      this.playerDuck.y = GAME_CANVAS_HEIGHT / 2 + Math.sin(time / 600) * 12;
      return;
    }

    const currentVelocityY = this.playerDuck.body.velocity.y;
    const targetAngle = Phaser.Math.Clamp(currentVelocityY * 0.06, -28, 70);
    this.playerDuck.angle = Phaser.Math.Linear(this.playerDuck.angle, targetAngle, 0.18);

    for (const layer of this.parallaxStarLayers) {
      for (const star of layer) {
        star.sprite.x -= star.speed * deltaTime;
        if (star.sprite.x < -4) star.sprite.x = GAME_CANVAS_WIDTH + 4;
      }
    }

    for (const planet of this.decorativePlanets) {
      planet.x -= 8 * deltaTime;
      if (planet.x < -80) planet.x = GAME_CANVAS_WIDTH + 80;
    }

    this.obstaclePipes.getChildren().forEach(pipe => {
      if (!pipe.hasBeenScored && pipe.x < this.playerDuck.x - 30) {
        pipe.hasBeenScored = true;
        if (pipe.pairedPipe) {
          this.currentScore++;
          this.scoreDisplay.setText(this.currentScore);
          this.tweens.add({ targets: this.scoreDisplay, scaleX: 1.3, scaleY: 1.3, duration: 100, yoyo: true });
        }
      }
    });

    [...this.obstaclePipes.getChildren(), ...this.obstacleCaps.getChildren()].forEach(entity => {
      if (entity.x < -OBSTACLE_PIPE_WIDTH - 20) entity.destroy();
    });

    if (this.playerDuck.y > GAME_CANVAS_HEIGHT + 40 || this.playerDuck.y < -60) this._triggerGameOver();

    this.physics.overlap(this.playerDuck, this.obstaclePipes, () => this._triggerGameOver());
  }
}