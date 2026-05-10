// main.js - Configuración principal de Phaser

const config = {
  type: Phaser.AUTO,
  width: 288,
  height: 512,
  backgroundColor: '#87CEEB',
  parent: document.body,
  pixelArt: true,           // Renderizado pixel art sin anti-aliasing
  antialias: false,
  roundPixels: true,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [MenuScene, GameScene, GameOverScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

const game = new Phaser.Game(config);
