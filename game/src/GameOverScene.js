// GameOverScene.js - Pantalla de Game Over

class GameOverScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameOverScene' });
  }

  init(data) {
    this.finalScore = data.score || 0;
  }

  create() {
    const { width, height } = this.scale;

    // Fondo semitransparente oscuro
    this.add.image(width / 2, height / 2, 'background');

    // Overlay oscuro
    const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.6);

    // Panel central
    const panelW = 240, panelH = 260;
    const panelX = width / 2 - panelW / 2;
    const panelY = height / 2 - panelH / 2 - 20;

    // Sombra del panel
    this.add.rectangle(width / 2 + 4, height / 2 - 16, panelW, panelH, 0x000000, 0.5);

    // Panel principal (pixel art border)
    this.add.rectangle(width / 2, height / 2 - 20, panelW, panelH, 0x1A1A2E);
    this.add.rectangle(width / 2, height / 2 - 20, panelW - 4, panelH - 4, 0x16213E);

    // Borde pixel art (líneas)
    const border = this.add.graphics();
    border.lineStyle(3, 0xFFD700, 1);
    border.strokeRect(panelX, panelY, panelW, panelH);
    border.lineStyle(1, 0xFF8C00, 1);
    border.strokeRect(panelX + 4, panelY + 4, panelW - 8, panelH - 8);

    // Texto GAME OVER con animación
    const goText = this.add.text(width / 2, panelY + 40, 'GAME', {
      fontFamily: '"Press Start 2P", monospace',
      fontSize: '24px',
      fill: '#FF4444',
      stroke: '#7B0000',
      strokeThickness: 6
    }).setOrigin(0.5).setAlpha(0);

    const overText = this.add.text(width / 2, panelY + 72, 'OVER', {
      fontFamily: '"Press Start 2P", monospace',
      fontSize: '24px',
      fill: '#FF4444',
      stroke: '#7B0000',
      strokeThickness: 6
    }).setOrigin(0.5).setAlpha(0);

    // Animación de entrada
    this.tweens.add({ targets: goText, alpha: 1, y: panelY + 44, duration: 400, ease: 'Bounce.out', delay: 100 });
    this.tweens.add({ targets: overText, alpha: 1, y: panelY + 76, duration: 400, ease: 'Bounce.out', delay: 250 });

    // Línea separadora
    this.time.delayedCall(400, () => {
      const line = this.add.graphics();
      line.lineStyle(2, 0xFFD700, 0.8);
      line.lineBetween(panelX + 20, panelY + 100, panelX + panelW - 20, panelY + 100);
    });

    // Puntaje actual
    const best = parseInt(localStorage.getItem('flappyBest') || '0');
    const isNewBest = this.finalScore >= best;

    this.time.delayedCall(500, () => {
      this.add.text(width / 2 - 80, panelY + 120, 'SCORE', {
        fontFamily: '"Press Start 2P", monospace',
        fontSize: '9px',
        fill: '#AAAAAA'
      });
      const scoreDisp = this.add.text(width / 2 + 70, panelY + 120, `${this.finalScore}`, {
        fontFamily: '"Press Start 2P", monospace',
        fontSize: '16px',
        fill: '#FFFFFF',
        stroke: '#000',
        strokeThickness: 3
      }).setOrigin(1, 0);

      this.add.text(width / 2 - 80, panelY + 150, 'BEST', {
        fontFamily: '"Press Start 2P", monospace',
        fontSize: '9px',
        fill: '#AAAAAA'
      });
      const bestDisp = this.add.text(width / 2 + 70, panelY + 150, `${best}`, {
        fontFamily: '"Press Start 2P", monospace',
        fontSize: '16px',
        fill: '#FFD700',
        stroke: '#000',
        strokeThickness: 3
      }).setOrigin(1, 0);

      // Nuevo récord
      if (isNewBest && this.finalScore > 0) {
        const newBest = this.add.text(width / 2, panelY + 175, '!! NEW BEST !!', {
          fontFamily: '"Press Start 2P", monospace',
          fontSize: '9px',
          fill: '#FFD700',
          stroke: '#000',
          strokeThickness: 2
        }).setOrigin(0.5);
        this.tweens.add({
          targets: newBest,
          alpha: 0,
          duration: 300,
          yoyo: true,
          repeat: -1
        });
      }
    });

    // Botones
    this.time.delayedCall(700, () => {
      // Botón RETRY
      const btnY = height / 2 + panelH / 2 + 20;
      const retryBtn = this.createButton(width / 2 - 70, btnY, 'RETRY', 0x27AE60, () => {
        this.cameras.main.fadeOut(200, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('GameScene'));
      });

      // Botón MENU
      const menuBtn = this.createButton(width / 2 + 70, btnY, 'MENU', 0x2980B9, () => {
        this.cameras.main.fadeOut(200, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('MenuScene'));
      });
    });

    this.cameras.main.fadeIn(300, 0, 0, 0);
  }

  createButton(x, y, label, color, callback) {
    const btn = this.add.rectangle(x, y, 110, 36, color).setInteractive({ useHandCursor: true });
    const border = this.add.graphics();
    border.lineStyle(2, 0xFFFFFF, 0.5);
    border.strokeRect(x - 55, y - 18, 110, 36);

    const text = this.add.text(x, y, label, {
      fontFamily: '"Press Start 2P", monospace',
      fontSize: '10px',
      fill: '#FFFFFF',
      stroke: '#000',
      strokeThickness: 3
    }).setOrigin(0.5);

    btn.on('pointerover', () => {
      btn.setFillStyle(Phaser.Display.Color.ValueToColor(color).lighten(20).color);
      this.tweens.add({ targets: [btn, text], scaleX: 1.05, scaleY: 1.05, duration: 80 });
    });
    btn.on('pointerout', () => {
      btn.setFillStyle(color);
      this.tweens.add({ targets: [btn, text], scaleX: 1, scaleY: 1, duration: 80 });
    });
    btn.on('pointerdown', callback);

    return btn;
  }
}
