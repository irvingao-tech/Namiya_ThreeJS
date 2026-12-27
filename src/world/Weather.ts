import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CircleGeometry,
  Color,
  DoubleSide,
  Euler,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Points,
  Quaternion,
  RingGeometry,
  ShaderMaterial,
  Sprite,
  SpriteMaterial,
  Vector3,
  NormalBlending,
} from 'three';
import {
  BASE,
  HOUSE,
  PARTICLE_BUDGET,
  PERF,
  SEASON_CONFIG,
  type ResolvedQuality,
  type SeasonWeights,
} from '../config';
import { createRng, mod, randRange, smoothstep } from '../utils/math';
import { groundHeightAt, insideBaseCircle } from './BaseGround';
import type { MaterialLibrary } from './materials';

export interface WeatherUpdateOptions {
  weights: SeasonWeights;
  nightFactor: number;
  ambientEnabled: boolean;
  zoom: number;
  pixelRatio: number;
  quality: ResolvedQuality;
}

export interface WeatherState {
  rainAmount: number;
  snowAmount: number;
  wetness: number;
  fireflies: number;
  showerEnvelope: number;
}

interface AirParticle {
  active: boolean;
  pos: Vector3;
  vel: Vector3;
  rot: Euler;
  spin: Vector3;
  age: number;
  life: number;
  scale: number;
  phase: number;
  color: Color;
}

const RAIN_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uHeight;
  uniform float uPixel;
  uniform float uSize;
  uniform float uZoom;
  attribute float aSpeed;
  attribute float aPhase;
  varying float vFade;
  void main() {
    vec3 p = position;
    float fall = mod(p.y - uTime * aSpeed, uHeight);
    p.y = fall - 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * uZoom * (0.72 + 0.5 * aPhase);
    vFade = smoothstep(0.0, 0.8, fall) * (1.0 - smoothstep(uHeight - 1.5, uHeight, fall));
  }
`;

const RAIN_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying float vFade;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * uOpacity * (0.45 + 0.55 * vFade);
    if (a < 0.005) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;

const SNOW_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uHeight;
  uniform float uPixel;
  uniform float uSize;
  uniform float uZoom;
  attribute float aSpeed;
  attribute float aPhase;
  varying float vFade;
  void main() {
    vec3 p = position;
    float fall = mod(p.y - uTime * aSpeed, uHeight);
    p.y = fall - 0.25;
    p.x += sin(uTime * 0.55 + aPhase * 6.283) * 0.34 + sin(uTime * 0.21 + aPhase * 9.3) * 0.18;
    p.z += cos(uTime * 0.47 + aPhase * 4.7) * 0.24;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixel * uZoom * (0.7 + 0.65 * aPhase);
    vFade = smoothstep(0.0, 0.8, fall) * (1.0 - smoothstep(uHeight - 1.2, uHeight, fall));
  }
`;

const SNOW_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying float vFade;
  void main() {
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * uOpacity * (0.35 + 0.65 * vFade);
    if (a < 0.004) discard;
    gl_FragColor = vec4(uColor, a);
  }
