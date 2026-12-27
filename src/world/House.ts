import {
  BoxGeometry,
  BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  Quaternion,
  Shape,
  TorusGeometry,
  Vector3,
} from 'three';
import { HOUSE } from '../config';
import { createRng, pick, randRange } from '../utils/math';
import { addBox, cylinderBetween, mapRoofUV, setShadow, sphere } from './geoUtils';
import { buildInterior, type InteriorBuildResult } from './Interior';
import type { MaterialLibrary } from './materials';
import { makeSnowCoverTexture } from './textures';

export interface HouseBuildResult {
  group: Group;
  interior: InteriorBuildResult;
  blinds: Group[];
}

interface Hole {
  u0: number;
  u1: number;
  y0: number;
  y1: number;
}

interface SidingOptions {
  axis: 'x' | 'z';
  fixed: number;
  uMin: number;
  uMax: number;
  rowFrom: number;
  rowTo: number;
  holes: Hole[];
  palette: string[];
  seed: number;
  name: string;
  fadeTop?: boolean;
}

function addSiding(mats: MaterialLibrary, parent: Group, o: SidingOptions): void {
  const H = HOUSE;
  const rng = createRng(o.seed);
  const thickness = 0.08;
  const gapU = 0.012;
  const gapY = 0.01;
  interface Seg {
    uCenter: number;
    yCenter: number;
    len: number;
    color: Color;
  }
  const segs: Seg[] = [];
  for (let k = o.rowFrom; k <= o.rowTo; k++) {
    const rowY = H.boardStartY + k * H.boardHeight;
    const rowMid = rowY + H.boardHeight / 2;
    const active = o.holes
      .filter((h) => h.y0 <= rowY + 1e-4 && h.y1 >= rowY + H.boardHeight - 1e-4)
      .map((h) => ({ u0: Math.max(o.uMin, h.u0), u1: Math.min(o.uMax, h.u1) }))
      .filter((h) => h.u1 > h.u0)
      .sort((a, b) => a.u0 - b.u0);
    let cursor = o.uMin;
    const intervals: [number, number][] = [];
    for (const h of active) {
      if (h.u0 - cursor > 0.03) intervals.push([cursor, h.u0]);
      cursor = Math.max(cursor, h.u1);
    }
    if (o.uMax - cursor > 0.03) intervals.push([cursor, o.uMax]);
    for (const [u0, u1] of intervals) {
      const len = u1 - u0 - gapU;
      if (len <= 0.02) continue;
      const base = new Color(pick(rng, o.palette));
      // 日晒褪色与板间色差；越靠近屋檐越浅，墙脚略深
      const topFactor = o.fadeTop ? 0.94 + 0.11 * ((rowY - 3.03) / 2.7) : 1;
      const variation = randRange(rng, 0.86, 1.07) * topFactor;
      base.lerp(new Color(0xb28c6f), 0.32).multiplyScalar(variation);
      segs.push({ uCenter: (u0 + u1) / 2, yCenter: rowMid, len, color: base });
    }
  }
  if (!segs.length) return;
  const mesh = new InstancedMesh(new BoxGeometry(1, 1, 1), mats.woodBoardMat, segs.length);
  mesh.name = o.name;
  const m = new Matrix4();
  const pos = new Vector3();
  const scl = new Vector3();
  const q = o.axis === 'x' ? new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2) : new Quaternion();
  segs.forEach((s, i) => {
    if (o.axis === 'z') pos.set(s.uCenter, s.yCenter, o.fixed);
    else pos.set(o.fixed, s.yCenter, s.uCenter);
    scl.set(s.len, H.boardHeight - gapY, thickness);
    m.compose(pos, q, scl);
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, s.color);
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  parent.add(mesh);
}

function createSkeletonWindow(mats: MaterialLibrary, o: { width: number; height: number; glass: MeshStandardMaterial; cols: number; rows: number; awning: boolean; name: string }): Group {
  const g = new Group();
  g.name = o.name;
  const W = o.width;
  const Ht = o.height;
  const frame = mats.windowFrameMat;
  // 透光窗帘/磨砂玻璃层
  const glass = new Mesh(new PlaneGeometry(W, Ht), o.glass);
  glass.name = `${o.name}-glass`;
  glass.position.z = 0;
  glass.receiveShadow = true;
  g.add(glass);
  // 外框
  addBox(g, frame, [W + 0.15, 0.075, 0.11], [0, Ht / 2 + 0.0375, 0.045], { name: `${o.name}-frame-t` });
  addBox(g, frame, [W + 0.15, 0.075, 0.11], [0, -Ht / 2 - 0.0375, 0.045], { name: `${o.name}-frame-b` });
  addBox(g, frame, [0.075, Ht + 0.01, 0.11], [-W / 2 - 0.0375, 0, 0.045], { name: `${o.name}-frame-l` });
  addBox(g, frame, [0.075, Ht + 0.01, 0.11], [W / 2 + 0.0375, 0, 0.045], { name: `${o.name}-frame-r` });
  // 内格
  for (let i = 1; i < o.cols; i++) {
    const x = -W / 2 + (i / o.cols) * W;
    const barW = o.cols === 2 ? 0.056 : i === o.cols / 2 ? 0.05 : 0.03;
    addBox(g, frame, [barW, Ht, 0.062], [x, 0, 0.052], { name: `${o.name}-mullion-v` });
  }
  for (let j = 1; j < o.rows; j++) {
    const y = -Ht / 2 + (j / o.rows) * Ht;
    addBox(g, frame, [W, 0.032, 0.062], [0, y, 0.052], { name: `${o.name}-mullion-h` });
  }
  // 窗台与窗楣
  addBox(g, mats.woodTrimMat, [W + 0.28, 0.065, 0.17], [0, -Ht / 2 - 0.075, 0.085], { name: `${o.name}-sill` });
  addBox(g, frame, [W + 0.2, 0.075, 0.12], [0, Ht / 2 + 0.09, 0.06], { name: `${o.name}-header` });
  // 窗台积雪
  const sillSnow = new Mesh(new BoxGeometry(W + 0.2, 0.035, 0.12), mats.snowPlainMat);
  sillSnow.position.set(0, -Ht / 2 - 0.032, 0.09);
  sillSnow.castShadow = false;
  sillSnow.name = `${o.name}-snow-sill`;
  g.add(sillSnow);
  // 小雨檐
  if (o.awning) {
    const pivot = new Group();
    pivot.name = `${o.name}-awning`;
    pivot.position.set(0, Ht / 2 + 0.2, 0.02);
    pivot.rotation.x = 0.29;
    addBox(pivot, mats.roofEdgeMat, [W + 0.38, 0.035, 0.52], [0, 0, 0.26], {});
    // 小檐正面折边
    addBox(pivot, mats.roofEdgeMat, [W + 0.38, 0.055, 0.035], [0, -0.03, 0.51], {});
    // 侧面支撑小托架
    for (const sx of [-1, 1]) {
      addBox(pivot, mats.darkMetalMat, [0.028, 0.055, 0.42], [sx * (W / 2 + 0.12), -0.045, 0.24], { cast: false });
    }
    const snow = new Mesh(new BoxGeometry(W + 0.3, 0.032, 0.45), mats.snowPlainMat);
    snow.position.set(0, 0.033, 0.255);
    snow.castShadow = false;
    snow.name = `${o.name}-snow-awning`;
    pivot.add(snow);
    g.add(pivot);
  }
  return g;
}

