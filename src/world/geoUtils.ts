import {
  BoxGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  Matrix4,
  Mesh,
  Object3D,
  Quaternion,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  type Material,
} from 'three';
import { HOUSE } from '../config';

/** 金属板局部 X 沿坡，Z 沿屋脊。主屋一整坡占满一张图，窄板按相同密度取样。 */
export function mapRoofUV(geometry: BoxGeometry, downhill: 1 | -1): void {
  const roof = HOUSE.roof;
  const span = roof.zMax - roof.zMin;
  const run = Math.hypot(roof.halfWidth, roof.ridgeY - roof.eaveY);
  const { position, normal, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const across = normal.getZ(i) ? position.getY(i) : position.getZ(i);
    const along = normal.getX(i) ? position.getY(i) : position.getX(i);
    uv.setXY(i, 0.5 + downhill * across / span, 0.5 - downhill * along / run);
  }
  uv.needsUpdate = true;
}

export function setShadow(obj: Object3D, cast = true, receive = true): void {
  obj.traverse((child) => {
    if ((child as Mesh).isMesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

export function addBox(
  parent: Object3D,
  material: Material,
  size: [number, number, number],
  pos: [number, number, number],
  opts: { cast?: boolean; receive?: boolean; name?: string; rot?: [number, number, number]; renderOrder?: number } = {},
): Mesh {
  const mesh = new Mesh(new BoxGeometry(size[0], size[1], size[2]), material);
  mesh.position.set(pos[0], pos[1], pos[2]);
  if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  mesh.castShadow = opts.cast ?? true;
  mesh.receiveShadow = opts.receive ?? true;
  if (opts.name) mesh.name = opts.name;
  if (opts.renderOrder !== undefined) mesh.renderOrder = opts.renderOrder;
  parent.add(mesh);
  return mesh;
}

/** 两点之间放置圆柱段；用于树干、枝干、管道、电线杆等 */
export function cylinderBetween(
  parent: Object3D,
  material: Material,
  start: Vector3,
  end: Vector3,
  radiusStart: number,
  radiusEnd: number = radiusStart,
  radialSegments = 8,
  cast = true,
  receive = true,
): Mesh {
  const dir = new Vector3().subVectors(end, start);
  const len = dir.length();
  const geo = new CylinderGeometry(radiusEnd, radiusStart, len, radialSegments, 1, false);
  const mesh = new Mesh(geo, material);
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

/** 自然下垂的架空线：二次贝塞尔 + 管道 */
export function catenaryTube(
  parent: Object3D,
  material: Material,
  start: Vector3,
  end: Vector3,
  sag: number,
  radius: number,
  segments = 28,
  radial = 5,
): Mesh {
  const mid = new Vector3().addVectors(start, end).multiplyScalar(0.5);
  mid.y -= sag;
  const curve = new CatmullRomCurve3([start, mid, end]);
  const geo = new TubeGeometry(curve, segments, radius, radial, false);
  const mesh = new Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return mesh;
}

export function matrixAt(pos: Vector3, rot: Quaternion, scale: Vector3): Matrix4 {
  return new Matrix4().compose(pos, rot, scale);
}

export function sphere(parent: Object3D, material: Material, radius: number, pos: [number, number, number], scale: [number, number, number] = [1, 1, 1], name?: string): Mesh {
  const mesh = new Mesh(new SphereGeometry(radius, 16, 12), material);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.scale.set(scale[0], scale[1], scale[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (name) mesh.name = name;
  parent.add(mesh);
  return mesh;
}
