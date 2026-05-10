// GameScene.js - Escena principal del juego

class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    const { width, height } = this.scale;

    this.gameStarted = false;
    this.gameOver = false;
    this.score = 0;
    this.pipeSpeed = 200;
    this.pipeGap = 150;
    this.gravity = 800;

    // Fondo
    this.bg = this.add.tileSprite(width / 2, height / 2, width, height, 'background');

    // Grupo de pipes
    this.pipes = this.physics.add.group();

    // Suelo (tileSprite para animación)
    this.ground = this.add.tileSprite(width / 2, height - 56, width, 112, 'ground');
    this.groundBody = this.physics.add.staticGroup();
    const groundCol = this.groundBody.create(width / 2, height - 56);
    groundCol.setSize(width, 112).refreshBody();
    groundCol.setVisible(false);

    // Pájaro
    this.bird = this.physics.add.image(80, height / 2 - 50, 'bird').setScale(2.5);
    this.bird.setCollideWorldBounds(false);
    this.bird.body.setGravityY(0); // empieza sin gravedad
    this.bird.body.setSize(18, 14).setOffset(3, 3);

    // Animación idle del pájaro antes de iniciar
    this.idleTween = this.tweens.add({
      targets: this.bird,
      y: height / 2 - 70,
      duration: 700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });

    // UI - Puntaje
    this.scoreText = this.add.text(width / 2, 60, '0', {
      fontFamily: '"Press Start 2P", monospace',
      fontSize: '36px',
      fill: '#FFFFFF',
      stroke: '#000000',
      strokeThickness: 6,
      shadow: { offsetX: 2, offsetY: 2, color: '#000', fill: true }
    }).setOrigin(0.5);

    // Texto "TAP TO FLY"
    this.tapText = this.add.text(width / 2, height / 2 + 60, 'TAP TO FLY!', {
      fontFamily: '"Press Start 2P", monospace',
      fontSize: '12px',
      fill: '#FFFFFF',
      stroke: '#000000',
      strokeThickness: 4
    }).setOrigin(0.5);
    this.tweens.add({
      targets: this.tapText,
      alpha: 0,
      duration: 500,
      yoyo: true,
      repeat: -1
    });

    // Timer de spawn de pipes
    this.pipeTimer = null;

    // Colisiones
    this.physics.add.collider(this.bird, this.groundBody, () => this.triggerGameOver());
    this.physics.add.overlap(this.bird, this.pipes, () => this.triggerGameOver());

    // Input
    this.input.on('pointerdown', () => this.handleFlap());
    this.input.keyboard.on('keydown-SPACE', () => this.handleFlap());
    this.input.keyboard.on('keydown-UP', () => this.handleFlap());

    // Fade in
    this.cameras.main.fadeIn(300, 0, 0, 0);

    // Cargar fuente pixel art
    this.scoreText.setDepth(10);
  }

  handleFlap() {
    if (this.gameOver) return;

    if (!this.gameStarted) {
      this.startGame();
    }

    // Flap
    this.bird.body.setVelocityY(-380);
    this.bird.setAngle(-25);

    // Sonido visual (flash)
    this.tweens.add({
      targets: this.bird,
      scaleX: 3,
      scaleY: 2,
      duration: 80,
      yoyo: true,
      ease: 'Power2'
    });
  }

  startGame() {
    this.gameStarted = true;
    this.idleTween.stop();
    this.tapText.destroy();

    // Activar gravedad
    this.bird.body.setGravityY(this.gravity);

    // Spawn de pipes
    this.pipeTimer = this.time.addEvent({
      delay: 1600,
      callback: this.spawnPipe,
      callbackScope: this,
      loop: true
    });

    // Primer pipe inmediato (con delay)
    this.time.delayedCall(800, this.spawnPipe, [], this);
  }

  spawnPipe() {
    if (this.gameOver) return;
    const { width, height } = this.scale;

    const groundTop = height - 112;
    const minY = 80;
    const maxY = groundTop - this.pipeGap - 80;
    const gapY = Phaser.Math.Between(minY + 80, maxY);

    const pipeH = 320;

    // Pipe de arriba (invertido)
    const topPipe = this.pipes.create(width + 30, gapY - pipeH / 2 - this.pipeGap / 2, 'pipe');
    topPipe.setFlipY(true);
    topPipe.body.setVelocityX(-this.pipeSpeed);
    topPipe.body.setAllowGravity(false);
    topPipe.body.setImmovable(true);
    topPipe.setOrigin(0.5, 0.5);

    // Pipe de abajo
    const botPipe = this.pipes.create(width + 30, gapY + pipeH / 2 + this.pipeGap / 2, 'pipe');
    botPipe.body.setVelocityX(-this.pipeSpeed);
    botPipe.body.setAllowGravity(false);
    botPipe.body.setImmovable(true);
    botPipe.setOrigin(0.5, 0.5);

    // Marcar el par para contar puntos
    topPipe.scored = false;
    topPipe.paired = botPipe;

    // Aumentar dificultad progresivamente
    if (this.score > 0 && this.score % 5 === 0) {
      this.pipeSpeed = Math.min(this.pipeSpeed + 10, 320);
      this.pipeGap = Math.max(this.pipeGap - 5, 110);
    }
  }

  triggerGameOver() {
    if (this.gameOver) return;
    this.gameOver = true;

    // Detener pipes
    this.pipes.setVelocityX(0);
    if (this.pipeTimer) this.pipeTimer.remove();

    // Detener pájaro
    this.bird.body.setVelocityX(0);
    this.bird.setAngle(90);

    // Efecto de partículas
    this.spawnDeathParticles();

    // Flash rojo
    this.cameras.main.flash(300, 255, 0, 0);
    this.cameras.main.shake(200, 0.02);

    // Guardar mejor puntaje
    const best = parseInt(localStorage.getItem('flappyBest') || '0');
    if (this.score > best) {
      localStorage.setItem('flappyBest', this.score);
    }

    // Ir a Game Over después de un momento
    this.time.delayedCall(1200, () => {
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('GameOverScene', { score: this.score });
      });
    });
  }

  spawnDeathParticles() {
    const { x, y } = this.bird;
    for (let i = 0; i < 12; i++) {
      const p = this.add.image(x, y, 'particle').setScale(Phaser.Math.Between(1, 3));
      const angle = Phaser.Math.Between(0, 360);
      const speed = Phaser.Math.Between(80, 200);
      this.tweens.add({
        targets: p,
        x: x + Math.cos(Phaser.Math.DegToRad(angle)) * speed,
        y: y + Math.sin(Phaser.Math.DegToRad(angle)) * speed,
        alpha: 0,
        scaleX: 0,
        scaleY: 0,
        duration: Phaser.Math.Between(400, 800),
        ease: 'Power2',
        onComplete: () => p.destroy()
      });
    }
  }

  update() {
    if (this.gameOver || !this.gameStarted) return;

    const { height } = this.scale;

    // Animar suelo
    this.ground.tilePositionX += 3;

    // Rotar pájaro según velocidad
    if (this.bird.body.velocity.y > 0) {
      this.bird.angle = Math.min(this.bird.angle + 3, 70);
    }

    // Detectar si el pájaro salió por arriba
    if (this.bird.y < -20) {
      this.triggerGameOver();
    }

    // Contar puntos y limpiar pipes fuera de pantalla
    this.pipes.getChildren().forEach(pipe => {
      if (pipe.x < -60) {
        pipe.destroy();
      }
      // Contar punto cuando el par de pipes pasa al pájaro
      if (!pipe.scored && pipe.paired && pipe.x < this.bird.x) {
        pipe.scored = true;
        this.score++;
        this.scoreText.setText(this.score);

        // Animación del puntaje
        this.tweens.add({
          targets: this.scoreText,
          scaleX: 1.4,
          scaleY: 1.4,
          duration: 100,
          yoyo: true,
          ease: 'Power2'
        });
      }
    });
  }
}
