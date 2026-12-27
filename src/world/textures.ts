import { HOUSE } from '../config';
import {
  CanvasTexture,
  ClampToEdgeWrapping,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  SRGBColorSpace,
  Texture,
  NoColorSpace,
} from 'three';
import { createRng, randRange } from '../utils/math';

export interface CanvasTextureOptions {
  srgb?: boolean;
  repeatX?: number;
  repeatY?: number;
  clamp?: boolean;
  anisotropy?: number;
  name?: string;
}

export function textureFromCanvas(canvas: HTMLCanvasElement, opts: CanvasTextureOptions = {}): CanvasTexture {
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = opts.srgb === false ? NoColorSpace : SRGBColorSpace;
  tex.wrapS = opts.clamp ? ClampToEdgeWrapping : RepeatWrapping;
  tex.wrapT = opts.clamp ? ClampToEdgeWrapping : RepeatWrapping;
  tex.magFilter = LinearFilter;
  tex.minFilter = LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = opts.anisotropy ?? 8;
  if (opts.repeatX || opts.repeatY) tex.repeat.set(opts.repeatX ?? 1, opts.repeatY ?? 1);
  if (opts.name) tex.name = opts.name;
  tex.needsUpdate = true;
  return tex;
}

export function cloneTexture(tex: Texture, repeatX: number, repeatY: number): Texture {
  const t = tex.clone();
  t.repeat.set(repeatX, repeatY);
  t.wrapS = RepeatWrapping;
  t.wrapT = RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

function makeCanvas(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('无法创建 2D Canvas 上下文');
  draw(ctx, w, h);
  return canvas;
}

function hexToRgba(hex: string, alpha: number): string {
  const c = hex.replace('#', '');
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** 中性偏暖的横向木纹，由实例颜色相乘得到不同木材色 */
export function makeWoodGrainTexture(): CanvasTexture {
  const canvas = makeCanvas(512, 256, (ctx, w, h) => {
    const rng = createRng(9317);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#e7d8c4');
    g.addColorStop(0.45, '#dccbb4');
    g.addColorStop(1, '#eadbc8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // 长条木纹
    for (let i = 0; i < 95; i++) {
      const y = rng() * h;
      const amp = randRange(rng, 1.5, 7);
      const freq = randRange(rng, 0.004, 0.012);
      const phase = rng() * Math.PI * 2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const yy = y + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.7 + phase) * amp * 0.25;
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.strokeStyle = rng() > 0.45 ? `rgba(92,64,41,${randRange(rng, 0.07, 0.24)})` : `rgba(255,246,230,${randRange(rng, 0.06, 0.17)})`;
      ctx.lineWidth = randRange(rng, 0.5, 2.2);
      ctx.stroke();
    }
    // 木结
    for (let i = 0; i < 4; i++) {
      const x = randRange(rng, 40, w - 40);
      const y = randRange(rng, 30, h - 30);
      for (let k = 0; k < 5; k++) {
        ctx.strokeStyle = `rgba(75,48,28,${0.12 - k * 0.018})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(x, y, 4 + k * 3.4, 2 + k * 1.7, randRange(rng, -0.3, 0.3), 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    // 轻微细孔与褪色斑
    for (let i = 0; i < 240; i++) {
      const x = rng() * w;
      const y = rng() * h;
      ctx.fillStyle = rng() > 0.5 ? 'rgba(60,40,24,0.08)' : 'rgba(255,248,235,0.12)';
      ctx.fillRect(x, y, randRange(rng, 1, 6), randRange(rng, 0.5, 1.5));
    }
    for (let i = 0; i < 8; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const rg = ctx.createRadialGradient(x, y, 0, x, y, randRange(rng, 30, 80));
      rg.addColorStop(0, 'rgba(255,250,240,0.10)');
      rg.addColorStop(1, 'rgba(255,250,240,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - 90, y - 90, 180, 180);
    }
  });
  return textureFromCanvas(canvas, { name: 'wood-grain' });
}

/** 中性抹灰/灰泥：白墙与山墙通过材质颜色染色 */
export function makePlasterTexture(): CanvasTexture {
  const canvas = makeCanvas(512, 512, (ctx, w, h) => {
    const rng = createRng(4211);
    ctx.fillStyle = '#e9e4dc';
    ctx.fillRect(0, 0, w, h);
    // 大块云状色差
    for (let i = 0; i < 36; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 30, 130);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      const dark = rng() > 0.5;
      rg.addColorStop(0, dark ? 'rgba(108,92,72,0.08)' : 'rgba(255,252,245,0.12)');
      rg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // 细腻砂粒
    for (let i = 0; i < 4200; i++) {
      ctx.fillStyle = rng() > 0.5 ? `rgba(70,58,44,${randRange(rng, 0.02, 0.08)})` : `rgba(255,250,240,${randRange(rng, 0.03, 0.1)})`;
      const s = randRange(rng, 0.6, 2.2);
      ctx.fillRect(rng() * w, rng() * h, s, s);
    }
    // 雨痕与底部返潮
    const bottom = ctx.createLinearGradient(0, h * 0.62, 0, h);
    bottom.addColorStop(0, 'rgba(72,62,48,0)');
    bottom.addColorStop(1, 'rgba(72,62,48,0.14)');
    ctx.fillStyle = bottom;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) {
      const x = rng() * w;
      const len = randRange(rng, 30, 130);
      const lg = ctx.createLinearGradient(0, 0, 0, len);
      lg.addColorStop(0, 'rgba(80,68,52,0.10)');
      lg.addColorStop(1, 'rgba(80,68,52,0)');
      ctx.fillStyle = lg;
      ctx.fillRect(x, 0, randRange(rng, 1, 4), len);
    }
    // 极细裂纹
    for (let i = 0; i < 3; i++) {
      let x = rng() * w;
      let y = rng() * h;
      ctx.strokeStyle = 'rgba(88,76,60,0.14)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 6; k++) {
        x += randRange(rng, -16, 20);
        y += randRange(rng, 8, 28);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  });
  return textureFromCanvas(canvas, { name: 'plaster' });
}

/** 浅绿色马赛克釉面砖，一张贴图覆盖约 0.8m × 0.8m 的 8×8 小砖 */
export function makeMosaicTileTexture(): CanvasTexture {
  const canvas = makeCanvas(512, 512, (ctx, w, h) => {
    const rng = createRng(8142);
    const n = 8;
    const cell = w / n;
    const grout = 3.4;
    ctx.fillStyle = '#dfe7df';
    ctx.fillRect(0, 0, w, h);
    const palette = ['#9cc5b3', '#a6cdbb', '#93bda9', '#add5c1', '#9bc3b0', '#a1c9b6', '#b1d6c5', '#97c0ad'];
    for (let row = 0; row < n; row++) {
      for (let col = 0; col < n; col++) {
        const x = col * cell + grout / 2;
        const y = row * cell + grout / 2;
        const s = cell - grout;
        const base = palette[Math.floor(rng() * palette.length)];
        ctx.fillStyle = base;
        ctx.fillRect(x, y, s, s);
        // 釉面高光
        const hl = ctx.createLinearGradient(x, y, x + s, y + s);
        hl.addColorStop(0, 'rgba(255,255,255,0.34)');
        hl.addColorStop(0.42, 'rgba(255,255,255,0.03)');
        hl.addColorStop(1, 'rgba(30,60,50,0.12)');
        ctx.fillStyle = hl;
        ctx.fillRect(x, y, s, s);
        // 每块砖的轻微色差与针孔
        ctx.fillStyle = rng() > 0.5 ? `rgba(255,255,255,${randRange(rng, 0.02, 0.08)})` : `rgba(40,80,64,${randRange(rng, 0.02, 0.08)})`;
        ctx.fillRect(x + rng() * s * 0.5, y + rng() * s * 0.5, s * randRange(rng, 0.2, 0.5), s * 0.25);
        if (rng() > 0.82) {
          ctx.fillStyle = 'rgba(50,80,70,0.3)';
          ctx.beginPath();
          ctx.arc(x + rng() * s, y + rng() * s, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    // 砖缝内的积灰
    for (let i = 0; i < 20; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const rg = ctx.createRadialGradient(x, y, 0, x, y, randRange(rng, 15, 40));
      rg.addColorStop(0, 'rgba(95,112,95,0.10)');
      rg.addColorStop(1, 'rgba(95,112,95,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - 40, y - 40, 80, 80);
    }
  });
  return textureFromCanvas(canvas, { name: 'mosaic-tile' });
}

/** 深蓝灰立边金属屋面，带纵向拉丝、氧化和少量锈斑 */
export function makeRoofMetalTexture(): CanvasTexture {
  const canvas = makeCanvas(2048, 1024, (ctx, w, h) => {
    const rng = createRng(1907);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#4a556a');
    g.addColorStop(0.5, '#3e4859');
    g.addColorStop(1, '#465167');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // 沿坡向的拉丝（V 方向）
    for (let i = 0; i < 520; i++) {
      const x = rng() * w;
      const light = rng() > 0.45;
      const grd = ctx.createLinearGradient(x, 0, x + randRange(rng, -8, 8), h);
      grd.addColorStop(0, light ? 'rgba(175,190,215,0.0)' : 'rgba(10,16,28,0.0)');
      grd.addColorStop(0.35, light ? `rgba(175,190,215,${randRange(rng, 0.04, 0.12)})` : `rgba(10,16,28,${randRange(rng, 0.06, 0.16)})`);
      grd.addColorStop(1, light ? 'rgba(175,190,215,0.0)' : 'rgba(10,16,28,0.0)');
      ctx.strokeStyle = grd;
      ctx.lineWidth = randRange(rng, 1, 8);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    // 氧化斑与雨渍
    for (let i = 0; i < 26; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 18, 70);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rng() > 0.35 ? 'rgba(124,92,72,0.09)' : 'rgba(190,205,225,0.07)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 12; i++) {
      const x = rng() * w;
      const y = rng() * h;
      ctx.fillStyle = `rgba(160,110,70,${randRange(rng, 0.04, 0.12)})`;
      ctx.beginPath();
      ctx.ellipse(x, y, randRange(rng, 2, 6), randRange(rng, 4, 16), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // 细小划痕
    for (let i = 0; i < 35; i++) {
      ctx.strokeStyle = `rgba(210,220,235,${randRange(rng, 0.04, 0.1)})`;
      ctx.lineWidth = 0.7;
      const x = rng() * w;
      const y = rng() * h;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + randRange(rng, -4, 4), y + randRange(rng, 12, 60));
      ctx.stroke();
    }
  });
  return textureFromCanvas(canvas, { name: 'roof-metal', clamp: true });
}

export function makeAsphaltTexture(): CanvasTexture {
  const canvas = makeCanvas(512, 512, (ctx, w, h) => {
    const rng = createRng(2701);
    ctx.fillStyle = '#3c3f45';
    ctx.fillRect(0, 0, w, h);
    // 大块修补和色差
    for (let i = 0; i < 22; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 30, 120);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rng() > 0.5 ? 'rgba(92,95,102,0.16)' : 'rgba(18,20,25,0.18)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // 骨料颗粒
    for (let i = 0; i < 9000; i++) {
      const bright = rng() > 0.52;
      ctx.fillStyle = bright ? `rgba(168,170,175,${randRange(rng, 0.08, 0.36)})` : `rgba(12,14,18,${randRange(rng, 0.10, 0.42)})`;
      const s = randRange(rng, 0.7, 2.6);
      ctx.fillRect(rng() * w, rng() * h, s, s);
    }
    // 裂缝
    for (let i = 0; i < 4; i++) {
      let x = rng() * w;
      let y = rng() * h;
      ctx.strokeStyle = 'rgba(12,13,16,0.55)';
      ctx.lineWidth = randRange(rng, 0.8, 1.7);
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 12; k++) {
        x += randRange(rng, -22, 26);
        y += randRange(rng, -18, 20);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // 细长修补线
    ctx.strokeStyle = 'rgba(24,26,30,0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.66);
    ctx.lineTo(w, h * 0.72);
    ctx.stroke();
  });
  return textureFromCanvas(canvas, { name: 'asphalt' });
}

/** 混凝土板块贴图：一张覆盖 2×2 块板 */
export function makeConcreteTexture(): CanvasTexture {
  const canvas = makeCanvas(512, 512, (ctx, w, h) => {
    const rng = createRng(5510);
    ctx.fillStyle = '#b8b6ae';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 38; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 25, 95);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rng() > 0.45 ? 'rgba(120,116,106,0.14)' : 'rgba(236,234,226,0.2)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 6000; i++) {
      ctx.fillStyle = rng() > 0.5 ? `rgba(70,68,62,${randRange(rng, 0.04, 0.14)})` : `rgba(255,255,248,${randRange(rng, 0.04, 0.12)})`;
      const s = randRange(rng, 0.6, 2.2);
      ctx.fillRect(rng() * w, rng() * h, s, s);
    }
    // 2×2 接缝
    for (let k = 0; k < 2; k++) {
      const p = (k + 0.5) * (w / 2) + randRange(rng, -2, 2);
      const grad = ctx.createLinearGradient(p - 5, 0, p + 5, 0);
      grad.addColorStop(0, 'rgba(60,56,48,0)');
      grad.addColorStop(0.5, 'rgba(60,56,48,0.55)');
      grad.addColorStop(1, 'rgba(60,56,48,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(p - 5, 0, 10, h);
      ctx.fillStyle = 'rgba(235,232,222,0.35)';
      ctx.fillRect(p + 5, 0, 3, h);
      const py = (k + 0.5) * (h / 2) + randRange(rng, -2, 2);
      const gradY = ctx.createLinearGradient(0, py - 5, 0, py + 5);
      gradY.addColorStop(0, 'rgba(60,56,48,0)');
      gradY.addColorStop(0.5, 'rgba(60,56,48,0.55)');
      gradY.addColorStop(1, 'rgba(60,56,48,0)');
      ctx.fillStyle = gradY;
      ctx.fillRect(0, py - 5, w, 10);
      ctx.fillStyle = 'rgba(235,232,222,0.35)';
      ctx.fillRect(0, py + 5, w, 3);
    }
    // 污渍、苔痕
    for (let i = 0; i < 7; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 12, 34);
      ctx.fillStyle = rng() > 0.4 ? 'rgba(99,102,78,0.16)' : 'rgba(70,62,52,0.12)';
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * randRange(rng, 0.3, 0.8), rng() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 2; i++) {
      let x = rng() * w;
      let y = rng() * h;
      ctx.strokeStyle = 'rgba(55,52,46,0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 8; k++) {
        x += randRange(rng, -16, 18);
        y += randRange(rng, 6, 20);
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  });
  return textureFromCanvas(canvas, { name: 'concrete' });
}

export function makeSoilTexture(): CanvasTexture {
  const canvas = makeCanvas(512, 512, (ctx, w, h) => {
    const rng = createRng(7781);
    ctx.fillStyle = '#5e4d3b';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 48; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 18, 90);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rng() > 0.5 ? 'rgba(102,88,60,0.28)' : 'rgba(43,36,27,0.3)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 3800; i++) {
      const bright = rng() > 0.55;
      ctx.fillStyle = bright ? `rgba(160,140,106,${randRange(rng, 0.1, 0.35)})` : `rgba(28,22,16,${randRange(rng, 0.12, 0.4)})`;
      const s = randRange(rng, 1, 4);
      ctx.fillRect(rng() * w, rng() * h, s, s);
    }
    // 小石子和苔藓
    for (let i = 0; i < 55; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 2, 7);
      ctx.fillStyle = rng() > 0.3 ? `rgba(140,132,118,${randRange(rng, 0.3, 0.65)})` : 'rgba(96,112,62,0.5)';
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * randRange(rng, 0.4, 0.8), rng() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  return textureFromCanvas(canvas, { name: 'soil' });
}

export function makeBambooTexture(): CanvasTexture {
  const canvas = makeCanvas(256, 512, (ctx, w, h) => {
    const rng = createRng(3302);
    ctx.fillStyle = '#c9a25d';
    ctx.fillRect(0, 0, w, h);
    const slats = 32;
    const sh = h / slats;
    for (let i = 0; i < slats; i++) {
      const y = i * sh;
      const grad = ctx.createLinearGradient(0, y, 0, y + sh);
      const light = randRange(rng, 0.82, 1.05);
      grad.addColorStop(0, `rgba(${Math.round(228 * light)},${Math.round(190 * light)},${Math.round(118 * light)},1)`);
      grad.addColorStop(0.7, `rgba(${Math.round(202 * light)},${Math.round(160 * light)},${Math.round(90 * light)},1)`);
      grad.addColorStop(0.86, 'rgba(84,60,32,0.85)');
      grad.addColorStop(1, 'rgba(196,152,84,1)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, y, w, sh);
      // 竖向竹丝暗线
      for (let k = 0; k < 5; k++) {
        ctx.fillStyle = `rgba(85,58,28,${randRange(rng, 0.05, 0.16)})`;
        ctx.fillRect(rng() * w, y, randRange(rng, 0.6, 2), sh * 0.8);
      }
    }
    // 两侧布边
    ctx.fillStyle = 'rgba(92,62,34,0.55)';
    ctx.fillRect(0, 0, 8, h);
    ctx.fillRect(w - 8, 0, 8, h);
    // 日晒水渍
    for (let i = 0; i < 18; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 12, 45);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rng() > 0.5 ? 'rgba(76,50,26,0.14)' : 'rgba(255,236,190,0.15)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'bamboo-blind' });
}

/** 二楼窗帘/障子纸的暖光底图 */
export function makeCurtainTexture(): CanvasTexture {
  const canvas = makeCanvas(256, 512, (ctx, w, h) => {
    const rng = createRng(6104);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f3dfbd');
    g.addColorStop(0.55, '#f1d5a6');
    g.addColorStop(1, '#e8c58e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // 垂直褶皱
    for (let i = 0; i < 18; i++) {
      const x = (i / 18) * w + randRange(rng, -4, 4);
      const foldW = randRange(rng, 6, 18);
      const grd = ctx.createLinearGradient(x - foldW, 0, x + foldW, 0);
      grd.addColorStop(0, 'rgba(112,76,40,0)');
      grd.addColorStop(0.5, i % 2 === 0 ? 'rgba(112,76,40,0.20)' : 'rgba(255,247,224,0.27)');
      grd.addColorStop(1, 'rgba(112,76,40,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(x - foldW, 0, foldW * 2, h);
    }
    // 中间横向木格
    ctx.fillStyle = 'rgba(104,70,38,0.55)';
    ctx.fillRect(0, h * 0.5 - 5, w, 10);
    ctx.fillRect(w * 0.5 - 4, 0, 8, h);
    // 底部蕾丝暗纹
    for (let i = 0; i < 13; i++) {
      ctx.strokeStyle = 'rgba(113,75,38,0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc((i / 12) * w, h * 0.88, 15, Math.PI, 0);
      ctx.stroke();
    }
    // 旧纸斑点
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = `rgba(104,74,40,${randRange(rng, 0.02, 0.08)})`;
      ctx.fillRect(rng() * w, rng() * h, randRange(rng, 1, 4), randRange(rng, 1, 3));
    }
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'shoji-curtain' });
}

/** 磨砂玻璃侧窗底图：灰蓝底，夜晚由自发光染暖 */
export function makeFrostedTexture(): CanvasTexture {
  const canvas = makeCanvas(256, 256, (ctx, w, h) => {
    const rng = createRng(9042);
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#d7d6cc');
    g.addColorStop(0.48, '#c5c8c3');
    g.addColorStop(1, '#d9d4c3');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 14, 60);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rng() > 0.5 ? 'rgba(255,255,255,0.20)' : 'rgba(82,92,96,0.13)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // 磨砂颗粒与竖向水汽
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = rng() > 0.5 ? `rgba(255,255,255,${randRange(rng, 0.03, 0.12)})` : `rgba(60,70,80,${randRange(rng, 0.02, 0.06)})`;
      ctx.fillRect(rng() * w, rng() * h, 1.4, 1.4);
    }
    for (let i = 0; i < 8; i++) {
      const x = rng() * w;
      const grd = ctx.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, 'rgba(255,255,255,0.0)');
      grd.addColorStop(0.5, 'rgba(255,255,255,0.08)');
      grd.addColorStop(1, 'rgba(255,255,255,0.0)');
      ctx.fillStyle = grd;
      ctx.fillRect(x, 0, randRange(rng, 2, 7), h);
    }
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'frosted-glass' });
}

/** 白色叶片卡片（实例颜色染成四季叶色），带透明通道 */
export function makeLeafCardTexture(): CanvasTexture {
  const canvas = makeCanvas(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.rotate(-0.55);
    // 叶片轮廓
    ctx.beginPath();
    ctx.moveTo(0, -52);
    ctx.bezierCurveTo(34, -32, 34, 20, 0, 52);
    ctx.bezierCurveTo(-34, 20, -34, -32, 0, -52);
    ctx.closePath();
    const g = ctx.createLinearGradient(-30, -50, 30, 50);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.55, '#f1f1f1');
    g.addColorStop(1, '#d4d4d4');
    ctx.fillStyle = g;
    ctx.fill();
    // 叶脉
    ctx.strokeStyle = 'rgba(105,105,105,0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -48);
    ctx.lineTo(0, 50);
    ctx.stroke();
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const y = -30 + i * 16;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(20, y - 14);
      ctx.moveTo(0, y);
      ctx.lineTo(-20, y - 14);
      ctx.stroke();
    }
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'leaf-card' });
}

/** 白色五瓣花卡片，用于春季樱花花冠（实例颜色染成粉白） */
export function makeBlossomCardTexture(): CanvasTexture {
  const canvas = makeCanvas(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i / 5) * Math.PI * 2 + 0.25);
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 46);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.7, '#f7f7f7');
      g.addColorStop(1, '#dedede');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.bezierCurveTo(24, -16, 32, -44, 12, -50);
      ctx.bezierCurveTo(4, -53, -4, -53, -12, -50);
      ctx.bezierCurveTo(-32, -44, -24, -16, 0, -6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#d8c26a';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      ctx.strokeStyle = 'rgba(170,140,60,0.7)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos((i / 8) * Math.PI * 2) * 13, Math.sin((i / 8) * Math.PI * 2) * 13);
      ctx.stroke();
    }
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'blossom-card' });
}

/** 单独花瓣（地面落花），透明通道 */
export function makePetalCardTexture(): CanvasTexture {
  const canvas = makeCanvas(64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.rotate(0.5);
    const g = ctx.createLinearGradient(0, -24, 0, 24);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(1, '#e4e4e4');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -23);
    ctx.bezierCurveTo(18, -17, 20, 12, 0, 24);
    ctx.bezierCurveTo(-20, 12, -18, -17, 0, -23);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,140,140,0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(0, 16);
    ctx.stroke();
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'petal-card' });
}

/** 夏季落叶/秋叶形状：五裂枫叶剪影，白色可染色 */
export function makeMapleLeafCardTexture(): CanvasTexture {
  const canvas = makeCanvas(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2 + 2);
    const g = ctx.createLinearGradient(0, -52, 0, 52);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(1, '#cfcfcf');
    ctx.fillStyle = g;
    const pts: [number, number][] = [
      [0, -55],
      [10, -31],
      [28, -39],
      [23, -20],
      [52, -20],
      [29, -2],
      [38, 20],
      [14, 11],
      [7, 31],
      [0, 42],
      [-7, 31],
      [-14, 11],
      [-38, 20],
      [-29, -2],
      [-52, -20],
      [-23, -20],
      [-28, -39],
      [-10, -31],
    ];
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(96,80,60,0.5)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, -48);
    ctx.lineTo(0, 38);
    ctx.moveTo(0, -10);
    ctx.lineTo(28, -28);
    ctx.moveTo(0, -10);
    ctx.lineTo(-28, -28);
    ctx.moveTo(0, 6);
    ctx.lineTo(30, 10);
    ctx.moveTo(0, 6);
    ctx.lineTo(-30, 10);
    ctx.moveTo(0, 38);
    ctx.lineTo(0, 54);
    ctx.stroke();
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'maple-leaf-card' });
}

/** 粒子贴图 */
export function makeRainTexture(): Texture {
  const canvas = makeCanvas(32, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(0.22, 'rgba(225,238,255,0.25)');
    g.addColorStop(0.55, 'rgba(240,247,255,0.95)');
    g.addColorStop(0.86, 'rgba(225,238,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    // 极细的竖直雨丝
    ctx.fillRect(w / 2 - 0.75, 0, 1.5, h);
    ctx.fillStyle = g;
    ctx.fillRect(w / 2 - 1.6, h * 0.16, 0.8, h * 0.7);
  });
  const tex = textureFromCanvas(canvas, { clamp: true, name: 'rain-streak', srgb: false });
  tex.colorSpace = NoColorSpace;
  return tex;
}

export function makeSnowflakeTexture(): Texture {
  const canvas = makeCanvas(64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const rg = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    rg.addColorStop(0, 'rgba(255,255,255,1)');
    rg.addColorStop(0.45, 'rgba(255,255,255,0.85)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'snowflake', srgb: false });
}

export function makeGlowTexture(): CanvasTexture {
  const canvas = makeCanvas(128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const rg = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    rg.addColorStop(0, 'rgba(255,255,255,1)');
    rg.addColorStop(0.28, 'rgba(255,255,255,0.55)');
    rg.addColorStop(0.62, 'rgba(255,255,255,0.16)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'glow', srgb: false });
}

/** 湿地面上的纵向倒影光带 */
export function makeWetReflectionTexture(): CanvasTexture {
  const canvas = makeCanvas(128, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const rng = createRng(6123);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0.07)');
    g.addColorStop(0.2, 'rgba(255,255,255,0.58)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.34)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // 断续横向涟漪
    for (let i = 0; i < 34; i++) {
      const y = rng() * h;
      ctx.fillStyle = `rgba(0,0,0,${randRange(rng, 0.08, 0.36)})`;
      ctx.fillRect(0, y, w, randRange(rng, 1, 5));
    }
    // 左右柔边
    const mask = ctx.createLinearGradient(0, 0, w, 0);
    mask.addColorStop(0, 'rgba(0,0,0,1)');
    mask.addColorStop(0.3, 'rgba(0,0,0,0)');
    mask.addColorStop(0.7, 'rgba(0,0,0,0)');
    mask.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, w, h);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'wet-reflection', srgb: false });
}

/** 圆形底座下方的柔和接触阴影（径向渐变圆盘） */
export function makeContactShadowTexture(): CanvasTexture {
  const canvas = makeCanvas(1024, 1024, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // 外层柔光晕
    const outer = ctx.createRadialGradient(w / 2, h / 2, w * 0.22, w / 2, h / 2, w * 0.5);
    outer.addColorStop(0, 'rgba(0,0,0,0.5)');
    outer.addColorStop(0.55, 'rgba(0,0,0,0.34)');
    outer.addColorStop(0.82, 'rgba(0,0,0,0.12)');
    outer.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = outer;
    ctx.fillRect(0, 0, w, h);
    // 圆心再压暗一点，模拟底座对环境的遮蔽
    const inner = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.31);
    inner.addColorStop(0, 'rgba(0,0,0,0.26)');
    inner.addColorStop(0.8, 'rgba(0,0,0,0.22)');
    inner.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = inner;
    ctx.fillRect(0, 0, w, h);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'contact-shadow' });
}

export interface SnowHole {
  /** 归一化画布坐标：u 从左到右，v 从上到下 */
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  softness?: number;
}

export interface SnowClipEllipse {
  /** 画布像素坐标中的裁切椭圆（用于把矩形雪面裁成圆形地面） */
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

/** 白色积雪贴图，可带清扫/踩踏空洞与圆形裁切；用于朝上外露的平面 */
export function makeSnowCoverTexture(
  width: number,
  height: number,
  seed: number,
  holes: SnowHole[] = [],
  ragged = 0.035,
  clipEllipse?: SnowClipEllipse,
): CanvasTexture {
  const canvas = makeCanvas(width, height, (ctx, w, h) => {
    const rng = createRng(seed);
    ctx.clearRect(0, 0, w, h);
    // 不规则边缘：先画带随机缺口的雪层（完全不透明，避免下方屋面板/砖缝透出造成“没盖住”的灰斑）
    ctx.fillStyle = 'rgba(244,248,255,1)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill('evenodd');
    // 边缘侵蚀（ragged = 0 时保持完整直边，用于需要完全覆盖的屋顶雪毯）
    if (ragged > 1e-6) {
      ctx.globalCompositeOperation = 'destination-out';
      for (let i = 0; i < 42; i++) {
        const edge = Math.floor(rng() * 4);
        const px = edge < 2 ? rng() * w : edge === 2 ? 0 : w;
        const py = edge < 2 ? (edge === 0 ? 0 : h) : rng() * h;
        const r = randRange(rng, 12, 80) * ragged / 0.035;
        const rg = ctx.createRadialGradient(px, py, 0, px, py, r);
        rg.addColorStop(0, 'rgba(0,0,0,0.75)');
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rg;
        ctx.fillRect(px - r, py - r, r * 2, r * 2);
      }
    }
    // 清扫/踩踏痕迹
    holes.forEach((hole) => {
      const x = hole.u0 * w;
      const y = hole.v0 * h;
      const hw = (hole.u1 - hole.u0) * w;
      const hh = (hole.v1 - hole.v0) * h;
      const soft = (hole.softness ?? 0.35) * Math.min(hw, hh);
      ctx.save();
      ctx.filter = `blur(${Math.max(1, soft * 0.35)}px)`;
      ctx.fillStyle = 'rgba(0,0,0,0.95)';
      ctx.beginPath();
      const r = Math.min(hw, hh) * 0.32;
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + hw, y, x + hw, y + hh, r);
      ctx.arcTo(x + hw, y + hh, x, y + hh, r);
      ctx.arcTo(x, y + hh, x, y, r);
      ctx.arcTo(x, y, x + hw, y, r);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
    ctx.globalCompositeOperation = 'source-over';
    // 表面蓝白起伏
    for (let i = 0; i < 60; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 20, 110);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rng() > 0.5 ? 'rgba(255,255,255,0.24)' : 'rgba(185,205,235,0.22)');
      rg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 1400; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const a = randRange(rng, 0.06, 0.22);
      ctx.fillStyle = rng() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(150,175,215,${a})`;
      const s = randRange(rng, 1, 3);
      ctx.fillRect(x, y, s, s);
    }
    if (clipEllipse) {
      // 最后一步再裁切，确保所有噪点与雪层都只出现在圆形地面范围内
      ctx.globalCompositeOperation = 'destination-in';
      ctx.beginPath();
      ctx.ellipse(clipEllipse.cx, clipEllipse.cy, clipEllipse.rx, clipEllipse.ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,1)';
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
  });
  return textureFromCanvas(canvas, { clamp: true, name: `snow-cover-${seed}` });
}

/** 柔和径向阴影/亮度渐变，用于屋檐下的暗部贴片 */
export function makeSoftGradientTexture(color = '0,0,0'): CanvasTexture {
  const canvas = makeCanvas(128, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, `rgba(${color},0.55)`);
    g.addColorStop(0.45, `rgba(${color},0.2)`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'soft-gradient', srgb: false });
}

export { hexToRgba };

/** 2.4 米见方的石灰岩铺面，留出倒角和灰浆缝。 */
export function makePavers(): CanvasTexture {
  const rng = createRng(905);
  const canvas = makeCanvas(1024, 1024, (ctx,w,h) => {
    ctx.fillStyle = '#897f70';
    ctx.fillRect(0,0,w,h);
    for (let x=0;x<w;x+=256) for (let y=0;y<h;y+=256) {
      const shade = 211 + Math.floor(rng()*17);
      ctx.fillStyle = '#f6efda';
      ctx.fillRect(x+2,y+2,252,252);
      ctx.fillStyle = '#afa594';
      ctx.fillRect(x+5,y+5,249,249);
      ctx.fillStyle = 'rgb('+shade+','+(shade-6)+','+(shade-18)+')';
      ctx.fillRect(x+5,y+5,246,246);
      for(let i=0;i<90;i++) {
        const u=x+8+rng()*240, v=y+8+rng()*240, r=3+rng()*42;
        const stain=ctx.createRadialGradient(u,v,0,u,v,r);
        stain.addColorStop(0,rng()<0.5?'#62493312':'#ffffff30');
        stain.addColorStop(1,'transparent');
        ctx.fillStyle=stain;
        ctx.fillRect(u-r,v-r,2*r,2*r);
      }
    }
    const pixels=ctx.getImageData(0,0,w,h);
    for(let i=0;i<pixels.data.length;i+=4) {
      const n=(rng()+rng()-1)*15-(rng()<0.009?38:0);
      for(let j=0;j<3;j++) pixels.data[i+j]+=n;
    }
    ctx.putImageData(pixels,0,0);
  });
  return textureFromCanvas(canvas,{name:'limestone'});
}

/** 横向杉木板，顶部叠缝遮蔽，底边日晒磨白。 */
export function makeSiding(): CanvasTexture {
  const rng=createRng(785);
  const canvas=makeCanvas(2048,128,(ctx,w,h)=>{
    const wash=ctx.createLinearGradient(0,0,0,h);
    wash.addColorStop(0,'#746456');
    wash.addColorStop(0.19,'#c5b9ab');
    wash.addColorStop(0.82,'#e1d4c3');
    wash.addColorStop(0.97,'#fff3d8');
    wash.addColorStop(1,'#8e7f71');
    ctx.fillStyle=wash;
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<520;i++){
      const start=rng()*w, y=rng()*h;
      ctx.beginPath();
      const len=10+rng()*420;
      for(let t=0;t<len;t+=4) {
        const x=start+t;
        ctx.lineTo(x,y+2*Math.sin(x*0.021)+6*Math.sin(x*0.006+y*0.05)+rng());
      }
      ctx.lineWidth=0.4+rng()*2;
      ctx.strokeStyle=rng()<0.53?'#492b1c42':'#fff4d74a';
      ctx.stroke();
    }
    for(let i=0;i<6500;i++){
      ctx.fillStyle=rng()<0.5?'#58301e45':'#ffefcb68';
      ctx.fillRect(rng()*w,rng()*h,1+rng()*10,1+rng()*2);
    }
  });
  return textureFromCanvas(canvas,{name:'weathered-cedar'});
}

/** 地面环境遮蔽图，世界坐标 [-8,8]，每米 64 像素。 */
export function makeGroundAO(): CanvasTexture {
  const canvas = makeCanvas(1024,1024,(ctx,w,h) => {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,w,h);
    ctx.translate(w/2,h/2);
    const footprint = (x:number,z:number,width:number,depth:number,angle=0) => {
      ctx.save();
      ctx.translate(x*64,z*64);
      ctx.rotate(angle);
      for(const [blur,opacity] of [[15,0.42],[4,0.56]]) {
        ctx.filter = 'blur('+blur+'px)';
        ctx.fillStyle = 'rgba(0,0,0,'+opacity+')';
        ctx.fillRect(-width*32-2,-depth*32-2,width*64+4,depth*64+4);
      }
      ctx.restore();
    };
    footprint(0,0,7.52,8.31);
    footprint(-4.59,-1.98,1.92,1.94);
    footprint(-0.25,4.4,2.4,0.57);
    for(const {x,z,width,depth} of [HOUSE.freezer,HOUSE.bench]) footprint(x,z,width,depth);
    footprint(HOUSE.mailbox.x,HOUSE.mailbox.z,0.38,0.34);
    footprint(HOUSE.tree.x,HOUSE.tree.z,0.66,0.65);
    footprint(HOUSE.lampPole.x,HOUSE.lampPole.z,0.43,0.43);
    footprint(-1.95,-4.64,1.1,0.72);
    footprint(-0.55,-4.35,1.05,0.5);
    for(const x of [-3.02,2.95,2.42]) footprint(x,x===2.42?-4.8:-4.61,0.31,0.31);
    for(let i=0;i<3;i++) footprint(0.52+i*0.62,i===1?-4.655:-4.57,0.48,0.48);
    HOUSE.fence.posts.forEach(([x,z],i)=>{
      if(!i) return;
      const [ax,az] = HOUSE.fence.posts[i-1];
      footprint((x+ax)/2,(z+az)/2,Math.hypot(z-az,x-ax),0.13,Math.atan2(z-az,x-ax));
    });
  });
  const ao = textureFromCanvas(canvas,{srgb:false,clamp:true,name:'ground-occlusion'});
  ao.flipY=false;
  ao.channel=1;
  return ao;
}
