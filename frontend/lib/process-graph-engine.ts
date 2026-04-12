/**
 * Process Graph Engine - Node & Edge Management
 * Handles rendering and state of network topology nodes and edges
 */

export interface ProcessNode {
  id: string;
  label: string;
  icon: string;
  phase: number;
  x: number;
  y: number;
  color: string;
  active: boolean;
  hover: boolean;
  burst: number;
  group?: string;
  detail?: string;
}

export interface ProcessEdge {
  id: string;
  source: string;
  target: string;
  kind?: string;
  active?: boolean;
}

export interface GraphConfig {
  nodeWidth: number;
  nodeHeight: number;
  phaseSpacing: number;
  canvasWidth: number;
  canvasHeight: number;
}

/**
 * Utility functions
 */
export const hexToRgba = (hex: string, alpha: number = 1): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return `rgba(0, 229, 255, ${alpha})`; // Default cyan
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value));
};

export const rnd = (a: number, b: number): number => {
  return Math.random() * (b - a) + a;
};

/**
 * Process Graph Engine
 */
export class ProcessGraphEngine {
  nodes: Map<string, ProcessNode> = new Map();
  edges: ProcessEdge[] = [];
  config: GraphConfig;
  scale: number = 1;

  constructor(config: GraphConfig) {
    this.config = config;
  }

  /**
   * Add node to graph
   */
  addNode(node: ProcessNode) {
    this.nodes.set(node.id, node);
  }

  /**
   * Add edge to graph
   */
  addEdge(edge: ProcessEdge) {
    this.edges.push(edge);
  }

  /**
   * Update node state
   */
  setNodeActive(nodeId: string, active: boolean) {
    const node = this.nodes.get(nodeId);
    if (node) node.active = active;
  }

  /**
   * Update scale (for responsive resizing)
   */
  updateScale(scale: number) {
    this.scale = scale;
  }

  /**
   * Calculate offset for centered canvas
   */
  offsetX(): number {
    return (this.config.canvasWidth - 1480 * this.scale) / 2;
  }

  offsetY(): number {
    return (this.config.canvasHeight - 650 * this.scale) / 2;
  }

