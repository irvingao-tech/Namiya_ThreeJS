import {
  AdditiveBlending,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  PointLight,
  Sprite,
  SpriteMaterial,
  SpotLight,
} from 'three';
import { BASE, HOUSE, LIGHT_INTENSITY } from '../config';
import type { MaterialLibrary } from '../world/materials';

export interface LightRigGlows {
  interior: Sprite[];
  showcase: Sprite[];
  upstairs: Sprite[];
  street: Sprite[];
}

export interface LightRigSpills {
  interior: MeshBasicMaterial[];
  showcase: MeshBasicMaterial[];
  street: MeshBasicMaterial[];
  wetInterior: MeshBasicMaterial[];
  wetStreet: MeshBasicMaterial[];
  wetShowcase: MeshBasicMaterial[];
}

export interface LocalLightRig {
  group: Group;
  decor: Group;
  interior: PointLight;
  spill: PointLight;
  showcase: PointLight;
  street: SpotLight;
  glows: LightRigGlows;
  spills: LightRigSpills;
}

function makeSprite(tex: MaterialLibrary['textures']['glow'], color: number, x: number, y: number, z: number, size: number, parent: Group): Sprite {
  const material = new SpriteMaterial({
    map: tex,
    color,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: false,
  });
  const sprite = new Sprite(material);
  sprite.position.set(x, y, z);
  sprite.scale.setScalar(size);
  sprite.renderOrder = 7;
  parent.add(sprite);
  return sprite;
}

function makeSpill(
  tex: MaterialLibrary['textures']['glow'],
  color: number,
  width: number,
  depth: number,
  x: number,
  y: number,
  z: number,
  parent: Group,
  order = 4,
): MeshBasicMaterial {
  const material = new MeshBasicMaterial({
    map: tex,
    color,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: false,
  });
  const mesh = new Mesh(new PlaneGeometry(width, depth), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.renderOrder = order;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return material;
}

function makeWetStrip(
  tex: MaterialLibrary['textures']['wetReflection'],
  color: number,
  width: number,
  depth: number,
  x: number,
  y: number,
  z: number,
  parent: Group,
): MeshBasicMaterial {
  const material = new MeshBasicMaterial({
    map: tex,
    color,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: false,
  });
  const mesh = new Mesh(new PlaneGeometry(width, depth), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.renderOrder = 5;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return material;
}

export function createLightRig(mats: MaterialLibrary, parent: Group): LocalLightRig {
  const group = new Group();
  group.name = 'namiya-lights';
  parent.add(group);
  const decor = new Group();
  decor.name = 'light-glow-visuals';
  group.add(decor);

  const P = HOUSE.lampPole;
  const lampX = P.lampX;
  const lampZ = P.z;
  const lampY = P.lampY;

  // 室内主灯：照亮货架、柜台和门槛
  const interior = new PointLight(0xffc07a, 0, 7.5, 1.65);
  interior.position.set(-0.25, 2.2, 2.35);
  interior.castShadow = false;
  group.add(interior);
  // 门口溢出光：把暖光投到雨篷下、台阶和人行道上
  const spill = new PointLight(0xffb166, 0, 6.5, 1.8);
  spill.position.set(-0.15, 2.35, 4.55);
  spill.castShadow = false;
  group.add(spill);
  // 橱窗灯
  const showcase = new PointLight(0xffc88e, 0, 3.2, 1.8);
  showcase.position.set(2.21, 2.0, 4.3);
  showcase.castShadow = false;
  group.add(showcase);
  // 小巷路灯：暖色聚光
  const street = new SpotLight(0xffb45c, 0, 11, 1.06, 0.82, 1.55);
  street.position.set(lampX, lampY, lampZ);
  street.target.position.set(lampX + 0.05, 0.0, lampZ - 0.05);
  street.castShadow = false;
  group.add(street);
  group.add(street.target);

  const glowTex = mats.textures.glow;
  const glows: LightRigGlows = {
    interior: [makeSprite(glowTex, 0xffa24c, -0.18, 1.55, 4.2, 2.1, decor)],
    showcase: [makeSprite(glowTex, 0xffb35e, 2.21, 1.82, 4.16, 1.35, decor)],
    upstairs: [
      makeSprite(glowTex, 0xffb35e, -1.97, 4.72, 4.18, 1.35, decor),
      makeSprite(glowTex, 0xffb35e, 1.97, 4.72, 4.18, 1.35, decor),
      makeSprite(glowTex, 0xffb35e, 3.74, 2.45, 1.3, 1.2, decor),
      makeSprite(glowTex, 0xffb35e, 3.74, 4.62, -1.6, 1.05, decor),
      makeSprite(glowTex, 0xffb35e, -3.74, 4.62, 0.4, 0.95, decor),
    ],
    street: [makeSprite(glowTex, 0xffb14f, lampX, lampY - 0.02, lampZ, 2.0, decor)],
  };

  const sw = BASE.sidewalk.topY;
  const spills: LightRigSpills = {
    interior: [
      // 光斑全部收在圆形街区之内；原矩形底座四角处的大光斑已删除
      makeSpill(glowTex, 0xff9944, 3.3, 1.4, -0.2, sw + 0.012, 4.74, decor),
      makeSpill(glowTex, 0xff9944, 2.7, 0.9, -0.1, sw + 0.014, 5.68, decor),
    ],
    showcase: [makeSpill(glowTex, 0xffa95a, 1.7, 1.05, 2.2, sw + 0.012, 4.92, decor)],
    street: [makeSpill(glowTex, 0xff9f46, 2.0, 2.1, lampX - 0.12, BASE.alleyTop + 0.012, lampZ, decor)],
    wetInterior: [
      makeWetStrip(mats.textures.wetReflection, 0xffa04b, 1.25, 1.28, -0.2, sw + 0.014, 4.72, decor),
      makeWetStrip(mats.textures.wetReflection, 0xffa04b, 1.35, 0.86, -0.16, sw + 0.016, 5.73, decor),
    ],
    wetStreet: [makeWetStrip(mats.textures.wetReflection, 0xffa04b, 0.8, 2.0, lampX + 0.04, BASE.alleyTop + 0.016, lampZ, decor)],
    wetShowcase: [makeWetStrip(mats.textures.wetReflection, 0xffa04b, 0.85, 1.2, 2.2, sw + 0.015, 4.86, decor)],
  };

  return { group, decor, interior, spill, showcase, street, glows, spills };
}

export const RIG_INTENSITY = LIGHT_INTENSITY;
