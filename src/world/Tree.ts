import {
  Color,
  CylinderGeometry,
  Euler,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  PlaneGeometry,
  Quaternion,
  SphereGeometry,
  Vector3,
  type BufferGeometry,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BASE, HOUSE, PARTICLE_BUDGET, SEASON_CONFIG, type ResolvedQuality, type SeasonWeights } from '../config';
import { createRng, randRange } from '../utils/math';
import { cylinderBetween } from './geoUtils';
import type { MaterialLibrary } from './materials';

interface BranchSeg {
  start: Vector3;
  end: Vector3;
  r0: number;
  r1: number;
  depth: number;
}

interface BranchBuild {
  geos: BufferGeometry[];
  segs: BranchSeg[];
  tips: Vector3[];
}

interface Cluster {
  group: Group;
  leaves: InstancedMesh;
  blossoms: InstancedMesh;
  leafPos: Vector3[];
  leafQuat: Quaternion[];
  leafScale: number[];
  leafPick: number[];
  blossomPos: Vector3[];
  blossomQuat: Quaternion[];
  blossomScale: number[];
  blossomPick: number[];
  leafMax: number;
  blossomMax: number;
  swayPhase: number;
}

/** 树冠/枝条允许到达的最近建筑侧 X（墙体 -3.68、屋檐 -3.97，均留出安全距离） */
const TREE_MAX_X = HOUSE.xMin - 0.55;
/** 树冠叶片/花朵中心的最大 X，保证 0.34 m 叶片卡片也不会碰到屋檐或墙体 */
const LEAF_MAX_X = TREE_MAX_X - 0.18;
/** 枝条积雪团的最大 X */
const SNOW_LUMP_MAX_X = TREE_MAX_X - 0.13;

function buildBranches(basePos: Vector3, rng: () => number): BranchBuild {
  const geos: BufferGeometry[] = [];
  const segs: BranchSeg[] = [];
  const tips: Vector3[] = [];
  const up = new Vector3(0, 1, 0);
  const one = new Vector3(1, 1, 1);

  const addCylinder = (seg: BranchSeg): void => {
    const dir = new Vector3().subVectors(seg.end, seg.start);
    const len = dir.length();
    const geo = new CylinderGeometry(seg.r1, seg.r0, len, 7, 1, false);
    const quat = new Quaternion().setFromUnitVectors(up, dir.clone().normalize());
    const mid = new Vector3().addVectors(seg.start, seg.end).multiplyScalar(0.5);
    const m = new Matrix4().compose(mid, quat, one);
    geo.applyMatrix4(m);
    geos.push(geo);
    segs.push(seg);
  };

  const grow = (start: Vector3, dir: Vector3, len: number, r: number, depth: number): void => {
    // 靠近建筑一侧时压低 X 分量，枝条在到达屋面/墙体前收住，避免穿入建筑
    const ndClamped = dir.clone();
    let end = start.clone().addScaledVector(ndClamped, len);
    if (end.x > TREE_MAX_X) {
      const allowed = Math.max(0, TREE_MAX_X - start.x);
      if (allowed <= 0.02) {
        ndClamped.x = -Math.abs(ndClamped.x) - 0.14;
      } else {
        ndClamped.x = Math.min(ndClamped.x, allowed / len);
      }
      ndClamped.normalize();
      end = start.clone().addScaledVector(ndClamped, len);
      if (end.x > TREE_MAX_X) end.x = TREE_MAX_X;
    }
    // 后侧枝条避开小屋朝庭院伸出的屋檐。
    if (end.z < -0.46) end.z = -0.46 + (-0.46 - end.z) * 0.35;
    const rEnd = r * 0.7;
    addCylinder({ start, end, r0: r, r1: rEnd, depth });
    if (depth <= 0) {
      tips.push(end.clone());
      return;
    }
    if (depth === 1) tips.push(end.clone());
    const childCount = depth >= 5 ? 3 : 2;
    for (let i = 0; i < childCount; i++) {
      const spreadAxis = new Vector3(randRange(rng, -1, 1), randRange(rng, -1, 1), randRange(rng, -1, 1)).normalize();
      const angle = randRange(rng, 0.4, depth >= 4 ? 0.68 : 0.82);
      const nd = ndClamped.clone().applyAxisAngle(spreadAxis, angle);
      nd.y = Math.max(nd.y, depth >= 3 ? 0.28 : 0.16);
      nd.normalize();
      const nlen = len * randRange(rng, 0.68, 0.84);
      grow(end, nd, nlen, rEnd, depth - 1);
    }
  };

  const trunkDir = new Vector3(0.1, 1, 0.05).normalize();
  const trunkStart = new Vector3(basePos.x, basePos.y, basePos.z);
  const trunkLen = 2.05;
  const trunkEnd = trunkStart.clone().addScaledVector(trunkDir, trunkLen);
  addCylinder({ start: trunkStart.clone().add(new Vector3(0, -0.08, 0)), end: trunkEnd, r0: 0.26, r1: 0.2, depth: 5 });
  for (let i = 0; i < 3; i++) {
    const az = (i / 3) * Math.PI * 2 + randRange(rng, -0.35, 0.35) + 0.5;
    const tilt = randRange(rng, 0.55, 0.78);
    const nd = new Vector3(Math.cos(az) * Math.sin(tilt), Math.cos(tilt), Math.sin(az) * Math.sin(tilt));
    nd.normalize();
    grow(trunkEnd.clone(), nd, 1.42 * randRange(rng, 0.9, 1.08), 0.195, 4);
  }
  return { geos, segs, tips };
}

