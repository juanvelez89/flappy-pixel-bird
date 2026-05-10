// MenuScene.js - Pantalla de inicio

class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    // Generar todos los assets pixel art
    PixelArt.createAll(this);

    const { width, height } = this.scale;

    // Fondo
    this.add.image(width / 2, height / 2, 'background');

    // Suelo animado
    this.groundTiles = this.add.tileSprite(width / 2, height - 56, width, 112, 'ground');

    // Título pixel art con sombra
    const titleStyle = {
      fontFamily: '"Press Start 2P", monospace',
      fontSize: '22px',
      fill: '#FFD700',
      stroke: '#7B4F00',
      strokeThickness: 6,
      shadow: { offsetX: 3, offsetY: 3, color: '#000', blur: 0, fill: true }
    };
    this.add.text(width / 2, 110, 'FLAPPY', titleStyle).setOrigin(0.5);
    this.add.text(width / 2, 148, 'PIXEL', { ...titleStyle, fill: '#FF8C00' }).setOrigin(0.5);
    this.add.text(width / 2, 186, 'BIRD', { ...titleStyle, fill: '#FF4444' }).setOrigin(0.5);

    // Pájaro animado en el menú
    this.menuBird = this.add.image(width / 2, height / 2 - 30, 'bird').setScale(3);
    this.tweens.add({
      targets: this.menuBird,
      y: height / 2 - 50,
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });

    // Rotar el pájaro levemente
    this.tweens.add({
      targets: this.menuBird,
      angle: { from: -10, to: 10 },
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });

    // Texto "TAP TO START" parpadeante
    const tapStyle = {
      fontFamily: '"Press Start 2P", monospace',
      fontSize: '12px',
      fill: '#FFFFFF',
      stroke: '#000000',
      strokeThickness: 4
    };
    const tapText = this.add.text(width / 2, height / 2 + 80, 'TAP TO START', tapStyle).setOrigin(0.5);
    this.tweens.add({
      targets: tapText,
      alpha: 0,
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Linear'
    });

    // Mejor puntaje
    const best = localStorage.getItem('flappyBest') || 0;
    this.add.text(width / 2, height / 2 + 120, `BEST: ${best}`, {
      fontFamily: '"Press Start 2P", monospace',
      fontSize: '10px',
      fill: '#FFD700',
      stroke: '#000',
      strokeThickness: 3
    }).setOrigin(0.5);

    // Instrucciones
    this.add.text(width / 2, height - 130, 'SPACE / CLICK / TAP', {
      fontFamily: '"Press Start 2P", monospace',
      fontSize: '7px',
      fill: '#CCCCCC',
      stroke: '#000',
      strokeThickness: 2
    }).setOrigin(0.5);

    // Input para iniciar
    this.input.once('pointerdown', () => this.startGame());
    this.input.keyboard.once('keydown-SPACE', () => this.startGame());
    this.input.keyboard.once('keydown-UP', () => this.startGame());
  }

  startGame() {
    this.cameras.main.fadeOut(300, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('GameScene');
    });
  }

  update() {
    this.groundTiles.tilePositionX += 2;
  }
}
