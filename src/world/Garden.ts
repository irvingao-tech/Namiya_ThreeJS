import {
  Color,
  Euler,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  Vector3,
  Mesh,
} from 'three';
import { PARTICLE_BUDGET, SEASON_CONFIG, type ResolvedQuality, type SeasonWeights } from '../config';
import { createRng, randRange } from '../utils/math';
import type { MaterialLibrary } from './materials';

interface BushDef {
  x: number;
  z: number;
  radius: number;
  height: number;
  hydrangea: number;
  phase: number;
}

interface BushRuntime {
  def: BushDef;
  group: Group;
  leaves: InstancedMesh;
  leafPos: Vector3[];
  leafQuat: Quaternion[];
  leafScale: number[];
  leafPick: number[];
}

interface Puff {
  x: number;
  y: number;
  z: number;
  scale: number;
  pick: number;
}

// 右侧灌木整体外移 0.26 m：给叶片、绣球与雪团留出离开墙面的空间；左侧灌木限制在围栏外
const RIGHT_BUSH_X = 4.16;
const LEFT_BUSH_X = -4.96;
const BUSH_DEFS: BushDef[] = [
  // 右侧沿墙：夏季蓝紫绣球的主角
  { x: RIGHT_BUSH_X, z: 3.25, radius: 0.42, height: 0.78, hydrangea: 1.15, phase: 0.2 },
  { x: RIGHT_BUSH_X, z: 2.35, radius: 0.4, height: 0.72, hydrangea: 1.0, phase: 1.1 },
  { x: RIGHT_BUSH_X, z: 1.4, radius: 0.44, height: 0.82, hydrangea: 1.2, phase: 2.0 },
  { x: RIGHT_BUSH_X, z: 0.45, radius: 0.42, height: 0.75, hydrangea: 1.0, phase: 2.9 },
  { x: RIGHT_BUSH_X, z: -0.5, radius: 0.4, height: 0.7, hydrangea: 0.95, phase: 3.7 },
  { x: RIGHT_BUSH_X, z: -1.45, radius: 0.44, height: 0.82, hydrangea: 1.1, phase: 4.4 },
  { x: RIGHT_BUSH_X, z: -2.4, radius: 0.42, height: 0.74, hydrangea: 0.95, phase: 5.2 },
  { x: RIGHT_BUSH_X, z: -3.3, radius: 0.38, height: 0.66, hydrangea: 0.75, phase: 5.9 },
  // 左侧庭园：围栏与树脚
  { x: LEFT_BUSH_X, z: 2.42, radius: 0.48, height: 0.74, hydrangea: 0.9, phase: 0.6 },
  { x: -5.39, z: 0.04, radius: 0.29, height: 0.7, hydrangea: 0.8, phase: 1.8 },
  { x: -5.96, z: -1.4, radius: 0.31, height: 0.78, hydrangea: 0.85, phase: 2.6 },
  { x: -4.81, z: -3.47, radius: 0.32, height: 0.7, hydrangea: 0.7, phase: 3.5 },
  { x: -4.72, z: 3.21, radius: 0.24, height: 0.58, hydrangea: 0.45, phase: 4.8 },
  // 小巷尽头与后院角落的小灌丛（后角落灌木移到庭园带内，避免贴入左后墙角）
  { x: 4.78, z: -3.7, radius: 0.34, height: 0.5, hydrangea: 0.2, phase: 5.4 },
  { x: -4.08, z: -3.45, radius: 0.3, height: 0.46, hydrangea: 0.25, phase: 0.9 },
];

// 世界坐标安全范围：右墙外表面约 x=3.68，叶片/绣球/雪团的中心不能低于 3.92；
// 围栏内表面约 x=-4.42，左侧植被中心不能高于 -4.55。
// 这些约束按“叶片卡片对角线最大外延 + 摇摆位移”留出余量：卡片半对角线最大约 0.21 m，摇摆约 0.02 m
const PLANT_RIGHT_MIN_X = 3.98;
const PLANT_LEFT_MAX_X = -4.72;
const PUFF_RIGHT_MIN_X = 4.02;
const PUFF_LEFT_MAX_X = -4.82;
const SNOW_RIGHT_MIN_X = 3.98;
const SNOW_LEFT_MAX_X = -4.78;