function buildGable(mats: MaterialLibrary, parent: Group, front: boolean): void {
  const H = HOUSE;
  // 山墙的斜面与屋顶坡度一致；整片山墙向下压 0.16 m，使顶边始终位于屋面板下方，
  // 避免抹灰山墙顶边与屋面共面而在屋面上闪出一条亮线。下压部分被墙体木板与山墙横梁遮住。
  const shape = new Shape();
  shape.moveTo(-H.xMax, H.eaveY);
  shape.lineTo(H.xMax, H.eaveY);
  shape.lineTo(0, H.ridgeY);
  shape.closePath();
  const geo = new ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false, steps: 1 });
  const gable = new Mesh(geo, mats.plasterGableMat);
  gable.name = front ? 'gable-front' : 'gable-back';
  gable.position.z = front ? 3.9 : -4.04;
  gable.position.y = -0.16;
  gable.castShadow = true;
  gable.receiveShadow = true;
  parent.add(gable);

  const zBeam = front ? 4.055 : -4.075;
  // 山墙底部的横梁（压在木墙和三角抹灰墙之间）
  // 山墙横梁同样压低到屋面下方（顶面低于屋面板底约 2–4 cm），避免梁端从屋面/积雪中穿出
  const gableBeam = addBox(parent, mats.woodTrimMat, [7.34, 0.16, 0.15], [0, H.eaveY - 0.22, zBeam], { name: front ? 'gable-beam-front' : 'gable-beam-back' });
  gableBeam.userData.noBatch = true;
  // 山墙斜边下的一组椽尾
  const slope = (H.ridgeY - H.eaveY) / H.xMax;
  const zRafter = front ? 4.02 : -4.06;
  for (const side of [-1, 1]) {
    for (const xAbs of [0.62, 1.32, 2.02, 2.72]) {
      const x = side * xAbs;
      const y = H.ridgeY - slope * xAbs - 0.21;
      addBox(parent, mats.woodTrimMat, [0.095, 0.085, 0.34], [x, y, zRafter], { cast: true });
    }
  }
  // 山墙中央通风口
  const ventY = H.gable.ventY;
  const zVent = front ? 4.055 : -4.085;
  const disc = new Mesh(new CylinderGeometry(H.gable.ventRadius, H.gable.ventRadius, 0.035, 24), mats.woodDarkMat);
  disc.rotation.x = Math.PI / 2;
  disc.position.set(0, ventY, zVent);
  disc.castShadow = false;
  parent.add(disc);
  const ring = new Mesh(new TorusGeometry(H.gable.ventRadius + 0.035, 0.04, 8, 28), mats.woodTrimMat);
  ring.position.set(0, ventY, zVent + (front ? 0.02 : -0.02));
  ring.castShadow = true;
  parent.add(ring);
  for (let i = 0; i < 4; i++) {
    addBox(parent, mats.woodTrimMat, [0.38, 0.026, 0.03], [0, ventY - 0.105 + i * 0.07, zVent + (front ? 0.025 : -0.025)], { cast: false });
  }
  addBox(parent, mats.woodTrimMat, [0.026, 0.42, 0.03], [0, ventY, zVent + (front ? 0.026 : -0.026)], { cast: false });
}

