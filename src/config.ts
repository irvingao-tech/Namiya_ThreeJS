/**
 * 集中配置：建筑尺寸、镜头、时间控制点、四季配色、粒子预算与播放参数。
 * 所有模块只从这里读取魔数，方便后续将程序化几何替换为 Blender 资产。
 */

export const SEASONS = ['spring', 'summer', 'autumn', 'winter'] as const;
export type SeasonName = (typeof SEASONS)[number];
export type SeasonWeights = [number, number, number, number];
export type QualityMode = 'auto' | 'high' | 'low';
export type ResolvedQuality = 'high' | 'low';
export type PlaybackMode = 'day' | 'season' | 'both';
export type Speed = 0.5 | 1 | 2 | 4;

export const SEASON_LABELS: Record<SeasonName, string> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
};

export const BASE = {
  /** 圆形街区切片的圆心（XZ 平面）与半径；下方 min/max 仍用于地面分区与散布边界 */
  centerX: 0,
  centerZ: 0.2,
  radius: 6.6,
  /** 地面分区实际裁切半径（略小于底座，留出一圈底座压边） */
  layerRadius: 6.54,
  minX: -5.5,
  maxX: 5.5,
  minZ: -5.8,
  maxZ: 6.2,
  thickness: 0.22,
  topY: 0,
  sidewalk: { z0: 4.0, z1: 6.74, topY: 0.07 },
  alleyTop: 0.07,
  backTop: 0.07,
  gardenTop: 0.05,
} as const;

export const HOUSE = {
  width: 7.2,
  depth: 8.0,
  xMin: -3.6,
  xMax: 3.6,
  zMin: -4.0,
  zMax: 4.0,
  wallT: 0.16,
  floorY: 0.18,
  eaveY: 5.8,
  ridgeY: 7.5,
  boardHeight: 0.15,
  boardStartY: 0.18,
  /** 屋脊沿 Z，左右两坡共用这一组顶点参数 */
  roof: {
    halfWidth: 3.97,
    zMin: -4.48,
    zMax: 4.64,
    ridgeY: 7.5,
    eaveY: 7.5 - (7.5 - 5.8) * (3.97 / 3.6),
    thickness: 0.065,
    seamSpacing: 0.52,
  },
  balcony: { floorY: 2.96, topY: 3.1, zBack: 3.95, zFront: 4.58, railTop: 4.1 },
  sign: { xMin: -2.02, xMax: 2.02, yMin: 3.26, yMax: 4.62, z: 4.61, thickness: 0.075 },
  awning: { xMin: -1.92, xMax: 2.68, yTop: 2.99, yBottom: 2.5, zTop: 4.16, zBottom: 5.04, valance: 0.23 },
  shopOpening: { xMin: -1.3, xMax: 0.8, yMin: 0.18, yMax: 2.5 },
  displayWindow: { xMin: 1.48, xMax: 2.95, yMin: 1.08, yMax: 2.48 },
  upperWindows: [
    { xMin: -2.92, xMax: -1.02, yMin: 4.08, yMax: 5.28 },
    { xMin: 1.02, xMax: 2.92, yMin: 4.08, yMax: 5.28 },
  ],
  sideWindows: {
    rightUpper: { zMin: -2.35, zMax: -0.85, yMin: 4.08, yMax: 5.13 },
    rightLower: { zMin: 0.55, zMax: 2.05, yMin: 1.98, yMax: 2.88 },
    leftUpper: { zMin: -0.35, zMax: 1.15, yMin: 4.08, yMax: 5.13 },
    backUpper: { xMin: 0.35, xMax: 1.75, yMin: 4.08, yMax: 5.13 },
  },
  interior: { xMin: -1.9, xMax: 1.3, zMin: 0.9, zMax: 3.92, ceilY: 2.92 },
  displayNiche: { zBack: 3.56 },
  lampPole: { x: 5.85, z: 1.95, height: 8.7, lampX: 5.09, lampY: BASE.alleyTop + 6.075 },
  tree: { x: -5.52, z: 1.02 },
  gardenEdgeX: -4.44,
  fence: {
    height: 1.18,
    posts: [[-5.49,-1.02], [-6.19,-0.49], [-6.24,1.35], [-5.87,2.63], [-5.03,3.97]],
  },
  mailbox: { x: -1.62, z: 4.54 },
  freezer: { x: 1.22, z: 4.78, width: 1.05, depth: 0.62, height: 0.8 },
  bench: { x: 2.82, z: 4.63, width: 0.86, depth: 0.36 },
  crate: { x: 0.53, z: 4.76 },
  bulletin: { x: -2.68, y: 1.66, z: 4.075, width: 1.25, height: 0.94 },
  gable: { ventY: 6.62, ventRadius: 0.24 },
  antenna: { z: 2.75, topY: 9.55 },
} as const;