function reflectLocalX(value: number, min?: number, max?: number): number {
  let v = value;
  if (min !== undefined && v < min) v = 2 * min - v;
  if (max !== undefined && v > max) v = 2 * max - v;
  if (min !== undefined) v = Math.max(min, v);
  if (max !== undefined) v = Math.min(max, v);
  return v;
}

export class GardenSystem {
  readonly group = new Group();
  private readonly bushes: BushRuntime[] = [];
  private readonly puffs: Puff[] = [];
  private readonly hydrangeaMesh: InstancedMesh;
  private readonly rng = createRng(31415);
  private currentQuality: ResolvedQuality = 'high';
  private bushBudget: number = PARTICLE_BUDGET.bushLeaf.high;
  private hydrangeaBudget: number = PARTICLE_BUDGET.hydrangeaPuffs.high;
  private swayAmp = 0.8;

  constructor(mats: MaterialLibrary) {
    this.group.name = 'garden-bushes';
    const rng = this.rng;
    const leafGeo = new PlaneGeometry(0.26, 0.26);

    for (let bi = 0; bi < BUSH_DEFS.length; bi++) {
      const def = BUSH_DEFS[bi];
      const group = new Group();
      group.name = `bush-${bi}`;
      const baseY = def.x > 0 ? 0.055 : 0.05;
      group.position.set(def.x, baseY, def.z);

      const maxPerBush = Math.ceil(PARTICLE_BUDGET.bushLeaf.high / BUSH_DEFS.length) + 8;
      const leafMesh = new InstancedMesh(leafGeo, mats.bushMat, maxPerBush);
      leafMesh.name = `bush-leaves-${bi}`;
      leafMesh.frustumCulled = false;
      leafMesh.castShadow = true;
      leafMesh.receiveShadow = false;
      leafMesh.renderOrder = 1;
      leafMesh.instanceMatrix.setUsage(35048);

      const rt: BushRuntime = { def, group, leaves: leafMesh, leafPos: [], leafQuat: [], leafScale: [], leafPick: [] };
      const euler = new Euler();
      const isRight = def.x > 0;
      const leafMin = isRight ? PLANT_RIGHT_MIN_X - def.x : undefined;
      const leafMax = isRight ? undefined : PLANT_LEFT_MAX_X - def.x;
      for (let i = 0; i < maxPerBush; i++) {
        // 半球形灌丛：底部略窄，顶部和外围长叶
        const theta = rng() * Math.PI * 2;
        const rr = def.radius * Math.pow(rng(), 0.5);
        const y = Math.pow(rng(), 0.72) * def.height;
        const radial = Math.sqrt(Math.max(0.05, 1 - Math.pow((y - def.height * 0.35) / (def.height * 0.95), 2)));
        const r2 = rr * radial * 0.85 + 0.06;
        // 贴墙/贴围栏一侧的叶片以安全界线折回，避免叶卡片插进墙体或围栏
        const lx = reflectLocalX(Math.cos(theta) * r2 * 1.05, leafMin, leafMax);
        rt.leafPos.push(new Vector3(lx, 0.06 + y, Math.sin(theta) * r2));
        euler.set(randRange(rng, -1.1, 1.1), randRange(rng, -Math.PI, Math.PI), randRange(rng, -1.2, 1.2));
        rt.leafQuat.push(new Quaternion().setFromEuler(euler));
        rt.leafScale.push(randRange(rng, 0.62, 1.15));
        rt.leafPick.push(rng());
      }
      leafMesh.count = 0;
      group.add(leafMesh);
      this.bushes.push(rt);
      this.group.add(group);

      // 绣球花团：布置在灌丛顶部与外侧
      const puffCount = Math.round(def.hydrangea * 8.5);
      for (let p = 0; p < puffCount; p++) {
        const a = rng() * Math.PI * 2;
        const r = def.radius * randRange(rng, 0.35, 0.8);
        const y = def.height * randRange(rng, 0.62, 0.98);
        let px = def.x + Math.cos(a) * r;
        if (isRight) {
          if (px < PUFF_RIGHT_MIN_X) px = 2 * PUFF_RIGHT_MIN_X - px;
          px = Math.min(px, def.x + def.radius * 0.92);
        } else {
          if (px > PUFF_LEFT_MAX_X) px = 2 * PUFF_LEFT_MAX_X - px;
          px = Math.max(px, def.x - def.radius * 0.92);
        }
        this.puffs.push({
          x: px,
          y: baseY + y,
          z: def.z + Math.sin(a) * r,
          scale: randRange(rng, 0.13, 0.215),
          pick: rng(),
        });
      }

      // 冬季雪团：压在灌丛朝上的顶部
      const snowGroup = new Group();
      snowGroup.name = `bush-snow-${bi}`;
      for (let s = 0; s < 2; s++) {
        const a = randRange(rng, 0, Math.PI * 2);
        const r = def.radius * randRange(rng, 0.12, 0.42);
        const blob = new Mesh(new SphereGeometry(1, 9, 6), mats.snowPlainMat);
        const sx = reflectLocalX(
          Math.cos(a) * r,
          isRight ? SNOW_RIGHT_MIN_X - def.x : undefined,
          !isRight ? SNOW_LEFT_MAX_X - def.x : undefined,
        );
        blob.position.set(sx, def.height * randRange(rng, 0.82, 0.93), Math.sin(a) * r);
        blob.scale.set(def.radius * randRange(rng, 0.24, 0.4), randRange(rng, 0.05, 0.085), def.radius * randRange(rng, 0.2, 0.32));
        blob.castShadow = false;
        blob.receiveShadow = true;
        snowGroup.add(blob);
      }
      group.add(snowGroup);
    }

    // 绣球花团全局实例
    const totalPuffs = this.puffs.length;
    this.hydrangeaMesh = new InstancedMesh(new IcosahedronGeometry(1, 1), mats.hydrangeaMat, totalPuffs);
    this.hydrangeaMesh.name = 'hydrangea-puffs';
    this.hydrangeaMesh.frustumCulled = false;
    this.hydrangeaMesh.castShadow = false;
    this.hydrangeaMesh.receiveShadow = false;
    this.hydrangeaMesh.count = 0;
    this.hydrangeaMesh.instanceMatrix.setUsage(35048);
    this.group.add(this.hydrangeaMesh);
  }

