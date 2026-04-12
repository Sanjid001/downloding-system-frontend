/**
 * Particle System for Process Visualization
 * Handles particles flowing along edges in network visualization
 */

export interface ParticleConfig {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  color: string;
  size: number;
  speed: number;
  trailLength?: number;
}

export class Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  color: string;
  size: number;
  speed: number;
  t: number = 0; // 0 to 1 progress
  trail: Array<{ x: number; y: number }> = [];
  trailLength: number;
  dead: boolean = false;

  constructor(config: ParticleConfig) {
    this.x = config.x;
    this.y = config.y;
    this.targetX = config.targetX;
    this.targetY = config.targetY;
    this.color = config.color;
    this.size = config.size;
    this.speed = config.speed;
    this.trailLength = config.trailLength || 22;
  }

  /**
   * Calculate position along bezier curve
   */
  bezierPosition(t: number, c1: { x: number; y: number }, c2: { x: number; y: number }): { x: number; y: number } {
    const u = 1 - t;
    const uu = u * u;
    const uuu = uu * u;
    const tt = t * t;
    const ttt = tt * t;

    return {
      x: uuu * this.x + 3 * uu * t * c1.x + 3 * u * tt * c2.x + ttt * this.targetX,
      y: uuu * this.y + 3 * uu * t * c1.y + 3 * u * tt * c2.y + ttt * this.targetY,
    };
  }

  /**
   * Update particle position
   */
  update(c1?: { x: number; y: number }, c2?: { x: number; y: number }) {
    this.t += this.speed;

    if (this.t >= 1) {
      this.dead = true;
      return;
    }

    const pos = c1 && c2 ? this.bezierPosition(this.t, c1, c2) : {
      x: this.x + (this.targetX - this.x) * this.t,
      y: this.y + (this.targetY - this.y) * this.t,
    };

    this.trail.push(pos);
    if (this.trail.length > this.trailLength) {
      this.trail.shift();
    }
  }

  /**
   * Draw particle with trail
   */
  draw(ctx: CanvasRenderingContext2D) {
    if (this.dead || this.trail.length === 0) return;

    const currentPos = this.trail[this.trail.length - 1];

    // Draw trail
    this.trail.forEach((point, i) => {
      const alpha = (i / this.trail.length) * 0.45;
      ctx.beginPath();
      ctx.arc(point.x, point.y, this.size * (i / this.trail.length) * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.hexToRgb(this.color)}, ${alpha})`;
      ctx.fill();
    });

    // Draw glow
    const gradient = ctx.createRadialGradient(
      currentPos.x, currentPos.y, 0,
      currentPos.x, currentPos.y, this.size * 5
    );
    gradient.addColorStop(0, `rgba(${this.hexToRgb(this.color)}, 0.95)`);
    gradient.addColorStop(0.3, `rgba(${this.hexToRgb(this.color)}, 0.4)`);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(currentPos.x, currentPos.y, this.size * 5, 0, Math.PI * 2);
    ctx.fill();

    // Draw particle center
    ctx.beginPath();
    ctx.arc(currentPos.x, currentPos.y, this.size * 0.9, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }

  private hexToRgb(hex: string): string {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      const r = parseInt(result[1], 16);
      const g = parseInt(result[2], 16);
      const b = parseInt(result[3], 16);
      return `${r}, ${g}, ${b}`;
    }
    return '0, 229, 255'; // Default cyan
  }
}

/**
 * Particle System Manager
 */
export class ParticleSystem {
  particles: Particle[] = [];
  maxParticles: number = 400;

  /**
   * Spawn particles along an edge
   */
  spawn(config: ParticleConfig, count: number = 3) {
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= this.maxParticles) return;
      const p = new Particle(config);
      p.t = (i * 0.1) % 1; // Offset spawn time
      this.particles.push(p);
    }
  }

  /**
   * Update all particles
   */
  update(c1?: { x: number; y: number }, c2?: { x: number; y: number }) {
    this.particles.forEach(p => p.update(c1, c2));
    this.particles = this.particles.filter(p => !p.dead);
  }

  /**
   * Draw all particles
   */
  draw(ctx: CanvasRenderingContext2D) {
    this.particles.forEach(p => p.draw(ctx));
  }

  /**
   * Clear all particles
   */
  clear() {
    this.particles = [];
  }

  /**
   * Get particle count
   */
  count(): number {
    return this.particles.length;
  }
}

export default ParticleSystem;
