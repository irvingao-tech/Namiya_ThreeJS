import {
  Color,
  Group,
  InstancedMesh,
  Matrix4,
  PlaneGeometry,
  Quaternion,
  Vector3,
} from 'three';
import { PARTICLE_BUDGET, SEASON_CONFIG, type ResolvedQuality, type SeasonWeights } from '../config';
import { createRng, randRange } from '../utils/math';
import { groundHeightAt, insideBaseCircle } from './BaseGround';
import type { MaterialLibrary } from './materials';

interface CoverItem {
  x: number;
  y: number;
  z: number;
  yaw: number;
  scale: number;
  colorPick: number;
}

function scatterOnGround(rng: () => number, mode: 'petal' | 'leaf'): CoverItem[] {
  const list: CoverItem[] = [];
  const maxN = mode === 'petal' ? PARTICLE_BUDGET.groundPetals.high : PARTICLE_BUDGET.groundLeaves.high;
  const maxTries = maxN * 30;
  let tries = 0;
  // 圆形地面 + 建筑外安全区：叶/花瓣卡片中心必须离开墙脚、门前石阶、围栏和底座边缘
  const safeMinX = -3.86;
  const safeMaxX = 3.86;
  const safeMinZ = -4.45;
  const safeMaxZ = 4.75;
  while (list.length < maxN && tries < maxTries) {
    tries++;
    let x = 0;
    let z = 0;
    const roll = rng();
    if (mode === 'petal') {
      if (roll < 0.34) {
        // 树下与左侧庭园/步道
        x = randRange(rng, -5.4, -3.72);
        z = randRange(rng, -0.9, 4.0);
      } else if (roll < 0.62) {
        // 人行道
        x = randRange(rng, -5.3, 5.3);
        z = randRange(rng, 4.04, 5.12);
      } else if (roll < 0.8) {
        // 车道
        x = randRange(rng, -5.3, 5.3);
        z = randRange(rng, 5.34, 6.14);
      } else if (roll < 0.92) {
        // 左侧步道
        x = randRange(rng, -4.4, -3.74);
        z = randRange(rng, -3.9, 3.9);
      } else {
        // 右侧小巷
        x = randRange(rng, 3.76, 5.4);
        z = randRange(rng, -3.9, 3.9);
      }
    } else {
      if (roll < 0.3) {
        // 右墙脚/排水沟：落叶最容易聚集
        x = randRange(rng, 3.9, 4.3);
        z = randRange(rng, -3.9, 3.9);
      } else if (roll < 0.5) {
        // 左侧树脚与步道
        x = randRange(rng, -5.42, -3.72);
        z = randRange(rng, -3.5, 4.0);
      } else if (roll < 0.72) {
        // 人行道
        x = randRange(rng, -5.3, 5.3);
        z = randRange(rng, 4.04, 5.12);
      } else if (roll < 0.86) {
        // 车道
        x = randRange(rng, -5.3, 5.3);
        z = randRange(rng, 5.34, 6.14);
      } else if (roll < 0.94) {
        // 后院
        x = randRange(rng, -4.2, 5.2);
        z = randRange(rng, -5.6, -4.15);
      } else {
        // 右侧小巷另一侧
        x = randRange(rng, 3.76, 5.4);
        z = randRange(rng, -3.9, 3.9);
      }
    }
    // 不在建筑、墙脚安全带与门前石阶内部（避免叶片卡片穿进墙或石阶）
    if (x > safeMinX && x < safeMaxX && z > safeMinZ && z < safeMaxZ) continue;
    // 不超出圆形地面（预留卡片半宽）
    if (!insideBaseCircle(x, z, 0.18)) continue;
    const y = groundHeightAt(x, z) + (mode === 'petal' ? 0.014 : 0.016) + randRange(rng, 0, 0.008);
    list.push({
      x,
      y,
      z,
      yaw: rng() * Math.PI * 2,
      scale: mode === 'petal' ? randRange(rng, 0.085, 0.135) : randRange(rng, 0.115, 0.2),
      colorPick: rng(),
    });
  }
  return list;
}

export class GroundCoverSystem {
  readonly group = new Group();
  private readonly petalItems: CoverItem[];
  private readonly leafItems: CoverItem[];
  private readonly petalMesh: InstancedMesh;
  private readonly leafMesh: InstancedMesh;
  private readonly petalBudget: InstantBudget;
  private readonly leafBudget: InstantBudget;

