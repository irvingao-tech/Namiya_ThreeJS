import {
  DoubleSide,
  MeshBasicMaterial,
  MeshStandardMaterial,
  type Texture,
  type Vector2,
} from 'three';
import {
  cloneTexture,
  makeAsphaltTexture,
  makeBambooTexture,
  makeBlossomCardTexture,
  makeConcreteTexture,
  makeContactShadowTexture,
  makeCurtainTexture,
  makeFrostedTexture,
  makeGlowTexture,
  makeLeafCardTexture,
  makeMapleLeafCardTexture,
  makeMosaicTileTexture,
  makePetalCardTexture,
  makePlasterTexture,
  makeRainTexture,
  makeRoofMetalTexture,
  makeSnowflakeTexture,
  makeSoilTexture,
  makeWetReflectionTexture,
  makeWoodGrainTexture, makePavers, makeSiding, makeGroundAO,
  type CanvasTextureOptions,
} from './textures';
import {
  createBulletinTexture,
  createDoorPlaqueTexture,
  createFreezerTexture,
  createMailboxPlateTexture,
  createMeterTexture,
  createSignTexture,
  createWindowPosterTexture,
} from './signTextures';

function tex(t: Texture, rx: number, ry: number): Texture {
  return cloneTexture(t, rx, ry);
}

export class MaterialLibrary {
  readonly maxAnisotropy: number;
  readonly snowMaterials: MeshStandardMaterial[] = [];
  private readonly tileCache = new Map<string, MeshStandardMaterial>();
  private readonly concreteCache = new Map<string, MeshStandardMaterial>();

  readonly textures = {
    siding: makeSiding(),
    pavers: makePavers(),
    groundAO: makeGroundAO(),
    wood: makeWoodGrainTexture(),
    plaster: makePlasterTexture(),
    tile: makeMosaicTileTexture(),
    roof: makeRoofMetalTexture(),
    asphalt: makeAsphaltTexture(),
    concrete: makeConcreteTexture(),
    soil: makeSoilTexture(),
    bamboo: makeBambooTexture(),
    curtain: makeCurtainTexture(),
    frosted: makeFrostedTexture(),
    leaf: makeLeafCardTexture(),
    blossom: makeBlossomCardTexture(),
    petal: makePetalCardTexture(),
    maple: makeMapleLeafCardTexture(),
    rain: makeRainTexture(),
    snowflake: makeSnowflakeTexture(),
    glow: makeGlowTexture(),
    wetReflection: makeWetReflectionTexture(),
    contactShadow: makeContactShadowTexture(),
    sign: createSignTexture(),
    bulletin: createBulletinTexture(),
    windowPoster: createWindowPosterTexture(),
    mailboxPlate: createMailboxPlateTexture(),
    freezerFront: createFreezerTexture('front'),
    freezerTop: createFreezerTexture('top'),
    doorPlaque: createDoorPlaqueTexture(),
    meter: createMeterTexture(),
  };

  // ---------- 通用结构材质 ----------
  readonly woodBoardMat: MeshStandardMaterial;
  readonly fenceWoodMat: MeshStandardMaterial;
  readonly woodTrimMat: MeshStandardMaterial;
  readonly woodDarkMat: MeshStandardMaterial;
  readonly woodLightMat: MeshStandardMaterial;
  readonly plasterGroundMat: MeshStandardMaterial;
  readonly plasterGableMat: MeshStandardMaterial;
  readonly plasterInteriorMat: MeshStandardMaterial;
  readonly plasterBackingMat: MeshStandardMaterial;
  readonly roofMetalMat: MeshStandardMaterial;
  readonly roofEdgeMat: MeshStandardMaterial;
  readonly roofCapMat: MeshStandardMaterial;
  readonly gutterMat: MeshStandardMaterial;
  readonly mintMetalMat: MeshStandardMaterial;
  readonly mintTrimMat: MeshStandardMaterial;
  readonly darkMetalMat: MeshStandardMaterial;
  readonly galvanizedMat: MeshStandardMaterial;
  readonly rustMetalMat: MeshStandardMaterial;
  readonly concreteBaseMat: MeshStandardMaterial;
  readonly asphaltMat: MeshStandardMaterial;
  readonly soilMat: MeshStandardMaterial;
  readonly curbMat: MeshStandardMaterial;
  readonly stoneStepMat: MeshStandardMaterial;
  readonly roadLineMat: MeshStandardMaterial;
  readonly drainMat: MeshStandardMaterial;
  readonly barkMat: MeshStandardMaterial;

