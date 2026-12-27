import { CanvasTexture } from 'three';
import { createRng, randRange } from '../utils/math';
import { jpFont } from './fonts';
import { textureFromCanvas } from './textures';

function canvasOf(w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('无法创建 CanvasTexture 绘制上下文');
  draw(ctx, w, h);
  return c;
}

function agedOverlay(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number, strength = 1): void {
  const rng = createRng(seed);
  // 水渍、晒褪和边角积灰
  for (let i = 0; i < 36; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const r = randRange(rng, w * 0.03, w * 0.16);
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, rng() > 0.35 ? `rgba(86,60,26,${0.10 * strength})` : `rgba(255,244,206,${0.12 * strength})`);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 16; i++) {
    const x = rng() * w;
    const y = rng() > 0.5 ? 0 : h;
    const len = randRange(rng, h * 0.1, h * 0.42);
    const dir = y === 0 ? 1 : -1;
    const lg = ctx.createLinearGradient(0, y, 0, y + dir * len);
    lg.addColorStop(0, `rgba(70,48,20,${0.20 * strength})`);
    lg.addColorStop(1, 'rgba(70,48,20,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(x, Math.min(y, y + dir * len), randRange(rng, 2, 10), len);
  }
  // 细颗粒
  ctx.save();
  for (let i = 0; i < w * h * 0.006; i++) {
    const a = randRange(rng, 0.02, 0.1) * strength;
    ctx.fillStyle = rng() > 0.5 ? `rgba(48,34,16,${a})` : `rgba(255,246,220,${a})`;
    const s = randRange(rng, 1, 3);
    ctx.fillRect(rng() * w, rng() * h, s, s);
  }
  ctx.restore();
  // 四边压暗
  const edge = ctx.createLinearGradient(0, 0, 0, h);
  edge.addColorStop(0, `rgba(55,35,12,${0.16 * strength})`);
  edge.addColorStop(0.12, 'rgba(55,35,12,0)');
  edge.addColorStop(0.87, 'rgba(55,35,12,0)');
  edge.addColorStop(1, `rgba(55,35,12,${0.2 * strength})`);
  ctx.fillStyle = edge;
  ctx.fillRect(0, 0, w, h);
}

/** 做旧黄色招牌：主文字「ナミヤ雑貨店」+ 红色圆圈「浪」+ 四组小字 */
export function createSignTexture(): CanvasTexture {
  const canvas = canvasOf(2048, 720, (ctx, w, h) => {
    // 黄色底，中心更亮，边缘略旧
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#dcab32');
    bg.addColorStop(0.45, '#e3b43a');
    bg.addColorStop(1, '#c89625');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 宽刷痕
    const rng = createRng(5512);
    for (let i = 0; i < 30; i++) {
      ctx.fillStyle = rng() > 0.5 ? 'rgba(255,226,130,0.035)' : 'rgba(105,70,20,0.035)';
      const y = rng() * h;
      ctx.fillRect(0, y, w, randRange(rng, 8, 38));
    }

    // 外框：深绿与旧金双线
    ctx.strokeStyle = '#2d4839';
    ctx.lineWidth = 22;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.strokeStyle = '#ead27a';
    ctx.lineWidth = 7;
    ctx.strokeRect(44, 44, w - 88, h - 88);
    ctx.strokeStyle = 'rgba(45,72,57,0.75)';
    ctx.lineWidth = 3;
    ctx.strokeRect(60, 60, w - 120, h - 120);

    // 顶部中央红色「浪」圆标
    const cx = w / 2;
    const cy = 146;
    ctx.fillStyle = 'rgba(243,222,164,0.72)';
    ctx.beginPath();
    ctx.arc(cx, cy, 82, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b23520';
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.arc(cx, cy, 82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ae2d1c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = jpFont(900, 122);
    ctx.fillText('浪', cx, cy + 7);

    // 小字分类
    ctx.fillStyle = '#261f15';
    ctx.font = jpFont(900, 72);
    ctx.textBaseline = 'middle';
    const small = [
      { text: '日用品', x: 288 },
      { text: '贈答品', x: 620 },
      { text: '文房具', x: 1428 },
      { text: '荒物', x: 1720 },
    ];
    for (const s of small) {
      // 用逐字绘制保证字距一致
      const chars = Array.from(s.text);
      const step = 74;
      const start = s.x - ((chars.length - 1) * step) / 2;
      chars.forEach((ch, i) => ctx.fillText(ch, start + i * step, 152));
    }
    // 小字上方极小的装饰横线
    ctx.strokeStyle = 'rgba(45,72,57,0.65)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(140, 202);
    ctx.lineTo(cx - 118, 202);
    ctx.moveTo(cx + 118, 202);
    ctx.lineTo(w - 140, 202);
    ctx.stroke();

    // 主文字：逐字居中，留出稳定字距
    const chars = ['ナ', 'ミ', 'ヤ', '雑', '貨', '店'];
    const step = 284;
    const startX = cx - ((chars.length - 1) * step) / 2;
    ctx.font = jpFont(900, 268);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // 轻微的深色投影/描边，让文字在夜里也清晰
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(65,42,12,0.42)';
    ctx.lineWidth = 7;
    chars.forEach((ch, i) => ctx.strokeText(ch, startX + i * step, 492));
    ctx.fillStyle = '#211a12';
    chars.forEach((ch, i) => ctx.fillText(ch, startX + i * step, 492));

    // 手绘感轻微的黄色磨损，叠在字与底上
    ctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 38; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 2, 10);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, `rgba(0,0,0,${randRange(rng, 0.12, 0.4)})`);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ctx.globalCompositeOperation = 'source-over';
    agedOverlay(ctx, w, h, 8123, 0.9);

    // 金属边框上的高光与污渍（贴图内）
    const topLight = ctx.createLinearGradient(0, 0, 0, 110);
    topLight.addColorStop(0, 'rgba(255,235,160,0.22)');
    topLight.addColorStop(1, 'rgba(255,235,160,0)');
    ctx.fillStyle = topLight;
    ctx.fillRect(0, 0, w, 110);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'sign-namiya' });
}

