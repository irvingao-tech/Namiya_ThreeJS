import {
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  Shape,
  TorusGeometry,
  type BufferGeometry,
  type Texture,
} from 'three';
import { BASE, HOUSE } from '../config';
import { createRng, randRange } from '../utils/math';
import type { MaterialLibrary } from './materials';
import { addBox, setShadow } from './geoUtils';
import { makeSnowCoverTexture, type SnowHole } from './textures';

export interface SnowOverlayHandle {
  material: MeshStandardMaterial;
  mesh: Mesh;
}

export interface BaseGroundResult {
  group: Group;
  wetMaterials: { material: MeshStandardMaterial; dryRoughness: number; wetRoughness: number }[];
  snowOverlays: SnowOverlayHandle[];
}

export function groundHeightAt(x: number, z: number): number {
  if (z >= BASE.sidewalk.z0) return BASE.sidewalk.topY;
  if (x >= HOUSE.xMax + 0.08) return BASE.alleyTop;
  if (x <= HOUSE.gardenEdgeX) return BASE.gardenTop;
  if (x <= HOUSE.xMin - 0.08) return BASE.alleyTop;
  return BASE.backTop;
}

/** 点是否在圆形街区内（margin 为向内收缩的距离） */
export function insideBaseCircle(x: number, z: number, margin = 0): boolean {
  const dx = x - BASE.centerX;
  const dz = z - BASE.centerZ;
  const r = BASE.radius - margin;
  return dx * dx + dz * dz <= r * r;
}

interface Pt {
  x: number;
  z: number;
}

function cross2(a: Pt, b: Pt, c: Pt): number {
  return (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x);
}

function lineIntersection(p: Pt, q: Pt, a: Pt, b: Pt): Pt {
  const rx = q.x - p.x;
  const rz = q.z - p.z;
  const sx = b.x - a.x;
  const sz = b.z - a.z;
  const denom = rx * sz - rz * sx;
  if (Math.abs(denom) < 1e-12) return { x: q.x, z: q.z };
  const t = ((a.x - p.x) * sz - (a.z - p.z) * sx) / denom;
  return { x: p.x + rx * t, z: p.z + rz * t };
}

/** Sutherland–Hodgman：用凸多边形（此处是近似圆的正 96 边形）裁切地面矩形 */
function clipPolygonConvex(subject: Pt[], clip: Pt[]): Pt[] {
  let output = subject;
  for (let i = 0; i < clip.length; i++) {
    const a = clip[i];
    const b = clip[(i + 1) % clip.length];
    const input = output;
    output = [];
    for (let j = 0; j < input.length; j++) {
      const cur = input[j];
      const prev = input[(j + input.length - 1) % input.length];
      const curIn = cross2(a, b, cur) >= -1e-9;
      const prevIn = cross2(a, b, prev) >= -1e-9;
      if (curIn) {
        if (!prevIn) output.push(lineIntersection(prev, cur, a, b));
        output.push(cur);
      } else if (prevIn) {
        output.push(lineIntersection(prev, cur, a, b));
      }
    }
    if (!output.length) break;
  }
  return output;
}

function circlePolygon(cx: number, cz: number, radius: number, segments = 96): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push({ x: cx + Math.cos(a) * radius, z: cz + Math.sin(a) * radius });
  }
  return pts;
}

const CLIP_CIRCLE = circlePolygon(BASE.centerX, BASE.centerZ, BASE.layerRadius, 96);

/**
 * 将水平矩形分区（原有 x/z 范围）裁切成圆形地面并向上挤出成薄层。
 * 顶面 UV 归一化到原始矩形范围，因此继续使用按原尺寸生成的木/石/沥青贴图。
 */
