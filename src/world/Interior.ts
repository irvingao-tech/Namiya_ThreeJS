import {
  BoxGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  Group,
  InstancedMesh,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
} from 'three';
import { HOUSE } from '../config';
import { createRng, pick, randRange } from '../utils/math';
import { addBox, sphere } from './geoUtils';
import type { MaterialLibrary } from './materials';

export interface InteriorBuildResult {
  group: Group;
  pendantBulbMat: MeshStandardMaterial;
  showcaseStripMat: MeshStandardMaterial;
  wavingArm: Group;
}

const GOODS_COLORS = [
  '#e7d8bb',
  '#c04d3a',
  '#4e7c5b',
  '#3f5678',
  '#d2a43b',
  '#8b6242',
  '#4f8a86',
  '#d39ba1',
  '#7ea3c3',
  '#ebe5d6',
  '#a56a3a',
  '#7f3e39',
];

interface BoxItem {
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  rotY: number;
  color: string;
}
interface CanItem {
  x: number;
  y: number;
  z: number;
  r: number;
  h: number;
  color: string;
}
interface BottleItem {
  x: number;
  y: number;
  z: number;
  r: number;
  h: number;
  color: string;
}
interface JarItem {
  x: number;
  y: number;
  z: number;
  r: number;
  h: number;
  color: string;
}

/** 收集货架商品实例，最后统一生成 InstancedMesh 或合批 */
class GoodsBatch {
  boxes: BoxItem[] = [];
  cans: CanItem[] = [];
  bottles: BottleItem[] = [];
  jars: JarItem[] = [];

  box(x: number, baseY: number, z: number, w: number, h: number, d: number, rotY: number, color: string): void {
    this.boxes.push({ x, y: baseY + h / 2, z, w, h, d, rotY, color });
  }

  can(x: number, baseY: number, z: number, r: number, h: number, color: string): void {
    this.cans.push({ x, y: baseY + h / 2, z, r, h, color });
  }

  bottle(x: number, baseY: number, z: number, r: number, h: number, color: string): void {
    this.bottles.push({ x, y: baseY, z, r, h, color });
  }

  jar(x: number, baseY: number, z: number, r: number, h: number, color: string): void {
    this.jars.push({ x, y: baseY, z, r, h, color });
  }