function pickClusterCenters(tips: Vector3[], count: number, rng: () => number): Vector3[] {
  const centers: Vector3[] = [];
  if (!tips.length) {
    for (let i = 0; i < count; i++) {
      centers.push(new Vector3(HOUSE.tree.x - 0.2 + randRange(rng, -1, 1), 5.2 + randRange(rng, -0.7, 0.9), HOUSE.tree.z + randRange(rng, -0.9, 0.9)));
    }
    return centers;
  }
  let top = tips[0];
  for (const t of tips) if (t.y > top.y) top = t;
  centers.push(top.clone());
  while (centers.length < count) {
    let best = tips[0];
    let bestScore = -Infinity;
    for (const t of tips) {
      let minD = Infinity;
      for (const c of centers) minD = Math.min(minD, t.distanceToSquared(c));
      const score = minD + t.y * 0.22;
      if (score > bestScore) {
        bestScore = score;
        best = t;
      }
    }
    const minDist = Math.sqrt(Math.max(0, bestScore - best.y * 0.22));
    if (minDist < 0.42) {
      const a = rng() * Math.PI * 2;
      centers.push(new Vector3(HOUSE.tree.x + Math.cos(a) * 0.85, 5.2 + randRange(rng, -0.6, 0.8), HOUSE.tree.z + Math.sin(a) * 0.85));
    } else {
      centers.push(best.clone());
    }
  }
  return centers.map((c) => new Vector3(c.x, c.y + 0.18, c.z));
}

export class NamiyaTree {
  readonly group = new Group();
  private readonly mats: MaterialLibrary;
  private readonly clusters: Cluster[] = [];
  private readonly rng = createRng(70707);
  private readonly branchGeos: BranchBuild;
  private currentQuality: ResolvedQuality = 'high';
  private leafBudget: number = PARTICLE_BUDGET.treeLeafPerCluster.high;
  private blossomBudget: number = PARTICLE_BUDGET.treeBlossomPerCluster.high;
  private swayAmp = 1;

  constructor(mats: MaterialLibrary) {
    this.mats = mats;
    this.group.name = 'namiya-tree';
    const basePos = new Vector3(HOUSE.tree.x, BASE.gardenTop, HOUSE.tree.z);
    this.branchGeos = buildBranches(basePos, this.rng);

    const merged = mergeGeometries(this.branchGeos.geos, false);
    if (!merged) throw new Error('树干几何合批失败');
    const branches = new Mesh(merged, mats.barkMat);
    branches.name = 'tree-trunk-branches';
    branches.castShadow = true;
    branches.receiveShadow = true;
    this.group.add(branches);
    for (const g of this.branchGeos.geos) g.dispose();

    // 根部土堆与露根
    const mound = new Mesh(new SphereGeometry(0.42, 16, 8), mats.soilMat);
    mound.position.set(basePos.x, basePos.y + 0.025, basePos.z);
    mound.scale.set(1.1, 0.2, 1.0);
    mound.receiveShadow = true;
    mound.name = 'tree-mound';
    this.group.add(mound);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.4;
      const from = new Vector3(basePos.x + Math.cos(a) * 0.1, basePos.y + 0.2, basePos.z + Math.sin(a) * 0.1);
      const to = new Vector3(basePos.x + Math.cos(a) * 0.52, basePos.y + 0.015, basePos.z + Math.sin(a) * 0.48);
      cylinderBetween(this.group, mats.barkMat, from, to, 0.085, 0.035, 7, true, true);
    }