  // ---------- 门窗与玻璃 ----------
  readonly windowFrameMat: MeshStandardMaterial;
  readonly shojiMat: MeshStandardMaterial;
  readonly frostedMat: MeshStandardMaterial;
  readonly clearGlassMat: MeshStandardMaterial;
  readonly jarGlassMat: MeshStandardMaterial;
  readonly bottleGlassMat: MeshStandardMaterial;
  readonly milkBottleMat: MeshStandardMaterial;

  // ---------- 招牌、装饰与道具 ----------
  readonly signMat: MeshStandardMaterial;
  readonly bambooMat: MeshStandardMaterial;
  readonly awningMat: MeshStandardMaterial;
  readonly bulletinMat: MeshStandardMaterial;
  readonly windowPosterMat: MeshStandardMaterial;
  readonly mailboxMat: MeshStandardMaterial;
  readonly mailboxPlateMat: MeshStandardMaterial;
  readonly freezerBodyMat: MeshStandardMaterial;
  readonly freezerFrontMat: MeshStandardMaterial;
  readonly freezerTopMat: MeshStandardMaterial;
  readonly blueMetalMat: MeshStandardMaterial;
  readonly redPlasticMat: MeshStandardMaterial;
  readonly warmWhiteMat: MeshStandardMaterial;
  readonly toyRedMat: MeshStandardMaterial;
  readonly toyBlueMat: MeshStandardMaterial;
  readonly goldMat: MeshStandardMaterial;
  readonly ironMat: MeshStandardMaterial;
  readonly wireMat: MeshStandardMaterial;
  readonly lampMetalMat: MeshStandardMaterial;
  readonly lampGlassMat: MeshStandardMaterial;
  readonly meterMat: MeshStandardMaterial;
  readonly doorPlaqueMat: MeshStandardMaterial;
  readonly cabinetMat: MeshStandardMaterial;

  // ---------- 植被与商品（实例颜色染色的基材） ----------
  readonly leafMat: MeshStandardMaterial;
  readonly blossomMat: MeshStandardMaterial;
  readonly groundPetalMat: MeshStandardMaterial;
  readonly groundLeafMat: MeshStandardMaterial;
  readonly bushMat: MeshStandardMaterial;
  readonly hydrangeaMat: MeshStandardMaterial;
  readonly goodsBoxMat: MeshStandardMaterial;
  readonly goodsCanMat: MeshStandardMaterial;
  readonly goodsJarMat: MeshStandardMaterial;
  readonly bottleMat: MeshStandardMaterial;
  readonly candyMat: MeshStandardMaterial;

  // ---------- 雪 ----------
  readonly snowPlainMat: MeshStandardMaterial;
  readonly contactShadowMat: MeshBasicMaterial;

