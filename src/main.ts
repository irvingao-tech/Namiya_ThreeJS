import './style.css';
import { ContactAO } from './environment/ContactAO';
import {
  ACESFilmicToneMapping,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  SRGBColorSpace,
  Scene,
  WebGLRenderer,
  type Material,
} from 'three';
import {
  DAY_KEYFRAMES,
  type PlaybackMode,
  type QualityMode,
  type ResolvedQuality,
  type SeasonName,
  type Speed,
} from './config';
import { CameraRig, type CameraViewMode } from './camera/CameraRig';
import { EnvironmentSystem } from './environment/EnvironmentSystem';
import { sampleDayCycle } from './environment/DayCycle';
import { StateController, type StateSnapshot } from './state/StateController';
import { ControlBar } from './ui/ControlBar';
import { loadJapaneseFonts, type FontStatus } from './world/fonts';
import { NamiyaWorld } from './world/World';
import { formatTime, mod, parseTimeInput } from './utils/math';

export interface NamiyaStats {
  fps: number;
  frameCount: number;
  averageFrameMs: number;
  drawCalls: number;
  triangles: number;
  points: number;
  lines: number;
  geometries: number;
  textures: number;
  programs: number;
  pixelRatio: number;
  width: number;
  height: number;
  dpr: number;
  quality: QualityMode;
  resolvedQuality: ResolvedQuality;
  webglVendor: string;
  webglRenderer: string;
  deviceMemory?: number;
  hardwareConcurrency?: number;
  sceneChildCount: number;
  worldChildCount: number;
  objectCount: number;
  meshCount: number;
  lightCount: number;
  createdAt: number;
}

export interface NamiyaStateSnapshot extends StateSnapshot {
  displayTime: string;
  camera: ReturnType<CameraRig['getDebugState']>;
  weather: {
    time: number;
    rainAmount: number;
    snowAmount: number;
    wetness: number;
    fireflies: number;
    showerEnvelope: number;
  };
  whitebox: boolean;
  fonts: FontStatus;
  ui: {
    moreOpen: boolean;
    barHeight: number;
    restoreHidden: boolean;
  };
  render: {
    frames: number;
    fps: number;
    drawCalls: number;
    triangles: number;
  };
}

export interface NamiyaApi {
  readonly version: string;
  readonly isReady: boolean;
  readonly ready: Promise<void>;
  readonly debug: {
    getState(): NamiyaStateSnapshot;
    getStats(): NamiyaStats;
    setSeason(season: SeasonName | number, immediate?: boolean): void;
    setTime(value: string | number): void;
    setMode(mode: PlaybackMode): void;
    setPlaying(playing: boolean): void;
    togglePlay(): void;
    setSpeed(speed: Speed): void;
    setDayDuration(seconds: number): void;
    setSeasonDuration(seconds: number): void;
    setQuality(quality: QualityMode): void;
    setAmbient(enabled: boolean): void;
    setUiHidden(hidden: boolean): void;
    setCollapsed(collapsed: boolean): void;
    resetCamera(): void;
    setViewMode(view: CameraViewMode, animate?: boolean): void;
    setWhitebox(enabled: boolean): void;
    setScene(opts: { season?: SeasonName | number; time?: string | number; mode?: PlaybackMode; playing?: boolean }): void;
    snapScene(season: SeasonName | number, time: string | number): void;
    simulate(seconds: number): void;
    setWeatherTime(seconds: number): void;
    clearAirParticles(): void;
    applyNow(): void;
    dispose(): void;
    getCurveSamples(): { minutes: number; elevationDeg: number; keyIntensity: number; night: number; interior: number; streetLamp: number }[];
    sampleDay(minutes: number): {
      minutes: number;
      keyIntensity: number;
      keyElevationDeg: number;
      keyColor: string;
      night: number;
      hemiIntensity: number;
      exposure: number;
      lights: { interior: number; showcase: number; upstairs: number; streetLamp: number };
    };
  };
}

declare global {
  interface Window {
    __NAMIYA__: NamiyaApi;
  }
}

const VERSION = '1.0.0';
const params = new URLSearchParams(window.location.search);

