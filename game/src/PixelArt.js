// PixelArt.js - Genera todos los assets pixel art usando Canvas

const PixelArt = {
  // Paleta de colores pixel art
  palette: {
    birdYellow: '#FFD700',
    birdOrange: '#FF8C00',
    birdWhite: '#FFFFFF',
    birdBlack: '#111111',
    birdRed: '#FF4444',
    pipeGreen: '#2ECC40',
    pipeDark: '#1A7A28',
    pipeLight: '#5DE670',
    pipeCap: '#27AE37',
    skyBlue: '#5BA3DC',
    skyLight: '#87CEEB',
    cloudWhite: '#F0F8FF',
    groundBrown: '#8B5E3C',
    groundDark: '#5C3D1E',
    grassGreen: '#4CAF50',
    starYellow: '#FFFF99',
  },

  // Crea una textura pixel art del pájaro (24x24)
  createBird(scene) {
    const size = 24;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Pixel map del pájaro (0=transparent, 1=amarillo, 2=naranja, 3=blanco, 4=negro, 5=rojo)
    const pixels = [
      [0,0,0,0,2,2,2,2,0,0,0,0],
      [0,0,2,2,1,1,1,2,2,2,0,0],
      [0,2,1,1,1,1,1,1,1,2,2,0],
      [2,1,1,1,3,4,1,1,1,1,2,0],
      [2,1,1,1,3,4,1,1,1,1,2,0],
      [2,1,1,1,1,1,1,1,1,1,2,0],
      [2,2,1,1,1,1,1,1,1,5,5,5],
      [0,2,2,1,1,1,1,1,5,5,0,0],
      [0,0,2,2,2,2,2,2,2,0,0,0],
      [0,0,0,2,2,2,2,0,0,0,0,0],
    ];

    const pw = 2; // pixel width
    pixels.forEach((row, ry) => {
      row.forEach((col, rx) => {
        if (col === 0) return;
        const colors = ['','#FFD700','#FF8C00','#FFFFFF','#111111','#FF4444'];
        g.fillStyle(Phaser.Display.Color.HexStringToColor(colors[col]).color, 1);
        g.fillRect(rx * pw, ry * pw, pw, pw);
      });
    });

    g.generateTexture('bird', 24, 20);
    g.destroy();
  },

  // Crea textura de tubo (pipe) pixel art
  createPipe(scene) {
    const w = 52, h = 320;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Cuerpo del tubo
    g.fillStyle(0x2ECC40);
    g.fillRect(4, 0, w - 8, h);

    // Sombra izquierda
    g.fillStyle(0x1A7A28);
    g.fillRect(4, 0, 6, h);

    // Brillo derecho
    g.fillStyle(0x5DE670);
    g.fillRect(w - 14, 0, 4, h);

    // Líneas de detalle
    g.fillStyle(0x27AE37);
    for (let y = 0; y < h; y += 16) {
      g.fillRect(4, y, w - 8, 1);
    }

    // Tapa del tubo (cap)
    g.fillStyle(0x27AE37);
    g.fillRect(0, 0, w, 28);
    g.fillStyle(0x1A7A28);
    g.fillRect(0, 0, 6, 28);
    g.fillStyle(0x5DE670);
    g.fillRect(w - 10, 0, 4, 28);
    g.fillStyle(0x1A7A28);
    g.fillRect(0, 26, w, 2);

    g.generateTexture('pipe', w, h);
    g.destroy();
  },

  // Crea fondo con cielo pixel art
  createBackground(scene) {
    const w = 288, h = 512;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Gradiente de cielo (simulado con franjas)
    const skyColors = [0x1565C0, 0x1976D2, 0x1E88E5, 0x2196F3, 0x42A5F5, 0x64B5F6, 0x87CEEB, 0x87CEEB];
    const stripeH = Math.floor(h * 0.75 / skyColors.length);
    skyColors.forEach((color, i) => {
      g.fillStyle(color);
      g.fillRect(0, i * stripeH, w, stripeH + 1);
    });

    // Estrellas pequeñas
    g.fillStyle(0xFFFFCC);
    [[20,30],[80,15],[140,45],[200,20],[250,60],[60,80],[170,10],[230,90]].forEach(([x,y]) => {
      g.fillRect(x, y, 2, 2);
    });

    // Nubes pixel art
    const cloudPositions = [[30, 100], [130, 70], [210, 130], [60, 200], [180, 180]];
    cloudPositions.forEach(([cx, cy]) => {
      g.fillStyle(0xECF0F1);
      g.fillRect(cx, cy+6, 40, 14);
      g.fillRect(cx+6, cy, 28, 8);
      g.fillRect(cx+10, cy-4, 16, 8);
      g.fillStyle(0xBDC3C7);
      g.fillRect(cx, cy+18, 40, 2);
    });

    // Sol pixel art
    g.fillStyle(0xFFD700);
    g.fillRect(230, 40, 32, 32);
    g.fillStyle(0xFFA500);
    g.fillRect(232, 42, 28, 28);
    g.fillStyle(0xFFFF00);
    g.fillRect(238, 48, 16, 16);

    g.generateTexture('background', w, h);
    g.destroy();
  },

  // Crea suelo pixel art
  createGround(scene) {
    const w = 336, h = 112;
    const g = scene.make.graphics({ x: 0, y: 0, add: false });

    // Base tierra
    g.fillStyle(0xDEB887);
    g.fillRect(0, 0, w, h);

    // Hierba
    g.fillStyle(0x4CAF50);
    g.fillRect(0, 0, w, 16);
    g.fillStyle(0x388E3C);
    g.fillRect(0, 14, w, 4);

    // Textura de tierra con píxeles
    g.fillStyle(0xC4A882);
    for (let x = 0; x < w; x += 16) {
      for (let y = 20; y < h; y += 16) {
        g.fillRect(x + 4, y + 4, 8, 8);
      }
    }

    // Líneas de tierra
    g.fillStyle(0x8B6914);
    for (let y = 20; y < h; y += 16) {
      g.fillRect(0, y, w, 2);
    }
    for (let x = 0; x < w; x += 16) {
      g.fillRect(x, 20, 2, h);
    }

    // Piedras decorativas
    g.fillStyle(0x9E9E9E);
    [[10,40],[60,56],[130,36],[200,60],[270,44]].forEach(([px, py]) => {
      g.fillRect(px, py, 10, 8);
      g.fillStyle(0xBDBDBD);
      g.fillRect(px+1, py, 8, 3);
      g.fillStyle(0x9E9E9E);
    });

    g.generateTexture('ground', w, h);
    g.destroy();
  },

  // Partícula para efecto de muerte
  createParticle(scene) {
    const g = scene.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xFFD700);
    g.fillRect(0, 0, 6, 6);
    g.fillStyle(0xFF8C00);
    g.fillRect(1, 1, 4, 4);
    g.generateTexture('particle', 6, 6);
    g.destroy();
  },

  // Genera todos los assets
  createAll(scene) {
    this.createBackground(scene);
    this.createGround(scene);
    this.createPipe(scene);
    this.createBird(scene);
    this.createParticle(scene);
  }
};
