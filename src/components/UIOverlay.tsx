import React from 'react';
import { motion } from 'motion/react';
import { Settings, RefreshCw, Zap, Layers, Wind, Target as TargetIcon } from 'lucide-react';
import { BurstMode } from '../types';

interface UIOverlayProps {
  mode: BurstMode;
  setMode: (mode: BurstMode) => void;
  burstCount: number;
  onReset: () => void;
}

const UIOverlay: React.FC<UIOverlayProps> = ({ mode, setMode, burstCount, onReset }) => {
  const modes: { id: BurstMode; icon: any; label: string }[] = [
    { id: 'explosive', icon: Zap, label: 'Explosive' },
    { id: 'wave', icon: Wind, label: 'Wave' },
    { id: 'spiral', icon: RefreshCw, label: 'Spiral' },
    { id: 'gravity', icon: Layers, label: 'Gravity' },
    { id: 'swirl', icon: TargetIcon, label: 'Swirl' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-20 flex flex-col justify-between p-8 font-sans">
      {/* Header */}
      <div className="flex justify-between items-start">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl pointer-events-auto"
        >
          <h1 className="text-2xl font-bold text-white tracking-tighter">TAP BURST</h1>
          <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Interactive Particle Playground</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col items-end gap-2"
        >
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full pointer-events-auto flex items-center gap-3">
            <span className="text-white/40 text-[10px] uppercase font-bold">Total Bursts</span>
            <span className="text-white font-mono text-xl">{burstCount.toLocaleString()}</span>
          </div>
          <button 
            onClick={onReset}
            className="bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 p-3 rounded-full pointer-events-auto transition-colors text-white/60 hover:text-white"
          >
            <RefreshCw size={18} />
          </button>
        </motion.div>
      </div>

      {/* Footer Controls */}
      <div className="flex justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/40 backdrop-blur-2xl border border-white/10 p-2 rounded-3xl pointer-events-auto flex gap-1"
        >
          {modes.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-2xl transition-all duration-300 ${
                mode === m.id 
                  ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <m.icon size={18} />
              <span className="text-sm font-medium hidden md:block">{m.label}</span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Hint */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 text-white/20 text-[10px] uppercase tracking-[0.3em] animate-pulse">
        Tap anywhere to release energy
      </div>
    </div>
  );
};

export default UIOverlay;