export const CAMERA = {
  /** 透视机位：右前 30°、俯视 22°；距离由场景顶点的透视取景自动求解 */
  azimuthDeg: 30,
  elevationDeg: 22,
  fov: 36,
  /** 白盒正视/右侧视使用很小的 FOV + 远距离，接近正交结构图但仍共用透视相机 */
  debugFov: 12,
  near: 0.5,
  far: 260,
  margin: 0.06,
  minPolarDeg: 26,
  maxPolarDeg: 84,
  /** 相对缩放：distance = 默认取景距离 / zoom；默认 0.7×–4.6× */
  minZoom: 0.7,
  maxZoom: 4.6,
} as const;

export const UI = {
  initialSeason: 0,
  initialTimeMinutes: 600,
  initialMode: 'both' as PlaybackMode,
  initialPlaying: false,
  initialSpeed: 1 as Speed,
  initialDayDuration: 60,
  initialSeasonDuration: 15,
  seasonTransitionSeconds: 2,
  combinedTransitionSeconds: 5,
  seasonCycleTransitionSeconds: 3,
  dayDurationRange: [6, 300] as [number, number],
  seasonDurationRange: [3, 120] as [number, number],
  speeds: [0.5, 1, 2, 4] as Speed[],
  timePresets: [
    { label: '清晨', minutes: 360 },
    { label: '正午', minutes: 720 },
    { label: '黄昏', minutes: 1110 },
    { label: '夜晚', minutes: 1320 },
  ],
} as const;

export const PLAYBACK = {
  /** 联合播放时，每季 = 一整个昼夜 = dayDuration 秒；24h 年循环为 4 × dayDuration */
  combinedYearDuration: 4 * UI.initialDayDuration,
  dayMinutesPerSecondDefault: 1440 / UI.initialDayDuration,
  seasonTransitions: { both: UI.combinedTransitionSeconds, season: UI.seasonCycleTransitionSeconds },
} as const;

export interface DayKeyframe {
  /** 分钟，0..1440 */
  t: number;
  /** 指向主方向光（太阳/月亮）的单位方向 */
  keyDir: [number, number, number];
  keyColor: string;
  keyIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  exposure: number;
  envIntensity: number;
  /** 0 白天，1 夜晚：用于季节天空渐变、雨雪与萤火虫判定 */
  night: number;
  lights: {
    interior: number;
    showcase: number;
    upstairs: number;
    streetLamp: number;
  };
}

/**
 * 24 小时艺术控制点。相邻点之间做 smoothstep 插值；00:00 与 24:00 完全一致，
 * 并跨午夜在最后一点与第一点之间平滑循环。
 */