function seasonToIndex(v: string | number | null | undefined): number | null {
  if (v === null || v === undefined) return null;
  if (typeof v === 'number') return Number.isFinite(v) ? mod(Math.round(v), 4) : null;
  const s = v.trim().toLowerCase();
  const idxByLabel: Record<string, number> = { spring: 0, summer: 1, autumn: 2, winter: 3, 春: 0, 夏: 1, 秋: 2, 冬: 3 };
  if (s in idxByLabel) return idxByLabel[s];
  const n = Number(s);
  return Number.isFinite(n) ? mod(Math.round(n), 4) : null;
}

function timeToMinutes(v: string | number | null | undefined): number | null {
  if (v === null || v === undefined) return null;
  if (typeof v === 'number') return Number.isFinite(v) ? mod(v, 1440) : null;
  const s = v.trim();
  if (s.includes(':')) return parseTimeInput(s);
  const n = Number(s);
  if (Number.isFinite(n)) return mod(n, 1440);
  return null;
}

function showFatal(message: string): void {
  const loading = document.getElementById('loading');
  const sub = document.getElementById('loading-sub');
  const title = loading?.querySelector('.loading-title');
  if (loading) loading.classList.add('is-error');
  if (title) title.textContent = '场景未能点亮';
  if (sub) sub.textContent = message;
}

