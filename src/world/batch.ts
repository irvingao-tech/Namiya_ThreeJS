import {
  BufferGeometry,
  Float32BufferAttribute,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  type Material,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export interface StaticBatchOptions {
  /** 需要合批的静态根节点（树、灌木、天气、灯光装饰等动态对象不要传入） */
  roots: Object3D[];
  /** 合批结果挂载的目标组（世界坐标） */
  target: Object3D;
  /** 整个场景根，用于统计几何引用计数，避免误释放共享几何 */
  worldRoot: Object3D;
  /** 需要保留原样（不合批）的材质，例如积雪、待调试隐藏的材质 */
  skipMaterials: Set<Material>;
}

export interface StaticBatchResult {
  beforeMeshes: number;
  afterMeshes: number;
  mergedGroups: number;
  removedDrawables: number;
}

interface Candidate {
  mesh: Mesh;
  parent: Object3D;
  material: MeshStandardMaterial;
  key: string;
}

/**
 * 将静态、不透明、单材质的网格按材质 + 阴影标志合批。
 * - 多材质（招牌、冰柜）、透明材质（玻璃、灯光贴片）、实例网格、雪覆盖与动态组全部跳过；
 * - 保留每个原网格的 UV / 法线 / 世界变换，因此贴图、阴影与白盒模式不受影响；
 * - 释放不再被引用的原几何，降低 GPU 缓冲占用。
 */
export function batchStaticMeshes(opts: StaticBatchOptions): StaticBatchResult {
  const { roots, target, worldRoot, skipMaterials } = opts;
  target.updateWorldMatrix(true, true);
  for (const r of roots) r.updateWorldMatrix(true, true);
  const targetInverse = new Matrix4().copy(target.matrixWorld).invert();

  const counts = new Map<BufferGeometry, number>();
  let beforeMeshes = 0;
  worldRoot.traverse((o) => {
    const m = o as Mesh;
    if (m.isMesh) beforeMeshes++;
    if (m.isMesh && m.geometry) counts.set(m.geometry, (counts.get(m.geometry) ?? 0) + 1);
  });

  const candidates = new Map<string, Candidate[]>();
  for (const root of roots) {
    root.traverse((o) => {
      const mesh = o as Mesh;
      const special = mesh as unknown as { isInstancedMesh?: boolean; isSkinnedMesh?: boolean };
      if (!mesh.isMesh || special.isInstancedMesh || special.isSkinnedMesh) return;
      if (mesh.children.length > 0) return;
      if (mesh.userData.noBatch === true) return;
      if (Array.isArray(mesh.material)) return;
      const mat = mesh.material as Material & MeshStandardMaterial;
      if (!mat || mat.transparent || mat.visible === false) return;
      if (skipMaterials.has(mat)) return;
      if (mat.vertexColors) return;
      if (mesh.renderOrder !== 0) return;
      const matName = (mat.name || '').toLowerCase();
      if (matName.includes('snow') || matName.includes('glass')) return;
      if (mesh.name.toLowerCase().includes('snow')) return;
      if (!mat.isMeshStandardMaterial) return;
      if (!mesh.geometry || !mesh.geometry.attributes.position) return;
      const key = `${mat.uuid}|${mesh.castShadow ? 1 : 0}|${mesh.receiveShadow ? 1 : 0}`;
      const arr = candidates.get(key);
      if (arr) arr.push({ mesh, parent: mesh.parent ?? root, material: mat, key });
      else candidates.set(key, [{ mesh, parent: mesh.parent ?? root, material: mat, key }]);
    });
  }

  let mergedGroups = 0;
  let removedDrawables = 0;
  const emptyParents = new Set<Object3D>();

  for (const arr of candidates.values()) {
    if (arr.length < 2) continue;
    const geos: BufferGeometry[] = [];
    const meshMatrix = new Matrix4();
    for (const c of arr) {
      const src = c.mesh.geometry;
      let geo: BufferGeometry;
      if (src.index) {
        const nonIndexed = src.toNonIndexed();
        geo = new BufferGeometry();
        geo.setAttribute('position', nonIndexed.getAttribute('position').clone());
        if (nonIndexed.getAttribute('normal')) geo.setAttribute('normal', nonIndexed.getAttribute('normal').clone());
        if (nonIndexed.getAttribute('uv')) geo.setAttribute('uv', nonIndexed.getAttribute('uv').clone());
        nonIndexed.dispose();
      } else {
        geo = new BufferGeometry();
        geo.setAttribute('position', src.getAttribute('position').clone());
        if (src.getAttribute('normal')) geo.setAttribute('normal', src.getAttribute('normal').clone());
        if (src.getAttribute('uv')) geo.setAttribute('uv', src.getAttribute('uv').clone());
      }
      if (!geo.getAttribute('normal')) geo.computeVertexNormals();
      if (!geo.getAttribute('uv')) {
        const count = geo.getAttribute('position').count;
        geo.setAttribute('uv', new Float32BufferAttribute(new Float32Array(count * 2), 2));
      }
      meshMatrix.multiplyMatrices(targetInverse, c.mesh.matrixWorld);
      geo.applyMatrix4(meshMatrix);
      geos.push(geo);
    }
    const merged = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!merged) continue;
    merged.computeBoundingSphere();
    merged.computeBoundingBox();
    const first = arr[0];
    const combined = new Mesh(merged, first.material);
    combined.name = `static-batch-${mergedGroups}-${(first.material.name || 'mat')}`;
    combined.castShadow = first.mesh.castShadow;
    combined.receiveShadow = first.mesh.receiveShadow;
    combined.matrixAutoUpdate = false;
    combined.updateMatrix();
    target.add(combined);
    mergedGroups++;

    for (const c of arr) {
      c.parent.remove(c.mesh);
      removedDrawables++;
      const cnt = counts.get(c.mesh.geometry) ?? 0;
      counts.set(c.mesh.geometry, Math.max(0, cnt - 1));
      if (cnt <= 1) c.mesh.geometry.dispose();
      if (c.parent !== target && c.parent.children.length === 0) emptyParents.add(c.parent);
    }
  }
  void emptyParents;
  let afterMeshes = 0;
  worldRoot.traverse((o) => {
    if ((o as Mesh).isMesh) afterMeshes++;
  });
  return { beforeMeshes, afterMeshes, mergedGroups, removedDrawables };
}
