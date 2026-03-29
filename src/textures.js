export const GAME_CANVAS_WIDTH = 480;
export const GAME_CANVAS_HEIGHT = 640;
export const OBSTACLE_PIPE_WIDTH = 60;
export const OBSTACLE_GAP_HEIGHT = 160;
export const SCROLL_SPEED_X = 220;
export const WORLD_GRAVITY_Y = 1400;
export const PLAYER_FLAP_IMPULSE = -440;


export const AUDIO_KEYS = {
  GAME_BGM: 'game_music',
  GAME_OVER_BGM: 'game_over_music'
};

export function makeStar(scene, name) {
  const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
  graphics.fillStyle(0xffffff, 1);
  graphics.fillCircle(2, 2, 2);
  graphics.generateTexture(name, 4, 4);
  graphics.destroy();
}
export function makePipe(scene) {
  const pipeHeight = 1000;
  const graphics = scene.make.graphics({ x: 0, y: 0, add: false });

  // 1. Base Metal
  graphics.fillStyle(0x444455, 1);
  graphics.fillRect(0, 0, OBSTACLE_PIPE_WIDTH, pipeHeight);

  // 2. High-Tech Bevel
  graphics.fillStyle(0xbcc6cc, 1);
  graphics.fillRect(4, 0, 8, pipeHeight);
  
  graphics.fillStyle(0x222233, 1);
  graphics.fillRect(OBSTACLE_PIPE_WIDTH - 8, 0, 8, pipeHeight);

  // 3. Glowing Center Strip
  graphics.fillStyle(0x0088ff, 0.3);
  graphics.fillRect(OBSTACLE_PIPE_WIDTH / 2 - 4, 0, 8, pipeHeight);
  graphics.fillStyle(0x88ddff, 1);
  graphics.fillRect(OBSTACLE_PIPE_WIDTH / 2 - 1, 0, 2, pipeHeight);

  // 4. Panel Rivets (spaced out for the new height)
  graphics.fillStyle(0x000000, 0.4);
  for (let i = 0; i < 20; i++) { // Increased loop count
    const y = 20 + (i * 40);
    graphics.fillCircle(8, y, 2);
    graphics.fillCircle(OBSTACLE_PIPE_WIDTH - 8, y, 2);
  }

  graphics.generateTexture('pipe', OBSTACLE_PIPE_WIDTH, pipeHeight);
  graphics.destroy();
}

export function makePipeCap(scene) {
  const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
  const capWidth = OBSTACLE_PIPE_WIDTH + 12;

  // Polished Silver Cap
  graphics.fillStyle(0xbcc6cc, 1);
  graphics.fillRect(0, 0, capWidth, 32);

  // Darker bottom edge for depth
  graphics.fillStyle(0x444455, 1);
  graphics.fillRect(0, 28, capWidth, 4);

  // Cyan Hazard Stripes (Space vibes)
  graphics.lineStyle(4, 0x00ddff, 0.6);
  for(let i = 0; i < 5; i++) {
    graphics.lineBetween(i * 15, 0, i * 15 + 10, 32);
  }

  graphics.generateTexture('pipecap', capWidth, 32);
  graphics.destroy();
}

export function makePlanet(scene, name, radius, color, ringColor) {
  const containerSize = radius * 2 + 20;
  const graphics = scene.make.graphics({ x: 0, y: 0, add: false });

  for (let r = radius + 12; r > radius; r--) {
    const alpha = (radius + 12 - r) / 12 * 0.15;
    graphics.fillStyle(color, alpha);
    graphics.fillCircle(containerSize / 2, containerSize / 2, r);
  }

  graphics.fillStyle(color, 1);
  graphics.fillCircle(containerSize / 2, containerSize / 2, radius);

  graphics.fillStyle(0x000000, 0.25);
  graphics.fillCircle(containerSize / 2 + radius * 0.25, containerSize / 2 + radius * 0.2, radius * 0.75);

  graphics.fillStyle(0xffffff, 0.18);
  graphics.fillEllipse(containerSize / 2 - radius * 0.3, containerSize / 2 - radius * 0.3, radius * 0.6, radius * 0.4);

  if (ringColor) {
    graphics.lineStyle(5, ringColor, 0.7);
    graphics.strokeEllipse(containerSize / 2, containerSize / 2, radius * 2.6, radius * 0.5);
  }

  graphics.generateTexture(name, containerSize, containerSize);
  graphics.destroy();
}

export function makeParticle(scene) {
  const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
  graphics.fillStyle(0xffaa00, 1);
  graphics.fillCircle(4, 4, 4);
  graphics.generateTexture('particle', 8, 8);
  graphics.destroy();
}

export function makeFlash(scene) {
  const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
  graphics.fillStyle(0xffffff, 1);
  graphics.fillRect(0, 0, GAME_CANVAS_WIDTH, GAME_CANVAS_HEIGHT);
  graphics.generateTexture('flash', GAME_CANVAS_WIDTH, GAME_CANVAS_HEIGHT);
  graphics.destroy();
}