async function init(): Promise<void> {
  const canvas = document.getElementById('scene') as HTMLCanvasElement | null;
  const uiRoot = document.getElementById('ui-root');
  const restoreButton = document.getElementById('ui-restore') as HTMLButtonElement | null;
  const musicButton = document.getElementById('music-toggle') as HTMLButtonElement | null;
  const loading = document.getElementById('loading');
  const loadingSub = document.getElementById('loading-sub');
  if (!canvas || !uiRoot || !restoreButton || !musicButton) throw new Error('页面缺少必要的 DOM 节点');

  const music = new Audio(new URL('../BGM/bgm.m4a', import.meta.url).href);
  music.loop = true;
  const lifecycle = new AbortController();
  const musicControls = document.querySelector<HTMLElement>('#music-controls')!;
  const volume = document.querySelector<HTMLInputElement>('#music-volume')!;
  const level = document.querySelector<HTMLOutputElement>('#music-level')!;
  try { volume.value = localStorage.getItem('namiya.volume') ?? '72'; } catch { /* 本地存储关闭 */ }
  const applyVolume = () => {
    music.volume = volume.valueAsNumber / 100;
    level.value = volume.value + '%';
  };
  applyVolume();
  volume.addEventListener('input', () => {
    applyVolume();
    try { localStorage.setItem('namiya.volume', volume.value); } catch { /* 仅本次生效 */ }
  }, {signal: lifecycle.signal});
  const musicLabel = musicButton.querySelector('.music-label');
  musicButton.addEventListener('click', () => {
    if (music.paused) {
      void music.play().then(() => {
        musicButton.setAttribute('aria-pressed', 'true');
        musicButton.setAttribute('aria-label', '暂停背景音乐');
        if (musicLabel) musicLabel.textContent = '暂停音乐';
      }).catch((error: unknown) => {
        console.warn('背景音乐无法播放', error);
        if (musicLabel) musicLabel.textContent = '音乐不可用';
      });
    } else {
      music.pause();
      musicButton.setAttribute('aria-pressed', 'false');
      musicButton.setAttribute('aria-label', '播放背景音乐');
      if (musicLabel) musicLabel.textContent = '播放音乐';
    }
  }, {signal: lifecycle.signal});

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
  } catch (err) {
    console.error('WebGL 初始化失败', err);
    showFatal('当前浏览器或显卡环境不支持 WebGL2，请换用新版 Chrome / Edge 并开启硬件加速。');
    throw err;
  }
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setClearColor(0x000000, 0);

  // 字体必须先加载并校验后，才能绘制招牌 / 冰柜 / 公告板等日文 CanvasTexture
  const fonts = await loadJapaneseFonts();
  if (!fonts.loaded && loadingSub) loadingSub.textContent = '日文字体加载失败，已回退到系统字体；请检查 /fonts 资源。';
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const scene = new Scene();
  const world = new NamiyaWorld(maxAniso);
  scene.add(world.group);
  // 取景时排除天气粒子、灯光装饰贴片与接触阴影
  world.weather.group.userData.noCameraFit = true;
  world.rig.decor.userData.noCameraFit = true;
  const contactShadow = world.group.getObjectByName('base-contact-shadow');
  if (contactShadow) contactShadow.userData.noCameraFit = true;
  const cameraRig = new CameraRig(canvas, world.group);
  const environment = new EnvironmentSystem(renderer, scene, world.rig, world.mats, world.house.interior);

  const state = new StateController();
  const forceNoUI = params.get('ui') === '0';
  state.collapsed = window.innerWidth < 820;
  if (forceNoUI) state.setUiHidden(true);
  const whiteboxRequested = params.get('whitebox') === '1';
  let whiteboxEnabled = false;

  // ---------- 渲染画质 ----------
  const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const resolveQuality = (mode: QualityMode): ResolvedQuality => {
    if (mode === 'high' || mode === 'low') return mode;
    return window.innerWidth < 760 || coarsePointer ? 'low' : 'high';
  };
  let lastResolved: ResolvedQuality | null = null;
  let lastPixelRatio = 0;
  let lastQualityMode: QualityMode = state.quality;
  let pendingSeasonApply = true;
  let lastAppliedWeights: [number, number, number, number] = [-1, -1, -1, -1];

  const syncSizeAndQuality = (force = false): void => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    const mode = state.quality;
    const resolved = resolveQuality(mode);
    state.setResolvedQuality(resolved);
    const dprCap = resolved === 'high' ? 2 : 1;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, dprCap);
    if (force || w !== cameraRig.width || h !== cameraRig.height || pixelRatio !== lastPixelRatio || resolved !== lastResolved) {
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(w, h, false);
      cameraRig.resize(w, h);
      lastPixelRatio = pixelRatio;
      updateSafeArea(true);
    }
    if (resolved !== lastResolved) {
      lastResolved = resolved;
      environment.setQuality(resolved);
      world.setQuality(resolved);
      pendingSeasonApply = true;
    }
  };

  // ---------- 界面 ----------
  const controlBar = new ControlBar({
    root: uiRoot,
    restoreButton,
    controller: state,
    onResetView: () => cameraRig.resetView(),
    onRotationChange: speed => cameraRig.setRotationSpeed(speed),
    lockUiHidden: forceNoUI,
  });

  const updateSafeArea = (force = false): void => {
    void force;
    const H = window.innerHeight;
    musicControls.hidden = forceNoUI || state.uiHidden;
    if (state.uiHidden) {
      cameraRig.setSafeBottom(0);
      return;
    }
    const rect = controlBar.element.getBoundingClientRect();
    const bottom = Math.min(H * 0.55, rect.height + 26);
    cameraRig.setSafeBottom(bottom);
  };
  const barObserver = new ResizeObserver(() => {
    if (!state.uiHidden) updateSafeArea(true);
  });
  barObserver.observe(controlBar.element);
  syncSizeAndQuality(true);
  updateSafeArea(true);

  // ---------- 白盒检查：临时把所有可见网格替换为统一素模材质，同时去掉实例颜色 ----------
  const whiteboxMaterial = new MeshStandardMaterial({ color: 0xe7e2d8, roughness: 0.93, metalness: 0.0, side: 2 });
  type WhiteboxSaved = { mesh: Mesh; material: Material | Material[]; isInstanced: boolean; instanceColor: unknown };
  let whiteboxSaved: WhiteboxSaved[] = [];
  const applyWhitebox = (enabled: boolean): void => {
    if (enabled === whiteboxEnabled) return;
    whiteboxEnabled = enabled;
    if (enabled) {
      // 用场景替换而非 overrideMaterial：实例颜色（木板/商品）不会把白盒染回棕色
      environment.setDecorVisible(false);
      world.setDebugSimplified(true);
      whiteboxSaved = [];
      scene.traverse((o) => {
        const mesh = o as Mesh;
        if (!mesh.isMesh) return;
        const inst = mesh as InstancedMesh;
        const isInst = !!(inst as unknown as { isInstancedMesh?: boolean }).isInstancedMesh;
        whiteboxSaved.push({ mesh, material: mesh.material, isInstanced: isInst, instanceColor: isInst ? inst.instanceColor : null });
        mesh.material = whiteboxMaterial;
        if (isInst) {
          inst.instanceColor = null;
        }
      });
    } else {
      for (const saved of whiteboxSaved) {
        saved.mesh.material = saved.material;
        if (saved.isInstanced) {
          const inst = saved.mesh as InstancedMesh;
          inst.instanceColor = saved.instanceColor as InstancedMesh['instanceColor'];
          if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        }
      }
      whiteboxSaved = [];
      environment.setDecorVisible(true);
      world.setDebugSimplified(false);
    }
  };

  // ---------- URL 参数（便于截图 / 白盒 / 自动化验收；不改变正常默认行为） ----------
  const seasonParam = seasonToIndex(params.get('season'));
  const timeParam = timeToMinutes(params.get('time'));
  const viewParam = params.get('view');
  const snapRequested = seasonParam !== null || timeParam !== null || whiteboxRequested;
  if (whiteboxRequested) {
    // 白盒默认取春季正午光照
    state.snapScene(seasonParam ?? 0, timeParam ?? 720);
  } else if (snapRequested) {
    state.snapScene(seasonParam ?? state.seasonIndex, timeParam ?? state.timeMinutes);
  }
  const modeParam = params.get('mode');
  if (modeParam === 'day' || modeParam === 'season' || modeParam === 'both') state.mode = modeParam;
  const speedParam = Number(params.get('speed'));
  if ([0.5, 1, 2, 4].includes(speedParam)) state.speed = speedParam as Speed;
  const dayDurParam = Number(params.get('dayDuration'));
  if (Number.isFinite(dayDurParam) && params.get('dayDuration')) state.setDayDuration(dayDurParam);
  const seasonDurParam = Number(params.get('seasonDuration'));
  if (Number.isFinite(seasonDurParam) && params.get('seasonDuration')) state.setSeasonDuration(seasonDurParam);
  const qualityParam = params.get('quality');
  if (qualityParam === 'auto' || qualityParam === 'high' || qualityParam === 'low') state.setQuality(qualityParam);
  if (params.get('ambient') === '0') state.setAmbient(false);
  if (params.get('playing') === '1') state.play();
  if (snapRequested || params.get('mode') || params.get('speed') || params.get('quality') || params.get('dayDuration') || params.get('seasonDuration') || forceNoUI) {
    syncSizeAndQuality(true);
  }
  if (whiteboxRequested) applyWhitebox(true);
  if (viewParam === 'front' || viewParam === 'right' || viewParam === 'default') {
    cameraRig.setViewMode(viewParam as CameraViewMode, false);
  }

  // ---------- 动画循环与统计 ----------
  let lastFrame = performance.now();
  let frameCount = 0;
  let fps = 0;
  let fpsFrames = 0;
  let fpsTime = 0;
  let averageFrameMs = 0;
  let lastWeatherState = { rainAmount: 0, snowAmount: 0, wetness: 0, fireflies: 0, showerEnvelope: 1 };
  let objectsCounted = { sceneChildren: 0, worldChildren: 0, objects: 0, meshes: 0, lights: 0 };
  let lastUiHidden = state.uiHidden;
  let suspendedByLifecycle = false;
  let firstFrames = 0;
  let apiReadyResolve!: () => void;
  const readyPromise = new Promise<void>((resolve) => {
    apiReadyResolve = resolve;
  });

  const countObjects = (): void => {
    let objects = 0;
    let meshes = 0;
    let lights = 0;
    world.group.traverse((o) => {
      objects++;
      if ((o as { isMesh?: boolean }).isMesh) meshes++;
      if ((o as { isLight?: boolean }).isLight) lights++;
    });
    objectsCounted = {
      sceneChildren: scene.children.length,
      worldChildren: world.group.children.length,
      objects,
      meshes,
      lights,
    };
  };

  const collectState = (): NamiyaStateSnapshot => {
    const snap = state.getSnapshot();
    const cam = cameraRig.getDebugState();
    const rect = controlBar.element.getBoundingClientRect();
    return {
      ...snap,
      displayTime: formatTime(snap.timeMinutes),
      camera: cam,
      weather: {
        time: world.weather.time,
        ...lastWeatherState,
      },
      whitebox: whiteboxEnabled,
      fonts,
      ui: {
        moreOpen: (controlBar as unknown as { moreOpen: boolean }).moreOpen,
        barHeight: rect.height,
        restoreHidden: restoreButton.hidden,
      },
      render: {
        frames: frameCount,
        fps,
        drawCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
      },
    };
  };

  const collectStats = (): NamiyaStats => {
    countObjects();
    let vendor = 'unknown';
    let rendererName = 'unknown';
    try {
      const gl = renderer.getContext();
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      if (ext) {
        vendor = String(gl.getParameter(ext.UNMASKED_VENDOR_WEBGL));
        rendererName = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
      } else {
        vendor = String(gl.getParameter(gl.VENDOR));
        rendererName = String(gl.getParameter(gl.RENDERER));
      }
    } catch {
      /* 保留 unknown */
    }
    const nav = navigator as Navigator & { deviceMemory?: number };
    return {
      fps,
      frameCount,
      averageFrameMs,
      drawCalls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      points: renderer.info.render.points,
      lines: renderer.info.render.lines,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      programs: renderer.info.programs?.length ?? 0,
      pixelRatio: renderer.getPixelRatio(),
      width: window.innerWidth,
      height: window.innerHeight,
      dpr: window.devicePixelRatio || 1,
      quality: state.quality,
      resolvedQuality: state.resolvedQuality,
      webglVendor: vendor,
      webglRenderer: rendererName,
      deviceMemory: nav.deviceMemory,
      hardwareConcurrency: navigator.hardwareConcurrency,
      sceneChildCount: objectsCounted.sceneChildren,
      worldChildCount: objectsCounted.worldChildren,
      objectCount: objectsCounted.objects,
      meshCount: objectsCounted.meshes,
      lightCount: objectsCounted.lights,
      createdAt: performance.now(),
    };
  };

  const applyWeatherAndEnvironment = (dt: number): void => {
    const snap = state.getSnapshot();
    const sample = sampleDayCycle(snap.timeMinutes);
    // 环境天气时钟只在环境动态开启时推进；关闭时粒子冻结但静态四季覆盖保留
    if (snap.ambient && dt > 0 && !whiteboxEnabled) world.weather.advance(dt);
    const weather = world.weather.update(snap.ambient ? dt : 0, {
      weights: snap.weights,
      nightFactor: sample.night,
      ambientEnabled: snap.ambient && !whiteboxEnabled,
      zoom: cameraRig.getRelativeZoom(),
      pixelRatio: renderer.getPixelRatio(),
      quality: snap.resolvedQuality,
    });
    lastWeatherState = {
      rainAmount: weather.rainAmount,
      snowAmount: weather.snowAmount,
      wetness: weather.wetness,
      fireflies: weather.fireflies,
      showerEnvelope: weather.showerEnvelope,
    };
    let weightsChanged = pendingSeasonApply || snap.resolvedQuality !== lastResolved;
    if (!weightsChanged) {
      for (let i = 0; i < 4; i++) {
        if (Math.abs(lastAppliedWeights[i] - snap.weights[i]) > 0.0002) {
          weightsChanged = true;
          break;
        }
      }
    }
    if (weightsChanged) {
      world.applySeason(snap.weights);
      lastAppliedWeights = [snap.weights[0], snap.weights[1], snap.weights[2], snap.weights[3]];
      pendingSeasonApply = false;
    }
    world.applyAmbient(world.weather.time);
    world.applyWetness(weather.wetness);
    environment.apply(sample, snap.weights, weather.wetness);
    if (whiteboxEnabled) {
      // 白盒检查使用中性灰蓝背景，便于辨认屋面两坡、屋脊与底座
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--bg-top', '#7488a1');
      rootStyle.setProperty('--bg-mid', '#9fb1c4');
      rootStyle.setProperty('--bg-bottom', '#73869f');
    }
  };

  const ao = renderer.extensions.has('EXT_color_buffer_float') ? new ContactAO() : null;
  const draw = () => {
    if (ao && state.resolvedQuality === 'high' && !whiteboxEnabled) ao.render(renderer, scene, cameraRig.camera);
    else renderer.render(scene, cameraRig.camera);
  };
  const renderFrame = (dt: number): void => {
    cameraRig.update(dt);
    applyWeatherAndEnvironment(dt);
    draw();
  };

  const frame = (now: number): void => {
    if (disposed) return;
    requestAnimationFrame(frame);
    if (document.hidden || suspendedByLifecycle) {
      lastFrame = now;
      return;
    }
    const rawDt = (now - lastFrame) / 1000;
    lastFrame = now;
    // 真实经过秒数用于驱动进度；超过 1.25 秒的单帧空档视为页面被挂起/节流后的返回，
    // 直接跳过该空档，避免把后台时间误算进昼夜或季节进度。
    if (rawDt > 1.25) return;
    const dt = Math.max(0, rawDt);
    frameCount++;
    fpsFrames++;
    fpsTime += dt;
    if (fpsTime >= 0.5) {
      const inst = fpsFrames / fpsTime;
      fps = fps === 0 ? inst : fps * 0.65 + inst * 0.35;
      averageFrameMs = averageFrameMs === 0 ? (fpsTime / fpsFrames) * 1000 : averageFrameMs * 0.7 + (fpsTime / fpsFrames) * 1000 * 0.3;
      fpsFrames = 0;
      fpsTime = 0;
    }
    state.update(dt);
    // UI 里切换画质只改状态源；这里统一解析 auto/high/low 并应用像素比、阴影分辨率与粒子预算
    if (state.quality !== lastQualityMode) {
      lastQualityMode = state.quality;
      syncSizeAndQuality(false);
    }
    const snap = state.getSnapshot();
    controlBar.update(snap);
    if (snap.uiHidden !== lastUiHidden) {
      lastUiHidden = snap.uiHidden;
      updateSafeArea(true);
    }
    renderFrame(dt);
    if (firstFrames < 2) {
      firstFrames++;
      if (firstFrames === 1) {
        // 第一帧完成后再淡出载入层，避免黑屏或未编译完成的帧闪现
        loading?.classList.add('is-done');
        apiReadyResolve();
      }
    }
  };

  // ---------- 窗口与可见性事件（AbortController 统一回收） ----------
  const onResize = (): void => {
    syncSizeAndQuality(false);
    updateSafeArea(true);
  };
  window.addEventListener('resize', onResize, { passive: true, signal: lifecycle.signal });
  window.addEventListener('orientationchange', onResize, { passive: true, signal: lifecycle.signal });
  window.visualViewport?.addEventListener('resize', onResize, { passive: true, signal: lifecycle.signal });
  document.addEventListener(
    'visibilitychange',
    () => {
      // 切到后台时暂停计时：返回后从原进度继续
      lastFrame = performance.now();
    },
    { signal: lifecycle.signal },
  );
  // 页面生命周期冻结（部分浏览器在后台挂起页面时只触发 freeze/resume）
  document.addEventListener(
    'freeze',
    () => {
      suspendedByLifecycle = true;
      lastFrame = performance.now();
    },
    { signal: lifecycle.signal },
  );
  document.addEventListener(
    'resume',
    () => {
      suspendedByLifecycle = false;
      lastFrame = performance.now();
    },
    { signal: lifecycle.signal },
  );
  canvas.addEventListener(
    'webglcontextlost',
    (e) => {
      e.preventDefault();
      showFatal('WebGL 上下文已丢失，请刷新页面重新点亮杂货铺。');
    },
    { signal: lifecycle.signal },
  );

  // ---------- 释放资源（验收 API 与热更新时调用；正常页面关闭由浏览器回收） ----------
  let disposed = false;
  const disposeAll = (): void => {
    if (disposed) return;
    disposed = true;
    lifecycle.abort();
    music.pause();
    barObserver.disconnect();
    controlBar.dispose();
    cameraRig.dispose();
    environment.dispose();
    world.dispose();
    whiteboxMaterial.dispose();
    ao?.dispose();
    renderer.dispose();
    (window as unknown as { __NAMIYA_INTERNALS__?: unknown }).__NAMIYA_INTERNALS__ = undefined;
  };

  // ---------- 调试 / 验收 API ----------
  const setSeasonByName = (season: SeasonName | number, immediate = false): void => {
    const idx = seasonToIndex(season);
    if (idx === null) return;
    state.setSeason(idx, { immediate });
  };
  const api: NamiyaApi = {
    version: VERSION,
    isReady: false,
    ready: readyPromise,
    debug: {
      getState: collectState,
      getStats: collectStats,
      setSeason: (season, immediate = false) => setSeasonByName(season, immediate),
      setTime: (value) => {
        const m = timeToMinutes(value);
        if (m !== null) state.setTimeMinutes(m);
      },
      setMode: (mode) => state.setMode(mode),
      setPlaying: (playing) => (playing ? state.play() : state.pause()),
      togglePlay: () => state.togglePlay(),
      setSpeed: (speed) => {
        if ([0.5, 1, 2, 4].includes(speed)) state.setSpeed(speed);
      },
      setDayDuration: (seconds) => state.setDayDuration(seconds),
      setSeasonDuration: (seconds) => state.setSeasonDuration(seconds),
      setQuality: (quality) => {
        state.setQuality(quality);
        lastQualityMode = quality;
        syncSizeAndQuality(false);
      },
      setAmbient: (enabled) => state.setAmbient(enabled),
      setUiHidden: (hidden) => state.setUiHidden(hidden),
      setCollapsed: (collapsed) => state.setCollapsed(collapsed),
      resetCamera: () => cameraRig.resetView(),
      setViewMode: (view, animate = false) => cameraRig.setViewMode(view, animate),
      setWhitebox: (enabled) => applyWhitebox(enabled),
      setScene: (opts) => {
        const sIdx = opts.season !== undefined ? seasonToIndex(opts.season) : state.seasonIndex;
        const tMin = opts.time !== undefined ? timeToMinutes(opts.time) : state.timeMinutes;
        state.snapScene(sIdx ?? state.seasonIndex, tMin ?? state.timeMinutes);
        if (opts.mode) state.mode = opts.mode;
        if (opts.playing === true) state.play();
        else if (opts.playing === false) state.pause();
        pendingSeasonApply = true;
      },
      snapScene: (season, time) => {
        const sIdx = seasonToIndex(season);
        const tMin = timeToMinutes(time);
        state.snapScene(sIdx ?? state.seasonIndex, tMin ?? state.timeMinutes);
        pendingSeasonApply = true;
      },
      simulate: (seconds) => {
        if (Number.isFinite(seconds) && seconds > 0) state.simulate(seconds);
        pendingSeasonApply = true;
      },
      setWeatherTime: (seconds) => world.weather.setWeatherTime(seconds),
      clearAirParticles: () => world.weather.clearAirParticles(),
      applyNow: () => {
        updateSafeArea(true);
        renderFrame(0);
      },
      dispose: () => disposeAll(),
      getCurveSamples: () =>
        DAY_KEYFRAMES.map((k) => {
          const s = sampleDayCycle(k.t);
          return {
            minutes: k.t,
            elevationDeg: (Math.asin(Math.max(-1, Math.min(1, s.keyDir.y))) * 180) / Math.PI,
            keyIntensity: s.keyIntensity,
            night: s.night,
            interior: s.lights.interior,
            streetLamp: s.lights.streetLamp,
          };
        }),
      sampleDay: (minutes: number) => {
        const s = sampleDayCycle(minutes);
        return {
          minutes: mod(minutes, 1440),
          keyIntensity: s.keyIntensity,
          keyElevationDeg: (Math.asin(Math.max(-1, Math.min(1, s.keyDir.y))) * 180) / Math.PI,
          keyColor: `#${s.keyColor.getHexString()}`,
          night: s.night,
          hemiIntensity: s.hemiIntensity,
          exposure: s.exposure,
          lights: { ...s.lights },
        };
      },
    },
  };
  window.__NAMIYA__ = api;
  // 开发/验收辅助：只在手动检查控制台时使用，不属于对外交互入口
  (window as unknown as { __NAMIYA_INTERNALS__?: unknown }).__NAMIYA_INTERNALS__ = { scene, renderer, world, state, cameraRig, environment };

  // 首帧预应用一次，随后启动循环
  applyWeatherAndEnvironment(0);
  draw();
  countObjects();
  Object.defineProperty(api, 'isReady', { get: () => firstFrames >= 1, configurable: true });
  requestAnimationFrame(() => {
    requestAnimationFrame(frame);
  });
  if (import.meta.hot) {
    import.meta.hot.dispose(() => disposeAll());
  }
  // 第二帧开始后标记 ready（readyPromise 已在上面的 rAF 回调中解析）
  let readyGuard = 0;
  const readyPoll = window.setInterval(() => {
    readyGuard++;
    if (frameCount >= 1 || readyGuard > 120) {
      window.clearInterval(readyPoll);
      window.dispatchEvent(new CustomEvent('namiya-ready'));
    }
  }, 16);
  void readyPromise;
}

init().catch((err) => {
  console.error('场景初始化失败', err);
  showFatal(err instanceof Error ? err.message : '未知错误');
});