export const DAY_KEYFRAMES: DayKeyframe[] = [
  {
    t: 0,
    keyDir: [-0.42, 0.78, 0.46],
    keyColor: '#8aa5e6',
    keyIntensity: 2.45,
    hemiSky: '#3a4d82',
    hemiGround: '#141a2a',
    hemiIntensity: 0.74,
    exposure: 1.1,
    envIntensity: 0.16,
    night: 1,
    lights: { interior: 1, showcase: 0.94, upstairs: 0.9, streetLamp: 1 },
  },
  {
    t: 270,
    keyDir: [-0.42, 0.78, 0.46],
    keyColor: '#8aa5e6',
    keyIntensity: 2.0,
    hemiSky: '#3a4d82',
    hemiGround: '#141a2a',
    hemiIntensity: 0.74,
    exposure: 1.1,
    envIntensity: 0.16,
    night: 1,
    lights: { interior: 0.92, showcase: 0.86, upstairs: 0.82, streetLamp: 0.98 },
  },
  {
    t: 300,
    keyDir: [0.72, 0.2, 0.48],
    keyColor: '#9ba9d9',
    keyIntensity: 0.9,
    hemiSky: '#5b6d96',
    hemiGround: '#2c2e3c',
    hemiIntensity: 0.6,
    exposure: 1.06,
    envIntensity: 0.18,
    night: 0.9,
    lights: { interior: 0.58, showcase: 0.48, upstairs: 0.36, streetLamp: 0.82 },
  },
  {
    t: 330,
    keyDir: [0.78, 0.16, 0.45],
    keyColor: '#c2bcdd',
    keyIntensity: 1.05,
    hemiSky: '#7f90b2',
    hemiGround: '#4f4d57',
    hemiIntensity: 0.68,
    exposure: 1.0,
    envIntensity: 0.24,
    night: 0.66,
    lights: { interior: 0.28, showcase: 0.2, upstairs: 0.1, streetLamp: 0.24 },
  },
  {
    // 06:00 起路灯彻底熄灭，直到 18:20 后才随黄昏依次亮起
    t: 360,
    keyDir: [0.77, 0.2, 0.48],
    keyColor: '#e6bfb0',
    keyIntensity: 1.55,
    hemiSky: '#90a3c7',
    hemiGround: '#5b595e',
    hemiIntensity: 0.7,
    exposure: 0.98,
    envIntensity: 0.26,
    night: 0.42,
    lights: { interior: 0.1, showcase: 0.06, upstairs: 0.02, streetLamp: 0 },
  },
  {
    t: 390,
    keyDir: [0.76, 0.25, 0.5],
    keyColor: '#ffc38d',
    keyIntensity: 2.45,
    hemiSky: '#a9bfe0',
    hemiGround: '#75695e',
    hemiIntensity: 0.72,
    exposure: 0.98,
    envIntensity: 0.3,
    night: 0.16,
    lights: { interior: 0.08, showcase: 0.04, upstairs: 0, streetLamp: 0 },
  },
  {
    t: 480,
    keyDir: [0.58, 0.42, 0.72],
    keyColor: '#ffddb5',
    keyIntensity: 2.95,
    hemiSky: '#b7d0ee',
    hemiGround: '#7a746d',
    hemiIntensity: 0.85,
    exposure: 1.0,
    envIntensity: 0.35,
    night: 0,
    lights: { interior: 0.04, showcase: 0.02, upstairs: 0, streetLamp: 0 },
  },
  {
    t: 600,
    keyDir: [0.44, 0.64, 0.63],
    keyColor: '#ffe7ca',
    keyIntensity: 3.2,
    hemiSky: '#bcd4f0',
    hemiGround: '#8a8279',
    hemiIntensity: 0.95,
    exposure: 1.0,
    envIntensity: 0.36,
    night: 0,
    lights: { interior: 0.02, showcase: 0.01, upstairs: 0, streetLamp: 0 },
  },
  {
    t: 720,
    keyDir: [0.22, 0.92, 0.42],
    keyColor: '#fff3df',
    keyIntensity: 3.45,
    hemiSky: '#c0d7f0',
    hemiGround: '#8a8378',
    hemiIntensity: 1.0,
    exposure: 1.0,
    envIntensity: 0.38,
    night: 0,
    lights: { interior: 0.02, showcase: 0.01, upstairs: 0, streetLamp: 0 },
  },
  {
    t: 840,
    keyDir: [0.02, 0.8, 0.6],
    keyColor: '#ffecd2',
    keyIntensity: 3.25,
    hemiSky: '#bfd5ec',
    hemiGround: '#887f75',
    hemiIntensity: 0.95,
    exposure: 1.0,
    envIntensity: 0.37,
    night: 0,
    lights: { interior: 0.02, showcase: 0.01, upstairs: 0, streetLamp: 0 },
  },
  {
    t: 990,
    keyDir: [-0.58, 0.37, 0.62],
    keyColor: '#ffbd7f',
    keyIntensity: 2.9,
    hemiSky: '#c4c9dc',
    hemiGround: '#7e6a58',
    hemiIntensity: 0.78,
    exposure: 1.04,
    envIntensity: 0.34,
    night: 0,
    lights: { interior: 0.04, showcase: 0.03, upstairs: 0, streetLamp: 0 },
  },
  {
    t: 1050,
    keyDir: [-0.72, 0.2, 0.56],
    keyColor: '#ff9d60',
    keyIntensity: 1.75,
    hemiSky: '#9fa5cf',
    hemiGround: '#6a5550',
    hemiIntensity: 0.68,
    exposure: 1.04,
    envIntensity: 0.28,
    night: 0.14,
    lights: { interior: 0.28, showcase: 0.2, upstairs: 0.06, streetLamp: 0 },
  },
  {
    t: 1080,
    keyDir: [-0.62, 0.2, 0.6],
    keyColor: '#d48d70',
    keyIntensity: 0.85,
    hemiSky: '#7785b1',
    hemiGround: '#4d4858',
    hemiIntensity: 0.64,
    exposure: 1.05,
    envIntensity: 0.22,
    night: 0.56,
    lights: { interior: 0.8, showcase: 0.56, upstairs: 0.36, streetLamp: 0 },
  },
  {
    t: 1100,
    keyDir: [-0.48, 0.45, 0.55],
    keyColor: '#9da7cf',
    keyIntensity: 0.65,
    hemiSky: '#5d6d9d',
    hemiGround: '#343344',
    hemiIntensity: 0.64,
    exposure: 1.06,
    envIntensity: 0.2,
    night: 0.86,
    lights: { interior: 0.98, showcase: 0.9, upstairs: 0.82, streetLamp: 0.62 },
  },
  {
    t: 1110,
    keyDir: [-0.42, 0.6, 0.48],
    keyColor: '#93a3d4',
    keyIntensity: 0.95,
    hemiSky: '#5d6fa6',
    hemiGround: '#31344b',
    hemiIntensity: 0.68,
    exposure: 1.08,
    envIntensity: 0.2,
    night: 0.95,
    lights: { interior: 1, showcase: 1, upstairs: 1, streetLamp: 1 },
  },
  {
    t: 1170,
    keyDir: [-0.42, 0.78, 0.46],
    keyColor: '#8aa5e6',
    keyIntensity: 2.3,
    hemiSky: '#3a4d82',
    hemiGround: '#141a2a',
    hemiIntensity: 0.72,
    exposure: 1.1,
    envIntensity: 0.15,
    night: 1,
    lights: { interior: 1, showcase: 1, upstairs: 1, streetLamp: 1 },
  },
  {
    t: 1320,
    keyDir: [-0.42, 0.78, 0.46],
    keyColor: '#8aa5e6',
    keyIntensity: 2.45,
    hemiSky: '#3a4d82',
    hemiGround: '#141a2a',
    hemiIntensity: 0.74,
    exposure: 1.1,
    envIntensity: 0.16,
    night: 1,
    lights: { interior: 1, showcase: 0.94, upstairs: 0.9, streetLamp: 1 },
  },
  {
    t: 1440,
    keyDir: [-0.42, 0.78, 0.46],
    keyColor: '#8aa5e6',
    keyIntensity: 2.45,
    hemiSky: '#3a4d82',
    hemiGround: '#141a2a',
    hemiIntensity: 0.74,
    exposure: 1.1,
    envIntensity: 0.16,
    night: 1,
    lights: { interior: 1, showcase: 0.94, upstairs: 0.9, streetLamp: 1 },
  },
];

