import { Color, type ColorRepresentation } from 'three';

export const clamp = (v: number, min: number, max: number): number => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const invLerp = (a: number, b: number, v: number): number => (b === a ? 0 : (v - a) / (b - a));
export const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp(invLerp(edge0, edge1, x), 0, 1);
  return t * t * (3 - 2 * t);
};
export const easeInOutCubic = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const mod = (n: number, m: number): number => ((n % m) + m) % m;

/** mulberry32：可复现的轻量随机数池 */
export function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randRange(rng: () => number, min: number, max: number): number {
  return min + (max - min) * rng();
}

export function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

export function formatTime(minutes: number): string {
  const wrapped = mod(Math.floor(minutes), 1440);
  const hh = Math.floor(wrapped / 60);
  const mm = wrapped % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function parseTimeInput(value: string | null): number | null {
  if (!value) return null;
  const m = value.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (m) {
    const h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    if (h >= 0 && h < 24 && min >= 0 && min < 60) return h * 60 + min;
    return null;
  }
  const n = Number(value);
  if (Number.isFinite(n)) return mod(n, 1440);
  return null;
}

/** 若 baseHex 为 sRGB，则另一颜色可能来自 THREE.Color（线性工作空间） */
export function mixColorHex(hex: string, other: ColorRepresentation, amount: number): string {
  const c = new Color(hex).lerp(new Color(other), clamp(amount, 0, 1));
  return `#${c.getHexString()}`;
}

export function weightedColor(palette: string[], weights: number[], t: number): string {
  const c = new Color(palette[0]);
  let total = 0;
  const acc = new Color(0, 0, 0);
  for (let i = 0; i < palette.length; i++) {
    const w = weights[i % weights.length] ?? 1;
    acc.add(new Color(palette[i]).multiplyScalar(w));
    total += w;
  }
  if (total > 0) c.copy(acc.multiplyScalar(1 / total));
  void t;
  return `#${c.getHexString()}`;
}
