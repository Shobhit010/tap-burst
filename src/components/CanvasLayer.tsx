import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { ParticleSystem } from '../engine/ParticleSystem';
import { BurstMode } from '../types';

interface CanvasLayerProps {
  mode: BurstMode;
}

export interface CanvasLayerHandle {
  triggerBurst: (x: number, y: number, color: string) => void;
}

const CanvasLayer = forwardRef<CanvasLayerHandle, CanvasLayerProps>(({ mode }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const systemRef = useRef<ParticleSystem | null>(null);

  useImperativeHandle(ref, () => ({
    triggerBurst: (x: number, y: number, color: string) => {
      if (systemRef.current) {
        systemRef.current.burst(x, y, color, mode, 120);
      }
    }
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    systemRef.current = new ParticleSystem(ctx);

    let animationFrame: number;
    const render = () => {
      // Clear with a slight trail effect
      ctx.fillStyle = 'rgba(5, 5, 5, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (systemRef.current) {
        systemRef.current.update();
        systemRef.current.draw();
      }

      animationFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      style={{ background: 'transparent' }}
    />
  );
});

export default CanvasLayer;