  constructor(maxAnisotropy = 8) {
    this.maxAnisotropy = maxAnisotropy;
    for (const t of Object.values(this.textures)) t.anisotropy = maxAnisotropy;

    this.woodBoardMat = new MeshStandardMaterial({
      map: this.textures.siding,
      color: 0xffffff,
      roughness: 0.86,
      metalness: 0.0,
      bumpMap: this.textures.siding,
      bumpScale: 0.003,
    });
    this.woodBoardMat.onBeforeCompile = shader => {
      shader.vertexShader = shader.vertexShader.replace('#include <uv_vertex>', `
        #include <uv_vertex>
        #ifdef USE_INSTANCING
          vMapUv.x = uv.x * length(instanceMatrix[0].xyz) / 3.8 + fract(float(gl_InstanceID) * 0.618034);
          vBumpMapUv = vMapUv;
        #endif
      `);
    };
    this.fenceWoodMat = new MeshStandardMaterial({
      map: this.textures.wood,
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0.0,
      bumpMap: this.textures.wood,
      bumpScale: 0.008,
    });
    this.woodTrimMat = new MeshStandardMaterial({
      map: this.textures.wood,
      color: 0x6a4a34,
      roughness: 0.82,
      metalness: 0.0,
    });
    this.woodDarkMat = new MeshStandardMaterial({
      map: this.textures.wood,
      color: 0x2b1d15,
      roughness: 0.85,
      metalness: 0.0,
    });
    this.woodLightMat = new MeshStandardMaterial({
      map: this.textures.wood,
      color: 0xb0824d,
      roughness: 0.8,
      metalness: 0.0,
    });
    this.plasterGroundMat = new MeshStandardMaterial({
      map: tex(this.textures.plaster, 2, 1.2),
      color: 0xe2c09c,
      roughness: 0.95,
      metalness: 0.0,
      bumpMap: tex(this.textures.plaster, 2, 1.2),
      bumpScale: 0.012,
    });
    this.plasterGableMat = new MeshStandardMaterial({
      map: tex(this.textures.plaster, 1.6, 1.2),
      color: 0xe9d7b7,
      roughness: 0.96,
      metalness: 0.0,
      bumpMap: this.textures.plaster,
      bumpScale: 0.01,
    });
    this.plasterInteriorMat = new MeshStandardMaterial({
      map: tex(this.textures.plaster, 2, 1.6),
      color: 0xe7cda5,
      roughness: 0.94,
      metalness: 0.0,
    });
    this.plasterBackingMat = new MeshStandardMaterial({ color: 0x2a211b, roughness: 0.95 });
    this.roofMetalMat = new MeshStandardMaterial({
      map: this.textures.roof,
      color: 0xffffff,
      roughness: 0.4,
      metalness: 0.58,
      bumpMap: this.textures.roof,
      bumpScale: 0.003,
      envMapIntensity: 1.05,
    });
    this.roofEdgeMat = new MeshStandardMaterial({ color: 0x505767, roughness: 0.48, metalness: 0.62, envMapIntensity: 1.0 });
    this.roofCapMat = new MeshStandardMaterial({
      map: this.textures.roof,
      color: 0xbfc6d4,
      roughness: 0.43,
      metalness: 0.55,
    });
    this.gutterMat = new MeshStandardMaterial({ color: 0x3a4250, roughness: 0.5, metalness: 0.58 });
    this.mintMetalMat = new MeshStandardMaterial({ color: 0x8db3a3, roughness: 0.44, metalness: 0.42 });
    this.mintTrimMat = new MeshStandardMaterial({ color: 0x7ea898, roughness: 0.4, metalness: 0.48 });
    this.darkMetalMat = new MeshStandardMaterial({ color: 0x2b2d32, roughness: 0.55, metalness: 0.5 });
    this.galvanizedMat = new MeshStandardMaterial({ color: 0x8f969c, roughness: 0.45, metalness: 0.65 });
    this.rustMetalMat = new MeshStandardMaterial({ color: 0x6d4a36, roughness: 0.8, metalness: 0.25 });
    this.concreteBaseMat = new MeshStandardMaterial({
      map: tex(this.textures.concrete, 2.2, 2.4),
      color: 0x9d9a92,
      roughness: 0.88,
      metalness: 0.0,
      bumpMap: tex(this.textures.concrete, 2.2, 2.4),
      bumpScale: 0.01,
    });
    this.asphaltMat = new MeshStandardMaterial({
      map: tex(this.textures.asphalt, 5.5, 0.5),
      color: 0xffffff,
      roughness: 0.86,
      metalness: 0.02,
      bumpMap: tex(this.textures.asphalt, 5.5, 0.5),
      bumpScale: 0.045,
    });
    this.soilMat = new MeshStandardMaterial({
      map: tex(this.textures.soil, 1.2, 6.0),
      color: 0xffffff,
      roughness: 0.94,
      metalness: 0.0,
      bumpMap: this.textures.soil,
      bumpScale: 0.02,
    });
    this.curbMat = new MeshStandardMaterial({
      map: tex(this.textures.concrete, 3.2, 0.12),
      color: 0xb7b3a8,
      roughness: 0.85,
    });
    this.stoneStepMat = new MeshStandardMaterial({
      map: tex(this.textures.concrete, 0.5, 0.5),
      color: 0x8e8e88,
      roughness: 0.8,
      metalness: 0.0,
    });
    this.roadLineMat = new MeshStandardMaterial({ color: 0xd8d4c8, roughness: 0.78, metalness: 0.0 });
    this.drainMat = new MeshStandardMaterial({ color: 0x32363a, roughness: 0.65, metalness: 0.45 });
    this.barkMat = new MeshStandardMaterial({
      map: tex(this.textures.soil, 0.5, 1.4),
      color: 0x8d735a,
      roughness: 0.95,
      bumpMap: this.textures.soil,
      bumpScale: 0.1,
    });

    // 门窗与玻璃
    this.windowFrameMat = new MeshStandardMaterial({ map: this.textures.wood, color: 0x5a3d2b, roughness: 0.82 });
    this.shojiMat = new MeshStandardMaterial({
      map: this.textures.curtain,
      emissiveMap: this.textures.curtain,
      color: 0xffffff,
      emissive: 0xffc37d,
      emissiveIntensity: 0.04,
      roughness: 0.82,
      metalness: 0.0,
    });
    this.frostedMat = new MeshStandardMaterial({
      map: this.textures.frosted,
      emissiveMap: this.textures.frosted,
      color: 0xffffff,
      emissive: 0xffcf96,
      emissiveIntensity: 0.03,
      roughness: 0.58,
      metalness: 0.0,
    });
    this.clearGlassMat = new MeshStandardMaterial({
      color: 0xcfe3df,
      transparent: true,
      opacity: 0.17,
      roughness: 0.06,
      metalness: 0.12,
      depthWrite: false,
      envMapIntensity: 1.4,
    });
    this.jarGlassMat = new MeshStandardMaterial({
      color: 0xd8ebdf,
      transparent: true,
      opacity: 0.32,
      roughness: 0.08,
      metalness: 0.06,
      depthWrite: false,
      envMapIntensity: 1.2,
    });
    this.bottleGlassMat = new MeshStandardMaterial({
      color: 0x86a58c,
      transparent: true,
      opacity: 0.62,
      roughness: 0.12,
      metalness: 0.06,
      envMapIntensity: 1.1,
    });
    this.milkBottleMat = new MeshStandardMaterial({ color: 0xf1eee2, roughness: 0.38, metalness: 0.0 });

    // 招牌、装饰、道具
    this.signMat = new MeshStandardMaterial({
      map: this.textures.sign,
      emissiveMap: this.textures.sign,
      emissive: 0xffffff,
      emissiveIntensity: 0.04,
      color: 0xffffff,
      roughness: 0.8,
      metalness: 0.0,
    });
    this.bambooMat = new MeshStandardMaterial({
      map: this.textures.bamboo,
      bumpMap: this.textures.bamboo,
      bumpScale: 0.003,
      color: 0xffffff,
      roughness: 0.86,
      side: DoubleSide,
    });
    this.awningMat = new MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.88,
      metalness: 0.0,
      side: DoubleSide,
      vertexColors: true,
    });
    this.bulletinMat = new MeshStandardMaterial({ map: this.textures.bulletin, color: 0xffffff, roughness: 0.9 });
    this.windowPosterMat = new MeshStandardMaterial({
      map: this.textures.windowPoster,
      emissiveMap: this.textures.windowPoster,
      emissive: 0xffc98a,
      emissiveIntensity: 0.02,
      roughness: 0.88,
      color: 0xffffff,
    });
    this.mailboxMat = new MeshStandardMaterial({ color: 0xb02c1f, roughness: 0.42, metalness: 0.2 });
    this.mailboxPlateMat = new MeshStandardMaterial({ map: this.textures.mailboxPlate, roughness: 0.65 });
    this.freezerBodyMat = new MeshStandardMaterial({ color: 0xebe9e1, roughness: 0.4, metalness: 0.12 });
    this.freezerFrontMat = new MeshStandardMaterial({ map: this.textures.freezerFront, roughness: 0.45, metalness: 0.08 });
    this.freezerTopMat = new MeshStandardMaterial({ map: this.textures.freezerTop, roughness: 0.3, metalness: 0.25 });
    this.blueMetalMat = new MeshStandardMaterial({ color: 0x2b5da8, roughness: 0.42, metalness: 0.3 });
    this.redPlasticMat = new MeshStandardMaterial({ color: 0xc63b2c, roughness: 0.45, metalness: 0.1 });
    this.warmWhiteMat = new MeshStandardMaterial({ color: 0xeee6d2, roughness: 0.45 });
    this.toyRedMat = new MeshStandardMaterial({ color: 0xc8392a, roughness: 0.35, metalness: 0.2 });
    this.toyBlueMat = new MeshStandardMaterial({ color: 0x376fae, roughness: 0.38, metalness: 0.2 });
    this.goldMat = new MeshStandardMaterial({ color: 0xd2a33b, roughness: 0.32, metalness: 0.75 });
    this.ironMat = new MeshStandardMaterial({ color: 0x2a2a2d, roughness: 0.6, metalness: 0.55 });
    this.wireMat = new MeshStandardMaterial({ color: 0x17191c, roughness: 0.58, metalness: 0.35 });
    this.lampMetalMat = new MeshStandardMaterial({ color: 0x2e3a36, roughness: 0.5, metalness: 0.5 });
    // 路灯灯泡：未点亮时只呈现乳白玻璃的本色，自发光完全由昼夜状态控制（白天严格为 0）
    this.lampGlassMat = new MeshStandardMaterial({
      color: 0xd8d4c6,
      emissive: 0xffb45a,
      emissiveIntensity: 0,
      roughness: 0.28,
      metalness: 0.08,
    });
    this.meterMat = new MeshStandardMaterial({ map: this.textures.meter, color: 0xffffff, roughness: 0.62, metalness: 0.35 });
    this.doorPlaqueMat = new MeshStandardMaterial({ map: this.textures.doorPlaque, roughness: 0.8 });
    this.cabinetMat = new MeshStandardMaterial({ color: 0x8b8d8c, roughness: 0.55, metalness: 0.45 });

    // 植被与商品
    this.leafMat = new MeshStandardMaterial({
      map: this.textures.leaf,
      alphaTest: 0.42,
      side: DoubleSide,
      roughness: 0.8,
      metalness: 0.0,
      color: 0xffffff,
    });
    this.blossomMat = new MeshStandardMaterial({
      map: this.textures.blossom,
      alphaTest: 0.3,
      side: DoubleSide,
      roughness: 0.78,
      metalness: 0.0,
      color: 0xffffff,
    });
    this.groundPetalMat = new MeshStandardMaterial({
      map: this.textures.petal,
      alphaTest: 0.35,
      side: DoubleSide,
      roughness: 0.82,
      color: 0xffffff,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this.groundLeafMat = new MeshStandardMaterial({
      map: this.textures.maple,
      alphaTest: 0.35,
      side: DoubleSide,
      roughness: 0.88,
      color: 0xffffff,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this.bushMat = new MeshStandardMaterial({
      map: this.textures.leaf,
      alphaTest: 0.42,
      side: DoubleSide,
      roughness: 0.82,
      color: 0xffffff,
    });
    this.hydrangeaMat = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.78, metalness: 0.0 });
    this.goodsBoxMat = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.72, metalness: 0.02 });
    this.goodsCanMat = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.35 });
    this.goodsJarMat = new MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.45,
      roughness: 0.1,
      metalness: 0.05,
      depthWrite: false,
    });
    this.bottleMat = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.72 });
    this.candyMat = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.0 });

    // 雪（普通积雪；覆盖贴图雪另由几何模块创建并登记）
    this.snowPlainMat = new MeshStandardMaterial({
      color: 0xdbe6f4,
      roughness: 0.94,
      metalness: 0.0,
      transparent: true,
      opacity: 0,
      depthWrite: true,
    });
    this.snowMaterials.push(this.snowPlainMat);

    this.contactShadowMat = new MeshBasicMaterial({
      map: this.textures.contactShadow,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      toneMapped: false,
    });
  }

  /** 根据实际墙面尺寸（米）生成拼缝正确的马赛克砖材质 */
  tileMaterial(widthMeters: number, heightMeters: number): MeshStandardMaterial {
    const key = `${widthMeters.toFixed(2)}x${heightMeters.toFixed(2)}`;
    const cached = this.tileCache.get(key);
    if (cached) return cached;
    const rx = Math.max(0.25, widthMeters / 0.8);
    const ry = Math.max(0.25, heightMeters / 0.8);
    const map = tex(this.textures.tile, rx, ry);
    const mat = new MeshStandardMaterial({
      map,
      color: 0xffffff,
      roughness: 0.36,
      metalness: 0.03,
      envMapIntensity: 0.9,
    });
    this.tileCache.set(key, mat);
    return mat;
  }

  concreteMaterial(widthMeters: number, depthMeters: number, tint = 0xffffff): MeshStandardMaterial {
    const key = `${widthMeters.toFixed(2)}x${depthMeters.toFixed(2)}:${tint.toString(16)}`;
    const cached = this.concreteCache.get(key);
    if (cached) return cached;
    const map = this.textures.pavers;
    const mat = new MeshStandardMaterial({
      map,
      color: tint,
      roughness: 0.86,
      metalness: 0.0,
      bumpMap: map,
      bumpScale: 0.008,
    });
    this.concreteCache.set(key, mat);
    return mat;
  }

  floorMaterial(widthMeters: number, depthMeters: number): MeshStandardMaterial {
    const map = this.textures.wood.clone();
    map.center.set(0.5, 0.5);
    map.rotation = Math.PI / 2;
    map.repeat.set(depthMeters / 1.7, widthMeters / 0.46);
    map.anisotropy = this.maxAnisotropy;
    map.needsUpdate = true;
    return new MeshStandardMaterial({ map, color: 0xa9794c, roughness: 0.74, metalness: 0.0 });
  }

  /** 登记带贴图的雪材质，让它随冬季权重统一淡入淡出 */
  registerSnowMaterial(mat: MeshStandardMaterial, opacity = 0): void {
    mat.transparent = true;
    mat.opacity = opacity;
    mat.depthWrite = true;
    this.snowMaterials.push(mat);
  }

  setSnow(amount: number): void {
    const a = Math.max(0, Math.min(1, amount));
    for (const mat of this.snowMaterials) {
      mat.opacity = a;
      mat.visible = a > 0.005;
    }
  }

  dispose(): void {
    for (const t of Object.values(this.textures)) t.dispose();
    const mats = new Set<MeshStandardMaterial>([
      this.woodBoardMat,
      this.fenceWoodMat,
      this.woodTrimMat,
      this.woodDarkMat,
      this.woodLightMat,
      this.plasterGroundMat,
      this.plasterGableMat,
      this.plasterInteriorMat,
      this.plasterBackingMat,
      this.roofMetalMat,
      this.roofEdgeMat,
      this.roofCapMat,
      this.gutterMat,
      this.mintMetalMat,
      this.mintTrimMat,
      this.darkMetalMat,
      this.galvanizedMat,
      this.rustMetalMat,
      this.concreteBaseMat,
      this.asphaltMat,
      this.soilMat,
      this.curbMat,
      this.stoneStepMat,
      this.roadLineMat,
      this.drainMat,
      this.barkMat,
      this.windowFrameMat,
      this.shojiMat,
      this.frostedMat,
      this.clearGlassMat,
      this.jarGlassMat,
      this.bottleGlassMat,
      this.milkBottleMat,
      this.signMat,
      this.bambooMat,
      this.awningMat,
      this.bulletinMat,
      this.windowPosterMat,
      this.mailboxMat,
      this.mailboxPlateMat,
      this.freezerBodyMat,
      this.freezerFrontMat,
      this.freezerTopMat,
      this.blueMetalMat,
      this.redPlasticMat,
      this.warmWhiteMat,
      this.toyRedMat,
      this.toyBlueMat,
      this.goldMat,
      this.ironMat,
      this.wireMat,
      this.lampMetalMat,
      this.lampGlassMat,
      this.meterMat,
      this.doorPlaqueMat,
      this.cabinetMat,
      this.leafMat,
      this.blossomMat,
      this.groundPetalMat,
      this.groundLeafMat,
      this.bushMat,
      this.hydrangeaMat,
      this.goodsBoxMat,
      this.goodsCanMat,
      this.goodsJarMat,
      this.bottleMat,
      this.candyMat,
      this.snowPlainMat,
      ...this.snowMaterials,
      ...this.tileCache.values(),
      ...this.concreteCache.values(),
    ]);
    for (const m of mats) {
      const map = m.map;
      if (map && !Object.values(this.textures).includes(map as never)) map.dispose();
      m.dispose();
    }
    this.contactShadowMat.dispose();
  }
}

export type { CanvasTextureOptions, Vector2 };
