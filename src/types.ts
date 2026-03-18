export type BurstMode = 'explosive' | 'wave' | 'spiral' | 'gravity' | 'swirl';

export interface ParticleConfig {
  count: number;
  speed: number;
  size: [number, number];
  colors: string[];
  gravity: number;
  friction: number;
  life: number;
}

export interface Target {
  id: string;
  x: number;
  y: number;
  size: number;
  type: 'circle' | 'square' | 'blob';
  color: string;
}
