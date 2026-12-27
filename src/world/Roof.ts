import {
  BoxGeometry,
  BufferGeometry,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Quaternion,
  Vector3,
} from 'three';
import { HOUSE } from '../config';
import { addBox, cylinderBetween, mapRoofUV, setShadow } from './geoUtils';
import type { MaterialLibrary } from './materials';
import { makeSnowCoverTexture } from './textures';

export interface RoofBuildResult {
  group: Group;
  ridgeY: number;
  roofSnowMaterial: MeshStandardMaterial;
}

/**
 * 屋顶由同一组参数生成左右两片屋面：
 *  ridge=(0, ridgeY, z)，左右檐口 x=±halfWidth、y=eaveY 等高，
 *  两坡法线、立边、山墙封边、檐沟、屋脊盖板全部由 slopeDir / normal 推导。
 */
export function buildRoof(mats: MaterialLibrary): RoofBuildResult {
  const group = new Group();
  group.name = 'roof';
  const R = HOUSE.roof;
  const ridgeY = R.ridgeY;
  const eaveY = R.eaveY;
  const dx = R.halfWidth;
  const dy = ridgeY - eaveY;
  const slopeLen = Math.hypot(dx, dy);
  const roofLen = R.zMax - R.zMin;
  const zc = (R.zMin + R.zMax) / 2;
  const cos = dx / slopeLen;
  const sin = dy / slopeLen;
  // 檐口/屋脊的横向金属件两端统一收进博风板内，避免端头穿过或顶出木封檐板
  const trimInset = 0.09;
  const trimLen = roofLen - trimInset * 2;
  // 屋顶积雪覆盖整个坡面，雪边略微越过博风板外表面（2.5 mm），确保木作顶面完全被雪盖住
  const snowZMin = R.zMin - 0.07;
  const snowZMax = R.zMax + 0.07;
  const snowLen = snowZMax - snowZMin;

  const ridgePoint = new Vector3(0, ridgeY, 0);

  const makeBasis = (side: 1 | -1): { slopeDir: Vector3; normal: Vector3; basis: Matrix4; quat: Quaternion } => {
    const slopeDir = new Vector3(side * cos, -sin, 0);
    const normal = new Vector3(side * sin, cos, 0);
    const zAxis = new Vector3(0, 0, side);
    const basis = new Matrix4().makeBasis(slopeDir, normal, zAxis);
    return { slopeDir, normal, basis, quat: new Quaternion().setFromRotationMatrix(basis) };
  };

  for (const side of [-1, 1] as const) {
    const { slopeDir, normal, quat } = makeBasis(side);

    // 屋面板（带厚度，顶面正好落在参数平面上）
    const panel = new Mesh(new BoxGeometry(slopeLen, R.thickness, roofLen), mats.roofMetalMat);
    mapRoofUV(panel.geometry, 1);
    panel.name = `roof-panel-${side > 0 ? 'right' : 'left'}`;
    const center = ridgePoint.clone().addScaledVector(slopeDir, slopeLen / 2).addScaledVector(normal, -R.thickness / 2);
    panel.position.copy(center);
    panel.position.z = zc;
    panel.quaternion.copy(quat);
    panel.castShadow = true;
    panel.receiveShadow = true;
    group.add(panel);

    // 金属立边：沿坡面从屋脊附近一直伸到檐口
    const seamCount = Math.floor((roofLen - 0.28) / R.seamSpacing) + 1;
    const seamGeo = new BoxGeometry(slopeLen - 0.04, 0.042, 0.036);
    const seams = new InstancedMesh(seamGeo, mats.roofEdgeMat, seamCount * 2);
    seams.name = `roof-seams-${side > 0 ? 'right' : 'left'}`;
    const m4 = new Matrix4();
    const pos = new Vector3();
    const one = new Vector3(1, 1, 1);
    let si = 0;
    for (let i = 0; i < seamCount; i++) {
      const z = R.zMin + 0.14 + (i / Math.max(1, seamCount - 1)) * (roofLen - 0.28);
      for (const secondary of [false, true]) {
        // 每道立边用两条窄脊形成真实立边咬合感
        const zz = z + (secondary ? 0.018 : -0.018);
        pos.copy(ridgePoint).addScaledVector(slopeDir, slopeLen / 2).addScaledVector(normal, 0.022);
        pos.z = zz;
        m4.compose(pos, quat, one);
        seams.setMatrixAt(si++, m4);
      }
    }
    seams.instanceMatrix.needsUpdate = true;
    seams.castShadow = true;
    seams.receiveShadow = true;
    seams.frustumCulled = false;
    group.add(seams);

    // 屋脊盖板：两侧各一片，从屋脊向檐口侧略压下；沿坡向/长度都缩短，端头不再穿出博风板
    const cap = new Mesh(new BoxGeometry(0.2, 0.045, trimLen), mats.roofCapMat);
    mapRoofUV(cap.geometry, 1);
    cap.name = `roof-ridge-cap-${side > 0 ? 'right' : 'left'}`;
    pos.copy(ridgePoint).addScaledVector(slopeDir, 0.1).addScaledVector(normal, 0.078);
    pos.z = zc;
    cap.position.copy(pos);
    cap.quaternion.copy(quat);
    cap.castShadow = true;
    cap.receiveShadow = true;
    group.add(cap);

    // 山墙封檐板（木质博风板）前后各一；压低顶面，让积雪可以完整盖到其上而不相交
    for (const zEnd of [R.zMax + 0.015, R.zMin - 0.015]) {
      const rake = new Mesh(new BoxGeometry(slopeLen, 0.095, 0.105), mats.woodTrimMat);
      rake.name = `roof-rake-${side > 0 ? 'right' : 'left'}-${zEnd > 0 ? 'front' : 'back'}`;
      // 博风板两端与屋脊/檐口齐平，不再伸出雪檐形成小木块凸起
      pos.copy(ridgePoint).addScaledVector(slopeDir, slopeLen / 2).addScaledVector(normal, -0.04);
      pos.z = zEnd;
      rake.position.copy(pos);
      rake.quaternion.copy(quat);
      rake.castShadow = true;
      rake.receiveShadow = true;
      // 保留独立网格，便于核对雪层与博风板的间隙（避免被静态合批改名）
      rake.userData.noBatch = true;
      group.add(rake);
      // 包边占用原木板顶部 20 mm，保持雪檐下方原有净空。
      const flashing = new Mesh(new BoxGeometry(slopeLen, 0.02, 0.105), mats.roofEdgeMat);
      flashing.position.copy(pos).addScaledVector(normal, 0.0575);
      flashing.quaternion.copy(quat);
      flashing.castShadow = flashing.receiveShadow = true;
      group.add(flashing);
    }

    // 檐口封边（两端同样收进博风板内侧）
    const fascia = new Mesh(new BoxGeometry(0.075, 0.16, trimLen), mats.roofEdgeMat);
    fascia.name = `roof-fascia-${side > 0 ? 'right' : 'left'}`;
    fringePoint(fascia, side, R.halfWidth, eaveY, zc);
    fascia.castShadow = true;
    group.add(fascia);

    // 檐沟
    const gutter = new Mesh(new CylinderGeometry(0.07, 0.07, trimLen, 10, 1, true), mats.gutterMat);
    gutter.name = `roof-gutter-${side > 0 ? 'right' : 'left'}`;
    gutter.rotation.x = Math.PI / 2;
    gutter.position.set(side * (R.halfWidth + 0.075), eaveY - 0.105, zc);
    gutter.castShadow = true;
    gutter.receiveShadow = true;
    group.add(gutter);
    // 檐沟末端封头：落在博风板内侧，不再与博风板相交
    for (const zCap of [zc - trimLen / 2 - 0.005, zc + trimLen / 2 + 0.005]) {
      const endCap = new Mesh(new CylinderGeometry(0.074, 0.074, 0.03, 10), mats.gutterMat);
      endCap.rotation.x = Math.PI / 2;
      endCap.position.set(side * (R.halfWidth + 0.075), eaveY - 0.105, zCap);
      group.add(endCap);
    }
    // 檐沟托架
    for (let bz = R.zMin + 0.45; bz <= R.zMax - 0.3; bz += 1.25) {
      addBox(group, mats.gutterMat, [0.09, 0.05, 0.06], [side * (R.halfWidth - 0.01), eaveY - 0.12, bz], { cast: false });
    }

    // ---------- 屋顶积雪（从屋脊一直铺到檐口、前后端盖住博风板顶面的完整雪毯） ----------
    // 屋顶雪毯不做贴图边缘侵蚀：避免在雪边上露出一丁点木作/金属，被误看成穿插
    const snowTex = makeSnowCoverTexture(512, 1024, side > 0 ? 711 : 712, [], 0);
    snowTex.anisotropy = mats.maxAnisotropy;
    const snowMat = new MeshStandardMaterial({
      map: snowTex,
      color: 0xdde7f4,
      roughness: 0.93,
      metalness: 0.0,
      transparent: true,
      opacity: 0,
      depthWrite: true,
      side: DoubleSide,
    });
    mats.registerSnowMaterial(snowMat, 0);
    // 雪毯底面在坡面法线方向高于金属立边（顶 0.043）与屋脊盖板（顶 0.1005）；
    // 四周带向下折的雪檐/雪边，落在博风板与檐口封边上而不穿入；不再留出前后/檐口露屋面的大缝。
    const snow = new Mesh(
      buildSnowSlopeGeometry(side, slopeDir, normal, slopeLen, snowZMin, snowZMax, ridgePoint),
      snowMat,
    );
    snow.name = `roof-snow-${side > 0 ? 'right' : 'left'}`;
    snow.castShadow = false;
    snow.receiveShadow = true;
    group.add(snow);
  }

  // 屋脊雪帽：覆盖两侧雪毯在屋脊处的相接缝，底部高于屋脊盖板并压在雪毯之上
  const ridgeSnow = new Mesh(new CylinderGeometry(0.24, 0.3, snowLen + 0.004, 16, 1), mats.snowPlainMat);
  ridgeSnow.name = 'roof-snow-ridge';
  ridgeSnow.rotation.x = Math.PI / 2;
  ridgeSnow.position.set(0, ridgeY + 0.22, zc);
  ridgeSnow.scale.set(1, 1, 0.38);
  ridgeSnow.castShadow = false;
  group.add(ridgeSnow);

  // 檐沟上的积雪条（位于完整雪檐下方，不参与屋面覆盖）
  for (const side of [-1, 1] as const) {
    const gs = new Mesh(new BoxGeometry(0.12, 0.06, trimLen), mats.snowPlainMat);
    gs.name = `roof-snow-gutter-${side > 0 ? 'right' : 'left'}`;
    gs.position.set(side * (R.halfWidth + 0.075), eaveY - 0.045, zc);
    gs.castShadow = false;
    group.add(gs);
  }

  // ---------- 屋顶电视天线 ----------
  const antenna = new Group();
  antenna.name = 'roof-antenna';
  const az = HOUSE.antenna.z;
  const topY = HOUSE.antenna.topY;
  cylinderBetween(antenna, mats.galvanizedMat, new Vector3(0, ridgeY + 0.04, az), new Vector3(0, topY, az), 0.03, 0.02, 8, true, true);
  // 底座抱箍与支腿
  addBox(antenna, mats.galvanizedMat, [0.17, 0.1, 0.17], [0, ridgeY + 0.16, az], { name: 'antenna-mount' });
  cylinderBetween(antenna, mats.galvanizedMat, new Vector3(0, ridgeY + 0.2, az), new Vector3(0.42, ridgeY - 0.27, az), 0.016, 0.014, 6);
  cylinderBetween(antenna, mats.galvanizedMat, new Vector3(0, ridgeY + 0.2, az), new Vector3(-0.42, ridgeY - 0.27, az), 0.016, 0.014, 6);
  // 两组鱼骨天线
  const boomHeights = [topY - 0.95, topY - 0.42];
  const elementLengths = [0.36, 0.52, 0.66, 0.58, 0.46, 0.34];
  const boomLen = 1.34;
  for (let b = 0; b < boomHeights.length; b++) {
    const by = boomHeights[b];
    cylinderBetween(antenna, mats.galvanizedMat, new Vector3(-boomLen / 2, by, az), new Vector3(boomLen / 2, by, az), 0.018, 0.014, 6, true, true);
    for (let i = 0; i < elementLengths.length; i++) {
      const ex = -boomLen / 2 + 0.12 + (i / (elementLengths.length - 1)) * (boomLen - 0.24);
      const half = elementLengths[i] / 2;
      cylinderBetween(antenna, mats.galvanizedMat, new Vector3(ex, by, az - half), new Vector3(ex, by, az + half), 0.011, 0.011, 5, true, false);
    }
    // 与主杆的连接箍
    addBox(antenna, mats.roofEdgeMat, [0.11, 0.045, 0.1], [0, by, az], { cast: false });
  }
  // UHF 环形天线
  const loop = new Mesh(new CylinderGeometry(0.17, 0.17, 0.02, 18, 1, true), mats.galvanizedMat);
  loop.name = 'antenna-loop';
  loop.position.set(0.36, topY - 0.68, az + 0.08);
  loop.rotation.y = Math.PI / 2;
  loop.rotation.x = 0.35;
  antenna.add(loop);
  // 顶部细杆
  cylinderBetween(antenna, mats.galvanizedMat, new Vector3(0, topY - 0.08, az), new Vector3(0, topY + 0.22, az), 0.012, 0.006, 6, false, false);
  // 天线上的薄雪
  const snowBooms = new Mesh(new BoxGeometry(boomLen * 0.96, 0.022, 0.075), mats.snowPlainMat);
  snowBooms.position.set(0, boomHeights[0] + 0.03, az);
  antenna.add(snowBooms);
  setShadow(antenna, true, true);
  antenna.traverse((o) => {
    const mesh = o as Mesh;
    if (mesh.isMesh) mesh.castShadow = mesh.castShadow && mesh.material !== mats.snowPlainMat;
  });
  group.add(antenna);

  return { group, ridgeY, roofSnowMaterial: mats.snowMaterials[mats.snowMaterials.length - 1] };
}

