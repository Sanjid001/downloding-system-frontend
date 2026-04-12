'use client';

import React, { useEffect, useRef, useCallback, useState } from 'react';
import ParticleSystem, { Particle } from '@/lib/particle-system';
import ProcessGraphEngine, { ProcessNode, ProcessEdge, hexToRgba } from '@/lib/process-graph-engine';

interface CanvasProcessVisualizerProps {
  width: number;
  height: number;
  mode: 'network' | 'map' | 'media' | 'linear' | 'orbital';
  nodes: ProcessNode[];
  edges: ProcessEdge[];
  metrics?: { cpu: number; gpu: number; ram: number };
}

export const CanvasProcessVisualizer = React.forwardRef<
  HTMLCanvasElement,
  CanvasProcessVisualizerProps
>(({ width, height, mode, nodes, edges, metrics }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);
  const particleSystemRef = useRef(new ParticleSystem());
  const graphEngineRef = useRef<ProcessGraphEngine | null>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);

  // Setup canvas and context
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Handle DPI scaling
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const context = canvas.getContext('2d');
    if (!context) return;

    context.scale(dpr, dpr);
    setCtx(context);

    // Initialize graph engine
    graphEngineRef.current = new ProcessGraphEngine({
      nodeWidth: 135,
      nodeHeight: 50,
      phaseSpacing: 180,
      canvasWidth: width,
      canvasHeight: height,
    });

    return () => cancelAnimationFrame(animationFrameRef.current!);
  }, [width, height]);

  // Update scale when dimensions change
  useEffect(() => {
    if (graphEngineRef.current) {
      const scale = Math.min(width / 1480, height / 750);
      graphEngineRef.current.updateScale(scale);
    }
  }, [width, height]);

  // Populate graph with nodes and edges
  useEffect(() => {
    if (!graphEngineRef.current) return;

    graphEngineRef.current.nodes.clear();
    nodes.forEach((node) => graphEngineRef.current!.addNode(node));

    graphEngineRef.current.edges = edges;
  }, [nodes, edges]);

  // Draw background
  const drawBackground = useCallback(
    (ctx: CanvasRenderingContext2D, t: number) => {
      // Main background gradient
      const bg = ctx.createRadialGradient(width * 0.5, height * 0.38, 0, width * 0.5, height * 0.5, width * 0.9);
      bg.addColorStop(0, '#06102e');
      bg.addColorStop(0.5, '#030a1c');
      bg.addColorStop(1, '#01060e');

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Animated color blobs
      const blobs = [
        { bx: 0.15, by: 0.25, r: 0.45, c: '#0a1e5e' },
        { bx: 0.82, by: 0.2, r: 0.4, c: '#1a0050' },
        { bx: 0.48, by: 0.65, r: 0.35, c: '#002b18' },
        { bx: 0.88, by: 0.58, r: 0.28, c: '#2f0015' },
      ];

      blobs.forEach((blob) => {
        const ax = (blob.bx + Math.sin(t * 0.00005) * 0.07) * width;
        const ay = (blob.by + Math.cos(t * 0.00004) * 0.06) * height;
        const gr = ctx.createRadialGradient(ax, ay, 0, ax, ay, blob.r * width);
        gr.addColorStop(0, blob.c + 'bb');
        gr.addColorStop(0.55, blob.c + '22');
        gr.addColorStop(1, 'transparent');
        ctx.fillStyle = gr;
        ctx.fillRect(0, 0, width, height);
      });
    },
    [width, height]
  );

  // Draw vertical linear network (screenshot 1 style)
  const drawLinearNetwork = useCallback(
    (ctx: CanvasRenderingContext2D, t: number) => {
      const centerX = width * 0.25;
      const topY = height * 0.1;
      const bottomY = height * 0.9;

      // Vertical main trunk
      const segments = 12;
      for (let i = 0; i < segments; i++) {
        const y = topY + (bottomY - topY) * (i / segments);
        const nextY = topY + (bottomY - topY) * ((i + 1) / segments);

        // Gradient color based on position
        const hue = (i / segments * 360 + t * 0.05) % 360;
        const color = `hsl(${hue}, 100%, 50%)`;

        ctx.beginPath();
        ctx.moveTo(centerX, y);
        ctx.lineTo(centerX, nextY);
        ctx.strokeStyle = hexToRgba(color, 0.4);
        ctx.lineWidth = 3;
        ctx.stroke();

        // Glow effect
        ctx.strokeStyle = hexToRgba(color, 0.15);
        ctx.lineWidth = 8;
        ctx.stroke();
      }

      // Branch nodes with particles
      nodes.slice(0, Math.min(8, nodes.length)).forEach((node, idx) => {
        const y = topY + (bottomY - topY) * (idx / 8);
        const branchX = centerX + 80 + Math.sin(t * 0.0005 + idx) * 30;

        // Connection line
        ctx.beginPath();
        ctx.moveTo(centerX, y);
        ctx.lineTo(branchX, y);
        ctx.strokeStyle = hexToRgba('#00e5ff', 0.3);
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Node dot with glow
        ctx.beginPath();
        ctx.arc(branchX, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#00e5ff';
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 20;
        ctx.fill();

        // Particle burst
        for (let p = 0; p < 3; p++) {
          const angle = (Math.PI * 2 * p / 3 + t * 0.001) % (Math.PI * 2);
          const dist = 30 + Math.sin(t * 0.0003 + p) * 10;
          const px = branchX + Math.cos(angle) * dist;
          const py = y + Math.sin(angle) * dist;

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = hexToRgba('#00e5ff', 0.6 - p * 0.2);
          ctx.fill();
        }
      });
    },
    [width, height, nodes]
  );

  // Draw orbital/globe visualization (screenshot 2 style)
  const drawOrbitalNetwork = useCallback(
    (ctx: CanvasRenderingContext2D, t: number) => {
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      const baseRadius = Math.min(width, height) * 0.2;

      // Draw concentric orbital rings
      const rings = 3;
      for (let r = 0; r < rings; r++) {
        const radius = baseRadius + r * baseRadius * 0.8;
        const rotation = (t * 0.0001 * (r + 1)) % (Math.PI * 2);

        // Main ring
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(['#00e5ff', '#7b2fff', '#e7127e'][r], 0.2);
        ctx.lineWidth = 2;
        ctx.stroke();

        // Animated glow ring
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(['#00e5ff', '#7b2fff', '#e7127e'][r], 0.05);
        ctx.lineWidth = 12;
        ctx.stroke();
      }

      // Orbital nodes
      nodes.forEach((node, idx) => {
        const orbitIdx = idx % 3;
        const radius = baseRadius + orbitIdx * baseRadius * 0.8;
        const angle = (t * 0.0002 + (idx / nodes.length) * Math.PI * 2) % (Math.PI * 2);

        const nx = centerX + Math.cos(angle) * radius;
        const ny = centerY + Math.sin(angle) * radius;

        // Connection line to center
        if (idx % 2 === 0) {
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.lineTo(nx, ny);
          ctx.strokeStyle = hexToRgba('#00ff87', 0.15);
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Node with enhanced glow
        ctx.beginPath();
        ctx.arc(nx, ny, 8, 0, Math.PI * 2);
        ctx.fillStyle = ['#00e5ff', '#7b2fff', '#e7127e'][orbitIdx];
        ctx.shadowColor = ['#00e5ff', '#7b2fff', '#e7127e'][orbitIdx];
        ctx.shadowBlur = 25;
        ctx.fill();

        // Outer glow ring
        ctx.beginPath();
        ctx.arc(nx, ny, 12, 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(['#00e5ff', '#7b2fff', '#e7127e'][orbitIdx], 0.3);
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Central sphere
      const sphereGradient = ctx.createRadialGradient(centerX - 10, centerY - 10, 0, centerX, centerY, 25);
      sphereGradient.addColorStop(0, '#00e5ff' + '88');
      sphereGradient.addColorStop(0.5, '#00e5ff' + '44');
      sphereGradient.addColorStop(1, '#00e5ff' + '00');
      ctx.beginPath();
      ctx.arc(centerX, centerY, 25, 0, Math.PI * 2);
      ctx.fillStyle = sphereGradient;
      ctx.fill();
    },
    [width, height, nodes]
  );

  // Draw fiber network (animated flowing lines)
  const drawFibers = useCallback(
    (ctx: CanvasRenderingContext2D, t: number) => {
      const fibers = [
        { x0: 30, y0: height * 0.1, cx: 100, cy: height * 0.15, x1: width * 0.5 - 30, y1: height * 0.5, color: '#00e5ff' },
        { x0: 30, y0: height * 0.5, cx: 100, cy: height * 0.55, x1: width * 0.5 - 30, y1: height * 0.5, color: '#7b2fff' },
        { x0: 30, y0: height * 0.9, cx: 100, cy: height * 0.85, x1: width * 0.5 - 30, y1: height * 0.5, color: '#ff6b00' },
      ];

      fibers.forEach((f, i) => {
        ctx.beginPath();
        ctx.moveTo(f.x0, f.y0);
        ctx.bezierCurveTo(f.cx, f.cy, f.x1 - 60, f.y1, f.x1, f.y1);
        ctx.strokeStyle = hexToRgba(f.color, 0.1);
        ctx.lineWidth = 1;
        ctx.stroke();

        // Animated particle on fiber
        const ft = (t * 0.0003 + i * 0.075) % 1;
        const u = 1 - ft;
        const px = u * u * u * f.x0 + 3 * u * u * ft * f.cx + 3 * u * ft * ft * (f.x1 - 60) + ft * ft * ft * f.x1;
        const py = u * u * u * f.y0 + 3 * u * u * ft * f.cy + 3 * u * ft * ft * f.y1 + ft * ft * ft * f.y1;

        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = f.color;
        ctx.shadowColor = f.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    },
    [width, height]
  );

  // Main render loop
  const renderFrame = useCallback(
    (timestamp: number) => {
      if (!ctx || !graphEngineRef.current) {
        animationFrameRef.current = requestAnimationFrame(renderFrame);
        return;
      }

      // Clear canvas
      drawBackground(ctx, timestamp);

      if (mode === 'network') {
        // Draw animated fibers
        drawFibers(ctx, timestamp);

        // Draw edges
        graphEngineRef.current.edges.forEach((edge) => {
          graphEngineRef.current!.drawEdge(ctx, edge.source, edge.target);
        });

        // Update and draw particles
        const particleSystem = particleSystemRef.current;
        particleSystem.update();
        particleSystem.draw(ctx);

        // Draw nodes
        graphEngineRef.current.nodes.forEach((node) => {
          graphEngineRef.current!.drawNode(ctx, node);
        });

        // Draw phase labels
        const phaseXPositions = [30, 210, 390, 570, 750, 930, 1110, 1290];
        const phaseNames = ['CORE', 'INTERFACE', 'DETECT', 'DOWNLOAD', 'AI BRAIN', 'DUBBING', 'ADVANCED', 'OUTPUT'];

        phaseNames.forEach((name, idx) => {
          const px = phaseXPositions[idx] * (Math.min(width / 1480, height / 750));
          const py = graphEngineRef.current!.offsetY() - 20;

          ctx.font = "bold 9px 'Orbitron', monospace";
          ctx.textAlign = 'center';
          ctx.fillStyle = hexToRgba('#00e5ff', 0.7);
          ctx.fillText(name, px, py);

          ctx.beginPath();
          ctx.moveTo(px, py + 6);
          ctx.lineTo(px, graphEngineRef.current!.offsetY() - 5);
          ctx.strokeStyle = hexToRgba('#00e5ff', 0.25);
          ctx.lineWidth = 1.5;
          ctx.stroke();
        });
      } else if (mode === 'linear') {
        // Vertical linear network visualization
        drawLinearNetwork(ctx, timestamp);
      } else if (mode === 'orbital') {
        // Orbital/globe visualization
        drawOrbitalNetwork(ctx, timestamp);
      } else if (mode === 'map') {
        drawFibers(ctx, timestamp);
        ctx.font = "bold 24px 'Orbitron', monospace";
        ctx.textAlign = 'center';
        ctx.fillStyle = hexToRgba('#7b2fff', 0.15);
        ctx.fillText('GLOBAL MAP', width / 2, height / 2);
      } else if (mode === 'media') {
        drawFibers(ctx, timestamp);
        ctx.font = "bold 24px 'Orbitron', monospace";
        ctx.textAlign = 'center';
        ctx.fillStyle = hexToRgba('#c084fc', 0.15);
        ctx.fillText('ASSET VAULT', width / 2, height / 2);
      }

      animationFrameRef.current = requestAnimationFrame(renderFrame);
    },
    [ctx, mode, width, height, drawBackground, drawFibers, drawLinearNetwork, drawOrbitalNetwork]
  );

  // Start animation loop
  useEffect(() => {
    if (ctx) {
      animationFrameRef.current = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [ctx, renderFrame]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: 'block',
        backgroundColor: '#00020e',
        borderRadius: '8px',
      }}
    />
  );
});

CanvasProcessVisualizer.displayName = 'CanvasProcessVisualizer';

export default CanvasProcessVisualizer;
