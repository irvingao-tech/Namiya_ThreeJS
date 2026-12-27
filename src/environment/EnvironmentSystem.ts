import {
  Color,
  DirectionalLight,
  HemisphereLight,
  PMREMGenerator,
  Scene,
  Vector3,
  type WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  LIGHT_INTENSITY,
  SEASON_CONFIG,
  SEASONS,
  type ResolvedQuality,
  type SeasonWeights,
} from '../config';
import type { MaterialLibrary } from '../world/materials';
import type { InteriorBuildResult } from '../world/Interior';
import type { LocalLightRig } from './LightRig';
import type { DaySample } from './DayCycle';

const SHADOW_CENTER = new Vector3(0, 2.4, 0.4);
const KEY_DISTANCE = 26;

export class EnvironmentSystem {
  readonly sun: DirectionalLight;
  readonly hemi: HemisphereLight;
  private readonly renderer: WebGLRenderer;
  private readonly scene: Scene;
  private readonly rig: LocalLightRig;
  private readonly mats: MaterialLibrary;
  private readonly interior: InteriorBuildResult;
  private readonly envRT;
  private bgKey = '';
  private decorVisible = true;

  private readonly cDayTop = new Color();
  private readonly cDayMid = new Color();
  private readonly cDayBottom = new Color();
  private readonly cNightTop = new Color();
  private readonly cNightMid = new Color();
  private readonly cNightBottom = new Color();
  private readonly cTmp = new Color();
  private readonly cTmp2 = new Color();

  constructor(renderer: WebGLRenderer, scene: Scene, rig: LocalLightRig, mats: MaterialLibrary, interior: InteriorBuildResult) {
    this.renderer = renderer;
    this.scene = scene;
    this.rig = rig;
    this.mats = mats;
    this.interior = interior;

    // 程序化环境贴图：只给金属、釉面与玻璃提供有限反射，不依赖外部 HDR 文件
    const pmrem = new PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new RoomEnvironment();
    this.envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = this.envRT.texture;
    scene.environmentIntensity = 0.2;
    pmrem.dispose();
    envScene.traverse((o) => {
      const mesh = o as { geometry?: { dispose(): void }; material?: { dispose(): void } };
      mesh.geometry?.dispose();
      mesh.material?.dispose();
    });

    this.sun = new DirectionalLight(0xffffff, 3);
    this.sun.name = 'celestial-main-light';
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const cam = this.sun.shadow.camera;
    cam.left = -10.5;
    cam.right = 10.5;
    cam.top = 10.5;
    cam.bottom = -10.5;
    cam.near = 1;
    cam.far = 55;
    cam.updateProjectionMatrix();
    this.sun.shadow.bias = -0.00035;
    this.sun.shadow.normalBias = 0.032;
    this.sun.shadow.radius = 2.2;
    this.sun.target.position.copy(SHADOW_CENTER);
    scene.add(this.sun);
    scene.add(this.sun.target);

    this.hemi = new HemisphereLight(0xbcd4f0, 0x8a8378, 0.9);
    this.hemi.name = 'hemi-fill';
    scene.add(this.hemi);
  }

