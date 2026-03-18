import { BurstMode } from '../types';

class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  friction: number;
  gravity: number;
  mode: BurstMode;
  angle: number;
  spin: number;

  constructor(x: number, y: number, color: string, mode: BurstMode) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.mode = mode;
    
    const angle = Math.random() * Math.PI * 2;
    const force = Math.random() * 8 + 2;
    
    this.vx = Math.cos(angle) * force;
    this.vy = Math.sin(angle) * force;
    
    this.size = Math.random() * 4 + 1;
    this.maxLife = Math.random() * 60 + 40;
    this.life = this.maxLife;
    this.friction = 0.96;
    this.gravity = 0.15;
    this.angle = angle;
    this.spin = (Math.random() - 0.5) * 0.2;

    if (mode === 'wave') {
      this.vx *= 1.5;
      this.vy *= 0.5;
    } else if (mode === 'spiral') {
      this.vx *= 0.5;
      this.vy *= 0.5;
    } else if (mode === 'gravity') {
      this.vy -= 5;
      this.gravity = 0.4;
    }
  }

  update() {
    if (this.mode === 'spiral') {
      this.angle += 0.1;
      const spiralForce = 0.2;
      this.vx += Math.cos(this.angle) * spiralForce;
      this.vy += Math.sin(this.angle) * spiralForce;
    } else if (this.mode === 'swirl') {
      const dx = this.x - window.innerWidth / 2;
      const dy = this.y - window.innerHeight / 2;
      const dist = Math.sqrt(dx * dx + dy * dy);
      this.vx -= dy / dist * 0.5;
      this.vy += dx / dist * 0.5;
    }

    this.vx *= this.friction;
    this.vy *= this.friction;
    this.vy += this.gravity;
    
    this.x += this.vx;
    this.y += this.vy;
    this.life--;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const opacity = this.life / this.maxLife;
    ctx.fillStyle = this.color;
    ctx.globalAlpha = opacity;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    
    // Add a small glow effect
    if (opacity > 0.5) {
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
    } else {
      ctx.shadowBlur = 0;
    }
  }
}

export class ParticleSystem {
  particles: Particle[] = [];
  ctx: CanvasRenderingContext2D;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }

  burst(x: number, y: number, color: string, mode: BurstMode, count: number = 100) {
    for (let i = 0; i < count; i++) {
      this.particles.push(new Particle(x, y, color, mode));
    }
  }

  update() {
    this.particles = this.particles.filter(p => p.life > 0);
    this.particles.forEach(p => p.update());
  }

  draw() {
    this.particles.forEach(p => p.draw(this.ctx));
    this.ctx.globalAlpha = 1;
    this.ctx.shadowBlur = 0;
  }
}