  build(mats: MaterialLibrary, parent: Group): void {
    const q = new Quaternion();
    const pos = new Vector3();
    const scl = new Vector3();
    const m = new Matrix4();
    const color = new Color();

    if (this.boxes.length) {
      const mesh = new InstancedMesh(new BoxGeometry(1, 1, 1), mats.goodsBoxMat, this.boxes.length);
      mesh.name = 'goods-boxes';
      this.boxes.forEach((it, i) => {
        q.setFromAxisAngle(new Vector3(0, 1, 0), it.rotY);
        pos.set(it.x, it.y, it.z);
        scl.set(it.w, it.h, it.d);
        m.compose(pos, q, scl);
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, color.set(it.color));
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      parent.add(mesh);
    }
    if (this.cans.length) {
      const geo = new CylinderGeometry(0.5, 0.5, 1, 12);
      const mesh = new InstancedMesh(geo, mats.goodsCanMat, this.cans.length);
      mesh.name = 'goods-cans';
      this.cans.forEach((it, i) => {
        q.identity();
        pos.set(it.x, it.y, it.z);
        scl.set(it.r * 2, it.h, it.r * 2);
        m.compose(pos, q, scl);
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, color.set(it.color));
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      parent.add(mesh);
    }
    if (this.bottles.length) {
      const profile = [
        new Vector2(0.0, 0),
        new Vector2(0.34, 0),
        new Vector2(0.38, 0.04),
        new Vector2(0.38, 0.56),
        new Vector2(0.24, 0.72),
        new Vector2(0.2, 0.9),
        new Vector2(0.23, 0.94),
        new Vector2(0.2, 1.0),
        new Vector2(0.0, 1.0),
      ];
      const geo = new LatheGeometry(profile, 12);
      const mesh = new InstancedMesh(geo, mats.bottleMat, this.bottles.length);
      mesh.name = 'goods-bottles';
      this.bottles.forEach((it, i) => {
        q.identity();
        pos.set(it.x, it.y, it.z);
        scl.set(it.r * 2, it.h, it.r * 2);
        m.compose(pos, q, scl);
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, color.set(it.color));
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.renderOrder = 1;
      parent.add(mesh);
    }
    if (this.jars.length) {
      const jarGeo = new CylinderGeometry(0.5, 0.46, 1, 14);
      const mesh = new InstancedMesh(jarGeo, mats.goodsJarMat, this.jars.length);
      mesh.name = 'goods-jars';
      this.jars.forEach((it, i) => {
        q.identity();
        pos.set(it.x, it.y + it.h / 2, it.z);
        scl.set(it.r * 2, it.h, it.r * 2);
        m.compose(pos, q, scl);
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, color.set(it.color));
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.castShadow = false;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.renderOrder = 2;
      parent.add(mesh);
      // 罐盖
      const lidGeo = new CylinderGeometry(0.5, 0.5, 0.18, 12);
      const lids = new InstancedMesh(lidGeo, mats.goldMat, this.jars.length);
      lids.name = 'goods-jar-lids';
      this.jars.forEach((it, i) => {
        q.identity();
        pos.set(it.x, it.y + it.h + it.h * 0.04, it.z);
        scl.set(it.r * 2.05, it.r * 0.6, it.r * 2.05);
        m.compose(pos, q, scl);
        lids.setMatrixAt(i, m);
      });
      lids.instanceMatrix.needsUpdate = true;
      lids.castShadow = false;
      lids.frustumCulled = false;
      parent.add(lids);
    }
  }
}

function fillBackShelf(batch: GoodsBatch, rng: () => number, shelfY: number, variant: number): void {
  let x = -1.58;
  const xEnd = 1.08;
  while (x < xEnd) {
    const roll = rng();
    if (variant === 3 && roll < 0.5) {
      const r = randRange(rng, 0.034, 0.05);
      const h = randRange(rng, 0.2, 0.3);
      if (x + r * 2 > xEnd) break;
      batch.bottle(x + r, shelfY, 1.15 + randRange(rng, -0.03, 0.03), r, h, pick(rng, ['#4c7c58', '#6c7b3e', '#8e5c2c', '#6b8c76', '#3a4a3d']));
      x += r * 2 + randRange(rng, 0.02, 0.06);
    } else if (variant === 1 && roll < 0.42) {
      const r = randRange(rng, 0.05, 0.068);
      const h = randRange(rng, 0.14, 0.2);
      if (x + r * 2 > xEnd) break;
      batch.jar(x + r, shelfY, 1.16 + randRange(rng, -0.02, 0.02), r, h, pick(rng, ['#f3e1b6', '#f1c4ae', '#e7d4a0', '#d9c4a1']));
      x += r * 2 + randRange(rng, 0.03, 0.07);
    } else if (roll < 0.7) {
      const r = randRange(rng, 0.043, 0.06);
      const h = randRange(rng, 0.12, 0.22);
      if (x + r * 2 > xEnd) break;
      batch.can(x + r, shelfY, 1.14 + randRange(rng, -0.03, 0.03), r, h, pick(rng, GOODS_COLORS));
      x += r * 2 + randRange(rng, 0.025, 0.06);
    } else {
      const w = randRange(rng, 0.12, 0.27);
      const h = randRange(rng, 0.11, 0.3);
      const d = randRange(rng, 0.13, 0.22);
      if (x + w > xEnd) break;
      batch.box(x + w / 2, shelfY, 1.16, w, h, d, randRange(rng, -0.12, 0.12), pick(rng, GOODS_COLORS));
      x += w + randRange(rng, 0.012, 0.035);
    }
  }
}

function fillSideShelf(batch: GoodsBatch, rng: () => number, shelfY: number, variant: number): void {
  let z = 1.5;
  const zEnd = 3.28;
  const x = -1.69;
  while (z < zEnd) {
    const roll = rng();
    if (variant === 2 && roll < 0.42) {
      const r = randRange(rng, 0.032, 0.048);
      const h = randRange(rng, 0.19, 0.28);
      if (z + r * 2 > zEnd) break;
      batch.bottle(x + randRange(rng, -0.025, 0.025), shelfY, z + r, r, h, pick(rng, ['#4c7c58', '#6c7b3e', '#8e5c2c', '#6b8c76']));
      z += r * 2 + 0.035;
    } else if (roll < 0.54) {
      const r = randRange(rng, 0.042, 0.058);
      const h = randRange(rng, 0.12, 0.21);
      if (z + r * 2 > zEnd) break;
      batch.can(x, shelfY, z + r, r, h, pick(rng, GOODS_COLORS));
      z += r * 2 + 0.04;
    } else {
      const w = randRange(rng, 0.11, 0.24);
      const h = randRange(rng, 0.11, 0.27);
      const d = randRange(rng, 0.13, 0.21);
      if (z + w > zEnd) break;
      batch.box(x, shelfY, z + w / 2, d, h, w, 0, pick(rng, GOODS_COLORS));
      z += w + 0.022;
    }
  }
}

function fillGondola(batch: GoodsBatch, rng: () => number, shelfY: number): void {
  let x = -1.28;
  const xEnd = 0.14;
  while (x < xEnd) {
    const w = randRange(rng, 0.1, 0.22);
    const h = randRange(rng, 0.1, 0.24);
    const d = randRange(rng, 0.14, 0.22);
    if (x + w > xEnd) break;
    if (rng() > 0.38) batch.box(x + w / 2, shelfY, 2.15, w, h, d, randRange(rng, -0.1, 0.1), pick(rng, GOODS_COLORS));
    else batch.can(x + 0.06, shelfY, 2.15, 0.055, randRange(rng, 0.12, 0.2), pick(rng, GOODS_COLORS));
    x += w + randRange(rng, 0.02, 0.045);
  }
}

export function addMilkBottle(group: Group, mats: MaterialLibrary, x: number, y: number, z: number, scale = 1): Group {
  const g = new Group();
  g.name = 'milk-bottle';
  const profile = [
    new Vector2(0, 0),
    new Vector2(0.046, 0),
    new Vector2(0.05, 0.018),
    new Vector2(0.05, 0.115),
    new Vector2(0.036, 0.16),
    new Vector2(0.03, 0.2),
    new Vector2(0.035, 0.228),
    new Vector2(0.028, 0.245),
    new Vector2(0, 0.245),
  ];
  const bottle = new Mesh(new LatheGeometry(profile, 16), mats.milkBottleMat);
  bottle.castShadow = true;
  bottle.receiveShadow = true;
  g.add(bottle);
  // 瓶口铝箔与红蓝条
  const cap = new Mesh(new CylinderGeometry(0.031, 0.033, 0.014, 14), mats.galvanizedMat);
  cap.position.y = 0.25;
  g.add(cap);
  const band = new Mesh(new CylinderGeometry(0.0515, 0.0515, 0.026, 16), mats.blueMetalMat);
  band.position.y = 0.08;
  band.castShadow = false;
  g.add(band);
  const bandRed = new Mesh(new CylinderGeometry(0.052, 0.052, 0.014, 16), mats.redPlasticMat);
  bandRed.position.y = 0.105;
  g.add(bandRed);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  group.add(g);
  return g;
}

function addCandyJar(group: Group, mats: MaterialLibrary, x: number, y: number, z: number, rng: () => number, r = 0.09, h = 0.28): void {
  const g = new Group();
  g.name = 'candy-jar';
  const profile = [
    new Vector2(0, 0),
    new Vector2(r * 0.86, 0),
    new Vector2(r, 0.02),
    new Vector2(r * 1.02, h * 0.8),
    new Vector2(r * 0.86, h * 0.9),
    new Vector2(r * 0.7, h * 0.94),
    new Vector2(r * 0.7, h),
    new Vector2(0, h),
  ];
  const glass = new Mesh(new LatheGeometry(profile, 18), mats.jarGlassMat);
  glass.castShadow = false;
  glass.renderOrder = 3;
  g.add(glass);
  // 木/金属盖
  const lid = new Mesh(new CylinderGeometry(r * 0.78, r * 0.8, 0.035, 18), mats.woodTrimMat);
  lid.position.y = h + 0.015;
  lid.castShadow = true;
  g.add(lid);
  const knob = new Mesh(new SphereGeometry(0.028, 10, 8), mats.woodTrimMat);
  knob.position.y = h + 0.052;
  knob.castShadow = true;
  g.add(knob);
  // 糖果内容
  const candyColors = ['#d64235', '#e7b83d', '#3e8e6e', '#4e79b7', '#e18a3c', '#d38caa', '#f1e4c4'];
  const count = 13;
  const geo = new SphereGeometry(0.5, 8, 6);
  const candies = new InstancedMesh(geo, mats.candyMat, count);
  const m = new Matrix4();
  const q = new Quaternion();
  const pos = new Vector3();
  const scl = new Vector3();
  const col = new Color();
  for (let i = 0; i < count; i++) {
    const a = rng() * Math.PI * 2;
    const rad = Math.sqrt(rng()) * r * 0.55;
    pos.set(Math.cos(a) * rad, 0.036 + rng() * h * 0.42, Math.sin(a) * rad);
    scl.setScalar(randRange(rng, 0.038, 0.055));
    m.compose(pos, q, scl);
    candies.setMatrixAt(i, m);
    candies.setColorAt(i, col.set(pick(rng, candyColors)));
  }
  candies.instanceMatrix.needsUpdate = true;
  if (candies.instanceColor) candies.instanceColor.needsUpdate = true;
  candies.castShadow = false;
  candies.renderOrder = 1;
  g.add(candies);
  // 标签小纸片
  const label = new Mesh(new PlaneGeometry(r * 0.9, h * 0.26), new MeshStandardMaterial({ color: 0xf0e4c8, roughness: 0.85 }));
  label.position.set(0, h * 0.4, r * 0.97);
  g.add(label);
  g.position.set(x, y, z);
  group.add(g);
}

function addToyCar(group: Group, mats: MaterialLibrary, x: number, y: number, z: number, scale = 1, rotY = 0): Group {
  const g = new Group();
  g.name = 'toy-car';
  const body = addBox(g, mats.toyRedMat, [0.21, 0.065, 0.1], [0, 0.062, 0], { name: 'toy-car-body' });
  body.castShadow = true;
  addBox(g, mats.warmWhiteMat, [0.19, 0.01, 0.085], [0, 0.098, 0], { cast: false });
  addBox(g, mats.toyBlueMat, [0.105, 0.062, 0.088], [-0.015, 0.128, 0], { name: 'toy-car-cabin' });
  addBox(g, mats.toyBlueMat, [0.1, 0.012, 0.092], [-0.015, 0.162, 0], { cast: false });
  // 车窗
  for (const side of [-1, 1]) {
    addBox(g, mats.clearGlassMat, [0.075, 0.036, 0.004], [-0.015, 0.128, side * 0.046], { cast: false });
  }
  addBox(g, mats.clearGlassMat, [0.004, 0.036, 0.07], [0.039, 0.128, 0], { cast: false });
  // 车轮
  const wheelGeo = new CylinderGeometry(0.032, 0.032, 0.028, 12);
  for (const sx of [-0.065, 0.065]) {
    for (const sz of [-0.055, 0.055]) {
      const wheel = new Mesh(wheelGeo, mats.ironMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(sx, 0.035, sz);
      wheel.castShadow = true;
      g.add(wheel);
      const hub = new Mesh(new CylinderGeometry(0.012, 0.012, 0.031, 8), mats.warmWhiteMat);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(sx, 0.035, sz);
      g.add(hub);
    }
  }
  // 小保险杠
  addBox(g, mats.galvanizedMat, [0.014, 0.022, 0.11], [0.11, 0.04, 0], { cast: false });
  addBox(g, mats.galvanizedMat, [0.014, 0.022, 0.11], [-0.11, 0.04, 0], { cast: false });
  g.position.set(x, y, z);
  g.rotation.y = rotY;
  g.scale.setScalar(scale);
  group.add(g);
  return g;
}

function addManekiNeko(group: Group, mats: MaterialLibrary, x: number, y: number, z: number): Group {
  const g = new Group();
  g.name = 'maneki-neko';
  const white = new MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.32, metalness: 0.0 });
  const pink = new MeshStandardMaterial({ color: 0xe7a09e, roughness: 0.5 });
  const black = new MeshStandardMaterial({ color: 0x1d1a18, roughness: 0.4 });
  const red = new MeshStandardMaterial({ color: 0xb53525, roughness: 0.45 });
  const gold = mats.goldMat;
  // 身体
  const body = sphere(g, white, 0.14, [0, 0.145, 0], [1.0, 1.12, 0.86], 'cat-body');
  body.castShadow = true;
  // 底座
  const base = new Mesh(new CylinderGeometry(0.135, 0.15, 0.035, 20), mats.woodDarkMat);
  base.position.y = 0.018;
  base.castShadow = true;
  g.add(base);
  // 头
  const head = sphere(g, white, 0.125, [0, 0.33, 0.012], [1.08, 0.94, 0.96], 'cat-head');
  head.castShadow = true;
  // 耳朵
  for (const side of [-1, 1]) {
    const ear = new Mesh(new CylinderGeometry(0.004, 0.065, 0.13, 4), white);
    ear.position.set(side * 0.088, 0.425, 0.01);
    ear.rotation.z = side * -0.24;
    ear.rotation.y = Math.PI / 4;
    ear.castShadow = true;
    g.add(ear);
    const inner = new Mesh(new CylinderGeometry(0.003, 0.036, 0.08, 4), pink);
    inner.position.set(side * 0.087, 0.42, 0.042);
    inner.rotation.z = side * -0.24;
    inner.rotation.y = Math.PI / 4;
    g.add(inner);
  }
  // 眼睛、鼻子、胡须
  for (const side of [-1, 1]) {
    sphere(g, black, 0.017, [side * 0.05, 0.345, 0.123], [1, 1.15, 0.6]);
    // 眼白高光
    sphere(g, white, 0.006, [side * 0.05 + 0.006, 0.352, 0.13]);
    // 胡须
    for (let k = 0; k < 2; k++) {
      const w = addBox(g, black, [0.085, 0.004, 0.004], [side * 0.115, 0.295 - k * 0.025, 0.112], { cast: false, rot: [0, 0, side * (k === 0 ? 0.12 : -0.08)] });
      w.castShadow = false;
    }
  }
  sphere(g, pink, 0.014, [0, 0.31, 0.127], [1.2, 0.8, 0.8]);
  // 红色项圈与铃铛
  const collar = new Mesh(new TorusGeometry(0.092, 0.016, 8, 24), red);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.255, 0.01);
  collar.castShadow = true;
  g.add(collar);
  sphere(g, gold, 0.028, [0, 0.235, 0.097]);
  addBox(g, black, [0.035, 0.004, 0.004], [0, 0.232, 0.124], { cast: false });
  // 举起的左爪：独立枢轴用于招手动画
  const wavingArm = new Group();
  wavingArm.name = 'maneki-neko-waving-arm';
  wavingArm.position.set(-0.113, 0.228, 0.055);
  sphere(g, white, 0.049, [-0.113, 0.228, 0.055]);
  sphere(wavingArm, white, 0.046, [0, 0.078, 0], [0.87, 2.18, 0.88]);
  sphere(wavingArm, white, 0.05, [0, 0.172, 0], [1, 1.1, 0.84]);
  sphere(wavingArm, pink, 0.021, [0, 0.16, 0.038], [1.1, 0.9, 0.35]);
  for (const i of [-1, 0, 1]) {
    sphere(wavingArm, pink, 0.009, [i * 0.021, 0.195 - Math.abs(i)*0.007, 0.036], [1, 1.2, 0.5]);
  }
  wavingArm.children.forEach(part => { part.userData.noBatch = true; });
  g.add(wavingArm);
  // 右爪与金币
  const arm = new Mesh(new CylinderGeometry(0.03, 0.034, 0.13, 10), white);
  arm.position.set(0.12, 0.245, 0.075);
  arm.rotation.z = -0.55;
  arm.castShadow = true;
  g.add(arm);
  const coin = new Mesh(new CylinderGeometry(0.085, 0.085, 0.018, 20), gold);
  coin.rotation.x = Math.PI / 2;
  coin.scale.set(0.86, 1, 1.08);
  coin.position.set(0.11, 0.22, 0.125);
  coin.castShadow = true;
  g.add(coin);
  // 金币上的墨字简化
  addBox(g, black, [0.008, 0.05, 0.004], [0.11, 0.225, 0.138], { cast: false });
  addBox(g, black, [0.034, 0.008, 0.004], [0.11, 0.245, 0.138], { cast: false });
  addBox(g, black, [0.034, 0.008, 0.004], [0.11, 0.21, 0.138], { cast: false });
  // 身上的花纹
  sphere(g, new MeshStandardMaterial({ color: 0xd8a23f, roughness: 0.45 }), 0.03, [0.0, 0.145, 0.112], [1.2, 1.2, 0.25]);
  g.position.set(x, y, z);
  g.rotation.y = -0.18;
  group.add(g);
  return wavingArm;
}

export function buildInterior(mats: MaterialLibrary): InteriorBuildResult {
  const group = new Group();
  group.name = 'interior';
  const I = HOUSE.interior;
  const rng = createRng(20250308);
  const xc = (I.xMin + I.xMax) / 2;
  const zc = (I.zMin + I.zMax) / 2;
  const width = I.xMax - I.xMin;
  const depth = I.zMax - I.zMin;
  const floorTop = 0.22;

  // 室内地面、围合墙和天花（补全内部，避免旋转视角时穿帮）
  const floor = addBox(group, mats.floorMaterial(width, depth), [width, 0.04, depth], [xc, floorTop - 0.02, zc], { cast: false });
  floor.receiveShadow = true;
  addBox(group, mats.plasterInteriorMat, [width, I.ceilY - floorTop, 0.06], [xc, (I.ceilY + floorTop) / 2, I.zMin - 0.03], { cast: false });
  addBox(group, mats.plasterInteriorMat, [0.06, I.ceilY - floorTop, depth], [I.xMin - 0.03, (I.ceilY + floorTop) / 2, zc], { cast: false });
  addBox(group, mats.plasterInteriorMat, [0.06, I.ceilY - floorTop, depth], [I.xMax + 0.03, (I.ceilY + floorTop) / 2, zc], { cast: false });
  addBox(group, mats.woodDarkMat, [width + 0.08, 0.05, depth + 0.08], [xc, I.ceilY + 0.025, zc], { cast: false, receive: true });
  // 室内顶梁
  addBox(group, mats.woodTrimMat, [width, 0.12, 0.12], [xc, I.ceilY - 0.065, 2.2], { cast: false });
  addBox(group, mats.woodTrimMat, [width, 0.12, 0.12], [xc, I.ceilY - 0.065, 1.25], { cast: false });
  // 门口内侧的暖色木饰面侧墙
  addBox(group, mats.woodTrimMat, [0.09, 2.3, 0.14], [I.xMin + 0.045, 1.38, 3.86], { cast: false });
  addBox(group, mats.woodTrimMat, [0.09, 2.3, 0.14], [I.xMax - 0.045, 1.38, 3.86], { cast: false });

  const batch = new GoodsBatch();

  // ---------- 后墙主货架 ----------
  const shelfXs = { x0: -1.62, x1: 1.12 };
  const shelfCentersY = [0.48, 0.92, 1.36, 1.8, 2.24, 2.62];
  const shelfZ = 1.15;
  // 背板
  addBox(group, mats.woodLightMat, [shelfXs.x1 - shelfXs.x0 + 0.08, 2.36, 0.035], [(shelfXs.x0 + shelfXs.x1) / 2, 1.43, 0.98], { cast: false });
  // 两侧立板
  addBox(group, mats.woodTrimMat, [0.055, 2.38, 0.34], [shelfXs.x0 - 0.02, 1.42, shelfZ], { cast: false });
  addBox(group, mats.woodTrimMat, [0.055, 2.38, 0.34], [shelfXs.x1 + 0.02, 1.42, shelfZ], { cast: false });
  // 层板
  for (const cy of shelfCentersY) {
    addBox(group, mats.woodLightMat, [shelfXs.x1 - shelfXs.x0 + 0.08, 0.045, 0.33], [(shelfXs.x0 + shelfXs.x1) / 2, cy, shelfZ], { cast: false });
  }
  // 商品与价签
  for (let i = 0; i < shelfCentersY.length - 1; i++) {
    const base = shelfCentersY[i] + 0.0225;
    fillBackShelf(batch, rng, base, i);
    // 层板前沿的白色价签
    for (let k = 0; k < 6; k++) {
      batch.box(-1.42 + k * 0.46 + randRange(rng, -0.05, 0.05), shelfCentersY[i] + 0.012, 1.323, 0.085, 0.035, 0.008, 0, '#f2ead7');
    }
  }
  // ---------- 左侧靠墙货架 ----------
  const sideX = -1.7;
  addBox(group, mats.woodLightMat, [0.035, 2.36, 2.05], [-1.87, 1.43, 2.4], { cast: false });
  addBox(group, mats.woodTrimMat, [0.34, 2.36, 0.05], [sideX, 1.42, 1.36], { cast: false });
  addBox(group, mats.woodTrimMat, [0.34, 2.36, 0.05], [sideX, 1.42, 3.42], { cast: false });
  const sideShelfY = [0.48, 0.92, 1.36, 1.8, 2.24];
  for (const cy of sideShelfY) {
    addBox(group, mats.woodLightMat, [0.33, 0.045, 2.05], [sideX, cy, 2.39], { cast: false });
  }
  for (let i = 0; i < sideShelfY.length - 1; i++) {
    fillSideShelf(batch, rng, sideShelfY[i] + 0.0225, i);
  }

  // ---------- 中间矮货架（第二层陈列，形成前后纵深） ----------
  const gX0 = -1.4;
  const gX1 = 0.22;
  const gZ = 2.15;
  addBox(group, mats.woodTrimMat, [0.05, 1.12, 0.34], [gX0, 0.78, gZ], { cast: false });
  addBox(group, mats.woodTrimMat, [0.05, 1.12, 0.34], [gX1, 0.78, gZ], { cast: false });
  addBox(group, mats.woodLightMat, [gX1 - gX0, 0.045, 0.34], [(gX0 + gX1) / 2, 1.12, gZ], { cast: false });
  addBox(group, mats.woodLightMat, [gX1 - gX0 - 0.06, 0.045, 0.31], [(gX0 + gX1) / 2, 0.78, gZ], { cast: false });
  addBox(group, mats.woodLightMat, [gX1 - gX0 - 0.06, 0.045, 0.31], [(gX0 + gX1) / 2, 0.46, gZ], { cast: false });
  addBox(group, mats.woodDarkMat, [gX1 - gX0 + 0.02, 0.055, 0.36], [(gX0 + gX1) / 2, 1.17, gZ], { cast: false });
  fillGondola(batch, rng, 0.485);
  fillGondola(batch, rng, 0.805);
  fillGondola(batch, rng, 1.2);

  // ---------- 柜台 ----------
  const counterX0 = -1.38;
  const counterX1 = -0.16;
  const cw = counterX1 - counterX0;
  const counterCx = (counterX0 + counterX1) / 2;
  const counterZ = 2.72;
  addBox(group, mats.woodTrimMat, [cw, 0.86, 0.43], [counterCx, 0.65, counterZ], { cast: false });
  // 柜台正面的竖向木条装饰
  for (let i = 0; i < 8; i++) {
    addBox(group, mats.woodLightMat, [0.045, 0.7, 0.02], [counterX0 + 0.1 + i * 0.146, 0.65, counterZ + 0.225], { cast: false });
  }
  addBox(group, mats.woodLightMat, [cw + 0.09, 0.06, 0.5], [counterCx, 1.11, counterZ], { cast: false });
  const counterTopY = 1.14 + 0.005;
  // 台面：三只玻璃糖果罐
  addCandyJar(group, mats, -1.24, counterTopY, 2.74, rng, 0.092, 0.27);
  addCandyJar(group, mats, -1.03, counterTopY, 2.78, rng, 0.086, 0.25);
  addCandyJar(group, mats, -0.82, counterTopY, 2.72, rng, 0.094, 0.3);
  // 牛奶瓶与玩具车
  addMilkBottle(group, mats, -0.6, counterTopY, 2.78, 1.15);
  addMilkBottle(group, mats, -0.5, counterTopY, 2.74, 1.15);
  addToyCar(group, mats, -0.31, counterTopY, 2.77, 0.92, -0.45);
  // 柜台上的小木盒与旧秤
  addBox(group, mats.woodLightMat, [0.16, 0.055, 0.12], [counterX0 + 0.09, counterTopY + 0.0275, 2.59], { cast: false });
  addBox(group, mats.goldMat, [0.1, 0.018, 0.08], [counterX0 + 0.09, counterTopY + 0.065, 2.59], { cast: false });
  addBox(group, mats.ironMat, [0.014, 0.13, 0.014], [counterX0 + 0.09, counterTopY + 0.13, 2.56], { cast: false });

  batch.build(mats, group);

  // ---------- 吊灯 ----------
  const pendantX = -0.18;
  const pendantZ = 3.18;
  addBox(group, mats.ironMat, [0.014, 0.3, 0.014], [pendantX, I.ceilY - 0.17, pendantZ], { cast: false });
  const shade = new Mesh(new CylinderGeometry(0.06, 0.19, 0.13, 16, 1, true), mats.mintTrimMat);
  shade.position.set(pendantX, I.ceilY - 0.36, pendantZ);
  shade.material = mats.mintTrimMat.clone();
  (shade.material as MeshStandardMaterial).side = DoubleSide;
  shade.castShadow = false;
  group.add(shade);
  const pendantBulbMat = new MeshStandardMaterial({
    color: 0xfff1d2,
    emissive: 0xffb45a,
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });
  const bulb = new Mesh(new SphereGeometry(0.058, 16, 12), pendantBulbMat);
  bulb.position.set(pendantX, I.ceilY - 0.43, pendantZ);
  bulb.castShadow = false;
  group.add(bulb);

  // ---------- 右侧橱窗内部 ----------
  const W = HOUSE.displayWindow;
  const N = HOUSE.displayNiche;
  const wCx = (W.xMin + W.xMax) / 2;
  const wCy = (W.yMin + W.yMax) / 2;
  const wW = W.xMax - W.xMin;
  const wH = W.yMax - W.yMin;
  const nicheDepth = 4.02 - N.zBack;
  // 橱窗内壁/顶底板
  addBox(group, mats.plasterInteriorMat, [wW + 0.04, wH + 0.04, 0.04], [wCx, wCy, N.zBack - 0.02], { cast: false });
  addBox(group, mats.warmWhiteMat, [wW + 0.04, 0.045, nicheDepth], [wCx, W.yMin - 0.02, N.zBack + nicheDepth / 2], { cast: false });
  addBox(group, mats.woodDarkMat, [wW + 0.04, 0.045, nicheDepth], [wCx, W.yMax + 0.02, N.zBack + nicheDepth / 2], { cast: false });
  addBox(group, mats.woodLightMat, [0.045, wH, nicheDepth], [W.xMin - 0.02, wCy, N.zBack + nicheDepth / 2], { cast: false });
  addBox(group, mats.woodLightMat, [0.045, wH, nicheDepth], [W.xMax + 0.02, wCy, N.zBack + nicheDepth / 2], { cast: false });
  // 橱窗内背板上的旧海报
  const poster = new Mesh(new PlaneGeometry(0.82, 0.61), mats.windowPosterMat);
  poster.name = 'window-poster';
  poster.position.set(wCx - 0.02, 1.96, N.zBack + 0.015);
  group.add(poster);
  // 木相框
  addBox(group, mats.woodTrimMat, [0.9, 0.055, 0.045], [wCx - 0.02, 2.29, N.zBack + 0.035], { cast: false });
  addBox(group, mats.woodTrimMat, [0.9, 0.055, 0.045], [wCx - 0.02, 1.63, N.zBack + 0.035], { cast: false });
  addBox(group, mats.woodTrimMat, [0.055, 0.67, 0.045], [wCx - 0.02 - 0.425, 1.96, N.zBack + 0.035], { cast: false });
  addBox(group, mats.woodTrimMat, [0.055, 0.67, 0.045], [wCx - 0.02 + 0.425, 1.96, N.zBack + 0.035], { cast: false });
  // 招财猫与成组小商品
  const wavingArm = addManekiNeko(group, mats, 2.63, 1.085, 3.755);
  addCandyJar(group, mats, 1.72, 1.12, 3.88, rng, 0.062, 0.17);
  addCandyJar(group, mats, 1.9, 1.12, 3.92, rng, 0.055, 0.15);
  for (let i = 0; i < 3; i++) {
    const tin = new Mesh(new CylinderGeometry(0.07, 0.07, 0.05, 16), i === 0 ? mats.toyRedMat : i === 1 ? mats.goldMat : mats.mintTrimMat);
    tin.position.set(2.28 + i * 0.015, 1.155 + i * 0.052, 3.82 + i * 0.02);
    tin.rotation.y = i * 0.5;
    tin.castShadow = false;
    group.add(tin);
  }
  addBox(group, mats.woodLightMat, [0.18, 0.12, 0.14], [2.06, 1.18, 3.78], { cast: false });
  addBox(group, mats.woodLightMat, [0.15, 0.09, 0.12], [2.045, 1.285, 3.79], { cast: false });
  // 橱窗内顶部隐藏灯带
  const showcaseStripMat = new MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffc37d, emissiveIntensity: 0.6, roughness: 0.35 });
  addBox(group, showcaseStripMat, [wW - 0.22, 0.022, 0.045], [wCx, W.yMax - 0.055, 3.8], { cast: false, name: 'showcase-light-strip' });

  // 地面上的小物件：台阶旁的玩具车（与柜台呼应）
  addToyCar(group, mats, 0.22, 0.20, 4.24, 0.95, 2.3);

  return { group, pendantBulbMat, showcaseStripMat, wavingArm };
}
