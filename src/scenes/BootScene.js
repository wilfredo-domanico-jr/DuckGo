
import { makeStar, makePipe, makePipeCap, makePlanet, makeParticle, makeFlash, AUDIO_KEYS } from '../textures.js';


export default class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }
    preload() {

        this.load.image('duck', 'assets/img/duck.png');
        this.load.audio(AUDIO_KEYS.GAME_OVER_BGM, '../assets/music/game-over.mp3');
        this.load.audio(AUDIO_KEYS.GAME_BGM, '../assets/music/game.mp3');
    }
  create() {

    makeStar(this, 'star');
    makePipe(this);
    makePipeCap(this);
    makePlanet(this, 'planet1', 45, 0x6644cc, 0xaa88ff);
    makePlanet(this, 'planet2', 28, 0xcc4422, null);
    makePlanet(this, 'planet3', 20, 0x2277cc, null);
    makePlanet(this, 'planet4', 35, 0xcc9922, 0xffdd66);
    makeParticle(this);
    makeFlash(this);
    this.scene.start('Menu');
  }
}