/** 左侧公告板：软木底 + 多张手写/印刷告知，使用日文字体 */
export function createBulletinTexture(): CanvasTexture {
  const canvas = canvasOf(1024, 768, (ctx, w, h) => {
    const rng = createRng(4402);
    // 软木板
    ctx.fillStyle = '#b78d5b';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) {
      ctx.fillStyle = rng() > 0.5 ? `rgba(80,52,26,${randRange(rng, 0.05, 0.22)})` : `rgba(240,208,158,${randRange(rng, 0.05, 0.2)})`;
      const s = randRange(rng, 1, 4);
      ctx.fillRect(rng() * w, rng() * h, s, s);
    }
    const cork = ctx.createLinearGradient(0, 0, 0, h);
    cork.addColorStop(0, 'rgba(70,42,18,0.2)');
    cork.addColorStop(0.2, 'rgba(70,42,18,0)');
    cork.addColorStop(0.8, 'rgba(70,42,18,0)');
    cork.addColorStop(1, 'rgba(70,42,18,0.26)');
    ctx.fillStyle = cork;
    ctx.fillRect(0, 0, w, h);

    const pin = (x: number, y: number, color = '#b23a2d') => {
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.beginPath();
      ctx.arc(x + 3, y + 5, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(x - 3, y - 3, 3, 0, Math.PI * 2);
      ctx.fill();
    };

    const paper = (x: number, y: number, pw: number, ph: number, rot: number, color: string, shadow = true) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      if (shadow) {
        ctx.fillStyle = 'rgba(40,24,8,0.28)';
        ctx.fillRect(-pw / 2 + 5, -ph / 2 + 7, pw, ph);
      }
      ctx.fillStyle = color;
      ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      // 纸边旧化
      const old = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2);
      old.addColorStop(0, 'rgba(120,90,40,0.08)');
      old.addColorStop(0.5, 'rgba(120,90,40,0)');
      old.addColorStop(1, 'rgba(95,64,24,0.18)');
      ctx.fillStyle = old;
      ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      ctx.restore();
    };

    // 最大的告示
    paper(340, 358, 420, 510, -0.032, '#f4ecd9');
    ctx.save();
    ctx.translate(340, 358);
    ctx.rotate(-0.032);
    ctx.fillStyle = '#382a1b';
    ctx.textAlign = 'center';
    ctx.font = jpFont(900, 66);
    ctx.fillText('お知らせ', 0, -158);
    ctx.fillStyle = '#a23422';
    ctx.fillRect(-168, -122, 336, 7);
    ctx.fillStyle = '#4a3a28';
    ctx.textAlign = 'left';
    ctx.font = jpFont(700, 28);
    const lines = [
      'いつも浪矢雑貨店を',
      'ご利用いただき、',
      'ありがとうございます。',
      '',
      '夜の相談は',
      'ポストの投函口へ。',
      '朝までに必ずお返事を。',
    ];
    lines.forEach((line, i) => ctx.fillText(line, -166, -70 + i * 48));
    // 落款
    ctx.fillStyle = '#b23520';
    ctx.beginPath();
    ctx.arc(120, 168, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7ead0';
    ctx.textAlign = 'center';
    ctx.font = jpFont(900, 58);
    ctx.fillText('浪', 120, 190);
    ctx.restore();
    pin(338, 116, '#a93527');

    // 左侧小纸条
    paper(760, 150, 260, 170, 0.045, '#e9e2c7');
    ctx.save();
    ctx.translate(760, 150);
    ctx.rotate(0.045);
    ctx.fillStyle = '#3a2b1c';
    ctx.textAlign = 'center';
    ctx.font = jpFont(900, 46);
    ctx.fillText('夏祭り', 0, -20);
    ctx.font = jpFont(700, 24);
    ctx.fillText('八月・神社境内', 0, 28);
    ctx.font = jpFont(700, 22);
    ctx.fillText('提灯と金魚すくい', 0, 60);
    ctx.restore();
    pin(760, 82, '#2f5a79');

    paper(752, 530, 258, 220, -0.06, '#efe4c9');
    ctx.save();
    ctx.translate(752, 530);
    ctx.rotate(-0.06);
    ctx.fillStyle = '#382a1b';
    ctx.textAlign = 'center';
    ctx.font = jpFont(900, 40);
    ctx.fillText('特売のお知らせ', 0, -66);
    ctx.font = jpFont(700, 24);
    ctx.fillText('石鹸　みそ　砂糖', 0, -14);
    ctx.fillText('荒物・文房具', 0, 24);
    ctx.fillText('各種取り揃えております', 0, 62);
    ctx.restore();
    pin(752, 432, '#b1892a');

    paper(110, 640, 160, 120, 0.07, '#e8d7ad');
    ctx.save();
    ctx.translate(110, 640);
    ctx.rotate(0.07);
    ctx.fillStyle = '#3c2d1e';
    ctx.textAlign = 'center';
    ctx.font = jpFont(700, 22);
    ctx.fillText('本日', 0, -20);
    ctx.font = jpFont(900, 34);
    ctx.fillText('営業中', 0, 18);
    ctx.restore();
    pin(110, 592, '#3a7a4a');

    paper(868, 700, 180, 100, 0.02, '#f3efe1');
    ctx.save();
    ctx.translate(868, 700);
    ctx.rotate(0.02);
    ctx.fillStyle = '#3d2e1f';
    ctx.textAlign = 'center';
    ctx.font = jpFont(700, 22);
    ctx.fillText('牛乳 あります', 0, 4);
    ctx.font = jpFont(700, 18);
    ctx.fillText('配達も承ります', 0, 32);
    ctx.restore();
    pin(868, 660, '#2f5a79');

    // 小广告条
    paper(98, 118, 150, 128, -0.05, '#efd9a5');
    ctx.save();
    ctx.translate(98, 118);
    ctx.rotate(-0.05);
    ctx.fillStyle = '#7d2a1e';
    ctx.textAlign = 'center';
    ctx.font = jpFont(900, 42);
    ctx.fillText('求人', 0, -4);
    ctx.fillStyle = '#3e2d1c';
    ctx.font = jpFont(700, 20);
    ctx.fillText('店番できます方', 0, 34);
    ctx.restore();
    pin(98, 68, '#b1892a');

    // 整体压暗四角
    const vg = ctx.createRadialGradient(w / 2, h / 2, w * 0.2, w / 2, h / 2, w * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(35,20,6,0.28)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'bulletin-board' });
}

