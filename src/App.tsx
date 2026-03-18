import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import CanvasLayer, { CanvasLayerHandle } from './components/CanvasLayer';
import UIOverlay from './components/UIOverlay';
import { BurstMode, Target } from './types';

const COLORS = [
  '#FF3E00', // Svelte Orange
  '#40B3FF', // Sky Blue
  '#676778', // Slate
  '#FFD700', // Gold
  '#00FF41', // Matrix Green
  '#FF00FF', // Magenta
  '#FFFFFF', // White
];

export default function App() {
  const [mode, setMode] = useState<BurstMode>('explosive');
  const [burstCount, setBurstCount] = useState(0);
  const [targets, setTargets] = useState<Target[]>([]);
  const canvasRef = useRef<CanvasLayerHandle>(null);

  const spawnTarget = useCallback(() => {
    const id = Math.random().toString(36).substr(2, 9);
    const size = Math.random() * 60 + 40;
    const x = Math.random() * (window.innerWidth - size * 2) + size;
    const y = Math.random() * (window.innerHeight - size * 2) + size;
    const type = (['circle', 'square', 'blob'] as const)[Math.floor(Math.random() * 3)];
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];

    const newTarget: Target = { id, x, y, size, type, color };
    setTargets(prev => [...prev.slice(-15), newTarget]);
  }, []);

  useEffect(() => {
    // Initial spawn
    for (let i = 0; i < 5; i++) {
      spawnTarget();
    }

    const interval = setInterval(() => {
      if (targets.length < 10) {
        spawnTarget();
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [spawnTarget, targets.length]);

  const handleInteraction = (e: React.MouseEvent | React.TouchEvent, targetId?: string) => {
    let x, y;
    if ('touches' in e.nativeEvent) {
      x = e.nativeEvent.touches[0].clientX;
      y = e.nativeEvent.touches[0].clientY;
    } else {
      x = (e as React.MouseEvent).clientX;
      y = (e as React.MouseEvent).clientY;
    }

    const color = targetId 
      ? targets.find(t => t.id === targetId)?.color || COLORS[0]
      : COLORS[Math.floor(Math.random() * COLORS.length)];

    canvasRef.current?.triggerBurst(x, y, color);
    setBurstCount(prev => prev + 1);

    if (targetId) {
      setTargets(prev => prev.filter(t => t.id !== targetId));
      // Spawn a replacement after a delay
      setTimeout(spawnTarget, 500);
    }

    // Haptic feedback if available
    if ('vibrate' in navigator) {
      navigator.vibrate(10);
    }
  };

  const handleReset = () => {
    setBurstCount(0);
    setTargets([]);
    for (let i = 0; i < 5; i++) spawnTarget();
  };

  return (
    <div 
      className="fixed inset-0 bg-[#050505] overflow-hidden cursor-crosshair select-none"
      onMouseDown={(e) => e.target === e.currentTarget && handleInteraction(e)}
    >
      {/* Ambient Background Glow */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500 rounded-full blur-[120px]" />
      </div>

      <CanvasLayer ref={canvasRef} mode={mode} />
      
      <UIOverlay 
        mode={mode} 
        setMode={setMode} 
        burstCount={burstCount} 
        onReset={handleReset}
      />

      {/* Interactive Targets */}
      <AnimatePresence>
        {targets.map((target) => (
          <motion.div
            key={target.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              y: [0, -20, 0],
              x: [0, 10, 0],
            }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ 
              duration: 0.5,
              y: { duration: 4 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }
            }}
            style={{
              position: 'absolute',
              left: target.x - target.size / 2,
              top: target.y - target.size / 2,
              width: target.size,
              height: target.size,
              backgroundColor: target.color,
              borderRadius: target.type === 'circle' ? '50%' : target.type === 'blob' ? '40% 60% 70% 30% / 40% 50% 60% 70%' : '12px',
              boxShadow: `0 0 30px ${target.color}44`,
              border: '1px solid rgba(255,255,255,0.2)',
            }}
            className="cursor-pointer z-10 hover:brightness-125 transition-all active:scale-95"
            onMouseDown={(e) => {
              e.stopPropagation();
              handleInteraction(e, target.id);
            }}
          />
        ))}
      </AnimatePresence>

      {/* Global CSS for custom cursor and fonts */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=JetBrains+Mono:wght@500&display=swap');
        
        body {
          margin: 0;
          padding: 0;
          background: #050505;
          color: white;
          font-family: 'Inter', sans-serif;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }

        .cursor-crosshair {
          cursor: crosshair;
        }
      `}} />
    </div>
  );
}
