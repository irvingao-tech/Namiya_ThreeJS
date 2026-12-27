import { MathUtils, PerspectiveCamera, Vector3, type Object3D } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { BASE, CAMERA } from '../config';
import { clamp } from '../utils/math';

export type CameraViewMode = 'default' | 'front' | 'right';

interface FitResult {
  distance: number;
  offsetX: number;
  offsetY: number;
}

/**
 * 透视相机与视角控制：
 * 默认从店铺右前方 30°、俯视 22°，以 36° 真实透视取景（不是正交投影）；
 * 通过逐点透视求解相机距离 + setViewOffset 把全部场景顶点（含天线、树冠、圆形底座）
 * 完整放进安全画面；支持 360° 水平环绕、有限俯仰/相对缩放 0.7×–4.6× 与复位。
 * 白盒正视/右侧视共用同一台透视相机，但使用 12° 小 FOV + 远距离，近似正交结构图。
 */
export class CameraRig {
  readonly camera: PerspectiveCamera;
  readonly controls: OrbitControls;
  readonly dom: HTMLElement;
  width = 1;
  height = 1;
  safeBottom = 0;

  private viewMode: CameraViewMode = 'default';
  private fitPoints: Vector3[] = [];
  private pivot = new Vector3(0, 4.7, BASE.centerZ);
  private defaultDistance = 30;
  private defaultPosition = new Vector3();
  private defaultTarget = new Vector3();
  private userMoved = false;
  private degreesPerSecond = 0;
  private resumeDelay = 0;

  constructor(dom: HTMLElement, fitRoot?: Object3D) {
    this.dom = dom;
    this.camera = new PerspectiveCamera(CAMERA.fov, 1, CAMERA.near, CAMERA.far);
    this.camera.name = 'namiya-perspective-camera';
    this.camera.position.set(16, 14, 26);
    this.camera.lookAt(this.pivot);

    this.controls = new OrbitControls(this.camera, dom);
    this.controls.target.copy(this.pivot);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.085;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = true;
    this.controls.rotateSpeed = 0.68;
    this.controls.zoomSpeed = 0.8;
    this.controls.panSpeed = 0.65;
    this.controls.minPolarAngle = MathUtils.degToRad(CAMERA.minPolarDeg);
    this.controls.maxPolarAngle = MathUtils.degToRad(CAMERA.maxPolarDeg);
    // 透视相机的缩放通过推拉相机距离实现，真正的 camera.zoom 保持 1；界面/API 的“相对缩放”= 默认距离/当前距离
    this.controls.zoomToCursor = false;
    this.controls.mouseButtons = { LEFT: 0, MIDDLE: 1, RIGHT: 2 } as never;
    this.controls.touches = { ONE: 0, TWO: 2 } as never;
    this.controls.update();

    this.controls.addEventListener('start', () => {
      if (this.viewMode === 'default') this.userMoved = true;
    });
    this.controls.addEventListener('end', () => {
      this.resumeDelay = 1.2;
    });

    if (fitRoot) this.fitToObject(fitRoot);
    else this.fitDefaultView();
  }