export interface SeasonConfig {
  leafColors: string[];
  blossomColors: string[];
  bushLeafColors: string[];
  leafDensity: number;
  blossomDensity: number;
  bushDensity: number;
  hydrangeaDensity: number;
  grassColor: string;
  skyDay: { top: string; mid: string; bottom: string };
  skyNight: { top: string; mid: string; bottom: string };
  sunTint: string;
  sunTintAmount: number;
  sunIntensityMul: number;
  moonTint: string;
  moonIntensityMul: number;
  hemiTint: string;
  hemiTintAmount: number;
  hemiIntensityMul: number;
  exposureAdd: number;
  envMul: number;
  snow: number;
  wetnessToRoughness?: number;
}

export const SEASON_CONFIG: Record<SeasonName, SeasonConfig> = {
  spring: {
    leafColors: ['#9ab854', '#afca67', '#86aa45', '#bcd475'],
    blossomColors: ['#f6c7d5', '#f8d9e2', '#efb1c5', '#fbe6eb', '#f2a9bf'],
    bushLeafColors: ['#7ea747', '#95b95a', '#6d9941', '#a8c56a'],
    leafDensity: 0.46,
    blossomDensity: 0.94,
    bushDensity: 0.6,
    hydrangeaDensity: 0.02,
    grassColor: '#86a95a',
    skyDay: { top: '#a8c2de', mid: '#d5e1ee', bottom: '#9ab1c8' },
    skyNight: { top: '#070d1e', mid: '#152746', bottom: '#081021' },
    sunTint: '#fff0e0',
    sunTintAmount: 0.25,
    sunIntensityMul: 1.0,
    moonTint: '#8aa4e4',
    moonIntensityMul: 1.0,
    hemiTint: '#dfe4ff',
    hemiTintAmount: 0.22,
    hemiIntensityMul: 1.0,
    exposureAdd: 0.0,
    envMul: 1.0,
    snow: 0,
  },
  summer: {
    leafColors: ['#4c7d36', '#5f9744', '#3f6a30', '#7eab4d', '#4a8a3d'],
    blossomColors: ['#f6c7d5', '#f8d9e2'],
    bushLeafColors: ['#3d7a35', '#5a9744', '#2f6632', '#70a547'],
    leafDensity: 1.0,
    blossomDensity: 0,
    bushDensity: 0.98,
    hydrangeaDensity: 1.0,
    grassColor: '#4b8b3c',
    skyDay: { top: '#97bbdf', mid: '#cfe3f2', bottom: '#8fafc8' },
    skyNight: { top: '#051223', mid: '#0d233f', bottom: '#04101e' },
    sunTint: '#fff6e8',
    sunTintAmount: 0.12,
    sunIntensityMul: 1.06,
    moonTint: '#7f9fd9',
    moonIntensityMul: 0.96,
    hemiTint: '#e6f2ff',
    hemiTintAmount: 0.18,
    hemiIntensityMul: 1.04,
    exposureAdd: 0.015,
    envMul: 1.03,
    snow: 0,
  },
  autumn: {
    leafColors: ['#c84b22', '#da6a25', '#e08f2f', '#9e361f', '#c97b26', '#b2411d'],
    blossomColors: ['#f6c7d5', '#f8d9e2'],
    bushLeafColors: ['#b76a2d', '#c78b36', '#8d5126', '#d7a544'],
    leafDensity: 0.86,
    blossomDensity: 0,
    bushDensity: 0.84,
    hydrangeaDensity: 0,
    grassColor: '#a4874e',
    skyDay: { top: '#b3bdd0', mid: '#e5d6c3', bottom: '#a2a7b5' },
    skyNight: { top: '#081226', mid: '#1c233e', bottom: '#070f1e' },
    sunTint: '#ffcd96',
    sunTintAmount: 0.3,
    sunIntensityMul: 1.0,
    moonTint: '#8da3db',
    moonIntensityMul: 1.0,
    hemiTint: '#ffe6cc',
    hemiTintAmount: 0.24,
    hemiIntensityMul: 0.98,
    exposureAdd: 0.02,
    envMul: 0.98,
    snow: 0,
  },
  winter: {
    leafColors: ['#8c9a78'],
    blossomColors: ['#ffffff'],
    bushLeafColors: ['#7f8a6c'],
    leafDensity: 0,
    blossomDensity: 0,
    bushDensity: 0.16,
    hydrangeaDensity: 0,
    grassColor: '#b9bfc2',
    skyDay: { top: '#b7c7d9', mid: '#dfe7ee', bottom: '#adbac8' },
    skyNight: { top: '#07122b', mid: '#162b4d', bottom: '#071226' },
    sunTint: '#f2f5ff',
    sunTintAmount: 0.35,
    sunIntensityMul: 0.92,
    moonTint: '#9ab7f2',
    moonIntensityMul: 1.12,
    hemiTint: '#dbe7ff',
    hemiTintAmount: 0.34,
    hemiIntensityMul: 0.95,
    exposureAdd: 0.035,
    envMul: 1.02,
    snow: 1,
  },
};