  setQuality(quality: ResolvedQuality): void {
    this.currentQuality = quality;
    this.bushBudget = PARTICLE_BUDGET.bushLeaf[quality];
    this.hydrangeaBudget = PARTICLE_BUDGET.hydrangeaPuffs[quality];
    for (const b of this.bushes) b.leaves.castShadow = quality === 'high';
    void this.currentQuality;
  }

  applySeason(weights: SeasonWeights): void {
    const bushDensity =
      SEASON_CONFIG.spring.bushDensity * weights[0] +
      SEASON_CONFIG.summer.bushDensity * weights[1] +
      SEASON_CONFIG.autumn.bushDensity * weights[2] +
      SEASON_CONFIG.winter.bushDensity * weights[3];
    const hydrangeaDensity = SEASON_CONFIG.summer.hydrangeaDensity * weights[1];
    this.swayAmp = 0.55 + 0.6 * (weights[1] + 0.65 * weights[0] + 0.7 * weights[2]);

    const palettes = [
      SEASON_CONFIG.spring.bushLeafColors,
      SEASON_CONFIG.summer.bushLeafColors,
      SEASON_CONFIG.autumn.bushLeafColors,
    ];
    const ws = weights[0] + weights[1] + weights[2];
    const wN = ws > 1e-5 ? [weights[0] / ws, weights[1] / ws, weights[2] / ws] : [0, 0, 0];
    const tmp = new Color();
    const tmp2 = new Color();
    const m = new Matrix4();
    const scl = new Vector3();
    const hq = new Quaternion();
    const hp = new Vector3();
    const hc = new Color();
    const hydrangeaPalette = ['#5e79e8', '#7a62dc', '#8ea8f5', '#b58ae8', '#5168c9', '#6f8bea', '#9b78e6'];

    const budgetPerBush = this.bushBudget / this.bushes.length;
    for (const b of this.bushes) {
      const count = Math.max(0, Math.min(b.leaves.instanceMatrix.count, Math.round(budgetPerBush * bushDensity)));
      b.leaves.count = count;
      const stride = b.leafPos.length / budgetPerBush;
      for (let j = 0; j < count; j++) {
        const i = Math.min(b.leafPos.length - 1, Math.floor(j * stride));
        tmp.setRGB(0, 0, 0);
        let any = false;
        for (let s = 0; s < 3; s++) {
          if (wN[s] > 0.001) {
            const pal = palettes[s];
            const idx = Math.abs(Math.floor(b.leafPick[i] * 7717 + s * 0.37)) % pal.length;
            tmp.add(tmp2.set(pal[idx]).multiplyScalar(wN[s]));
            any = true;
          }
        }
        if (!any) tmp.set('#8a8066');
        b.leaves.setColorAt(j, tmp);
        scl.setScalar(b.leafScale[i] * (0.78 + 0.22 * bushDensity));
        m.compose(b.leafPos[i], b.leafQuat[i], scl);
        b.leaves.setMatrixAt(j, m);
      }
      b.leaves.visible = count > 0;
      if (b.leaves.instanceColor) b.leaves.instanceColor.needsUpdate = true;
      b.leaves.instanceMatrix.needsUpdate = true;
    }

    // 绣球花
    const puffCount = Math.max(0, Math.min(this.hydrangeaBudget, Math.round(this.hydrangeaBudget * hydrangeaDensity)));
    this.hydrangeaMesh.count = puffCount;
    const strideP = this.puffs.length / this.hydrangeaBudget;
    const hScale = 0.45 + 0.55 * hydrangeaDensity;
    for (let j = 0; j < puffCount; j++) {
      const i = Math.min(this.puffs.length - 1, Math.floor(j * strideP));
      const p = this.puffs[i];
      hp.set(p.x, p.y, p.z);
      hq.setFromEuler(new Euler(p.pick * 2.1, p.pick * 5.3, p.pick * 1.7));
      // 略微压扁的球形花团
      scl.set(p.scale * hScale, p.scale * 0.82 * hScale, p.scale * hScale);
      m.compose(hp, hq, scl);
      this.hydrangeaMesh.setMatrixAt(j, m);
      const idx = Math.abs(Math.floor(p.pick * 9283 + 0.4)) % hydrangeaPalette.length;
      hc.set(hydrangeaPalette[idx]);
      this.hydrangeaMesh.setColorAt(j, hc);
    }
    this.hydrangeaMesh.visible = puffCount > 0;
    if (this.hydrangeaMesh.instanceColor) this.hydrangeaMesh.instanceColor.needsUpdate = true;
    this.hydrangeaMesh.instanceMatrix.needsUpdate = true;
  }

  updateSway(time: number): void {
    for (let i = 0; i < this.bushes.length; i++) {
      const b = this.bushes[i];
      const p = b.def.phase;
      b.group.rotation.z = Math.sin(time * 0.95 + p) * 0.02 * this.swayAmp;
      b.group.rotation.x = Math.cos(time * 0.78 + p * 1.3) * 0.016 * this.swayAmp;
    }
  }
}