/** 橱窗内的旧海报 */
export function createWindowPosterTexture(): CanvasTexture {
  const canvas = canvasOf(512, 384, (ctx, w, h) => {
    const rng = createRng(621);
    ctx.fillStyle = '#e9dcc0';
    ctx.fillRect(0, 0, w, h);
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#efe4cb');
    bg.addColorStop(1, '#dfcfae');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    // 画框内框线
    ctx.strokeStyle = '#7b5d3a';
    ctx.lineWidth = 10;
    ctx.strokeRect(22, 22, w - 44, h - 44);
    // 远山
    ctx.fillStyle = '#a7b6aa';
    ctx.beginPath();
    ctx.moveTo(40, 230);
    ctx.quadraticCurveTo(120, 130, 200, 210);
    ctx.quadraticCurveTo(270, 150, 350, 200);
    ctx.quadraticCurveTo(420, 160, 472, 220);
    ctx.lineTo(472, 300);
    ctx.lineTo(40, 300);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7e9484';
    ctx.beginPath();
    ctx.moveTo(40, 260);
    ctx.quadraticCurveTo(110, 205, 190, 250);
    ctx.quadraticCurveTo(280, 220, 360, 252);
    ctx.quadraticCurveTo(420, 230, 472, 258);
    ctx.lineTo(472, 316);
    ctx.lineTo(40, 316);
    ctx.closePath();
    ctx.fill();
    // 红日
    ctx.fillStyle = '#c64a30';
    ctx.beginPath();
    ctx.arc(360, 112, 42, 0, Math.PI * 2);
    ctx.fill();
    // 小店剪影
    ctx.fillStyle = '#493a2b';
    ctx.fillRect(152, 244, 132, 66);
    ctx.beginPath();
    ctx.moveTo(138, 246);
    ctx.lineTo(218, 202);
    ctx.lineTo(298, 246);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e7b83e';
    ctx.fillRect(176, 264, 84, 26);
    // 标题
    ctx.fillStyle = '#382a1b';
    ctx.textAlign = 'left';
    ctx.font = jpFont(900, 42);
    ctx.fillText('思い出の', 44, 96);
    ctx.fillText('雑貨店', 44, 144);
    // 落款
    ctx.fillStyle = '#b13322';
    ctx.beginPath();
    ctx.arc(430, 322, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7ead0';
    ctx.textAlign = 'center';
    ctx.font = jpFont(900, 34);
    ctx.fillText('浪', 430, 335);
    // 旧纸斑
    for (let i = 0; i < 800; i++) {
      ctx.fillStyle = rng() > 0.5 ? `rgba(90,60,25,${randRange(rng, 0.02, 0.08)})` : `rgba(255,246,222,${randRange(rng, 0.03, 0.1)})`;
      ctx.fillRect(rng() * w, rng() * h, randRange(rng, 1, 3), randRange(rng, 1, 3));
    }
    agedOverlay(ctx, w, h, 1204, 0.6);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'window-poster' });
}

/** 红箱上的竖排局名标牌 */
export function createMailboxPlateTexture(): CanvasTexture {
  const canvas = canvasOf(160, 420, (ctx, w, h) => {
    ctx.fillStyle = '#f0eadb';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#b23120';
    ctx.lineWidth = 8;
    ctx.strokeRect(9, 9, w - 18, h - 18);
    ctx.fillStyle = '#a92d1c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = jpFont(900, 80);
    const chars = ['郵', '便', '切', '手'];
    chars.forEach((ch, i) => ctx.fillText(ch, w / 2, 62 + i * 82));
    ctx.fillStyle = '#3d2a1c';
    ctx.font = jpFont(700, 24);
    ctx.fillText('はがき', w / 2, 384);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'mailbox-plate' });
}

/** 冰柜正面：奶白底、蓝条、红三角，日文「アイスクリーム」 */
export function createFreezerTexture(kind: 'front' | 'top' = 'front'): CanvasTexture {
  const [w, h] = kind === 'front' ? [768, 512] : [768, 448];
  const canvas = canvasOf(w, h, (ctx) => {
    const rng = createRng(7811);
    ctx.fillStyle = '#eeece4';
    ctx.fillRect(0, 0, w, h);
    // 旧漆色差
    for (let i = 0; i < 22; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const r = randRange(rng, 30, 120);
      const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, rng() > 0.5 ? 'rgba(168,170,165,0.15)' : 'rgba(255,255,255,0.2)');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    if (kind === 'front') {
      // 两条蓝色腰线
      ctx.fillStyle = '#2b5da8';
      ctx.fillRect(0, h * 0.56, w, h * 0.075);
      ctx.fillStyle = '#5683c2';
      ctx.fillRect(0, h * 0.645, w, h * 0.025);
      // 红色三角标识
      ctx.fillStyle = '#c73b2c';
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.72);
      ctx.lineTo(w * 0.5 + 120, h * 0.9);
      ctx.lineTo(w * 0.5 - 120, h * 0.9);
      ctx.closePath();
      ctx.fill();
      // 文字
      ctx.fillStyle = '#1e355f';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = jpFont(900, 86);
      ctx.fillText('アイスクリーム', w / 2, h * 0.34);
      ctx.font = jpFont(700, 34);
      ctx.fillStyle = '#7e2b21';
      ctx.fillText('浪矢雑貨店', w / 2, h * 0.45);
      // 右下角小标
      ctx.strokeStyle = '#2b5da8';
      ctx.lineWidth = 6;
      ctx.strokeRect(w - 182, 36, 142, 84);
      ctx.fillStyle = '#2b5da8';
      ctx.font = jpFont(700, 34);
      ctx.fillText('氷', w - 111, 80);
      // 锈点与拉手痕迹
      for (let i = 0; i < 9; i++) {
        const x = rng() * w;
        const y = h - randRange(rng, 2, 28);
        const r = randRange(rng, 6, 26);
        const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
        rg.addColorStop(0, 'rgba(110,70,35,0.28)');
        rg.addColorStop(1, 'rgba(110,70,35,0)');
        ctx.fillStyle = rg;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    } else {
      // 顶盖：两块滑动盖板与文字条
      ctx.fillStyle = '#d6d9d4';
      ctx.fillRect(26, 28, w - 52, h - 56);
      for (let i = 0; i < 2; i++) {
        const gx = 52 + i * (w - 104) / 2;
        const gw = (w - 104) / 2 - 10;
        const gl = ctx.createLinearGradient(gx, 54, gx + gw, 54 + (h - 110));
        gl.addColorStop(0, 'rgba(185,202,205,0.92)');
        gl.addColorStop(0.45, 'rgba(224,232,231,0.92)');
        gl.addColorStop(1, 'rgba(156,178,186,0.92)');
        ctx.fillStyle = gl;
        ctx.fillRect(gx, 54, gw, h - 140);
        ctx.strokeStyle = '#8e9898';
        ctx.lineWidth = 6;
        ctx.strokeRect(gx, 54, gw, h - 140);
        // 盖板把手
        ctx.fillStyle = '#5f696d';
        ctx.fillRect(gx + gw * 0.5 - 42, 64, 84, 14);
      }
      ctx.fillStyle = '#2b5da8';
      ctx.fillRect(0, h - 58, w, 10);
      ctx.fillStyle = '#1e355f';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = jpFont(900, 30);
      ctx.fillText('アイスクリーム　アイスキャンデー', w / 2, h - 25);
    }
    // 整体旧化
    agedOverlay(ctx, w, h, 3301, 0.65);
  });
  return textureFromCanvas(canvas, { clamp: true, name: `freezer-${kind}` });
}

/** 门旁小木牌：营业时间/店名 */
export function createDoorPlaqueTexture(): CanvasTexture {
  const canvas = canvasOf(256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#e7d8b8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#5a3e25';
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.fillStyle = '#3a2817';
    ctx.textAlign = 'center';
    ctx.font = jpFont(900, 46);
    ctx.fillText('営業案内', w / 2, 90);
    ctx.font = jpFont(700, 32);
    const lines = ['朝九時より', '夕六時まで', '水曜定休', '', '浪矢雑貨店'];
    lines.forEach((line, i) => ctx.fillText(line, w / 2, 170 + i * 50));
    agedOverlay(ctx, w, h, 1490, 0.75);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'door-plaque' });
}

/** 门牌/电表等小字牌 */
export function createMeterTexture(): CanvasTexture {
  const canvas = canvasOf(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#8e9491';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d6d8cf';
    ctx.fillRect(24, 30, w - 48, 100);
    ctx.fillStyle = '#313639';
    ctx.font = '700 28px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('kWh', w / 2, 70);
    ctx.fillStyle = '#e7e2cf';
    ctx.fillRect(42, 88, w - 84, 28);
    ctx.fillStyle = '#3a2a1b';
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(54 + i * 32, 90, 22, 24);
    }
    ctx.strokeStyle = '#5d6360';
    ctx.lineWidth = 8;
    ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.fillStyle = '#b23a2b';
    ctx.beginPath();
    ctx.arc(64, 190, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d6d8cf';
    ctx.font = '700 20px sans-serif';
    ctx.fillText('昭和電機', w / 2 + 20, 198);
  });
  return textureFromCanvas(canvas, { clamp: true, name: 'meter-face' });
}