  setQuality(quality: ResolvedQuality): void {
    const size = quality === 'high' ? 2048 : 1024;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      if (this.sun.shadow.map) {
        this.sun.shadow.map.dispose();
        // 让 WebGLShadowMap 在下一帧重建深度贴图
        (this.sun.shadow as unknown as { map: null }).map = null;
      }
    }
  }

  setDecorVisible(visible: boolean): void {
    this.decorVisible = visible;
    this.rig.decor.visible = visible;
  }

  apply(sample: DaySample, weights: SeasonWeights, wetness: number): void {
    const night = sample.night;

    // ---------- 季节调色：加权混合四季的日光/月光/环境色修正 ----------
    const tintDay = new Color(0, 0, 0);
    const tintNight = new Color(0, 0, 0);
    let amtDay = 0;
    let amtNight = 0;
    let sunMul = 0;
    let moonMul = 0;
    let hemiMul = 0;
    let expAdd = 0;
    let envMul = 0;
    const hemiTint = new Color(0, 0, 0);
    let hemiTintScale = 0;
    this.cDayTop.setRGB(0, 0, 0);
    this.cDayMid.setRGB(0, 0, 0);
    this.cDayBottom.setRGB(0, 0, 0);
    this.cNightTop.setRGB(0, 0, 0);
    this.cNightMid.setRGB(0, 0, 0);
    this.cNightBottom.setRGB(0, 0, 0);
    for (let i = 0; i < 4; i++) {
      const w = weights[i];
      if (w <= 0.0001) continue;
      const cfg = SEASON_CONFIG[SEASONS[i]];
      tintDay.add(this.cTmp.set(cfg.sunTint).multiplyScalar(w));
      tintNight.add(this.cTmp.set(cfg.moonTint).multiplyScalar(w));
      amtDay += cfg.sunTintAmount * w;
      amtNight += 0.42 * w;
      sunMul += cfg.sunIntensityMul * w;
      moonMul += cfg.moonIntensityMul * w;
      hemiMul += cfg.hemiIntensityMul * w;
      expAdd += cfg.exposureAdd * w;
      envMul += cfg.envMul * w;
      hemiTint.add(this.cTmp.set(cfg.hemiTint).multiplyScalar(w));
      hemiTintScale += cfg.hemiTintAmount * w;
      this.cDayTop.add(this.cTmp.set(cfg.skyDay.top).multiplyScalar(w));
      this.cDayMid.add(this.cTmp.set(cfg.skyDay.mid).multiplyScalar(w));
      this.cDayBottom.add(this.cTmp.set(cfg.skyDay.bottom).multiplyScalar(w));
      this.cNightTop.add(this.cTmp.set(cfg.skyNight.top).multiplyScalar(w));
      this.cNightMid.add(this.cTmp.set(cfg.skyNight.mid).multiplyScalar(w));
      this.cNightBottom.add(this.cTmp.set(cfg.skyNight.bottom).multiplyScalar(w));
    }

    // 主方向光：白天是太阳，夜里是冷蓝月光；黄昏方向与颜色平滑过渡
    const tint = this.cTmp.copy(tintDay).lerp(tintNight, night);
    const tintAmt = amtDay * (1 - night) + amtNight * night;
    const keyColor = this.cTmp2.copy(sample.keyColor).lerp(tint, tintAmt);
    this.sun.color.copy(keyColor);
    this.sun.intensity = sample.keyIntensity * (sunMul * (1 - night) + moonMul * night);
    this.sun.position.copy(SHADOW_CENTER).addScaledVector(sample.keyDir, KEY_DISTANCE);
    this.sun.target.position.copy(SHADOW_CENTER);
    this.sun.target.updateMatrixWorld();

    // 半球环境光
    this.hemi.color.copy(sample.hemiSky).lerp(hemiTint, Math.min(0.55, hemiTintScale * (1 - night) + 0.3 * night));
    this.hemi.groundColor.copy(sample.hemiGround).lerp(hemiTint, 0.08 * (1 - night));
    this.hemi.intensity = sample.hemiIntensity * hemiMul;

    // 曝光与环境反射
    this.renderer.toneMappingExposure = Math.max(0.6, sample.exposure + expAdd);
    this.scene.environmentIntensity = sample.envIntensity * envMul;

    // ---------- 无缝背景渐变（由季节 × 昼夜混合；更新 CSS 变量） ----------
    const top = this.cDayTop.clone().lerp(this.cNightTop, night);
    const mid = this.cDayMid.clone().lerp(this.cNightMid, night);
    const bottom = this.cDayBottom.clone().lerp(this.cNightBottom, night);
    const bgKey = `${top.getHexString()}|${mid.getHexString()}|${bottom.getHexString()}`;
    if (bgKey !== this.bgKey) {
      this.bgKey = bgKey;
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--bg-top', `#${top.getHexString()}`);
      rootStyle.setProperty('--bg-mid', `#${mid.getHexString()}`);
      rootStyle.setProperty('--bg-bottom', `#${bottom.getHexString()}`);
    }

    // ---------- 局部灯光、自发光与辉光 ----------
    const L = sample.lights;
    this.rig.interior.intensity = 0.65 + L.interior * LIGHT_INTENSITY.interiorPoint;
    this.rig.spill.intensity = L.interior * LIGHT_INTENSITY.spillPoint;
    this.rig.showcase.intensity = 0.32 + L.showcase * LIGHT_INTENSITY.showcasePoint;
    // 白天（06:00–18:00）streetLamp 控制点恒为 0，路灯聚光、灯泡自发光、辉光与光斑一起完全熄灭
    const streetLampOn = L.streetLamp <= 0.002 ? 0 : L.streetLamp;
    this.rig.street.intensity = streetLampOn * LIGHT_INTENSITY.streetSpot;

    // 窗户/招牌/灯泡自发光
    this.mats.shojiMat.emissiveIntensity = 0.04 + L.upstairs * LIGHT_INTENSITY.windowEmissive;
    this.mats.frostedMat.emissiveIntensity = 0.03 + L.upstairs * LIGHT_INTENSITY.shopWindowEmissive;
    this.mats.signMat.emissiveIntensity = 0.025 + L.interior * LIGHT_INTENSITY.signEmissive;
    this.mats.windowPosterMat.emissiveIntensity = 0.015 + L.showcase * 0.5;
    this.mats.lampGlassMat.emissiveIntensity = streetLampOn * 3.8;
    this.interior.pendantBulbMat.emissiveIntensity = 0.22 + L.interior * 3.4;
    this.interior.showcaseStripMat.emissiveIntensity = 0.1 + L.showcase * 2.6;

    const glowBase = LIGHT_INTENSITY.glowSpriteOpacity;
    this.setSpriteOpacity(this.rig.glows.interior, L.interior * glowBase * 0.92);
    this.setSpriteOpacity(this.rig.glows.showcase, L.showcase * glowBase * 0.72);
    this.setSpriteOpacity(this.rig.glows.upstairs, L.upstairs * glowBase * 0.48);
    this.setSpriteOpacity(this.rig.glows.street, streetLampOn * glowBase * 1.25);

    // 地面光斑与湿地反射
    const wet = Math.max(0, Math.min(1.4, wetness));
    for (const m of this.rig.spills.interior) m.opacity = L.interior * LIGHT_INTENSITY.spillGroundOpacity * (0.92 + wet * 0.55);
    for (const m of this.rig.spills.showcase) m.opacity = L.showcase * 0.19 * (0.9 + wet * 0.5);
    for (const m of this.rig.spills.street) m.opacity = streetLampOn * 0.46 * (0.9 + wet * 1.05);
    for (const m of this.rig.spills.wetInterior) m.opacity = wet * L.interior * 0.58;
    for (const m of this.rig.spills.wetStreet) m.opacity = wet * streetLampOn * 0.64;
    for (const m of this.rig.spills.wetShowcase) m.opacity = wet * L.showcase * 0.42;

    // 泛光叠加在白色背景下会过曝，白盒时只保留实际灯光
    if (!this.decorVisible) {
      this.setSpriteOpacity(this.rig.glows.interior, 0);
      this.setSpriteOpacity(this.rig.glows.showcase, 0);
      this.setSpriteOpacity(this.rig.glows.upstairs, 0);
      this.setSpriteOpacity(this.rig.glows.street, 0);
    }
  }

  private setSpriteOpacity(sprites: LocalLightRig['glows']['interior'], value: number): void {
    for (const s of sprites) {
      const mat = s.material as { opacity: number };
      mat.opacity = Math.max(0, value);
    }
  }

  /** 仅用于白盒/调试：应用当前环境，不改变状态 */
  dispose(): void {
    this.scene.remove(this.sun);
    this.scene.remove(this.sun.target);
    this.scene.remove(this.hemi);
    this.sun.shadow.map?.dispose();
    this.envRT.dispose();
    this.scene.environment = null;
  }
}