function clippedGroundGeometry(x0: number, x1: number, z0: number, z1: number, height: number): BufferGeometry | null {
  const rect: Pt[] = [
    { x: x0, z: z0 },
    { x: x1, z: z0 },
    { x: x1, z: z1 },
    { x: x0, z: z1 },
  ];
  let clipped = clipPolygonConvex(rect, CLIP_CIRCLE);
  // 去掉过近的重复顶点
  clipped = clipped.filter((p, i) => {
    const q = clipped[(i + clipped.length - 1) % clipped.length];
    return Math.hypot(p.x - q.x, p.z - q.z) > 1e-4;
  });
  if (clipped.length < 3) return null;
  // 平面 Shape 使用 (x, -z) 坐标，绕 X 轴旋转 -90° 后回到世界 (x, z)，挤出方向成为 +Y
  const local = clipped.map((p) => ({ x: p.x, y: -p.z }));
  // 保证 Shape 顶点为逆时针，顶盖法线朝上
  let area = 0;
  for (let i = 0; i < local.length; i++) {
    const a = local[i];
    const b = local[(i + 1) % local.length];
    area += a.x * b.y - b.x * a.y;
  }
  if (area < 0) local.reverse();
  const shape = new Shape();
  shape.moveTo(local[0].x, local[0].y);
  for (let i = 1; i < local.length; i++) shape.lineTo(local[i].x, local[i].y);
  shape.closePath();
  const geo = new ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, steps: 1, curveSegments: 1 });
  geo.rotateX(-Math.PI / 2);
  // 归一化 UV：顶/底盖的默认 UV 就是 Shape 坐标 (x, -z)
  const uv = geo.getAttribute('uv');
  if (uv) {
    const w = x1 - x0;
    const d = z1 - z0;
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      uv.setXY(i, (u - x0) / w, (-v - z0) / d);
    }
    uv.needsUpdate = true;
  }
  geo.computeVertexNormals();
  return geo;
}