  private directionFor(azimuthDeg: number, elevationDeg: number): Vector3 {
    const az = MathUtils.degToRad(azimuthDeg);
    const el = MathUtils.degToRad(elevationDeg);
    return new Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).normalize();
  }

  /**
   * 收集所有可见网格的真实顶点（排除接触阴影、天气、被标记 noCameraFit 的矩形雪面）与树冠包络，
   * 后续透视取景只用这些点，避免对空角取景。
   */
  fitToObject(root: Object3D): void {
    root.updateWorldMatrix(true, true);
    const points: Vector3[] = [];
    const tmp = new Vector3();
    const center = new Vector3();
    root.traverse((o) => {
      let p: Object3D | null = o;
      while (p) {
        if (p.userData && p.userData.noCameraFit) return;
        p = p.parent;
      }
      const fitRadius = o.userData?.fitRadius;
      if (typeof fitRadius === 'number') {
        o.getWorldPosition(center);
        for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
          points.push(new Vector3(center.x + sx * fitRadius, center.y + sy * fitRadius * 0.92, center.z + sz * fitRadius));
        }
      }
      const mesh = o as unknown as {
        isMesh?: boolean;
        isInstancedMesh?: boolean;
        isSkinnedMesh?: boolean;
        geometry?: { getAttribute(name: string): { count: number; getX(i: number): number; getY(i: number): number; getZ(i: number): number } | undefined };
      };
      if (!mesh.isMesh || mesh.isInstancedMesh || mesh.isSkinnedMesh) return;
      const pos = mesh.geometry?.getAttribute('position');
      if (!pos) return;
      for (let i = 0; i < pos.count; i++) {
        tmp.set(pos.getX(i), pos.getY(i), pos.getZ(i));
        tmp.applyMatrix4(o.matrixWorld);
        if (Number.isFinite(tmp.x) && Number.isFinite(tmp.y) && Number.isFinite(tmp.z)) points.push(tmp.clone());
      }
    });
    if (!points.length) return;
    this.fitPoints = points;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of points) {
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    }
    // 轨道中心取建筑中轴（x=0, 底座中心 z）与场景竖向中点：绕场景中心旋转，而不是绕偏移的 AABB 中心
    this.pivot.set(0, (minY + maxY) / 2, BASE.centerZ);
    if (this.viewMode === 'default') this.fitDefaultView();
    else this.fitDebugView(this.viewMode);
  }

  /** 核心透视取景求解：沿给定方向，使所有顶点的投影宽高落进安全区，再用 viewOffset 平移居中 */
  private solveFit(dir: Vector3, pivot: Vector3, fov: number): FitResult {
    const W = Math.max(1, this.width);
    const H = Math.max(1, this.height);
    const camera = this.camera;
    const points = this.fitPoints;
    const n = points.length;
    camera.fov = fov;
    camera.aspect = W / H;
    camera.near = CAMERA.near;
    camera.far = CAMERA.far;
    camera.zoom = 1;
    camera.clearViewOffset();

    const up = new Vector3(0, 1, 0);
    const forward = dir.clone().multiplyScalar(-1);
    const right = new Vector3().crossVectors(forward, up);
    if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
    right.normalize();
    const upCam = new Vector3().crossVectors(right, forward).normalize();

    // 相对 pivot 的相机坐标：x 向右、y 向上、z 沿观察方向朝向相机
    const local = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const p = points[i];
      const dx = p.x - pivot.x;
      const dy = p.y - pivot.y;
      const dz = p.z - pivot.z;
      local[i * 3] = dx * right.x + dy * right.y + dz * right.z;
      local[i * 3 + 1] = dx * upCam.x + dy * upCam.y + dz * upCam.z;
      local[i * 3 + 2] = dx * dir.x + dy * dir.y + dz * dir.z;
    }
    const tanHalf = Math.tan(MathUtils.degToRad(fov * 0.5));
    const aspect = W / H;
    const marginX = W * CAMERA.margin;
    const topMargin = H * CAMERA.margin;
    const bottomInset = Math.max(bottomMargin(this.safeBottom, H), topMargin);
    const availW = Math.max(20, W - marginX * 2);
    const availH = Math.max(20, H - topMargin - bottomInset);
    const safeCenterX = W / 2;
    const safeCenterY = topMargin + availH / 2;

    const projectBounds = (distance: number): { minX: number; maxX: number; minY: number; maxY: number; ok: boolean } => {
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (let i = 0; i < n; i++) {
        const depth = distance - local[i * 3 + 2];
        if (depth <= CAMERA.near + 0.05) return { minX: 0, maxX: 0, minY: 0, maxY: 0, ok: false };
        const ndcX = local[i * 3] / (depth * tanHalf * aspect);
        const ndcY = local[i * 3 + 1] / (depth * tanHalf);
        const sx = (ndcX + 1) * 0.5 * W;
        const sy = (1 - ndcY) * 0.5 * H;
        if (sx < minX) minX = sx;
        if (sx > maxX) maxX = sx;
        if (sy < minY) minY = sy;
        if (sy > maxY) maxY = sy;
      }
      return { minX, maxX, minY, maxY, ok: true };
    };

    // 二分求最小距离（近大远小，投影尺寸随距离单调收缩）
    let low = 2;
    let high = 220;
    for (let it = 0; it < 40; it++) {
      const mid = (low + high) * 0.5;
      const b = projectBounds(mid);
      if (b.ok && b.maxX - b.minX <= availW + 0.01 && b.maxY - b.minY <= availH + 0.01) high = mid;
      else low = mid;
    }
    let distance = high;
    let bounds = projectBounds(distance);
    if (!bounds.ok) {
      distance = 219;
      bounds = projectBounds(distance);
    }
    const offsetX = bounds.ok ? (bounds.minX + bounds.maxX) / 2 - safeCenterX : 0;
    const offsetY = bounds.ok ? (bounds.minY + bounds.maxY) / 2 - safeCenterY : 0;

    camera.position.copy(pivot).addScaledVector(dir, distance);
    camera.up.copy(up);
    camera.lookAt(pivot);
    camera.updateMatrixWorld(true);
    if (Math.abs(offsetX) > 0.01 || Math.abs(offsetY) > 0.01) {
      // 正 offset 会把画面整体向左/上平移，因此直接用“内容中心 - 安全区中心”抵消偏心
      camera.setViewOffset(W, H, offsetX, offsetY, W, H);
    }
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
    return { distance, offsetX, offsetY };
  }

  private flushControlDamping(): void {
    // 清除上次拖拽/滚轮留下的阻尼增量，避免自动取景时叠加残留旋转
    const prev = this.controls.enableDamping;
    this.controls.enableDamping = false;
    this.controls.update();
    this.controls.enableDamping = prev;
  }

  private fitDefaultView(): void {
    this.flushControlDamping();
    const dir = this.directionFor(CAMERA.azimuthDeg, CAMERA.elevationDeg);
    const result = this.solveFit(dir, this.pivot, CAMERA.fov);
    this.defaultDistance = result.distance;
    this.defaultPosition.copy(this.camera.position);
    this.defaultTarget.copy(this.pivot);
    this.controls.target.copy(this.pivot);
    this.controls.minDistance = Math.max(2.4, result.distance / CAMERA.maxZoom);
    this.controls.maxDistance = result.distance / CAMERA.minZoom;
    this.controls.enabled = true;
    this.controls.update();
    this.userMoved = false;
  }

  private fitDebugView(mode: Exclude<CameraViewMode, 'default'>): void {
    const dir = mode === 'front' ? new Vector3(0, 0, 1) : new Vector3(1, 0, 0);
    const result = this.solveFit(dir, this.pivot, CAMERA.debugFov);
    this.controls.target.copy(this.pivot);
    this.controls.enabled = false;
    void result;
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    if (this.viewMode === 'default') {
      if (!this.userMoved) this.fitDefaultView();
      else {
        // 用户已自行调整视角时只更新宽高比，不强制抢回镜头
        this.camera.aspect = this.width / this.height;
        this.camera.updateProjectionMatrix();
      }
    } else {
      this.fitDebugView(this.viewMode);
    }
  }

  setSafeBottom(px: number): void {
    if (Math.abs(px - this.safeBottom) < 0.5) return;
    this.safeBottom = Math.max(0, px);
    if (this.viewMode === 'default') {
      if (!this.userMoved) this.fitDefaultView();
    } else {
      this.fitDebugView(this.viewMode);
    }
  }

  setViewMode(mode: CameraViewMode, _animate = false): void {
    if (mode === 'default') {
      this.viewMode = 'default';
      this.controls.enabled = true;
      this.fitDefaultView();
      return;
    }
    this.viewMode = mode;
    this.controls.enabled = false;
    this.fitDebugView(mode);
  }

  getViewMode(): CameraViewMode {
    return this.viewMode;
  }

  /** 复位到默认透视机位（立即完成并清空用户偏移，供按钮/API 使用） */
  resetView(): void {
    this.viewMode = 'default';
    this.controls.enabled = true;
    this.fitDefaultView();
  }

  /** 每帧调用：更新轨道阻尼、限制平移范围并保持 Y 向上 */
  update(dt: number): void {
    if (this.viewMode !== 'default') return;
    this.resumeDelay = Math.max(0, this.resumeDelay - dt);
    // 只让动画帧触发自动环绕，避免滚轮事件和取景计算额外推进角度。
    if (this.degreesPerSecond && !this.resumeDelay && dt > 0) {
      this.userMoved = true;
      this.controls.autoRotate = true;
      this.controls.autoRotateSpeed = this.degreesPerSecond / 6;
    }
    this.controls.update(dt);
    this.controls.autoRotate = false;

    // 限制平移目标，防止把模型完全移出画面或钻到地下
    const target = this.controls.target;
    const cx = clamp(target.x, -3.6, 3.6);
    const cy = clamp(target.y, 0.6, 7.4);
    const cz = clamp(target.z, -4.2, 5.2);
    if (cx !== target.x || cy !== target.y || cz !== target.z) {
      const dx = cx - target.x;
      const dy = cy - target.y;
      const dz = cz - target.z;
      target.x = cx;
      target.y = cy;
      target.z = cz;
      this.camera.position.x += dx;
      this.camera.position.y += dy;
      this.camera.position.z += dz;
      this.controls.update();
    }
    // 相机不允许滚转，始终保持 Y 向上
    this.camera.up.set(0, 1, 0);
  }

  setRotationSpeed(degreesPerSecond: number): void {
    this.degreesPerSecond = degreesPerSecond;
  }

  /** 相对缩放：1 为默认取景距离，4.6 为最近，0.7 为最远 */
  getRelativeZoom(): number {
    const offset = new Vector3().subVectors(this.camera.position, this.controls.target);
    const distance = Math.max(1e-4, offset.length());
    if (this.viewMode !== 'default') return 1;
    return clamp(this.defaultDistance / distance, 0.01, 50);
  }

  getDebugState(): {
    viewMode: CameraViewMode;
    projection: 'perspective';
    azimuthDeg: number;
    elevationDeg: number;
    polarDeg: number;
    zoom: number;
    fov: number;
    aspect: number;
    distance: number;
    target: [number, number, number];
    position: [number, number, number];
    controlsEnabled: boolean;
    safeBottom: number;
    viewOffset: { x: number; y: number };
    defaultDistance: number;
  } {
    const offset = new Vector3().subVectors(this.camera.position, this.controls.target);
    const radius = offset.length();
    const azimuth = (Math.atan2(offset.x, offset.z) * 180) / Math.PI;
    const elevation = (Math.asin(clamp(offset.y / Math.max(1e-6, radius), -1, 1)) * 180) / Math.PI;
    const polar = (Math.acos(clamp(offset.y / Math.max(1e-6, radius), -1, 1)) * 180) / Math.PI;
    const view = this.camera.view;
    return {
      viewMode: this.viewMode,
      projection: 'perspective',
      azimuthDeg: azimuth,
      elevationDeg: elevation,
      polarDeg: polar,
      zoom: this.getRelativeZoom(),
      fov: this.camera.fov,
      aspect: this.camera.aspect,
      distance: radius,
      target: [this.controls.target.x, this.controls.target.y, this.controls.target.z],
      position: [this.camera.position.x, this.camera.position.y, this.camera.position.z],
      controlsEnabled: this.controls.enabled,
      safeBottom: this.safeBottom,
      viewOffset: view && view.enabled ? { x: view.offsetX, y: view.offsetY } : { x: 0, y: 0 },
      defaultDistance: this.defaultDistance,
    };
  }

  /** 默认机位参数（测试/重置用） */
  getDefaultState(): {
    azimuthDeg: number;
    elevationDeg: number;
    zoom: number;
    fov: number;
    distance: number;
    target: [number, number, number];
    position: [number, number, number];
  } {
    return {
      azimuthDeg: CAMERA.azimuthDeg,
      elevationDeg: CAMERA.elevationDeg,
      zoom: 1,
      fov: CAMERA.fov,
      distance: this.defaultDistance,
      target: [this.defaultTarget.x, this.defaultTarget.y, this.defaultTarget.z],
      position: [this.defaultPosition.x, this.defaultPosition.y, this.defaultPosition.z],
    };
  }

  dispose(): void {
    this.controls.dispose();
  }
}

function bottomMargin(safeBottom: number, H: number): number {
  return safeBottom > 0 ? safeBottom : H * CAMERA.margin;
}