  /**
   * Draw single node
   */
  drawNode(ctx: CanvasRenderingContext2D, node: ProcessNode) {
    const OX = this.offsetX();
    const OY = this.offsetY();
    const nx = node.x * this.scale + OX;
    const ny = node.y * this.scale + OY;
    const nw = this.config.nodeWidth * this.scale;
    const nh = this.config.nodeHeight * this.scale;
    const ncx = nx + nw / 2;
    const ncy = ny + nh / 2;

    // Burst effect
    if (node.burst > 0) {
      const br = node.burst * (nw * 0.85);
      const bg = ctx.createRadialGradient(ncx, ncy, 0, ncx, ncy, br);
      bg.addColorStop(0, hexToRgba(node.color, 0.12 * node.burst));
      bg.addColorStop(1, 'transparent');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(ncx, ncy, br, 0, Math.PI * 2);
      ctx.fill();
      node.burst = Math.max(0, node.burst - 0.015);
    }

    // Active glow
    if (node.active) {
      const ag = ctx.createRadialGradient(ncx, ncy, 0, ncx, ncy, nw * 0.75);
      ag.addColorStop(0, hexToRgba(node.color, 0.25));
      ag.addColorStop(1, 'transparent');
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.arc(ncx, ncy, nw * 0.75, 0, Math.PI * 2);
      ctx.fill();
    }

    // Box background
    const boxG = ctx.createLinearGradient(nx, ny, nx, ny + nh);
    if (node.active) {
      boxG.addColorStop(0, hexToRgba(node.color, 0.4));
      boxG.addColorStop(0.5, hexToRgba(node.color, 0.2));
      boxG.addColorStop(1, hexToRgba(node.color, 0.08));
    } else if (node.hover) {
      boxG.addColorStop(0, 'rgba(0, 30, 90, 0.9)');
      boxG.addColorStop(1, 'rgba(0, 15, 55, 0.95)');
    } else {
      boxG.addColorStop(0, 'rgba(0, 8, 38, 0.88)');
      boxG.addColorStop(1, 'rgba(0, 4, 22, 0.92)');
    }

    // Draw rounded box
    const r = 5 * this.scale;
    this.roundRect(ctx, nx, ny, nw, nh, r);
    ctx.fillStyle = boxG;
    ctx.fill();

    // Border
    this.roundRect(ctx, nx, ny, nw, nh, r);
    ctx.strokeStyle = node.active
      ? hexToRgba(node.color, 0.95)
      : node.hover
      ? hexToRgba(node.color, 0.6)
      : hexToRgba(node.color, 0.25);
    ctx.lineWidth = node.active ? 2 * this.scale : 1.2 * this.scale;
    ctx.stroke();

    // Top highlight
    if (node.active || node.hover) {
      this.roundRect(ctx, nx, ny, nw, 2.5 * this.scale, r);
      ctx.fillStyle = node.active ? hexToRgba(node.color, 0.85) : hexToRgba(node.color, 0.45);
      ctx.fill();
    }

    // Icon
    ctx.font = `${clamp(15 * this.scale, 10, 20)}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.icon, nx + 20 * this.scale, ncy);

    // ID label
    ctx.font = `bold ${clamp(8.5 * this.scale, 7, 12)}px Orbitron, monospace`;
    ctx.fillStyle = node.active ? '#ffffff' : hexToRgba(node.color, 0.9);
    ctx.fillText(node.id, ncx + 10 * this.scale, ncy - 8 * this.scale);

    // Name label
    ctx.font = `${clamp(8 * this.scale, 6, 11)}px Rajdhani, sans-serif`;
    ctx.fillStyle = node.active ? hexToRgba(node.color, 1) : hexToRgba(node.color, 0.7);
    ctx.fillText(node.label, ncx + 10 * this.scale, ncy + 8 * this.scale);

    // Pulse ring on active
    if (node.active) {
      const t = performance.now();
      const pulse = 0.5 + 0.5 * Math.sin(t * 0.004 + node.phase);
      if (pulse > 0.1) {
        const pr = nw * 0.65 + pulse * nw * 0.2;
        ctx.beginPath();
        ctx.arc(ncx, ncy, pr, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(node.color, pulse * 0.4);
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
  }

  /**
   * Draw edge between nodes
   */
  drawEdge(ctx: CanvasRenderingContext2D, sourceId: string, targetId: string) {
    const source = this.nodes.get(sourceId);
    const target = this.nodes.get(targetId);

    if (!source || !target) return;

    const OX = this.offsetX();
    const OY = this.offsetY();
    const fx = (source.x + this.config.nodeWidth) * this.scale + OX;
    const fy = (source.y + this.config.nodeHeight / 2) * this.scale + OY;
    const tx = target.x * this.scale + OX;
    const ty = (target.y + this.config.nodeHeight / 2) * this.scale + OY;

    const active = source.active || target.active;

    // Bezier control points
    const dx = (tx - fx) * 0.4;
    const c1x = fx + dx;
    const c1y = fy - (fy - ty) * 0.25;
    const c2x = tx - dx;
    const c2y = ty + (fy - ty) * 0.25;

    // Gradient stroke
    const g = ctx.createLinearGradient(fx, fy, tx, ty);
    if (active) {
      g.addColorStop(0, hexToRgba(source.color, 0.9));
      g.addColorStop(0.5, hexToRgba(target.color, 0.6));
      g.addColorStop(1, hexToRgba(target.color, 0.9));
    } else {
      g.addColorStop(0, hexToRgba(source.color, 0.2));
      g.addColorStop(1, hexToRgba(target.color, 0.2));
    }

    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, tx, ty);
    ctx.strokeStyle = g;
    ctx.lineWidth = active ? 2.2 * this.scale : 1 * this.scale;
    ctx.stroke();
  }

  /**
   * Helper: Draw rounded rectangle
   */
  private roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}

export default ProcessGraphEngine;
