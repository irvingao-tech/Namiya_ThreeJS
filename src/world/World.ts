import { Group, Mesh, MeshStandardMaterial, type Material, type Object3D } from 'three';
import type { ResolvedQuality, SeasonWeights } from '../config';
import { createLightRig, type LocalLightRig } from '../environment/LightRig';
import { buildBaseGround, type BaseGroundResult } from './BaseGround';
import { buildHouse, type HouseBuildResult } from './House';
import { buildProps } from './Props';
import { buildRoof, type RoofBuildResult } from './Roof';
import { buildStreet, type StreetBuildResult } from './Street';
import { ShopCat } from './ShopCat';
import { buildBackyard } from './Backyard';
import { SpringBirds } from './SpringBirds';
import { NamiyaTree } from './Tree';
import { GardenSystem } from './Garden';
import { GroundCoverSystem } from './GroundCover';
import { WeatherSystem } from './Weather';
import { MaterialLibrary } from './materials';
import { batchStaticMeshes, type StaticBatchResult } from './batch';

export class NamiyaWorld {
  readonly group = new Group();
  readonly mats: MaterialLibrary;
  readonly base: BaseGroundResult;
  readonly roof: RoofBuildResult;
  readonly house: HouseBuildResult;
  readonly props: Group;
  readonly street: StreetBuildResult;
  readonly batchResult: StaticBatchResult;
  readonly tree: NamiyaTree;
  readonly cat: ShopCat;
  readonly birds = new SpringBirds();
  private springWeight = 0;
  private snowWeight = 0;
  readonly garden: GardenSystem;
  readonly groundCover: GroundCoverSystem;
  readonly weather: WeatherSystem;
  readonly rig: LocalLightRig;
  private quality: ResolvedQuality = 'high';
  private debugActive = false;
  private debugHidden = new Map<Object3D, boolean>();

  constructor(maxAnisotropy: number) {
    this.group.name = 'namiya-world';
    this.mats = new MaterialLibrary(maxAnisotropy);
    this.base = buildBaseGround(this.mats);
    this.group.add(this.base.group);
    this.roof = buildRoof(this.mats);
    this.group.add(this.roof.group);
    this.house = buildHouse(this.mats);
    this.group.add(this.house.group);
    this.props = buildProps(this.mats);
    buildBackyard(this.props, this.mats);
    this.group.add(this.props);
    this.street = buildStreet(this.mats);
    this.group.add(this.street.group);
    // 静态不透明单材质网格按材质合批，显著减少 draw call；树、灌木、天气、灯光装饰保持独立
    const skipMats = new Set<Material>([this.mats.snowPlainMat, ...this.mats.snowMaterials]);
    this.batchResult = batchStaticMeshes({
      roots: [this.base.group, this.roof.group, this.house.group, this.props, this.street.group],
      target: this.group,
      worldRoot: this.group,
      skipMaterials: skipMats,
    });
    this.cat = new ShopCat(this.mats);
    this.group.add(this.cat.group);
    this.group.add(this.birds.group);
    this.tree = new NamiyaTree(this.mats);
    this.group.add(this.tree.group);
    this.garden = new GardenSystem(this.mats);
    this.group.add(this.garden.group);
    this.groundCover = new GroundCoverSystem(this.mats);
    this.group.add(this.groundCover.group);
    this.rig = createLightRig(this.mats, this.group);
    this.weather = new WeatherSystem(this.mats);
    this.group.add(this.weather.group);
  }

  /** 将四季权重同时应用到植被、地表覆盖与积雪 */
  applySeason(weights: SeasonWeights): void {
    this.tree.applySeason(weights);
    this.garden.applySeason(weights);
    this.groundCover.applySeason(weights);
    // 冬季权重来自四季配置，便于以后给其它季节也加薄雪
    const snow = weights[3];
    this.snowWeight = snow;
    this.springWeight = weights[0];
    this.mats.setSnow(snow);
    // 雪覆盖贴图的网格在材质重新可见时保持可见
    for (const o of this.base.snowOverlays) {
      o.mesh.visible = snow > 0.005;
    }
  }