export const PARTICLE_BUDGET = {
  treeLeafPerCluster: { high: 170, low: 78 },
  treeBlossomPerCluster: { high: 130, low: 60 },
  bushLeaf: { high: 3100, low: 1120 },
  hydrangeaPuffs: { high: 96, low: 44 },
  groundPetals: { high: 260, low: 110 },
  groundLeaves: { high: 240, low: 100 },
  petals: { high: 80, low: 32 },
  leaves: { high: 64, low: 26 },
  rain: { high: 900, low: 360 },
  snowNear: { high: 380, low: 150 },
  snowFar: { high: 620, low: 240 },
  ripples: { high: 18, low: 8 },
  fireflies: { high: 14, low: 6 },
} as const;

export const LIGHT_INTENSITY = {
  interiorPoint: 26,
  spillPoint: 15,
  showcasePoint: 4.5,
  streetSpot: 95,
  glowSpriteOpacity: 0.36,
  spillGroundOpacity: 0.36,
  windowEmissive: 2.1,
  shopWindowEmissive: 1.7,
  signEmissive: 0.09,
} as const;

export const PERF = {
  highDPRCap: 2,
  lowDPRCap: 1,
  shadowMapHigh: 2048,
  shadowMapLow: 1024,
  /** 夏季阵雨循环（真实秒）：先下雨，再放晴出现萤火虫 */
  showerCycleSeconds: 32,
  showerWetSeconds: 19,
  rainFadeSeconds: 1.8,
  snowFallSpeed: 1.1,
} as const;