  constructor(mats: MaterialLibrary) {
    this.group.name = 'ground-cover';
    const rng = createRng(88421);
    this.petalItems = scatterOnGround(rng, 'petal');
    this.leafItems = scatterOnGround(rng, 'leaf');
    this.petalBudget = new InstantBudget(PARTICLE_BUDGET.groundPetals.high, PARTICLE_BUDGET.groundPetals.low);
    this.leafBudget = new InstantBudget(PARTICLE_BUDGET.groundLeaves.high, PARTICLE_BUDGET.groundLeaves.low);

    const petalGeo = new PlaneGeometry(1, 1);
    this.petalMesh = new InstancedMesh(petalGeo, mats.groundPetalMat, this.petalItems.length);
    this.petalMesh.name = 'ground-petals';
    this.petalMesh.frustumCulled = false;
    this.petalMesh.castShadow = false;
    this.petalMesh.receiveShadow = true;
    this.petalMesh.count = 0;
    this.petalMesh.visible = false;
    this.petalMesh.instanceMatrix.setUsage(35048);
    this.petalMesh.renderOrder = 1;
    this.group.add(this.petalMesh);

    const leafGeo = new PlaneGeometry(1, 1);
    this.leafMesh = new InstancedMesh(leafGeo, mats.groundLeafMat, this.leafItems.length);
    this.leafMesh.name = 'ground-leaves';
    this.leafMesh.frustumCulled = false;
    this.leafMesh.castShadow = false;
    this.leafMesh.receiveShadow = true;
    this.leafMesh.count = 0;
    this.leafMesh.visible = false;
    this.leafMesh.instanceMatrix.setUsage(35048);
    this.leafMesh.renderOrder = 1;
    this.group.add(this.leafMesh);
  }

  setQuality(quality: ResolvedQuality): void {
    this.petalBudget.setQuality(quality);
    this.leafBudget.setQuality(quality);
  }

  applySeason(weights: SeasonWeights): void {
    const petalDensity = weights[0];
    const leafDensity = weights[2];

    const qx = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2);
    const qy = new Quaternion();
    const q = new Quaternion();
    const m = new Matrix4();
    const pos = new Vector3();
    const scl = new Vector3();
    const col = new Color();
    const up = new Vector3(0, 1, 0);

    // 落花
    const pBudget = Math.min(this.petalBudget.budget(), this.petalItems.length);
    const pCount = Math.max(0, Math.min(pBudget, Math.round(pBudget * petalDensity)));
    this.petalMesh.count = pCount;
    this.petalMesh.visible = pCount > 0;
    const paletteP = SEASON_CONFIG.spring.blossomColors;
    const pStride = this.petalItems.length / pBudget;
    for (let j = 0; j < pCount; j++) {
      const i = Math.min(this.petalItems.length - 1, Math.floor(j * pStride));
      const it = this.petalItems[i];
      qy.setFromAxisAngle(up, it.yaw);
      q.copy(qy).multiply(qx);
      pos.set(it.x, it.y, it.z);
      scl.setScalar(it.scale * (0.7 + 0.3 * petalDensity));
      m.compose(pos, q, scl);
      this.petalMesh.setMatrixAt(j, m);
      const idx = Math.abs(Math.floor(it.colorPick * 8111)) % paletteP.length;
      col.set(paletteP[idx]).multiplyScalar(randScale(it.colorPick));
      this.petalMesh.setColorAt(j, col);
    }
    if (this.petalMesh.instanceColor) this.petalMesh.instanceColor.needsUpdate = true;
    this.petalMesh.instanceMatrix.needsUpdate = true;

    // 落叶
    const lBudget = Math.min(this.leafBudget.budget(), this.leafItems.length);
    const lCount = Math.max(0, Math.min(lBudget, Math.round(lBudget * leafDensity)));
    this.leafMesh.count = lCount;
    this.leafMesh.visible = lCount > 0;
    const paletteL = SEASON_CONFIG.autumn.leafColors;
    const lStride = this.leafItems.length / lBudget;
    for (let j = 0; j < lCount; j++) {
      const i = Math.min(this.leafItems.length - 1, Math.floor(j * lStride));
      const it = this.leafItems[i];
      qy.setFromAxisAngle(up, it.yaw);
      q.copy(qy).multiply(qx);
      pos.set(it.x, it.y, it.z);
      scl.setScalar(it.scale * (0.72 + 0.28 * leafDensity));
      m.compose(pos, q, scl);
      this.leafMesh.setMatrixAt(j, m);
      const idx = Math.abs(Math.floor(it.colorPick * 9337 + 0.2)) % paletteL.length;
      col.set(paletteL[idx]);
      this.leafMesh.setColorAt(j, col);
    }
    if (this.leafMesh.instanceColor) this.leafMesh.instanceColor.needsUpdate = true;
    this.leafMesh.instanceMatrix.needsUpdate = true;
  }
}

function randScale(pick: number): number {
  return 0.84 + 0.3 * ((pick * 17.13) % 1);
}

class InstantBudget {
  private quality: ResolvedQuality = 'high';
  private readonly highCount: number;
  private readonly lowCount: number;

  constructor(highCount: number, lowCount: number) {
    this.highCount = highCount;
    this.lowCount = lowCount;
  }

  setQuality(q: ResolvedQuality): void {
    this.quality = q;
  }

  budget(): number {
    return this.quality === 'high' ? this.highCount : this.lowCount;
  }
}