function fringePoint(mesh: Mesh, side: 1 | -1, halfWidth: number, eaveY: number, zc: number): void {
  mesh.position.set(side * halfWidth, eaveY - 0.055, zc);
}

/**
 * 生成一侧坡面的完整积雪雪毯：
 *  - 顶面从屋脊（ta=0）一直铺到檐口（ta=1），Z 方向也覆盖整个屋面；
 *  - 靠近屋脊处抬高底面，越过金属屋脊盖板；其余区域底面高于金属立边与博风板顶面；
 *  - 前后端与檐口加向下的雪边，让雪毯呈现真实厚度，而不是一张悬空的纸；
 *  - 雪面不是透明贴片，冬天权重为 1 时整个屋顶均被覆盖。
 */
function buildSnowSlopeGeometry(
  side: 1 | -1,
  slopeDir: Vector3,
  normal: Vector3,
  slopeLen: number,
  zMin: number,
  zMax: number,
  ridgePoint: Vector3,
): BufferGeometry {
  const nx = 24;
  const nz = 56;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const SIN = Math.sin;
  const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));
  const smooth = (v: number): number => {
    const t = clamp01(v);
    return t * t * (3 - 2 * t);
  };
  // 坡面法线方向：内部雪底 0.088（高于立边顶 0.043）；屋脊附近升到 0.122（高于脊盖顶 0.1005）
  const INTERIOR_BOTTOM = 0.088;
  const RIDGE_BOTTOM = 0.122;
  // 雪边下缘几乎贴在博风板顶面（0.0275）与檐口封边顶面（约 0.023）上方，
  // 仅留 1.5 mm 安全间隙：既不相交，也不会在雪边下露出一条木色缝看起来像穿插
  const EDGE_BOTTOM = 0.029;
  const baseOffset = (ta: number): number =>
    INTERIOR_BOTTOM + (RIDGE_BOTTOM - INTERIOR_BOTTOM) * (1 - smooth((ta - 0.045) / 0.065));
  const thicknessAt = (ta: number, tz: number): number => {
    const edge = Math.min(1, Math.min(ta, 1 - ta) * 10 + 0.58, Math.min(tz, 1 - tz) * 14 + 0.58);
    const phase = side > 0 ? 0.75 : 2.1;
    const lump =
      0.038 +
      0.027 * SIN(tz * 13.0 + ta * 5.0 + phase) +
      0.021 * SIN(tz * 31.0 - ta * 9.0 + phase * 0.7) +
      0.009 * SIN(tz * 90.0 + ta * 23.0);
    return Math.max(0.027, lump * edge);
  };
  const makePoint = (ta: number, tz: number, offset: number): Vector3 => {
    const along = ta * slopeLen;
    const p = ridgePoint.clone().addScaledVector(slopeDir, along).addScaledVector(normal, offset);
    p.z = zMin + (zMax - zMin) * tz;
    return p;
  };

  // ---------- 顶面网格 ----------
  for (let iz = 0; iz <= nz; iz++) {
    const tz = iz / nz;
    for (let ix = 0; ix <= nx; ix++) {
      const ta = ix / nx;
      const p = makePoint(ta, tz, baseOffset(ta) + thicknessAt(ta, tz));
      positions.push(p.x, p.y, p.z);
      // U 沿屋顶长度方向（对应雪贴图宽度），V 从屋脊到檐口
      uvs.push(tz, 1 - ta);
    }
  }
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      const a = iz * (nx + 1) + ix;
      const b = a + 1;
      const c = a + nx + 1;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  // 追加一条雪边（上缘 = 雪面顶，下缘 = 雪边落点）；用贴图内侧 UV，避免雪边被边缘侵蚀打穿
  const addSkirt = (
    count: number,
    topAt: (i: number) => Vector3,
    bottomAt: (i: number) => Vector3,
    topUv: (i: number) => [number, number],
  ): void => {
    const base = positions.length / 3;
    for (let i = 0; i < count; i++) {
      const top = topAt(i);
      const bottom = bottomAt(i);
      const uv = topUv(i);
      positions.push(top.x, top.y, top.z, bottom.x, bottom.y, bottom.z);
      uvs.push(uv[0], uv[1], uv[0], Math.max(0.018, uv[1] - 0.02));
    }
    for (let i = 0; i < count - 1; i++) {
      const t0 = base + i * 2;
      const b0 = t0 + 1;
      const t1 = t0 + 2;
      const b1 = t0 + 3;
      indices.push(t0, b0, t1, b0, b1, t1);
    }
  };

  // 后端雪边（zMin）
  addSkirt(
    nx + 1,
    (i) => {
      const ta = i / nx;
      return makePoint(ta, 0, baseOffset(ta) + thicknessAt(ta, 0));
    },
    (i) => makePoint(i / nx, 0, EDGE_BOTTOM),
    (i) => [0.018, 1 - i / nx],
  );
  // 前端雪边（zMax）
  addSkirt(
    nx + 1,
    (i) => {
      const ta = i / nx;
      return makePoint(ta, 1, baseOffset(ta) + thicknessAt(ta, 1));
    },
    (i) => makePoint(i / nx, 1, EDGE_BOTTOM),
    (i) => [0.982, 1 - i / nx],
  );
  // 檐口雪边（ta=1）：呈现圆润厚实的雪檐，落在檐口封边上方
  addSkirt(
    nz + 1,
    (i) => {
      const tz = i / nz;
      return makePoint(1, tz, baseOffset(1) + thicknessAt(1, tz));
    },
    (i) => makePoint(1, i / nz, EDGE_BOTTOM),
    (i) => [0.018 + 0.964 * (i / nz), 0.018],
  );

  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