  applyAmbient(time: number): void {
    this.cat.update(time, this.snowWeight);
    this.birds.update(time, this.springWeight);
    this.tree.updateSway(time);
    this.garden.updateSway(time);
    // 局部 +Z 朝向橱窗，肩关节绕横轴前伸、收回。
    const reach = 0.5 - 0.5 * Math.cos(time * 3.55);
    this.house.interior.wavingArm.rotation.set(0.04 + 1.05 * reach ** 1.5, 0, 0.22);
    for (const blind of this.house.blinds) {
      const phase = time * 1.7 - blind.position.x * 0.75;
      const gust = 0.55 + 0.45 * Math.sin(time * 0.83);
      blind.rotation.x = -0.035 - gust * (0.14 + 0.105 * Math.sin(phase) + 0.03 * Math.sin(phase * 2.4));
    }
  }

  applyWetness(wetness: number): void {
    const w = Math.max(0, Math.min(1, wetness));
    for (const item of this.base.wetMaterials) {
      item.material.roughness = item.dryRoughness + (item.wetRoughness - item.dryRoughness) * w;
      item.material.envMapIntensity = 0.55 + w * 1.35;
    }
    // 刚下过雨的湿润路缘与石块也略带反光
    this.mats.curbMat.roughness = 0.85 - 0.35 * w;
    this.mats.stoneStepMat.roughness = 0.8 - 0.4 * w;
  }

  setQuality(q: ResolvedQuality): void {
    this.quality = q;
    this.tree.setQuality(q);
    this.garden.setQuality(q);
    this.groundCover.setQuality(q);
    this.weather.setQuality(q);
  }

  getQuality(): ResolvedQuality {
    return this.quality;
  }

  /** 白盒检查时隐藏所有纯视觉的粒子、辉光、植被卡片与雪覆盖网格，避免干扰结构判读 */
  setDebugSimplified(enabled: boolean): void {
    if (enabled === this.debugActive) return;
    const hide = (o: Object3D): void => {
      if (!this.debugHidden.has(o)) this.debugHidden.set(o, o.visible);
      o.visible = false;
    };
    if (enabled) {
      this.debugActive = true;
      this.debugHidden.clear();
      hide(this.cat.group);
      hide(this.birds.group);
      hide(this.weather.group);
      hide(this.rig.decor);
      hide(this.groundCover.group);
      hide(this.garden.group);
      const contact = this.group.getObjectByName('base-contact-shadow');
      if (contact) hide(contact);
      const snowSet = new Set<Material>([this.mats.snowPlainMat, ...this.mats.snowMaterials]);
      this.group.traverse((o) => {
        if (o === this.group) return;
        const name = o.name.toLowerCase();
        if (name.startsWith('tree-canopy-') || name.includes('snow')) hide(o);
        const mesh = o as Mesh;
        if (mesh.isMesh) {
          const m = mesh.material;
          const mats = Array.isArray(m) ? m : [m];
          if (mats.some((x) => snowSet.has(x))) hide(o);
        }
      });
    } else {
      for (const [o, prev] of this.debugHidden) o.visible = prev;
      this.debugHidden.clear();
      this.debugActive = false;
      this.weather.setVisible(true);
      this.rig.decor.visible = true;
      this.groundCover.group.visible = true;
      this.garden.group.visible = true;
      for (const o of this.base.snowOverlays) o.mesh.visible = this.mats.snowMaterials.includes(o.material) ? o.material.visible : true;
    }
  }

  dispose(): void {
    this.weather.dispose();
    const geos = new Set<{ dispose(): void }>();
    const mats = new Set<Material>();
    this.group.traverse((o) => {
      const mesh = o as Mesh;
      if (mesh.geometry) geos.add(mesh.geometry);
      if (mesh.material) {
        if (Array.isArray(mesh.material)) {
          for (const m of mesh.material) mats.add(m);
        } else {
          mats.add(mesh.material);
        }
      }
    });
    for (const g of geos) g.dispose();
    for (const m of mats) m.dispose();
    this.mats.dispose();
    this.group.clear();
  }
}

export type { MeshStandardMaterial };