function makeSnowPlane(
  group: Group,
  mats: MaterialLibrary,
  opts: {
    name: string;
    width: number;
    depth: number;
    centerX: number;
    centerZ: number;
    surfaceY: number;
    seed: number;
    holes: SnowHole[];
    textureW?: number;
    textureH?: number;
    ragged?: number;
    lift?: number;
  },
): SnowOverlayHandle {
  const TW = opts.textureW ?? 1024;
  const TH = opts.textureH ?? 256;
  const xMin = opts.centerX - opts.width / 2;
  const zMin = opts.centerZ - opts.depth / 2;
  // 画布 y 方向对应世界 z 向（canvas 顶边 = zMin），把大矩形雪面裁成圆形地面
  const clip = {
    cx: ((BASE.centerX - xMin) / opts.width) * TW,
    cy: ((BASE.centerZ - zMin) / opts.depth) * TH,
    rx: ((BASE.layerRadius - 0.004) / opts.width) * TW,
    ry: ((BASE.layerRadius - 0.004) / opts.depth) * TH,
  };
  const tex: Texture = makeSnowCoverTexture(TW, TH, opts.seed, opts.holes, opts.ragged ?? 0.03, clip);
  tex.anisotropy = mats.maxAnisotropy;
  const material = new MeshStandardMaterial({
    map: tex,
    color: 0xdde7f4,
    roughness: 0.94,
    metalness: 0.0,
    transparent: true,
    opacity: 0,
    depthWrite: true,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  mats.registerSnowMaterial(material, 0);
  const geo = new PlaneGeometry(opts.width, opts.depth, 18, Math.max(4, Math.round((opts.depth / opts.width) * 18)));
  const pos = geo.attributes.position;
  const rng = createRng(opts.seed + 47);
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    const edge = Math.min(1, Math.min(px + opts.width / 2, opts.width / 2 - px) * 2.5, Math.min(py + opts.depth / 2, opts.depth / 2 - py) * 4);
    const bump = Math.sin(px * 2.7 + rng() * 0.1) * 0.012 + Math.sin(py * 5.1 + px * 1.3) * 0.012 + randRange(rng, -0.004, 0.004);
    pos.setZ(i, Math.max(0, bump) * Math.max(0, edge));
  }
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  const mesh = new Mesh(geo, material);
  mesh.name = opts.name;
  mesh.position.set(opts.centerX, opts.surfaceY + (opts.lift ?? 0.024), opts.centerZ);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  // 取景时忽略矩形雪面几何，以圆形底座和实际场景顶点为准
  mesh.userData.noCameraFit = true;
  group.add(mesh);
  return { material, mesh };
}

function uvRect(x0: number, x1: number, z0: number, z1: number, xMin: number, xMax: number, zMin: number, zMax: number): { u0: number; v0: number; u1: number; v1: number } {
  // 平面绕 X 轴旋转 -90° 后：画布上边（v=1）对应 zMin（靠建筑），下边（v=0）对应 zMax（靠车道）
  return {
    u0: (x0 - xMin) / (xMax - xMin),
    u1: (x1 - xMin) / (xMax - xMin),
    v0: 1 - (z1 - zMin) / (zMax - zMin),
    v1: 1 - (z0 - zMin) / (zMax - zMin),
  };
}

function makeDrainGrate(group: Group, mats: MaterialLibrary, x: number, z: number, width: number, depth: number, y: number, name: string): void {
  const g = new Group();
  g.name = name;
  g.position.set(x, y, z);
  addBox(g, mats.drainMat, [width, 0.018, 0.035], [0, 0.008, -depth / 2 + 0.0175], { cast: false });
  addBox(g, mats.drainMat, [width, 0.018, 0.035], [0, 0.008, depth / 2 - 0.0175], { cast: false });
  addBox(g, mats.drainMat, [0.035, 0.018, depth], [-width / 2 + 0.0175, 0.008, 0], { cast: false });
  addBox(g, mats.drainMat, [0.035, 0.018, depth], [width / 2 - 0.0175, 0.008, 0], { cast: false });
  const slats = Math.max(4, Math.floor(width / 0.075));
  for (let i = 1; i < slats; i++) {
    const sx = -width / 2 + (i / slats) * width;
    addBox(g, mats.ironMat, [0.022, 0.014, depth - 0.05], [sx, 0.007, 0], { cast: false });
  }
  addBox(g, mats.drainMat, [width - 0.05, 0.012, 0.024], [0, 0.006, 0], { cast: false });
  group.add(g);
}

export function buildBaseGround(mats: MaterialLibrary): BaseGroundResult {
  const group = new Group();
  group.name = 'base-ground';
  const wetMaterials: BaseGroundResult['wetMaterials'] = [];
  const snowOverlays: SnowOverlayHandle[] = [];
  const groundMeshes: Mesh[] = [];

  // 圆形底座下方的柔和接触阴影
  const contact = new Mesh(new PlaneGeometry(17.6, 17.6), mats.contactShadowMat);
  contact.name = 'base-contact-shadow';
  contact.rotation.x = -Math.PI / 2;
  contact.position.set(BASE.centerX, -0.285, BASE.centerZ);
  contact.renderOrder = -2;
  group.add(contact);

  // ---------- 圆形底座本体：薄圆盘切片，四周圆润收边 ----------
  const baseGeo = new CylinderGeometry(BASE.radius, BASE.radius, BASE.thickness, 128, 1, false);
  const base = new Mesh(baseGeo, mats.concreteBaseMat);
  base.name = 'base-slab';
  base.userData.noBatch = true;
  base.position.set(BASE.centerX, -BASE.thickness / 2, BASE.centerZ);
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);
  // 顶部与底部的金属压边圆环，让圆形切片的收边清晰且不露毛边
  const topRing = new Mesh(new TorusGeometry(BASE.radius - 0.015, 0.022, 8, 128), mats.darkMetalMat);
  topRing.name = 'base-rim-top';
  topRing.rotation.x = Math.PI / 2;
  topRing.position.set(BASE.centerX, -0.014, BASE.centerZ);
  topRing.castShadow = false;
  topRing.receiveShadow = true;
  group.add(topRing);
  const bottomRing = new Mesh(new TorusGeometry(BASE.radius - 0.012, 0.028, 8, 128), mats.roofEdgeMat);
  bottomRing.name = 'base-rim-bottom';
  bottomRing.rotation.x = Math.PI / 2;
  bottomRing.position.set(BASE.centerX, -(BASE.thickness - 0.032), BASE.centerZ);
  bottomRing.castShadow = false;
  bottomRing.receiveShadow = true;
  group.add(bottomRing);
  // 侧面一道很细的压边线，增强薄切片层次
  const sideBand = new Mesh(new CylinderGeometry(BASE.radius + 0.004, BASE.radius + 0.004, 0.022, 128, 1, true), mats.darkMetalMat);
  sideBand.name = 'base-side-band';
  sideBand.position.set(BASE.centerX, -0.036, BASE.centerZ);
  sideBand.castShadow = false;
  sideBand.receiveShadow = true;
  group.add(sideBand);

  const fullW = BASE.layerRadius * 2;
  const fullX0 = -fullW / 2;
  const fullX1 = fullW / 2;
  const sidewalkZ0 = BASE.sidewalk.z0;
  const sidewalkZ1 = BASE.centerZ + BASE.layerRadius;
  const sidewalkDepth = sidewalkZ1 - sidewalkZ0;

  const addClippedGround = (name: string, x0: number, x1: number, z0: number, z1: number, height: number, material: MeshStandardMaterial): Mesh | null => {
    const geo = clippedGroundGeometry(x0, x1, z0, z1, height);
    if (!geo) return null;
    const surface = material === mats.soilMat ? material.clone() : material;
    surface.aoMap = mats.textures.groundAO;
    const aoUV = geo.getAttribute('uv').clone();
    const positions = geo.getAttribute('position');
    for (let i=0; i<positions.count; i++) {
      aoUV.setXY(i,0.5+positions.getX(i)/16,0.5+positions.getZ(i)/16);
    }
    geo.setAttribute('uv1',aoUV);
    const mesh = new Mesh(geo, surface);
    mesh.name = name;
    // 共用世界坐标，跨越分区时砖缝连续。
    if (material !== mats.soilMat) {
      const uv = geo.getAttribute('uv');
      const pos = geo.getAttribute('position');
      for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i)/2.4, pos.getZ(i)/2.4);
    }
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    // 保留独立网格：用于圆形裁切验证、命名引用与明确的 draw call 预算
    mesh.userData.noBatch = true;
    group.add(mesh);
    groundMeshes.push(mesh);
    return mesh;
  };

  const sidewalkMat = mats.concreteMaterial(fullW, sidewalkDepth);
  addClippedGround('sidewalk-front', fullX0, fullX1, sidewalkZ0, sidewalkZ1, BASE.sidewalk.topY, sidewalkMat);
  wetMaterials.push({ material: sidewalkMat, dryRoughness: 0.86, wetRoughness: 0.3 });

  // ---------- 右侧小巷 ----------
  const alleyX0 = HOUSE.xMax + 0.08;
  const alleyX1 = BASE.layerRadius;
  const alleyW = alleyX1 - alleyX0;
  const alleyMat = mats.concreteMaterial(alleyW, 8.0);
  addClippedGround('alley-right', alleyX0, alleyX1, -4.0, 4.0, BASE.alleyTop, alleyMat);
  wetMaterials.push({ material: alleyMat, dryRoughness: 0.86, wetRoughness: 0.3 });

  // ---------- 左侧步道、围栏外庭园、后院 ----------
  const leftPathX0 = HOUSE.gardenEdgeX;
  const leftPathX1 = HOUSE.xMin - 0.08;
  const leftPathW = leftPathX1 - leftPathX0;
  const leftPathMat = mats.concreteMaterial(leftPathW, 8.0);
  addClippedGround('left-path', leftPathX0, leftPathX1, -4.0, 4.0, BASE.alleyTop, leftPathMat);
  wetMaterials.push({ material: leftPathMat, dryRoughness: 0.87, wetRoughness: 0.34 });

  const gardenX0 = -BASE.layerRadius;
  const gardenX1 = HOUSE.gardenEdgeX;
  const gardenZ1 = 4.0;
  const gardenZ0 = BASE.centerZ - BASE.layerRadius;
  const gardenW = gardenX1 - gardenX0;
  const gardenD = gardenZ1 - gardenZ0;
  addClippedGround('garden-soil', gardenX0, gardenX1, gardenZ0, gardenZ1, BASE.gardenTop, mats.soilMat);

  const backX0 = HOUSE.gardenEdgeX;
  const backX1 = BASE.layerRadius;
  const backZ0 = BASE.centerZ - BASE.layerRadius;
  const backZ1 = -4.0;
  const backMat = mats.concreteMaterial(backX1 - backX0, backZ1 - backZ0);
  addClippedGround('backyard', backX0, backX1, backZ0, backZ1, BASE.backTop, backMat);
  wetMaterials.push({ material: backMat, dryRoughness: 0.87, wetRoughness: 0.38 });

  // 排水沟明沟：右侧小巷沿墙的一条细缝
  addBox(group, mats.drainMat, [0.05, 0.012, 7.2], [alleyX0 + 0.12, BASE.alleyTop + 0.008, -0.05], { cast: false });
  addBox(group, mats.drainMat, [leftPathW - 0.02, 0.012, 0.055], [(leftPathX0 + leftPathX1) / 2, BASE.alleyTop + 0.008, -3.86], { cast: false });

  // ---------- 排水格栅 ----------
  makeDrainGrate(group, mats, -3.2, 4.93, 0.46, 0.28, BASE.sidewalk.topY + 0.002, 'drain-left');
  makeDrainGrate(group, mats, 3.12, 4.93, 0.46, 0.28, BASE.sidewalk.topY + 0.002, 'drain-right');
  makeDrainGrate(group, mats, 4.62, 3.15, 0.5, 0.32, BASE.alleyTop + 0.004, 'drain-alley');

  // ---------- 左侧踏脚石与小径 ----------
  const stepMat = mats.stoneStepMat;
  const stonePositions: [number, number, number, number][] = [
    [-4.06, 3.78, 0.31, 0.3],
    [-4.02, 3.28, 0.29, 1.2],
    [-4.08, 2.76, 0.32, 2.1],
    [-4.0, 2.25, 0.3, 0.8],
    [-4.07, 1.72, 0.31, 1.7],
    [-4.02, 1.2, 0.28, 0.2],
    [-4.07, 0.68, 0.3, 1.1],
    [-4.0, 0.14, 0.3, 2.4],
    [-4.06, -0.4, 0.29, 0.6],
  ];
  for (const [sx, sz, r, rot] of stonePositions) {
    if (!insideBaseCircle(sx, sz, 0.5)) continue;
    const geo = new CylinderGeometry(r * 0.9, r, 0.04, 11, 1);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i);
      const vz = p.getZ(i);
      const n = 1 + 0.07 * Math.sin(vx * 21 + vz * 11 + rot * 3);
      p.setX(i, vx * n);
      p.setZ(i, vz * n);
    }
    geo.computeVertexNormals();
    const stone = new Mesh(geo, stepMat);
    stone.position.set(sx, BASE.alleyTop + 0.02, sz);
    stone.rotation.y = rot;
    stone.receiveShadow = true;
    stone.castShadow = true;
    group.add(stone);
  }

  // 门前石阶（补贴建筑底座）
  addBox(group, mats.stoneStepMat, [2.25, 0.13, 0.4], [-0.25, BASE.sidewalk.topY + 0.065, 4.24], { cast: true, name: 'entrance-step' });
  addBox(group, mats.stoneStepMat, [2.4, 0.06, 0.55], [-0.25, BASE.sidewalk.topY + 0.03, 4.43], { cast: false, name: 'entrance-step-low' });

  // ---------- 冬季雪面覆盖（贴图带清扫空洞 + 圆形裁切） ----------
  // 人行道：门口清扫到路缘，留出围栏小径
  {
    const xMin = fullX0;
    const xMax = fullX1;
    const zMin = sidewalkZ0;
    const zMax = sidewalkZ1;
    const holes: SnowHole[] = [
      { ...uvRect(-1.45, 1.02, 3.98, 4.86, xMin, xMax, zMin, zMax), softness: 0.28 },
      { ...uvRect(-0.22, 0.64, 4.78, 6.75, xMin, xMax, zMin, zMax), softness: 0.2 },
      { ...uvRect(-4.48, -3.66, 3.86, 5.17, xMin, xMax, zMin, zMax), softness: 0.25 },
    ];
    snowOverlays.push(
      makeSnowPlane(group, mats, {
        name: 'snow-sidewalk',
        width: fullW,
        depth: sidewalkDepth,
        centerX: 0,
        centerZ: (sidewalkZ0 + sidewalkZ1) / 2,
        surfaceY: BASE.sidewalk.topY,
        seed: 1101,
        holes,
        ragged: 0.028,
        lift: 0.022,
      }),
    );
  }
  // 右侧小巷：靠墙踩出的窄道
  {
    const xMin = alleyX0;
    const xMax = alleyX1;
    const zMin = -4.0;
    const zMax = 4.0;
    const holes: SnowHole[] = [{ ...uvRect(alleyX0 + 0.2, alleyX0 + 0.75, -4.0, 4.0, xMin, xMax, zMin, zMax), softness: 0.22 }];
    snowOverlays.push(
      makeSnowPlane(group, mats, {
        name: 'snow-alley',
        width: alleyW,
        depth: 8.0,
        centerX: (alleyX0 + alleyX1) / 2,
        centerZ: 0,
        surfaceY: BASE.alleyTop,
        seed: 1303,
        holes,
        textureW: 512,
        textureH: 1024,
        ragged: 0.04,
        lift: 0.022,
      }),
    );
  }
  // 左侧步道
  {
    const xMin = leftPathX0;
    const xMax = leftPathX1;
    const zMin = -4.0;
    const zMax = 4.0;
    const holes: SnowHole[] = [{ ...uvRect(-4.28, -3.84, 2.25, 4.0, xMin, xMax, zMin, zMax), softness: 0.3 }];
    snowOverlays.push(
      makeSnowPlane(group, mats, {
        name: 'snow-left-path',
        width: leftPathW,
        depth: 8.0,
        centerX: (leftPathX0 + leftPathX1) / 2,
        centerZ: 0,
        surfaceY: BASE.alleyTop,
        seed: 1404,
        holes,
        textureW: 384,
        textureH: 1024,
        ragged: 0.04,
        lift: 0.022,
      }),
    );
  }
  // 后院
  {
    const xMin = backX0;
    const xMax = backX1;
    const zMin = backZ0;
    const zMax = backZ1;
    const holes: SnowHole[] = [{ ...uvRect(-0.8, 0.45, -4.45, -3.95, xMin, xMax, zMin, zMax), softness: 0.25 }];
    snowOverlays.push(
      makeSnowPlane(group, mats, {
        name: 'snow-backyard',
        width: backX1 - backX0,
        depth: backZ1 - backZ0,
        centerX: xMin + (backX1 - backX0) / 2,
        centerZ: zMin + (backZ1 - backZ0) / 2,
        surfaceY: BASE.backTop,
        seed: 1505,
        holes,
        textureW: 1024,
        textureH: 192,
        ragged: 0.035,
        lift: 0.022,
      }),
    );
  }
  // 左侧庭园土壤上的积雪（更碎、更薄）
  {
    const holes: SnowHole[] = [
      { ...uvRect(-5.5, -4.42, 2.4, 3.35, gardenX0, gardenX1, gardenZ0, gardenZ1), softness: 0.22 },
      { ...uvRect(-5.5, -4.42, -4.3, -0.4, gardenX0, gardenX1, gardenZ0, gardenZ1), softness: 0.15 },
    ];
    snowOverlays.push(
      makeSnowPlane(group, mats, {
        name: 'snow-garden',
        width: gardenW,
        depth: gardenD,
        centerX: (gardenX0 + gardenX1) / 2,
        centerZ: (gardenZ0 + gardenZ1) / 2,
        surfaceY: BASE.gardenTop,
        seed: 1606,
        holes,
        textureW: 384,
        textureH: 1024,
        ragged: 0.06,
        lift: 0.02,
      }),
    );
  }

  setShadow(group, true, true);
  for (const o of snowOverlays) {
    o.mesh.castShadow = false;
    o.mesh.receiveShadow = true;
  }
  for (const g of groundMeshes) g.castShadow = false;
  contact.castShadow = false;
  contact.receiveShadow = false;
  topRing.castShadow = false;
  bottomRing.castShadow = false;
  sideBand.castShadow = false;

  return { group, wetMaterials, snowOverlays };
}