    const centers = pickClusterCenters(this.branchGeos.tips, 9, this.rng);
    centers.forEach((center, ci) => this.buildCluster(center, ci));

    // 冬季枝条顶面积雪（共享 snowPlainMat，随冬季权重淡入淡出）
    for (const seg of this.branchGeos.segs) {
      if (seg.r0 < 0.035) continue;
      const up = new Vector3(0, seg.r0 * 0.8, 0);
      const snow = cylinderBetween(
        this.group,
        mats.snowPlainMat,
        seg.start.clone().add(up).add(new Vector3(0, 0.01, 0)),
        seg.end.clone().add(up),
        Math.max(0.016, seg.r0 * 0.52),
        Math.max(0.012, seg.r1 * 0.52),
        6,
        false,
        false,
      );
      snow.name = 'tree-branch-snow';
    }
    // 冬季分叉处雪团
    for (let i = 0; i < 16; i++) {
      const tip = this.branchGeos.tips[(i * 7) % this.branchGeos.tips.length];
      const lump = new Mesh(new SphereGeometry(randRange(this.rng, 0.08, 0.14), 8, 6), mats.snowPlainMat);
      lump.position.set(Math.min(tip.x, SNOW_LUMP_MAX_X), tip.y + 0.06, tip.z);
      lump.scale.set(1, 0.55, 1);
      lump.castShadow = false;
      lump.name = 'tree-snow-lump';
      this.group.add(lump);
    }
  }

  private buildCluster(center: Vector3, index: number): void {
    const group = new Group();
    group.name = `tree-canopy-${index}`;
    group.position.copy(center);
    group.position.z = Math.max(0.4, center.z);
    const radius = randRange(this.rng, 0.58, 0.82);
    // 相机取景用：覆盖树冠叶片/花朵四季最大外延（不含在几何顶点里的实例卡片）
    group.userData.fitRadius = radius * 1.14 + 0.27;
    const leafMax = PARTICLE_BUDGET.treeLeafPerCluster.high;
    const blossomMax = PARTICLE_BUDGET.treeBlossomPerCluster.high;

    const leafGeo = new PlaneGeometry(0.34, 0.34);
    const leafMesh = new InstancedMesh(leafGeo, this.mats.leafMat, leafMax);
    leafMesh.name = `tree-leaves-${index}`;
    leafMesh.frustumCulled = false;
    leafMesh.castShadow = true;
    leafMesh.receiveShadow = false;
    leafMesh.renderOrder = 1;

    const blossomGeo = new PlaneGeometry(0.3, 0.3);
    const blossomMesh = new InstancedMesh(blossomGeo, this.mats.blossomMat, blossomMax);
    blossomMesh.name = `tree-blossoms-${index}`;
    blossomMesh.frustumCulled = false;
    blossomMesh.castShadow = true;
    blossomMesh.receiveShadow = false;
    blossomMesh.renderOrder = 2;
    leafMesh.instanceMatrix.setUsage(35048);
    blossomMesh.instanceMatrix.setUsage(35048);

    const cluster: Cluster = {
      group,
      leaves: leafMesh,
      blossoms: blossomMesh,
      leafPos: [],
      leafQuat: [],
      leafScale: [],
      leafPick: [],
      blossomPos: [],
      blossomQuat: [],
      blossomScale: [],
      blossomPick: [],
      leafMax,
      blossomMax,
      swayPhase: randRange(this.rng, 0, Math.PI * 2),
    };

    const dummy = new Matrix4();
    const euler = new Euler();
    const scale = new Vector3();

    for (let i = 0; i < leafMax; i++) {
      const theta = this.rng() * Math.PI * 2;
      const cost = 2 * this.rng() - 1;
      const sint = Math.sqrt(1 - cost * cost);
      const rr = radius * Math.pow(this.rng(), 0.32);
      // 靠近建筑一侧的叶片以最大允许 X 为镜面折回，确保叶片卡片不会贴到/插进墙体或屋檐
      let lx = sint * Math.cos(theta) * rr * 1.05;
      const maxLx = LEAF_MAX_X - center.x;
      if (lx > maxLx) lx = maxLx - (lx - maxLx);
      lx = Math.max(lx, -radius * 1.1);
      cluster.leafPos.push(new Vector3(lx, cost * rr * 0.82, sint * Math.sin(theta) * rr));
      euler.set(randRange(this.rng, -Math.PI, Math.PI), randRange(this.rng, -Math.PI, Math.PI), randRange(this.rng, -Math.PI, Math.PI));
      cluster.leafQuat.push(new Quaternion().setFromEuler(euler));
      cluster.leafScale.push(randRange(this.rng, 0.72, 1.28));
      cluster.leafPick.push(this.rng());
      dummy.compose(cluster.leafPos[i], cluster.leafQuat[i], scale.setScalar(0.0001));
      leafMesh.setMatrixAt(i, dummy);
    }
    for (let i = 0; i < blossomMax; i++) {
      const theta = this.rng() * Math.PI * 2;
      const cost = 2 * this.rng() - 1;
      const sint = Math.sqrt(1 - cost * cost);
      const rr = radius * Math.pow(this.rng(), 0.3);
      let lx = sint * Math.cos(theta) * rr * 1.08;
      const maxLx = LEAF_MAX_X - center.x;
      if (lx > maxLx) lx = maxLx - (lx - maxLx);
      lx = Math.max(lx, -radius * 1.12);
      cluster.blossomPos.push(new Vector3(lx, cost * rr * 0.82 + 0.06, sint * Math.sin(theta) * rr * 1.05));
      euler.set(randRange(this.rng, -Math.PI, Math.PI), randRange(this.rng, -Math.PI, Math.PI), randRange(this.rng, -Math.PI, Math.PI));
      cluster.blossomQuat.push(new Quaternion().setFromEuler(euler));
      cluster.blossomScale.push(randRange(this.rng, 0.8, 1.35));
      cluster.blossomPick.push(this.rng());
      dummy.compose(cluster.blossomPos[i], cluster.blossomQuat[i], scale.setScalar(0.0001));
      blossomMesh.setMatrixAt(i, dummy);
    }
    leafMesh.count = 0;
    blossomMesh.count = 0;
    group.add(leafMesh);
    group.add(blossomMesh);
    this.group.add(group);
    this.clusters.push(cluster);
  }

  setQuality(quality: ResolvedQuality): void {
    this.currentQuality = quality;
    this.leafBudget = PARTICLE_BUDGET.treeLeafPerCluster[quality];
    this.blossomBudget = PARTICLE_BUDGET.treeBlossomPerCluster[quality];
    for (const c of this.clusters) {
      c.leaves.castShadow = quality === 'high';
      c.blossoms.castShadow = quality === 'high';
    }
  }

  /** 应用四季权重：叶色、叶密度、花密度与可见实例数；count 始终从索引 0 开始连续 */
  applySeason(weights: SeasonWeights): void {
    const leafBudget = this.leafBudget;
    const blossomBudget = this.blossomBudget;
    const leafTotalDensity =
      SEASON_CONFIG.spring.leafDensity * weights[0] +
      SEASON_CONFIG.summer.leafDensity * weights[1] +
      SEASON_CONFIG.autumn.leafDensity * weights[2] +
      SEASON_CONFIG.winter.leafDensity * weights[3];
    const blossomDensity = SEASON_CONFIG.spring.blossomDensity * weights[0];
    this.swayAmp = 0.65 + 0.55 * (weights[1] + 0.6 * weights[0] + 0.7 * weights[2]);

    const cSpring = SEASON_CONFIG.spring.leafColors;
    const cSummer = SEASON_CONFIG.summer.leafColors;
    const cAutumn = SEASON_CONFIG.autumn.leafColors;
    const tmpColor = new Color();
    const tmpColor2 = new Color();
    const m = new Matrix4();
    const scl = new Vector3();
    const sum = Math.max(1e-5, weights[0] + weights[1] + weights[2]);
    const ws = weights[0] / sum;
    const wu = weights[1] / sum;
    const wa = weights[2] / sum;
    const activeDensity = ws * SEASON_CONFIG.spring.leafDensity + wu * SEASON_CONFIG.summer.leafDensity + wa * SEASON_CONFIG.autumn.leafDensity;
    const densityScale = 0.86 + 0.14 * activeDensity;

    for (const c of this.clusters) {
      const leafCount = Math.max(0, Math.min(leafBudget, Math.round(leafBudget * leafTotalDensity)));
      c.leaves.count = leafCount;
      const strideL = c.leafMax / leafBudget;
      for (let j = 0; j < leafCount; j++) {
        const i = Math.min(c.leafMax - 1, Math.floor(j * strideL));
        tmpColor.setRGB(0, 0, 0);
        if (ws > 0.001) {
          const idx = Math.abs(Math.floor(c.leafPick[i] * 9973 + 0.11)) % cSpring.length;
          tmpColor.add(tmpColor2.set(cSpring[idx]).multiplyScalar(ws));
        }
        if (wu > 0.001) {
          const idx = Math.abs(Math.floor(c.leafPick[i] * 7919 + 0.37)) % cSummer.length;
          tmpColor.add(tmpColor2.set(cSummer[idx]).multiplyScalar(wu));
        }
        if (wa > 0.001) {
          const idx = Math.abs(Math.floor(c.leafPick[i] * 6271 + 0.53)) % cAutumn.length;
          tmpColor.add(tmpColor2.set(cAutumn[idx]).multiplyScalar(wa));
        }
        c.leaves.setColorAt(j, tmpColor);
        scl.setScalar(c.leafScale[i] * densityScale);
        m.compose(c.leafPos[i], c.leafQuat[i], scl);
        c.leaves.setMatrixAt(j, m);
      }
      c.leaves.visible = leafCount > 0;
      if (c.leaves.instanceColor) c.leaves.instanceColor.needsUpdate = true;
      c.leaves.instanceMatrix.needsUpdate = true;

      const blossomCount = Math.max(0, Math.min(blossomBudget, Math.round(blossomBudget * blossomDensity)));
      c.blossoms.count = blossomCount;
      const strideB = c.blossomMax / blossomBudget;
      const palette = SEASON_CONFIG.spring.blossomColors;
      const fade = Math.min(1, weights[0] * 1.05 + 0.03);
      for (let j = 0; j < blossomCount; j++) {
        const i = Math.min(c.blossomMax - 1, Math.floor(j * strideB));
        const idx = Math.abs(Math.floor(c.blossomPick[i] * 8831 + 0.23)) % palette.length;
        tmpColor.set(palette[idx]);
        c.blossoms.setColorAt(j, tmpColor);
        scl.setScalar(c.blossomScale[i] * (0.85 + 0.15 * fade));
        m.compose(c.blossomPos[i], c.blossomQuat[i], scl);
        c.blossoms.setMatrixAt(j, m);
      }
      c.blossoms.visible = blossomCount > 0;
      if (c.blossoms.instanceColor) c.blossoms.instanceColor.needsUpdate = true;
      c.blossoms.instanceMatrix.needsUpdate = true;
    }
    void this.currentQuality;
  }

  /** 风摆：整簇树冠绕枝梢轻微旋转 */
  updateSway(time: number): void {
    for (const c of this.clusters) {
      const p = c.swayPhase;
      c.group.rotation.z = Math.sin(time * 0.82 + p) * 0.014 * this.swayAmp + Math.sin(time * 0.31 + p * 1.7) * 0.008 * this.swayAmp;
      c.group.rotation.x = Math.cos(time * 0.67 + p * 0.9) * 0.011 * this.swayAmp;
      c.group.rotation.y = Math.sin(time * 0.24 + p * 2.1) * 0.006 * this.swayAmp;
    }
  }
}