`;

function outsideFootprint(x: number, z: number, margin: number): boolean {
  const inside = x > HOUSE.xMin - margin && x < HOUSE.xMax + margin && z > HOUSE.zMin - margin && z < HOUSE.zMax + margin;
  return !inside;
}

function makePointsGeometry(
  rng: () => number,
  count: number,
  height: number,
  margin: number,
  speedMin: number,
  speedMax: number,
): BufferGeometry {
  const pos: number[] = [];
  const speeds: number[] = [];
  const phases: number[] = [];
  let guard = 0;
  while (pos.length / 3 < count && guard < count * 40) {
    guard++;
    const x = randRange(rng, BASE.minX - 0.35, BASE.maxX + 0.35);
    const z = randRange(rng, BASE.minZ - 0.35, BASE.maxZ + 0.35);
    if (!outsideFootprint(x, z, margin)) continue;
    // 只落在圆形街区范围内，避免雨丝/雪花飘在空白背景上
    if (!insideBaseCircle(x, z, 0.08)) continue;
    pos.push(x, rng() * height, z);
    speeds.push(randRange(rng, speedMin, speedMax));
    phases.push(rng());
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  geo.setAttribute('aSpeed', new BufferAttribute(new Float32Array(speeds), 1));
  geo.setAttribute('aPhase', new BufferAttribute(new Float32Array(phases), 1));
  geo.boundingSphere = null;
  return geo;
}

export class WeatherSystem {
  readonly group = new Group();
  private readonly mats: MaterialLibrary;
  private readonly rng = createRng(66002);
  private weatherTime = 0;
  private rainPoints!: Points;
  private snowNear!: Points;
  private snowFar!: Points;
  private rainMat!: ShaderMaterial;
  private snowNearMat!: ShaderMaterial;
  private snowFarMat!: ShaderMaterial;
  private readonly rainHeight = 11.2;
  private readonly snowHeight = 10.8;

  private readonly ripples: { mesh: Mesh; material: MeshBasicMaterial; age: number; rate: number }[] = [];
  private readonly puddles: { mesh: Mesh; material: MeshStandardMaterial }[] = [];
  private readonly fireflies: { sprite: Sprite; material: SpriteMaterial; base: Vector3; phase: number; speed: number }[] = [];
  private readonly petals: InstancedMesh;
  private readonly leaves: InstancedMesh;
  private readonly petalPool: AirParticle[] = [];
  private readonly leafPool: AirParticle[] = [];
  private petalEmitAcc = 0;
  private leafEmitAcc = 0;
  private readonly tmpM = new Matrix4();
  private readonly tmpQ = new Quaternion();
  private readonly tmpS = new Vector3();
  private readonly tmpColor = new Color();

  constructor(mats: MaterialLibrary) {
    this.mats = mats;
    this.group.name = 'weather';
    this.buildPoints();
    this.buildRipples();
    this.buildPuddles();
    this.buildFireflies();

    // 飘落花瓣/秋叶：复用粒子池，旧粒子自然落完
    const petalGeo = new PlaneGeometry(1, 1);
    this.petals = new InstancedMesh(petalGeo, mats.groundPetalMat, PARTICLE_BUDGET.petals.high);
    this.petals.name = 'falling-petals';
    this.petals.frustumCulled = false;
    this.petals.castShadow = false;
    this.petals.receiveShadow = false;
    this.petals.instanceMatrix.setUsage(35048);
    this.petals.renderOrder = 5;
    this.petals.visible = false;
    this.group.add(this.petals);

    const leafGeo = new PlaneGeometry(1, 1);
    this.leaves = new InstancedMesh(leafGeo, mats.groundLeafMat, PARTICLE_BUDGET.leaves.high);
    this.leaves.name = 'falling-leaves';
    this.leaves.frustumCulled = false;
    this.leaves.castShadow = false;
    this.leaves.receiveShadow = false;
    this.leaves.instanceMatrix.setUsage(35048);
    this.leaves.renderOrder = 5;
    this.leaves.visible = false;
    this.group.add(this.leaves);

    for (let i = 0; i < PARTICLE_BUDGET.petals.high; i++) {
      this.petalPool.push(this.newAirParticle());
      this.petals.setMatrixAt(i, this.tmpM.makeScale(0, 0, 0));
      this.petals.setColorAt(i, this.tmpColor.set('#f6c7d5'));
    }
    for (let i = 0; i < PARTICLE_BUDGET.leaves.high; i++) {
      this.leafPool.push(this.newAirParticle());
      this.leaves.setMatrixAt(i, this.tmpM.makeScale(0, 0, 0));
      this.leaves.setColorAt(i, this.tmpColor.set('#c84b22'));
    }
    this.petals.instanceMatrix.needsUpdate = true;
    this.leaves.instanceMatrix.needsUpdate = true;
    if (this.petals.instanceColor) this.petals.instanceColor.needsUpdate = true;
    if (this.leaves.instanceColor) this.leaves.instanceColor.needsUpdate = true;
  }

  private newAirParticle(): AirParticle {
    return {
      active: false,
      pos: new Vector3(),
      vel: new Vector3(),
      rot: new Euler(),
      spin: new Vector3(),
      age: 0,
      life: 0,
      scale: 1,
      phase: 0,
      color: new Color(),
    };
  }

  private buildPoints(): void {
    // 雨：只在屋外下落（margin 防止穿入室内）
    const rainGeo = makePointsGeometry(this.rng, PARTICLE_BUDGET.rain.high, this.rainHeight, 0.32, 9, 14);
    this.rainMat = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uHeight: { value: this.rainHeight },
        uPixel: { value: 1 },
        uZoom: { value: 1 },
        uSize: { value: 32 },
        uOpacity: { value: 0 },
        uColor: { value: new Color('#c6dbf7') },
        uMap: { value: this.mats.textures.rain },
      },
      vertexShader: RAIN_VERT,
      fragmentShader: RAIN_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: NormalBlending,
    });
    this.rainPoints = new Points(rainGeo, this.rainMat);
    this.rainPoints.name = 'rain-points';
    this.rainPoints.frustumCulled = false;
    this.rainPoints.renderOrder = 8;
    this.rainPoints.visible = false;
    this.group.add(this.rainPoints);

    const snowNearGeo = makePointsGeometry(this.rng, PARTICLE_BUDGET.snowNear.high, this.snowHeight, 0.95, 0.62, 1.05);
    this.snowNearMat = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uHeight: { value: this.snowHeight },
        uPixel: { value: 1 },
        uZoom: { value: 1 },
        uSize: { value: 11 },
        uOpacity: { value: 0 },
        uColor: { value: new Color('#ffffff') },
        uMap: { value: this.mats.textures.snowflake },
      },
      vertexShader: SNOW_VERT,
      fragmentShader: SNOW_FRAG,
      transparent: true,
      depthWrite: false,
      blending: NormalBlending,
    });
    this.snowNear = new Points(snowNearGeo, this.snowNearMat);
    this.snowNear.name = 'snow-near';
    this.snowNear.frustumCulled = false;
    this.snowNear.renderOrder = 8;
    this.snowNear.visible = false;
    this.group.add(this.snowNear);

    const snowFarGeo = makePointsGeometry(this.rng, PARTICLE_BUDGET.snowFar.high, this.snowHeight, 0.6, 0.42, 0.78);
    this.snowFarMat = new ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uHeight: { value: this.snowHeight },
        uPixel: { value: 1 },
        uZoom: { value: 1 },
        uSize: { value: 5.2 },
        uOpacity: { value: 0 },
        uColor: { value: new Color('#e8f0ff') },
        uMap: { value: this.mats.textures.snowflake },
      },
      vertexShader: SNOW_VERT,
      fragmentShader: SNOW_FRAG,
      transparent: true,
      depthWrite: false,
      blending: NormalBlending,
    });
    this.snowFar = new Points(snowFarGeo, this.snowFarMat);
    this.snowFar.name = 'snow-far';
    this.snowFar.frustumCulled = false;
    this.snowFar.renderOrder = 7;
    this.snowFar.visible = false;
    this.group.add(this.snowFar);
  }

  private buildRipples(): void {
    const ringGeo = new RingGeometry(0.78, 1.0, 28);
    const allPositions: [number, number, number][] = [
      [-0.8, 4.62, 0.34], [0.45, 4.55, 0.26], [1.8, 4.86, 0.22], [-2.35, 4.8, 0.28], [3.0, 4.7, 0.2],
      [-4.0, 4.55, 0.24], [-1.3, 4.15, 0.18], [4.25, 3.2, 0.3], [4.45, 1.2, 0.24], [4.1, -0.8, 0.28],
      [4.5, -2.2, 0.22], [-1.9, 5.48, 0.34], [0.8, 5.45, 0.3], [2.8, 5.58, 0.32], [-3.9, 5.56, 0.28],
      [3.35, 5.52, 0.2], [-2.9, 5.68, 0.2], [4.78, 3.85, 0.2], [-4.0, 4.9, 0.22], [0.0, 5.9, 0.22],
    ];
    // 只保留在圆形地面范围内、排水完整的涟漪点
    const positions = allPositions.filter(([x, z, r]) => insideBaseCircle(x, z, r * 1.06 + 0.14));
    for (let i = 0; i < PARTICLE_BUDGET.ripples.high; i++) {
      const [x, z, r] = positions[i % positions.length];
      const material = new MeshBasicMaterial({
        color: 0xdfeaff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: DoubleSide,
        toneMapped: false,
      });
      const mesh = new Mesh(ringGeo, material);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, groundHeightAt(x, z) + 0.026, z);
      const baseR = r;
      mesh.scale.setScalar(baseR);
      mesh.visible = false;
      mesh.renderOrder = 6;
      this.group.add(mesh);
      this.ripples.push({ mesh, material, age: this.rng() * 1.4, rate: 0.45 / baseR });
    }
  }

  private buildPuddles(): void {
    // 积水洼：低粗糙度深色椭圆，雨夜反射暖光
    const allSpots: [number, number, number, number][] = [
      [-1.35, 4.88, 0.8, 0.3], [0.35, 4.48, 0.62, 0.26], [1.85, 4.95, 0.5, 0.22],
      [-3.2, 4.68, 0.62, 0.25], [-1.8, 5.58, 0.95, 0.28], [0.9, 5.62, 0.85, 0.25],
      [3.1, 5.55, 0.75, 0.22], [4.3, 2.6, 0.5, 0.65], [4.4, -0.7, 0.46, 0.7],
      [4.28, -2.5, 0.42, 0.55], [-4.08, 2.8, 0.26, 0.6], [-4.9, 4.15, 0.28, 0.45],
      [0.0, 5.78, 0.5, 0.2], [-2.0, 5.62, 0.6, 0.22], [2.2, 5.64, 0.5, 0.2],
    ];
    // 只保留完全落在圆形地面内的积水洼
    const spots = allSpots.filter(([x, z, sx, sz]) => insideBaseCircle(x, z, Math.max(sx, sz) + 0.08));
    for (const [x, z, sx, sz] of spots) {
      const material = new MeshStandardMaterial({
        color: 0x1c2836,
        roughness: 0.05,
        metalness: 0.35,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        envMapIntensity: 1.6,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
      const mesh = new Mesh(new CircleGeometry(1, 28), material);
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = this.rng() * Math.PI;
      mesh.scale.set(sx, sz, 1);
      mesh.position.set(x, groundHeightAt(x, z) + 0.024, z);
      mesh.visible = false;
      mesh.renderOrder = 3;
      mesh.receiveShadow = false;
      this.group.add(mesh);
      this.puddles.push({ mesh, material });
    }
  }

  private buildFireflies(): void {
    const spots: [number, number, number][] = [
      // 小巷与绣球花丛上方
      [4.42, 1.25, 3.25], [4.62, 1.5, 1.85], [4.38, 1.05, 0.45], [4.56, 1.6, -1.05],
      [4.42, 1.15, -2.55], [4.7, 1.45, -3.55],
      // 左侧围栏与树影前
      [-4.15, 1.35, 4.45], [-3.65, 1.05, 4.95], [-4.72, 1.6, 0.8],
      [-4.45, 1.25, -0.9], [-3.86, 1.5, -2.0],
      // 门前与街面
      [-2.45, 1.45, 4.85], [0.95, 1.2, 5.02], [2.7, 1.4, 4.95],
    ];
    for (let i = 0; i < PARTICLE_BUDGET.fireflies.high; i++) {
      const [x, y, z] = spots[i % spots.length];
      const material = new SpriteMaterial({
        map: this.mats.textures.glow,
        color: 0xe8ff98,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: AdditiveBlending,
        toneMapped: false,
      });
      const sprite = new Sprite(material);
      sprite.position.set(x, y, z);
      sprite.scale.setScalar(0.26);
      sprite.visible = false;
      sprite.renderOrder = 9;
      this.group.add(sprite);
      this.fireflies.push({ sprite, material, base: new Vector3(x, y, z), phase: this.rng() * Math.PI * 2, speed: randRange(this.rng, 0.35, 0.75) });
    }
  }

  setQuality(q: ResolvedQuality): void {
    this.rainPoints.geometry.setDrawRange(0, PARTICLE_BUDGET.rain[q]);
    this.snowNear.geometry.setDrawRange(0, PARTICLE_BUDGET.snowNear[q]);
    this.snowFar.geometry.setDrawRange(0, PARTICLE_BUDGET.snowFar[q]);
    // 质量降低时超出预算的环境粒子不参与发射
    const pBudget = PARTICLE_BUDGET.petals[q];
    const lBudget = PARTICLE_BUDGET.leaves[q];
    for (let i = pBudget; i < this.petalPool.length; i++) this.killParticle(this.petalPool[i], this.petals, i);
    for (let i = lBudget; i < this.leafPool.length; i++) this.killParticle(this.leafPool[i], this.leaves, i);
    for (let i = PARTICLE_BUDGET.ripples[q]; i < this.ripples.length; i++) {
      this.ripples[i].mesh.visible = false;
    }
    for (let i = PARTICLE_BUDGET.fireflies[q]; i < this.fireflies.length; i++) {
      this.fireflies[i].sprite.visible = false;
    }
  }

  private killParticle(p: AirParticle, mesh: InstancedMesh, index: number): void {
    p.active = false;
    mesh.setMatrixAt(index, this.tmpM.makeScale(0, 0, 0));
    mesh.instanceMatrix.needsUpdate = true;
  }

  /** 把天气时间推进固定步长（仅在环境动态开启时由调用方调用） */
  advance(dt: number): void {
    this.weatherTime += dt;
  }

  get time(): number {
    return this.weatherTime;
  }

  getShowerEnvelope(): number {
    const t = mod(this.weatherTime, PERF.showerCycleSeconds);
    const wet = PERF.showerWetSeconds;
    const fade = PERF.rainFadeSeconds;
    if (t < wet - fade) return 1;
    if (t < wet) return 1 - smoothstep(0, 1, (t - (wet - fade)) / fade);
    if (t < PERF.showerCycleSeconds - fade) return 0;
    return smoothstep(0, 1, (t - (PERF.showerCycleSeconds - fade)) / fade);
  }

  update(dt: number, o: WeatherUpdateOptions): WeatherState {
    const summerW = o.weights[1];
    const winterW = o.weights[3];
    const springW = o.weights[0];
    const autumnW = o.weights[2];
    const night = o.nightFactor;
    const q = o.quality;

    // 雨：仅夏季夜间阵雨。t=0 时正在下雨，之后周期性放晴
    const envelope = this.getShowerEnvelope();
    const rainGate = summerW * night;
    const rainAmount = rainGate * envelope;
    const snowAmount = winterW * (0.42 + 0.58 * night);
    // 雨后路面缓慢变干，但保留一定湿气，萤火虫在雨歇后出现
    const lingeringWet = 0.24;
    const wetness = rainGate * (envelope + (1 - envelope) * lingeringWet);
    const fireflyAmount = rainGate * smoothstep(0.22, 0.9, 1 - envelope);

    const time = this.weatherTime;
    const pixel = o.pixelRatio;
    const zoom = o.zoom;
    this.rainMat.uniforms.uTime.value = time;
    this.rainMat.uniforms.uPixel.value = pixel;
    this.rainMat.uniforms.uZoom.value = zoom;
    this.rainMat.uniforms.uOpacity.value = 0.5 * rainAmount;
    this.snowNearMat.uniforms.uTime.value = time;
    this.snowNearMat.uniforms.uPixel.value = pixel;
    this.snowNearMat.uniforms.uZoom.value = zoom;
    this.snowNearMat.uniforms.uOpacity.value = 0.62 * snowAmount;
    this.snowFarMat.uniforms.uTime.value = time;
    this.snowFarMat.uniforms.uPixel.value = pixel;
    this.snowFarMat.uniforms.uZoom.value = zoom;
    this.snowFarMat.uniforms.uOpacity.value = 0.46 * snowAmount;
    this.rainPoints.visible = o.ambientEnabled && rainAmount > 0.012;
    this.snowNear.visible = o.ambientEnabled && snowAmount > 0.012;
    this.snowFar.visible = o.ambientEnabled && snowAmount > 0.012;

    // 涟漪
    const rippleBudget = PARTICLE_BUDGET.ripples[q];
    for (let i = 0; i < rippleBudget; i++) {
      const r = this.ripples[i];
      const active = o.ambientEnabled && rainAmount > 0.03;
      r.mesh.visible = active;
      if (!active) continue;
      r.age += dt * (0.8 + 0.5 * (i % 3) / 2);
      const cycle = 1.35;
      if (r.age > cycle) r.age -= cycle;
      const t = r.age / cycle;
      const base = 0.14 + 0.3 * ((i * 7) % 5) / 4;
      r.mesh.scale.setScalar(base * (0.25 + 0.75 * t));
      r.material.opacity = Math.sin(Math.PI * Math.min(1, t * 1.05)) * 0.5 * rainAmount;
    }

    // 积水洼
    for (const p of this.puddles) {
      p.material.opacity = 0.6 * wetness;
      p.mesh.visible = wetness > 0.015;
    }

    // 萤火虫
    const ffBudget = PARTICLE_BUDGET.fireflies[q];
    for (let i = 0; i < ffBudget; i++) {
      const f = this.fireflies[i];
      const vis = o.ambientEnabled && fireflyAmount > 0.02;
      f.sprite.visible = vis;
      if (!vis) continue;
      const t = time * f.speed + f.phase;
      f.sprite.position.set(
        f.base.x + Math.sin(t) * 0.42 + Math.sin(t * 2.3) * 0.12,
        f.base.y + Math.sin(t * 1.4 + 1.2) * 0.22,
        f.base.z + Math.cos(t * 0.8) * 0.36,
      );
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.6 + f.phase);
      f.material.opacity = Math.min(1, fireflyAmount * 1.35) * (0.36 + 0.64 * pulse);
      f.sprite.scale.setScalar(0.21 + 0.08 * pulse);
    }

    // 空中飘落花瓣（春）与枫叶（秋）：使用同一粒子池；切换季节后停止发射，旧粒子自然落完
    const petalBudget = PARTICLE_BUDGET.petals[q];
    const leafBudget = PARTICLE_BUDGET.leaves[q];
    const rateFactor = q === 'high' ? 1 : 0.5;
    if (o.ambientEnabled && dt > 0) {
      this.petalEmitAcc += dt * rateFactor * 5.2 * springW;
      this.leafEmitAcc += dt * rateFactor * 4.0 * autumnW;
    } else if (!o.ambientEnabled) {
      this.petalEmitAcc = 0;
      this.leafEmitAcc = 0;
    }
    // 雪花飘落时，空中粒子（花瓣/枫叶）不再发射；冬季粒子为雪
    if (dt > 0 && o.ambientEnabled) {
      while (this.petalEmitAcc >= 1) {
        this.petalEmitAcc -= 1;
        this.emitAirParticle(this.petalPool, petalBudget, this.petals, 'petal');
      }
      while (this.leafEmitAcc >= 1) {
        this.leafEmitAcc -= 1;
        this.emitAirParticle(this.leafPool, leafBudget, this.leaves, 'leaf');
      }
      this.simulateAirPool(this.petalPool, petalBudget, this.petals, dt, 'petal');
      this.simulateAirPool(this.leafPool, leafBudget, this.leaves, dt, 'leaf');
    }

    // 空中粒子仅在环境动态开启时显示；关闭时冻结并隐藏（不销毁）
    let anyPetal = false;
    for (let i = 0; i < petalBudget; i++) if (this.petalPool[i].active) anyPetal = true;
    let anyLeaf = false;
    for (let i = 0; i < leafBudget; i++) if (this.leafPool[i].active) anyLeaf = true;
    this.petals.visible = o.ambientEnabled && anyPetal;
    this.leaves.visible = o.ambientEnabled && anyLeaf;

    return { rainAmount, snowAmount, wetness, fireflies: fireflyAmount, showerEnvelope: envelope };
  }

  private emitAirParticle(pool: AirParticle[], budget: number, mesh: InstancedMesh, kind: 'petal' | 'leaf'): void {
    let slot = -1;
    for (let i = 0; i < budget; i++) {
      if (!pool[i].active) {
        slot = i;
        break;
      }
    }
    if (slot < 0) return;
    const p = pool[slot];
    p.active = true;
    p.age = 0;
    p.life = kind === 'petal' ? randRange(this.rng, 8, 12) : randRange(this.rng, 7.5, 11);
    // 从树冠左上方飘出，顺风向右前飘落
    p.pos.set(randRange(this.rng, -5.65, -3.8), randRange(this.rng, 4.7, 6.3), randRange(this.rng, -0.2, 2.6));
    p.vel.set(randRange(this.rng, 0.14, 0.38), randRange(this.rng, -0.58, -0.38), randRange(this.rng, 0.05, 0.3));
    p.rot.set(this.rng() * 6.28, this.rng() * 6.28, this.rng() * 6.28);
    p.spin.set(randRange(this.rng, -2.2, 2.2), randRange(this.rng, -2.6, 2.6), randRange(this.rng, -2.0, 2.0));
    p.scale = kind === 'petal' ? randRange(this.rng, 0.08, 0.12) : randRange(this.rng, 0.1, 0.17);
    p.phase = this.rng() * 6.28;
    const palette = kind === 'petal' ? SEASON_CONFIG.spring.blossomColors : SEASON_CONFIG.autumn.leafColors;
    p.color.set(palette[Math.floor(this.rng() * palette.length) % palette.length]);
    mesh.setColorAt(slot, this.tmpColor.copy(p.color));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  private simulateAirPool(pool: AirParticle[], budget: number, mesh: InstancedMesh, dt: number, kind: 'petal' | 'leaf'): void {
    for (let i = 0; i < budget; i++) {
      const p = pool[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        mesh.setMatrixAt(i, this.tmpM.makeScale(0, 0, 0));
        continue;
      }
      const flutter = Math.sin(p.age * (kind === 'petal' ? 2.1 : 1.6) + p.phase);
      p.pos.x += (p.vel.x + flutter * 0.28) * dt;
      p.pos.z += (p.vel.z + Math.cos(p.age * 1.4 + p.phase) * 0.14) * dt;
      // 左侧树冠在屋檐外；花瓣/枫叶不得被风吹进建筑体或屋面内部
      if (p.pos.x > -4.12 && p.pos.x < 5.6 && p.pos.z > -4.72 && p.pos.z < 4.82) {
        p.pos.x = -4.12;
        p.vel.x = -Math.abs(p.vel.x) * 0.18;
        p.vel.z *= 0.55;
      }
      // 接近地面时减速并停落；若被风吹出圆形地面，则在落地前结束，避免卡片悬空
      const gy = groundHeightAt(p.pos.x, p.pos.z) + 0.02;
      if (p.pos.y <= gy + 0.12 && !insideBaseCircle(p.pos.x, p.pos.z, 0.1)) {
        p.age = Math.max(p.age, p.life - 0.1);
        this.tmpS.setScalar(0);
        mesh.setMatrixAt(i, this.tmpM.makeScale(0, 0, 0));
        continue;
      }
      const falling = p.pos.y > gy;
      p.pos.y += p.vel.y * dt + (kind === 'petal' ? Math.sin(p.age * 3.2 + p.phase) * 0.12 * dt : 0);
      if (p.pos.y < gy) p.pos.y = gy;
      // 避免穿入建筑：如果风把它吹到屋顶或室内，让它在近地前结束
      if (!falling && p.age < p.life - 0.6) p.age = p.life - 0.6;
      p.rot.x += p.spin.x * dt * (falling ? 1 : 0.1);
      p.rot.y += p.spin.y * dt * (falling ? 1 : 0.1);
      p.rot.z += p.spin.z * dt * (falling ? 1 : 0.1);
      this.tmpQ.setFromEuler(p.rot);
      this.tmpS.setScalar(p.scale * Math.min(1, (p.life - p.age) / 0.7));
      this.tmpM.compose(p.pos, this.tmpQ, this.tmpS);
      mesh.setMatrixAt(i, this.tmpM);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  setVisible(visible: boolean): void {
    this.group.visible = visible;
  }

  /** 调试/截图：清空正在飘落的花瓣与枫叶，不影响发射器与粒子池 */
  clearAirParticles(): void {
    for (let i = 0; i < this.petalPool.length; i++) this.killParticle(this.petalPool[i], this.petals, i);
    for (let i = 0; i < this.leafPool.length; i++) this.killParticle(this.leafPool[i], this.leaves, i);
    this.petalEmitAcc = 0;
    this.leafEmitAcc = 0;
  }

  /** 设置环境天气时钟（调试/截图用，用于跳到阵雨或雨歇阶段） */
  setWeatherTime(seconds: number): void {
    this.weatherTime = seconds;
  }

  dispose(): void {
    this.group.traverse((o) => {
      const m = o as Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as MeshStandardMaterial | MeshBasicMaterial | ShaderMaterial | SpriteMaterial | undefined;
      if (mat) mat.dispose();
    });
    for (const p of this.puddles) p.material.dispose();
    for (const r of this.ripples) r.material.dispose();
    for (const f of this.fireflies) f.material.dispose();
  }
}
