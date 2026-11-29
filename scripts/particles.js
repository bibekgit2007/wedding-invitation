/* ==========================================================================
   ROYAL PARTICLE ENGINE: FIREWORKS, CONFETTI & FALLING ROSE PETALS
   ========================================================================== */

class RoyalEffectsEngine {
  constructor() {
    this.fxCanvas = document.getElementById('fx-canvas');
    this.petalsCanvas = document.getElementById('petals-canvas');
    this.fxCtx = this.fxCanvas.getContext('2d');
    this.petalsCtx = this.petalsCanvas.getContext('2d');

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.fireworks = [];
    this.sparks = [];
    this.confetti = [];
    this.petals = [];
    this.petalsEnabled = true;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.seedPetals(28);
    this.loop();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    [this.fxCanvas, this.petalsCanvas].forEach((canvas) => {
      canvas.width = Math.floor(this.width * this.dpr);
      canvas.height = Math.floor(this.height * this.dpr);
      canvas.style.width = `${this.width}px`;
      canvas.style.height = `${this.height}px`;
      const ctx = canvas.getContext('2d');
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    });
  }

  /* ---------- Falling Rose Petals & Floating Roses ---------- */
  seedPetals(count) {
    this.petals = [];
    const colors = [
      ['#b91c3b', '#700a1d'],
      ['#d63353', '#8a1129'],
      ['#e56b81', '#a31b37'],
      ['#d4af37', '#8b6914'], // occasional gold leaf petal
    ];
    for (let i = 0; i < count; i++) {
      const palette = colors[Math.floor(Math.random() * colors.length)];
      this.petals.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: 7 + Math.random() * 10,
        speedY: 0.55 + Math.random() * 1.15,
        speedX: -0.4 + Math.random() * 0.8,
        swayPhase: Math.random() * Math.PI * 2,
        swayFreq: 0.015 + Math.random() * 0.02,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.035,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.02 + Math.random() * 0.03,
        c1: palette[0],
        c2: palette[1],
        opacity: 0.55 + Math.random() * 0.38,
      });
    }
  }

  togglePetals() {
    this.petalsEnabled = !this.petalsEnabled;
    if (!this.petalsEnabled) {
      this.petalsCtx.clearRect(0, 0, this.width, this.height);
    }
    return this.petalsEnabled;
  }

  drawPetals() {
    if (!this.petalsEnabled) return;
    const ctx = this.petalsCtx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (const p of this.petals) {
      p.swayPhase += p.swayFreq;
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.swayPhase) * 0.65;
      p.rot += p.rotSpeed;
      p.flip += p.flipSpeed;

      if (p.y > this.height + 24) {
        p.y = -20;
        p.x = Math.random() * this.width;
      }
      if (p.x > this.width + 24) p.x = -20;
      if (p.x < -24) p.x = this.width + 20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.max(0.28, Math.abs(Math.cos(p.flip))));
      ctx.globalAlpha = p.opacity;

      const grad = ctx.createRadialGradient(-p.size * 0.2, -p.size * 0.2, 1, 0, 0, p.size);
      grad.addColorStop(0, p.c1);
      grad.addColorStop(1, p.c2);
      ctx.fillStyle = grad;

      // Sculpted rose petal silhouette
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.8);
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.7, p.size * 0.95, p.size * 0.45, 0, p.size * 0.85);
      ctx.bezierCurveTo(-p.size * 0.95, p.size * 0.45, -p.size * 0.9, -p.size * 0.7, 0, -p.size * 0.8);
      ctx.fill();
      ctx.restore();
    }
  }

  /* ---------- Royal Fireworks ---------- */
  launchFirework(targetX = null, targetY = null) {
    const startX = this.width * (0.18 + Math.random() * 0.64);
    const tx = targetX ?? this.width * (0.15 + Math.random() * 0.7);
    const ty = targetY ?? this.height * (0.14 + Math.random() * 0.36);
    const hues = ['#ffd97d', '#f5b82e', '#ff5d73', '#fff2c2', '#ffb3c6', '#6ee7b7'];
    const color = hues[Math.floor(Math.random() * hues.length)];

    this.fireworks.push({
      x: startX,
      y: this.height + 10,
      tx,
      ty,
      vx: (tx - startX) / 28,
      vy: (ty - (this.height + 10)) / 28,
      life: 0,
      maxLife: 28,
      color,
    });
  }

  triggerFireworksShow(bursts = 7) {
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => this.launchFirework(), i * 260);
    }
  }

  explodeFirework(x, y, baseColor) {
    const count = 48 + Math.floor(Math.random() * 26);
    const palette = [baseColor, '#fff4cc', '#d4af37', '#ff6b8b'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = 1.6 + Math.random() * 4.8;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.012,
        size: 1.6 + Math.random() * 2.4,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    }
  }

  /* ---------- Confetti Celebration ---------- */
  launchConfetti(originX = this.width / 2, originY = this.height * 0.45, count = 85) {
    const colors = ['#d4af37', '#fff2be', '#9b1c31', '#f43f5e', '#fbbf24', '#10b981'];
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
      const speed = 4 + Math.random() * 9.5;
      this.confetti.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        w: 6 + Math.random() * 7,
        h: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
      });
    }
  }

  drawFx() {
    const ctx = this.fxCtx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Rockets
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const f = this.fireworks[i];
      f.x += f.vx;
      f.y += f.vy;
      f.life++;

      ctx.save();
      ctx.beginPath();
      ctx.arc(f.x, f.y, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = f.color;
      ctx.shadowBlur = 14;
      ctx.shadowColor = f.color;
      ctx.fill();
      ctx.restore();

      if (f.life >= f.maxLife) {
        this.explodeFirework(f.x, f.y, f.color);
        this.fireworks.splice(i, 1);
      }
    }

    // Sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.045;
      s.vx *= 0.985;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        this.sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = s.color;
      ctx.fill();
      ctx.restore();
    }

    // Confetti
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.16;
      c.vx *= 0.99;
      c.rot += c.rotSpeed;
      if (c.y > this.height - 60) c.alpha -= 0.025;

      if (c.alpha <= 0 || c.y > this.height + 40) {
        this.confetti.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = c.alpha;
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }
  }

  loop() {
    this.drawPetals();
    this.drawFx();
    requestAnimationFrame(() => this.loop());
  }
}

window.royalFX = new RoyalEffectsEngine();