function createAwning(mats: MaterialLibrary): { group: Group; snowMaterial: MeshStandardMaterial } {
  const A = HOUSE.awning;
  const group = new Group();
  group.name = 'striped-awning';
  const stripes = 16;
  const yellow = new Color('#e3ad35');
  const cream = new Color('#f1e2bf');
  const cxTop = (A.xMin + A.xMax) / 2;
  const flare = 1.035;
  const widthTop = A.xMax - A.xMin;
  const positions: number[] = [];
  const colors: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const rng = createRng(6120);

  const pushVertex = (x: number, y: number, z: number, c: Color, u: number, v: number): number => {
    positions.push(x, y, z);
    colors.push(c.r, c.g, c.b);
    uvs.push(u, v);
    return positions.length / 3 - 1;
  };

  for (let i = 0; i < stripes; i++) {
    const t0 = i / stripes;
    const t1 = (i + 1) / stripes;
    const xt0 = A.xMin + widthTop * t0;
    const xt1 = A.xMin + widthTop * t1;
    const xb0 = cxTop + (xt0 - cxTop) * flare;
    const xb1 = cxTop + (xt1 - cxTop) * flare;
    const base = (i % 2 === 0 ? yellow : cream).clone();
    const varF = randRange(rng, 0.95, 1.035);
    const topC = base.clone().multiplyScalar(varF * 1.025);
    const botC = base.clone().multiplyScalar(varF * 0.93);
    // 主坡面
    const a = pushVertex(xt0, A.yTop, A.zTop, topC, 0, 1);
    const b = pushVertex(xt1, A.yTop, A.zTop, topC, 1, 1);
    const c = pushVertex(xb1, A.yBottom, A.zBottom, botC, 1, 0);
    const d = pushVertex(xb0, A.yBottom, A.zBottom, botC, 0, 0);
    // 法线朝上/朝外
    indices.push(a, c, b, a, d, c);

    // 前沿波浪形裙边：每条是一枚下坠的扇贝
    const segs = 6;
    const valBase = A.yBottom - A.valance;
    const valColorTop = base.clone().multiplyScalar(varF * 0.96);
    const valColorBot = base.clone().multiplyScalar(varF * 0.88);
    const grid: number[][] = [];
    for (let row = 0; row <= 1; row++) {
      const arr: number[] = [];
      for (let j = 0; j <= segs; j++) {
        const u = j / segs;
        const x = xb0 + (xb1 - xb0) * u;
        if (row === 0) {
          arr.push(pushVertex(x, A.yBottom, A.zBottom, valColorTop, u, 1));
        } else {
          const wave = Math.sin(Math.PI * u);
          const yBot = valBase + 0.06 - 0.105 * wave;
          const zBot = A.zBottom + 0.018 + 0.022 * wave;
          arr.push(pushVertex(x, yBot, zBot, valColorBot, u, 0));
        }
      }
      grid.push(arr);
    }
    for (let j = 0; j < segs; j++) {
      const v00 = grid[0][j];
      const v01 = grid[0][j + 1];
      const v10 = grid[1][j];
      const v11 = grid[1][j + 1];
      indices.push(v00, v10, v01, v01, v10, v11);
    }
  }

  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const awning = new Mesh(geo, mats.awningMat);
  awning.name = 'awning-cloth';
  awning.castShadow = true;
  awning.receiveShadow = true;
  group.add(awning);

  // 顶部安装轨与两端支撑杆
  addBox(group, mats.darkMetalMat, [widthTop + 0.08, 0.055, 0.06], [cxTop, A.yTop + 0.025, A.zTop], { name: 'awning-rail-top' });
  for (const s of [-1, 1]) {
    const xt = cxTop + s * (widthTop / 2);
    const xb = cxTop + s * (widthTop / 2) * flare;
    cylinderBetween(group, mats.darkMetalMat, new Vector3(xt, A.yTop + 0.005, A.zTop + 0.02), new Vector3(xb, A.yBottom - 0.02, A.zBottom - 0.005), 0.017, 0.017, 6, true, false);
  }

  // 雨篷顶面的积雪
  const dy = A.yTop - A.yBottom;
  const dz = A.zBottom - A.zTop;
  const slopeLen = Math.hypot(dy, dz);
  const snowTex = makeSnowCoverTexture(512, 160, 8301, [], 0.045);
  snowTex.anisotropy = mats.maxAnisotropy;
  const snowMaterial = new MeshStandardMaterial({
    map: snowTex,
    color: 0xffffff,
    roughness: 0.93,
    transparent: true,
    opacity: 0,
    depthWrite: true,
    side: DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  mats.registerSnowMaterial(snowMaterial, 0);
  const snowW = widthTop * 1.035 * 0.985;
  const snow = new Mesh(new PlaneGeometry(snowW, slopeLen * 0.98, 12, 6), snowMaterial);
  snow.name = 'snow-awning';
  snow.rotation.x = -Math.atan2(dz, dy);
  const ny = dz / slopeLen;
  const nz = dy / slopeLen;
  snow.position.set(cxTop, (A.yTop + A.yBottom) / 2 + ny * 0.04, (A.zTop + A.zBottom) / 2 + nz * 0.04);
  snow.castShadow = false;
  snow.receiveShadow = true;
  group.add(snow);

  return { group, snowMaterial };
}

function createBlind(mats: MaterialLibrary, x: number, yTop: number, z: number, width: number, drop: number): Group {
  const g = new Group();
  g.name = 'bamboo-blind';
  g.position.set(x, yTop, z + 0.03);
  const cloth = new Mesh(new PlaneGeometry(width, drop), mats.bambooMat);
  cloth.position.y = -drop / 2;
  cloth.castShadow = true;
  cloth.receiveShadow = true;
  g.add(cloth);
  // 顶部卷轴
  const roll = new Mesh(new CylinderGeometry(0.038, 0.038, width + 0.02, 10), mats.woodLightMat);
  roll.rotation.z = Math.PI / 2;
  roll.position.y = 0.012;
  roll.castShadow = true;
  g.add(roll);
  // 底部压杆
  const bottom = new Mesh(new CylinderGeometry(0.028, 0.028, width + 0.02, 10), mats.woodTrimMat);
  bottom.rotation.z = Math.PI / 2;
  bottom.position.y = -drop - 0.005;
  bottom.castShadow = true;
  g.add(bottom);
  // 两侧拉绳
  for (const s of [-1, 1]) {
    const cord = new Mesh(new CylinderGeometry(0.006, 0.006, drop * 0.55, 5), mats.ironMat);
    cord.position.set(s * (width / 2 - 0.04), -drop * 0.27, 0.012);
    cord.castShadow = false;
    g.add(cord);
  }
  g.children.forEach(part => { part.userData.noBatch = true; });
  return g;
}

function createGlassSlidingPanel(mats: MaterialLibrary, x0: number, x1: number, yBottom: number, yTop: number, z: number, name: string): Group {
  const g = new Group();
  g.name = name;
  const w = x1 - x0;
  const h = yTop - yBottom;
  const glass = new Mesh(new PlaneGeometry(w - 0.05, h - 0.06), mats.clearGlassMat);
  glass.position.set((x0 + x1) / 2, (yBottom + yTop) / 2, z);
  glass.castShadow = false;
  glass.renderOrder = 1;
  g.add(glass);
  const frame = mats.mintTrimMat;
  addBox(g, frame, [0.045, h, 0.045], [x0 + 0.0225, (yBottom + yTop) / 2, z + 0.012], { name: `${name}-frame-l` });
  addBox(g, frame, [0.045, h, 0.045], [x1 - 0.0225, (yBottom + yTop) / 2, z + 0.012], { name: `${name}-frame-r` });
  addBox(g, frame, [w, 0.05, 0.045], [(x0 + x1) / 2, yBottom + 0.025, z + 0.012], { name: `${name}-frame-b` });
  addBox(g, frame, [w, 0.05, 0.045], [(x0 + x1) / 2, yTop - 0.025, z + 0.012], { name: `${name}-frame-t` });
  return g;
}

// 后退的侧屋，坡顶高端贴主墙，低端在庭院一侧。
function buildSideHouse(parent: Group, mats: MaterialLibrary): void {
  const g = new Group();
  g.name = 'garden-side-house';
  parent.add(g);
  const wood = mats.woodTrimMat, dark = mats.woodDarkMat;
  const palette = ['#584237','#715340','#604938','#6c5343'];
  addBox(g, mats.stoneStepMat, [1.92,0.18,1.94], [-4.59,0.09,-1.98]);
  addBox(g, mats.plasterBackingMat, [1.78,3.3,1.76], [-4.55,1.83,-1.98]);
  addSiding(mats,g,{axis:'x',fixed:-5.48,uMin:-2.9,uMax:-1.06,rowFrom:0,rowTo:21,
    holes:[],palette,seed:1412,name:'annex-weatherboards'});
  for (const z of [-2.9,-1.06]) {
    addSiding(mats,g,{axis:'z',fixed:z,uMin:-5.52,uMax:-3.67,rowFrom:0,rowTo:21,
      holes:[],palette,seed:z < -2 ? 1413 : 1414,name:'annex-end'});
    const wedge = new Shape();
    wedge.moveTo(-5.52,3.48);
    wedge.lineTo(-3.67,3.48);
    wedge.lineTo(-3.67,4.13);
    wedge.closePath();
    const wall = new Mesh(new ExtrudeGeometry(wedge,{depth:0.09,bevelEnabled:false}),mats.plasterGableMat);
    wall.position.z = z-0.045;
    g.add(wall);
    addBox(g,wood,[1.91,0.085,0.13],[-4.6,3.46,z]);
    for (const x of [-5.49,-3.74]) addBox(g,wood,[0.11,3.32,0.13],[x,1.84,z]);
  }
  const pitch = Math.atan(0.35);
  const slope = (mat: MeshStandardMaterial, height:number, depth:number, y:number, z:number) =>
    addBox(g,mat,[2.05/Math.cos(pitch),height,depth],[-4.695,y,z],{rot:[0,0,pitch]});
  const panel = slope(mats.roofMetalMat,0.085,2.22,3.82,-1.98);
  mapRoofUV(panel.geometry as BoxGeometry, -1);
  for(let i=0;i<6;i++) slope(mats.roofEdgeMat,0.034,0.033,3.88,-3.04+i*0.424);
  for(const z of [-3.085,-0.875]) slope(wood,0.12,0.065,3.72,z);
  slope(mats.snowPlainMat,0.09,2.26,3.95,-1.98).name='annex-snow';
  addBox(g,mats.roofCapMat,[0.1,0.14,2.24],[-3.72,4.18,-1.98]);
  cylinderBetween(g,mats.gutterMat,new Vector3(-5.72,3.41,-3.09),new Vector3(-5.72,3.41,-0.87),0.055);
  cylinderBetween(g,mats.gutterMat,new Vector3(-5.65,3.41,-1.07),new Vector3(-5.65,0.14,-1.07),0.038);
  const upper = createSkeletonWindow(mats,{width:0.86,height:0.57,glass:mats.frostedMat,cols:2,rows:1,awning:false,name:'annex-loft'});
  upper.position.set(-4.53,2.94,-1.01);
  g.add(upper);
  const side = createSkeletonWindow(mats,{width:0.94,height:0.82,glass:mats.frostedMat,cols:3,rows:1,awning:false,name:'annex-side'});
  side.rotation.y=-Math.PI/2;
  side.position.set(-5.53,1.8,-1.98);
  g.add(side);
  addBox(g,dark,[1.39,2.05,0.09],[-4.56,1.2,-1.03]);
  for (const x of [-4.88,-4.24]) {
    addBox(g,wood,[0.62,1.95,0.055],[x,1.18,-1.009]);
    addBox(g,mats.frostedMat,[0.52,0.84,0.025],[x,1.65,-0.971]);
    for (let i=-2;i<=2;i++) addBox(g,dark,[0.021,0.89,0.03],[x+i*0.105,1.65,-0.95]);
    for (let i=-2;i<=2;i++) addBox(g,mats.fenceWoodMat,[0.104,0.89,0.025],[x+i*0.11,0.7,-0.971]);
  }
  addBox(g,mats.roofEdgeMat,[1.69,0.06,0.43],[-4.56,2.33,-0.82],{rot:[0.18,0,0]});
  addBox(g,mats.snowPlainMat,[1.68,0.045,0.41],[-4.56,2.385,-0.82],{rot:[0.18,0,0],name:'annex-snow-hood'});
  addBox(g,mats.stoneStepMat,[1.39,0.15,0.31],[-4.56,0.085,-0.84]);
}

export function buildHouse(mats: MaterialLibrary): HouseBuildResult {
  const H = HOUSE;
  const group = new Group();
  group.name = 'namiya-house';
  const interior = buildInterior(mats);

  // ---------- 基础台基 ----------
  addBox(group, mats.stoneStepMat, [7.44, H.floorY, 8.24], [0, H.floorY / 2, 0], { name: 'house-foundation' });
  // 基座外沿线脚
  addBox(group, mats.curbMat, [7.52, 0.055, 8.32], [0, 0.145, 0], { cast: false, name: 'foundation-band' });

  // ---------- 木墙背板（封住板缝） ----------
  addBox(group, mats.plasterBackingMat, [0.06, 5.62, 8.0], [H.xMax - 0.045, 2.99, 0], { cast: false, name: 'backing-right' });
  addBox(group, mats.plasterBackingMat, [0.06, 5.62, 8.0], [H.xMin + 0.045, 2.99, 0], { cast: false, name: 'backing-left' });
  addBox(group, mats.plasterBackingMat, [7.2, 5.62, 0.06], [0, 2.99, H.zMin + 0.045], { cast: false, name: 'backing-back' });
  addBox(group, mats.plasterBackingMat, [7.2, 2.83, 0.06], [0, 3.02 + 1.415, H.zMax - 0.05], { cast: false, name: 'backing-front-upper' });

  // ---------- 木墙板：正面二层、右侧、左侧、背面 ----------
  const frontHoles: Hole[] = H.upperWindows.map((w) => ({ u0: w.xMin, u1: w.xMax, y0: w.yMin, y1: w.yMax }));
  const rightHoles: Hole[] = [
    { u0: H.sideWindows.rightUpper.zMin, u1: H.sideWindows.rightUpper.zMax, y0: H.sideWindows.rightUpper.yMin, y1: H.sideWindows.rightUpper.yMax },
    { u0: H.sideWindows.rightLower.zMin, u1: H.sideWindows.rightLower.zMax, y0: H.sideWindows.rightLower.yMin, y1: H.sideWindows.rightLower.yMax },
  ];
  const leftHoles: Hole[] = [
    { u0: H.sideWindows.leftUpper.zMin, u1: H.sideWindows.leftUpper.zMax, y0: H.sideWindows.leftUpper.yMin, y1: H.sideWindows.leftUpper.yMax },
  ];
  const backHoles: Hole[] = [
    { u0: H.sideWindows.backUpper.xMin, u1: H.sideWindows.backUpper.xMax, y0: H.sideWindows.backUpper.yMin, y1: H.sideWindows.backUpper.yMax },
  ];

  addSiding(mats, group, {
    axis: 'z',
    fixed: 4.02,
    uMin: H.xMin,
    uMax: H.xMax,
    rowFrom: 19,
    rowTo: 36,
    holes: frontHoles,
    palette: ['#5b4131', '#644936', '#52382a', '#6a4d39', '#4e3427', '#604535'],
    seed: 1001,
    name: 'siding-front-upper',
    fadeTop: true,
  });
  addSiding(mats, group, {
    axis: 'x',
    fixed: 3.64,
    uMin: H.zMin,
    uMax: H.zMax,
    rowFrom: 0,
    rowTo: 36,
    holes: rightHoles,
    palette: ['#4c362a', '#533c2e', '#463025', '#5b4131', '#412c22', '#574033'],
    seed: 1002,
    name: 'siding-right',
  });
  addSiding(mats, group, {
    axis: 'x',
    fixed: -3.64,
    uMin: H.zMin,
    uMax: H.zMax,
    rowFrom: 0,
    rowTo: 36,
    holes: leftHoles,
    palette: ['#4c362a', '#533c2e', '#463025', '#5b4131', '#412c22', '#574033'],
    seed: 1003,
    name: 'siding-left',
  });
  buildSideHouse(group, mats);
  {
    const z = 3.8;
    const pipe = new Mesh(new CylinderGeometry(0.045, 0.045, 5.22, 16), mats.roofCapMat);
    pipe.position.set(-3.82, 2.87, z);
    group.add(pipe);
    cylinderBetween(group, mats.roofCapMat, new Vector3(-3.82,5.46,z), new Vector3(-3.97,5.6,z), 0.045,0.045,12,true,true);
    for (const y of [0.42, 1.86, 3.33, 5.17]) {
      addBox(group, mats.galvanizedMat, [0.21,0.035,0.11], [-3.775,y,z]);
    }
  }
  addSiding(mats, group, {
    axis: 'z',
    fixed: -4.04,
    uMin: H.xMin,
    uMax: H.xMax,
    rowFrom: 0,
    rowTo: 36,
    holes: backHoles,
    palette: ['#4a3428', '#513a2c', '#443025', '#563e30', '#3f2b21', '#554033'],
    seed: 1004,
    name: 'siding-back',
  });

  // 转角封板与檐下横梁
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addBox(group, mats.woodTrimMat, [0.13, 5.58, 0.13], [sx * (H.xMax - 0.025), 2.96, sz * (H.zMax - 0.02)], { name: 'corner-trim' });
    }
  }
  // 这四根檐下横梁原先顶面与侧面屋面板相交并穿出屋面；下移到屋面板底以下，保持独立便于净空检查
  const eaveBeams = [
    addBox(group, mats.woodTrimMat, [7.4, 0.14, 0.14], [0, H.eaveY - 0.22, H.zMax + 0.02], { name: 'eave-beam-front' }),
    addBox(group, mats.woodTrimMat, [7.4, 0.14, 0.14], [0, H.eaveY - 0.22, H.zMin - 0.03], { name: 'eave-beam-back' }),
    addBox(group, mats.woodTrimMat, [0.14, 0.14, 8.06], [H.xMax + 0.03, H.eaveY - 0.22, 0], { name: 'eave-beam-right' }),
    addBox(group, mats.woodTrimMat, [0.14, 0.14, 8.06], [H.xMin - 0.03, H.eaveY - 0.22, 0], { name: 'eave-beam-left' }),
  ];
  for (const b of eaveBeams) b.userData.noBatch = true;

  // ---------- 一楼正面墙体（浅杏色抹灰 + 浅绿马赛克墙裙） ----------
  const door = H.shopOpening;
  const win = H.displayWindow;
  const wallZ = 3.98;
  const tileZ = 4.076;
  // 左侧墙垛
  addBox(group, mats.plasterGroundMat, [2.3, 1.93, 0.16], [-2.45, 2.065, wallZ], { name: 'front-plaster-left' });
  addBox(group, mats.tileMaterial(2.3, 0.92), [2.3, 0.92, 0.032], [-2.45, 0.64, tileZ], { cast: false, name: 'front-tile-left' });
  // 门上过梁
  addBox(group, mats.plasterGroundMat, [2.1, 0.53, 0.16], [-0.25, 2.765, wallZ], { name: 'front-plaster-lintel' });
  // 右侧：窗下墙、窗上墙、两侧墙垛
  addBox(group, mats.plasterGroundMat, [2.8, 0.9, 0.16], [2.2, 0.63, wallZ], { name: 'front-plaster-right-under' });
  addBox(group, mats.plasterGroundMat, [2.8, 0.55, 0.16], [2.2, 2.755, wallZ], { name: 'front-plaster-right-top' });
  addBox(group, mats.plasterGroundMat, [0.68, 1.4, 0.16], [1.14, 1.78, wallZ], { name: 'front-pier-left' });
  addBox(group, mats.plasterGroundMat, [0.65, 1.4, 0.16], [3.275, 1.78, wallZ], { name: 'front-pier-right' });
  addBox(group, mats.tileMaterial(2.8, 0.9), [2.8, 0.9, 0.032], [2.2, 0.63, tileZ], { cast: false, name: 'front-tile-right' });
  // 墙裙顶部压条与阳台下饰带
  addBox(group, mats.mintTrimMat, [2.34, 0.035, 0.075], [-2.45, 1.115, 4.085], { cast: false });
  addBox(group, mats.mintTrimMat, [2.84, 0.035, 0.075], [2.2, 1.095, 4.085], { cast: false });
  addBox(group, mats.tileMaterial(7.2, 0.12), [7.24, 0.12, 0.035], [0, 2.955, 4.082], { cast: false, name: 'balcony-base-tile' });
  // 侧面及背面墙脚石
  addBox(group, mats.curbMat, [0.035, 0.34, 8.0], [H.xMax + 0.06, 0.35, 0], { cast: false });
  addBox(group, mats.curbMat, [0.035, 0.34, 8.0], [H.xMin - 0.06, 0.35, 0], { cast: false });
  addBox(group, mats.curbMat, [7.2, 0.34, 0.035], [0, 0.35, H.zMin - 0.07], { cast: false });
  for (const [start, end] of [[H.xMin, door.xMin], [door.xMax, H.xMax]]) {
    addBox(group, mats.curbMat, [end - start, 0.34, 0.035], [(start + end) / 2, 0.35, H.zMax + 0.065], { cast: false });
  }
  addBox(group, mats.woodLightMat, [2.02, 0.04, 0.055], [-0.25, 0.2, 3.947], { name: 'entry-floor-edge' });

  // ---------- 入口木框与拉门 ----------
  addBox(group, mats.woodDarkMat, [0.09, 2.38, 0.16], [door.xMin, 1.34, 4.03], { name: 'door-jamb-left' });
  addBox(group, mats.woodDarkMat, [0.09, 2.38, 0.16], [door.xMax, 1.34, 4.03], { name: 'door-jamb-right' });
  addBox(group, mats.woodDarkMat, [2.26, 0.11, 0.16], [(door.xMin + door.xMax) / 2, 2.5, 4.03], { name: 'door-lintel' });
  addBox(group, mats.woodDarkMat, [0.1, 0.12, 0.17], [door.xMin - 0.22, 0.24, 4.03], { cast: false });
  addBox(group, mats.woodDarkMat, [0.1, 0.12, 0.17], [door.xMax + 0.22, 0.24, 4.03], { cast: false });
  addBox(group, mats.darkMetalMat, [2.06, 0.04, 0.07], [(door.xMin + door.xMax) / 2, 2.46, 4.01], { cast: false, name: 'door-top-track' });
  addBox(group, mats.galvanizedMat, [2.06, 0.028, 0.085], [(door.xMin + door.xMax) / 2, 0.192, 4.01], { cast: false, name: 'door-bottom-track' });
  group.add(createGlassSlidingPanel(mats, door.xMin + 0.02, door.xMin + 0.34, 0.22, 2.42, 4.0, 'sliding-door-left'));
  group.add(createGlassSlidingPanel(mats, door.xMax - 0.34, door.xMax - 0.02, 0.22, 2.42, 4.0, 'sliding-door-right'));

  // ---------- 正面二层窗与竹帘 ----------
  const upperWindowDrops: [number, number][] = [
    [0.78, 0.56],
    [0.5, 0.84],
  ];
  H.upperWindows.forEach((w, wi) => {
    const wW = w.xMax - w.xMin;
    const wH = w.yMax - w.yMin;
    const unit = createSkeletonWindow(mats, { width: wW, height: wH, glass: mats.shojiMat, cols: 4, rows: 2, awning: false, name: `upper-front-window-${wi}` });
    unit.position.set((w.xMin + w.xMax) / 2, (w.yMin + w.yMax) / 2, 4.0);
    group.add(unit);
    const drops = upperWindowDrops[wi] ?? [0.6, 0.6];
    const cx = (w.xMin + w.xMax) / 2;
    group.add(createBlind(mats, cx - 0.465, w.yMax - 0.04, 4.138, 0.9, drops[0]));
    group.add(createBlind(mats, cx + 0.465, w.yMax - 0.04, 4.138, 0.9, drops[1]));
  });

  // ---------- 右侧、左侧、背面磨砂窗 ----------
  {
    const rwU = H.sideWindows.rightUpper;
    const rwL = H.sideWindows.rightLower;
    const upper = createSkeletonWindow(mats, { width: rwU.zMax - rwU.zMin, height: rwU.yMax - rwU.yMin, glass: mats.frostedMat, cols: 2, rows: 1, awning: true, name: 'right-upper-window' });
    upper.rotation.y = Math.PI / 2;
    upper.position.set(3.6, (rwU.yMin + rwU.yMax) / 2, (rwU.zMin + rwU.zMax) / 2);
    group.add(upper);
    const lower = createSkeletonWindow(mats, { width: rwL.zMax - rwL.zMin, height: rwL.yMax - rwL.yMin, glass: mats.frostedMat, cols: 2, rows: 1, awning: true, name: 'right-lower-window' });
    lower.rotation.y = Math.PI / 2;
    lower.position.set(3.6, (rwL.yMin + rwL.yMax) / 2, (rwL.zMin + rwL.zMax) / 2);
    group.add(lower);

    const lw = H.sideWindows.leftUpper;
    const left = createSkeletonWindow(mats, { width: lw.zMax - lw.zMin, height: lw.yMax - lw.yMin, glass: mats.frostedMat, cols: 2, rows: 1, awning: true, name: 'left-upper-window' });
    left.rotation.y = -Math.PI / 2;
    left.position.set(-3.6, (lw.yMin + lw.yMax) / 2, (lw.zMin + lw.zMax) / 2);
    group.add(left);

    const bw = H.sideWindows.backUpper;
    const back = createSkeletonWindow(mats, { width: bw.xMax - bw.xMin, height: bw.yMax - bw.yMin, glass: mats.frostedMat, cols: 2, rows: 1, awning: true, name: 'back-upper-window' });
    back.rotation.y = Math.PI;
    back.position.set((bw.xMin + bw.xMax) / 2, (bw.yMin + bw.yMax) / 2, -4.0);
    group.add(back);
  }

  // ---------- 右侧橱窗 ----------
  {
    const wCx = (win.xMin + win.xMax) / 2;
    const wCy = (win.yMin + win.yMax) / 2;
    const wW = win.xMax - win.xMin;
    const wH = win.yMax - win.yMin;
    const zG = 4.045;
    const frame = mats.mintTrimMat;
    // 窗框
    addBox(group, frame, [wW + 0.16, 0.07, 0.11], [wCx, win.yMax + 0.035, 4.075], { name: 'display-frame-top' });
    addBox(group, mats.woodDarkMat, [wW + 0.16, 0.07, 0.11], [wCx, win.yMin - 0.035, 4.075], { name: 'display-frame-bottom' });
    addBox(group, frame, [0.07, wH + 0.12, 0.11], [win.xMin - 0.035, wCy, 4.075], { name: 'display-frame-left' });
    addBox(group, frame, [0.07, wH + 0.12, 0.11], [win.xMax + 0.035, wCy, 4.075], { name: 'display-frame-right' });
    const glass = new Mesh(new PlaneGeometry(wW - 0.01, wH - 0.01), mats.clearGlassMat);
    glass.name = 'display-glass';
    glass.position.set(wCx, wCy, zG);
    glass.castShadow = false;
    glass.renderOrder = 1;
    group.add(glass);
    // 窗台下的雪与上沿小雨檐
    const sill = addBox(group, mats.mintTrimMat, [wW + 0.24, 0.06, 0.16], [wCx, win.yMin - 0.085, 4.095], { name: 'display-sill' });
    sill.receiveShadow = true;
    const sillSnow = new Mesh(new BoxGeometry(wW + 0.16, 0.04, 0.11), mats.snowPlainMat);
    sillSnow.position.set(wCx, win.yMin - 0.035, 4.095);
    sillSnow.castShadow = false;
    group.add(sillSnow);
    addBox(group, mats.roofEdgeMat, [wW + 0.22, 0.045, 0.17], [wCx, win.yMax + 0.095, 4.105], { name: 'display-hood' });
    addBox(group, mats.roofEdgeMat, [wW + 0.22, 0.055, 0.035], [wCx, win.yMax + 0.065, 4.19], { cast: false });
    const hoodSnow = new Mesh(new BoxGeometry(wW + 0.15, 0.032, 0.12), mats.snowPlainMat);
    hoodSnow.position.set(wCx, win.yMax + 0.133, 4.105);
    hoodSnow.castShadow = false;
    group.add(hoodSnow);
  }

  // ---------- 阳台 ----------
  {
    const B = H.balcony;
    const depth = B.zFront - B.zBack;
    const zc = (B.zBack + B.zFront) / 2;
    // 底板与铺板
    addBox(group, mats.woodDarkMat, [7.46, 0.13, depth], [0, 3.02, zc], { name: 'balcony-slab' });
    addBox(group, mats.woodTrimMat, [7.42, 0.035, depth - 0.02], [0, 3.102, zc], { name: 'balcony-deck' });
    // 薄荷绿包边
    addBox(group, mats.mintTrimMat, [7.5, 0.14, 0.055], [0, 3.02, B.zFront + 0.01], { name: 'balcony-edge-front' });
    for (const sx of [-1, 1]) {
      addBox(group, mats.mintTrimMat, [0.055, 0.14, depth + 0.04], [sx * 3.73, 3.02, zc], { name: 'balcony-edge-side' });
    }
    // 栏杆
    const railZ = B.zFront - 0.05;
    const railTop = B.railTop;
    const railBottom = B.topY + 0.09;
    const metal = mats.mintMetalMat;
    addBox(group, metal, [7.36, 0.07, 0.07], [0, railTop, railZ], { name: 'railing-top-front' });
    addBox(group, metal, [7.36, 0.045, 0.045], [0, railBottom, railZ], { name: 'railing-bottom-front' });
    for (const sx of [-1, 1]) {
      const x = sx * 3.68;
      addBox(group, metal, [0.07, 0.07, 0.54], [x, railTop, 4.265], { name: 'railing-top-side' });
      addBox(group, metal, [0.045, 0.045, 0.54], [x, railBottom, 4.265], { name: 'railing-bottom-side' });
    }
    // 竖向栏杆（InstancedMesh 合批）
    const bars: { x: number; z: number }[] = [];
    const frontStart = -3.6;
    const frontEnd = 3.6;
    const step = 0.17;
    for (let x = frontStart; x <= frontEnd + 1e-6; x += step) bars.push({ x, z: railZ });
    for (const sx of [-1, 1]) {
      for (const z of [4.1, 4.24, 4.38, 4.5]) bars.push({ x: sx * 3.68, z });
    }
    const barGeo = new BoxGeometry(0.028, railTop - railBottom - 0.03, 0.028);
    const barMesh = new InstancedMesh(barGeo, metal, bars.length);
    barMesh.name = 'balcony-railing-bars';
    const m = new Matrix4();
    bars.forEach((b, i) => {
      m.makeTranslation(b.x, (railTop + railBottom) / 2, b.z);
      barMesh.setMatrixAt(i, m);
    });
    barMesh.instanceMatrix.needsUpdate = true;
    barMesh.castShadow = true;
    barMesh.receiveShadow = true;
    barMesh.frustumCulled = false;
    group.add(barMesh);
    // 立柱与球顶
    const postPositions: [number, number][] = [
      [-3.68, railZ],
      [3.68, railZ],
      [-3.68, 4.0],
      [3.68, 4.0],
      [-1.94, railZ],
      [1.94, railZ],
    ];
    for (const [px, pz] of postPositions) {
      addBox(group, metal, [0.072, railTop - railBottom + 0.12, 0.072], [px, (railTop + railBottom) / 2, pz], { name: 'railing-post' });
      if (Math.abs(pz - railZ) < 0.01) sphere(group, metal, 0.052, [px, railTop + 0.085, pz]);
    }
    // 栏杆顶面薄雪
    const railSnow = new Mesh(new BoxGeometry(7.2, 0.032, 0.06), mats.snowPlainMat);
    railSnow.position.set(0, railTop + 0.05, railZ);
    railSnow.castShadow = false;
    group.add(railSnow);
    for (const sx of [-1, 1]) {
      const sideSnow = new Mesh(new BoxGeometry(0.06, 0.032, 0.5), mats.snowPlainMat);
      sideSnow.position.set(sx * 3.68, railTop + 0.05, 4.265);
      sideSnow.castShadow = false;
      group.add(sideSnow);
    }
  }

  // ---------- 黄色招牌 ----------
  {
    const S = H.sign;
    const w = S.xMax - S.xMin;
    const h = S.yMax - S.yMin;
    const cy = (S.yMin + S.yMax) / 2;
    const signMats: MeshStandardMaterial[] = [mats.woodDarkMat, mats.woodDarkMat, mats.woodDarkMat, mats.woodDarkMat, mats.signMat, mats.woodDarkMat];
    const board = new Mesh(new BoxGeometry(w, h, S.thickness), signMats);
    board.name = 'signboard';
    board.position.set(0, cy, S.z);
    board.castShadow = true;
    board.receiveShadow = true;
    group.add(board);
    // 四周旧木压条
    addBox(group, mats.woodDarkMat, [w + 0.1, 0.065, 0.11], [0, S.yMax + 0.025, S.z - 0.005], { name: 'sign-frame-top' });
    addBox(group, mats.woodDarkMat, [w + 0.1, 0.065, 0.11], [0, S.yMin - 0.025, S.z - 0.005], { name: 'sign-frame-bottom' });
    addBox(group, mats.woodDarkMat, [0.065, h + 0.04, 0.11], [S.xMin - 0.02, cy, S.z - 0.005], { name: 'sign-frame-left' });
    addBox(group, mats.woodDarkMat, [0.065, h + 0.04, 0.11], [S.xMax + 0.02, cy, S.z - 0.005], { name: 'sign-frame-right' });
    // 顶部薄雪
    const snow = new Mesh(new BoxGeometry(w - 0.04, 0.05, 0.095), mats.snowPlainMat);
    snow.position.set(0, S.yMax + 0.078, S.z - 0.005);
    snow.castShadow = false;
    snow.name = 'sign-snow-top';
    group.add(snow);
    // 背后与栏杆的连接托架（不显眼但从侧面完整）
    for (const sx of [-1, 1]) {
      addBox(group, mats.darkMetalMat, [0.035, 0.09, 0.09], [sx * 1.5, 4.04, 4.585], { cast: false });
      addBox(group, mats.darkMetalMat, [0.035, 0.09, 0.09], [sx * 1.5, 3.45, 4.585], { cast: false });
    }
  }

  // ---------- 条纹雨篷 ----------
  const awning = createAwning(mats);
  group.add(awning.group);

  // ---------- 山墙 ----------
  buildGable(mats, group, true);
  buildGable(mats, group, false);

  // ---------- 落水管 ----------
  {
    const eaveX = H.roof.halfWidth + 0.075;
    const eaveY = H.roof.eaveY - 0.115;
    // 正右前角落水管
    const topPoint = new Vector3(eaveX - 0.02, eaveY, 4.16);
    const elbow = new Vector3(3.75, 5.22, 3.91);
    cylinderBetween(group, mats.gutterMat, topPoint, elbow, 0.055, 0.055, 10, true, true);
    cylinderBetween(group, mats.gutterMat, elbow, new Vector3(3.75, 0.12, 3.91), 0.055, 0.055, 10, true, true);
    cylinderBetween(group, mats.gutterMat, new Vector3(3.75, 0.2, 3.91), new Vector3(3.75, 0.12, 4.08), 0.055, 0.055, 10, true, true);
    for (const by of [4.7, 3.7, 2.7, 1.7, 0.8]) {
      addBox(group, mats.darkMetalMat, [0.05, 0.06, 0.16], [3.71, by, 3.91], { cast: false, name: 'downspout-bracket' });
    }
    // 背面左角落水管
    const topBack = new Vector3(-eaveX + 0.02, eaveY, -4.16);
    const elbowBack = new Vector3(-3.76, 5.2, -3.86);
    cylinderBetween(group, mats.gutterMat, topBack, elbowBack, 0.05, 0.05, 10, true, true);
    cylinderBetween(group, mats.gutterMat, elbowBack, new Vector3(-3.76, 0.12, -3.86), 0.05, 0.05, 10, true, true);
    // 背面右角落水管
    const topBackR = new Vector3(eaveX - 0.02, eaveY, -4.16);
    const elbowBackR = new Vector3(3.75, 5.2, -3.86);
    cylinderBetween(group, mats.gutterMat, topBackR, elbowBackR, 0.05, 0.05, 10, true, true);
    cylinderBetween(group, mats.gutterMat, elbowBackR, new Vector3(3.75, 0.12, -3.86), 0.05, 0.05, 10, true, true);
  }

  // ---------- 右侧木墙：电表箱与沿墙管线 ----------
  {
    const meterX = 3.7;
    const meterY = 2.58;
    const meterZ = 2.72;
    const boxMats: MeshStandardMaterial[] = [mats.meterMat, mats.cabinetMat, mats.cabinetMat, mats.cabinetMat, mats.cabinetMat, mats.cabinetMat];
    const meter = new Mesh(new BoxGeometry(0.13, 0.36, 0.26), boxMats);
    meter.name = 'electric-meter';
    meter.position.set(meterX, meterY, meterZ);
    meter.castShadow = true;
    meter.receiveShadow = true;
    group.add(meter);
    addBox(group, mats.galvanizedMat, [0.015, 0.31, 0.21], [meterX + 0.07, meterY, meterZ], { cast: false });
    // 竖向线管：电表箱到檐口
    cylinderBetween(group, mats.galvanizedMat, new Vector3(3.735, meterY + 0.18, meterZ), new Vector3(3.735, 5.55, meterZ), 0.022, 0.022, 8, true, false);
    // 沿右墙的两条旧电缆
    const cableA = new Vector3(3.705, 3.34, -4.02);
    const cableB = new Vector3(3.705, 3.34, 4.0);
    cylinderBetween(group, mats.wireMat, cableA, cableB, 0.016, 0.016, 6, false, false);
    cylinderBetween(group, mats.wireMat, new Vector3(3.705, 3.42, -4.02), new Vector3(3.705, 3.42, 4.0), 0.012, 0.012, 6, false, false);
    cylinderBetween(group, mats.wireMat, new Vector3(3.735, meterY + 0.18, meterZ), new Vector3(3.705, 3.34, meterZ), 0.014, 0.014, 6, false, false);
    // 电缆卡子
    for (const cz of [-3.3, -1.9, -0.5, 0.9, 2.1, 3.5]) {
      addBox(group, mats.darkMetalMat, [0.028, 0.11, 0.05], [3.7, 3.38, cz], { cast: false });
    }
  }

  // ---------- 背面后门（关闭状态，贴在木板外） ----------
  {
    const dx = -0.55;
    const dz = -4.09;
    addBox(group, mats.woodDarkMat, [0.86, 1.98, 0.06], [dx, 1.18, dz], { name: 'back-door-panel' });
    for (const sx of [-1, 1]) {
      addBox(group, mats.woodTrimMat, [0.08, 2.08, 0.09], [dx + sx * 0.45, 1.18, dz - 0.01], { name: 'back-door-jamb' });
    }
    addBox(group, mats.woodTrimMat, [0.98, 0.09, 0.09], [dx, 2.18, dz - 0.01], { name: 'back-door-head' });
    // 门板拼缝
    for (const off of [-0.2, 0.2]) {
      addBox(group, mats.woodDarkMat, [0.025, 1.85, 0.02], [dx + off, 1.18, dz - 0.035], { cast: false });
    }
    sphere(group, mats.goldMat, 0.028, [dx + 0.31, 1.15, dz - 0.055]);
    addBox(group, mats.stoneStepMat, [1.05, 0.12, 0.5], [dx, 0.11, -4.35], { name: 'back-door-step' });
    // 门楣上的小檐
    addBox(group, mats.roofEdgeMat, [1.14, 0.04, 0.36], [dx, 2.31, dz - 0.17], { rot: [0.22, 0, 0], name: 'back-door-hood' });
  }

  // 组合室内、基础阴影标记
  group.add(interior.group);
  group.traverse((o) => {
    const mesh = o as Mesh;
    if (mesh.isMesh && (mesh.material === mats.clearGlassMat || mesh.material === mats.jarGlassMat || mesh.material === mats.bottleMat || mesh.material === mats.groundPetalMat || mesh.material === mats.snowPlainMat)) {
      mesh.castShadow = false;
    }
  });
  setShadow(group, true, true);
  // 雪顶、雨篷雪、玻璃面板不投射阴影
  group.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
    if (mat === mats.clearGlassMat || mat === mats.snowPlainMat || mat === mats.shojiMat || mat === mats.frostedMat) mesh.castShadow = false;
    if (mesh.name.startsWith('snow-') || mesh.name.endsWith('-snow-sill') || mesh.name.endsWith('-snow-awning')) mesh.castShadow = false;
  });

  const blinds = group.children.filter((child): child is Group => child.name === 'bamboo-blind');
  return { group, interior, blinds };
}
