import {
  SEASONS,
  UI,
  type PlaybackMode,
  type QualityMode,
  type ResolvedQuality,
  type SeasonName,
  type SeasonWeights,
  type Speed,
} from '../config';
import { clamp, mod, smoothstep } from '../utils/math';

export interface StateSnapshot {
  seasonIndex: number;
  seasonName: SeasonName;
  seasonPhase: number;
  weights: SeasonWeights;
  timeMinutes: number;
  mode: PlaybackMode;
  playing: boolean;
  hasPlayed: boolean;
  speed: Speed;
  dayDuration: number;
  seasonDuration: number;
  quality: QualityMode;
  resolvedQuality: ResolvedQuality;
  ambient: boolean;
  uiHidden: boolean;
  collapsed: boolean;
  seasonAutoActive: boolean;
  inManualSeasonTransition: boolean;
}

function unit(i: number): SeasonWeights {
  const w: SeasonWeights = [0, 0, 0, 0];
  w[((i % 4) + 4) % 4] = 1;
  return w;
}

function lerpWeights(a: SeasonWeights, b: SeasonWeights, t: number): SeasonWeights {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
}

interface ManualTween {
  from: SeasonWeights;
  to: SeasonWeights;
  elapsed: number;
  duration: number;
}

/**
 * 唯一状态源：时间、季节、权重、播放模式、倍速、画质与界面开关。
 * 输入事件改变状态；update(dt) 按真实经过秒数推进时间与季节进度。
 */
export class StateController {
  seasonIndex: number = UI.initialSeason;
  seasonPhase: number = UI.initialSeason;
  weights: SeasonWeights = unit(UI.initialSeason);
  timeMinutes: number = UI.initialTimeMinutes;
  mode: PlaybackMode = UI.initialMode;
  playing: boolean = UI.initialPlaying;
  hasPlayed = false;
  speed: Speed = UI.initialSpeed;
  dayDuration: number = UI.initialDayDuration;
  seasonDuration: number = UI.initialSeasonDuration;
  quality: QualityMode = 'auto';
  resolvedQuality: ResolvedQuality = 'high';
  ambient = true;
  uiHidden = false;
  collapsed = false;
  private manualTween: ManualTween | null = null;
  private qualityDefaultSet = false;

  getSnapshot(): StateSnapshot {
    return {
      seasonIndex: this.seasonIndex,
      seasonName: SEASONS[this.seasonIndex],
      seasonPhase: this.seasonPhase,
      weights: [...this.weights] as SeasonWeights,
      timeMinutes: this.timeMinutes,
      mode: this.mode,
      playing: this.playing,
      hasPlayed: this.hasPlayed,
      speed: this.speed,
      dayDuration: this.dayDuration,
      seasonDuration: this.seasonDuration,
      quality: this.quality,
      resolvedQuality: this.resolvedQuality,
      ambient: this.ambient,
      uiHidden: this.uiHidden,
      collapsed: this.collapsed,
      seasonAutoActive: this.isSeasonAutoActive(),
      inManualSeasonTransition: this.manualTween !== null,
    };
  }

  isDayAutoActive(): boolean {
    return this.playing && (this.mode === 'day' || this.mode === 'both');
  }

  isSeasonAutoActive(): boolean {
    return this.playing && (this.mode === 'season' || this.mode === 'both');
  }

  private autoSeasonWeights(phase: number): SeasonWeights {
    const base = this.mode === 'both' ? this.dayDuration : this.seasonDuration;
    const transitionSec = this.mode === 'both' ? UI.combinedTransitionSeconds : UI.seasonCycleTransitionSeconds;
    // 时长极短时限制过渡最多占一季的 60%，仍保持连续
    const frac = Math.min(0.6, transitionSec / Math.max(0.001, base));
    const i = mod(Math.floor(phase), 4);
    const p = phase - Math.floor(phase);
    if (p < 1 - frac) return unit(i);
    const t = smoothstep(0, 1, (p - (1 - frac)) / frac);
    return lerpWeights(unit(i), unit((i + 1) % 4), t);
  }

  update(dt: number): void {
    if (!(dt > 0)) return;
    const autoSeason = this.isSeasonAutoActive();

    // 1) 播放推进：使用实际经过秒数 × 倍速
    if (this.playing) {
      const sdt = dt * this.speed;
      if (this.mode === 'day' || this.mode === 'both') {
        this.timeMinutes = mod(this.timeMinutes + (sdt * 1440) / this.dayDuration, 1440);
      }
      if (this.mode === 'season') {
        this.seasonPhase = mod(this.seasonPhase + sdt / this.seasonDuration, 4);
      } else if (this.mode === 'both') {
        this.seasonPhase = mod(this.seasonPhase + sdt / this.dayDuration, 4);
      }
    }
    if (autoSeason) {
      this.seasonIndex = mod(Math.floor(this.seasonPhase + 1e-7), 4);
    }

    // 2) 视觉权重
    if (this.manualTween) {
      this.manualTween.elapsed += dt;
      const t = clamp(this.manualTween.elapsed / this.manualTween.duration, 0, 1);
      this.weights = lerpWeights(this.manualTween.from, this.manualTween.to, smoothstep(0, 1, t));
      if (t >= 1) {
        this.weights = [...this.manualTween.to] as SeasonWeights;
        this.manualTween = null;
      }
      return;
    }
    if (autoSeason) {
      const desired = this.autoSeasonWeights(this.seasonPhase);
      // 指数平滑只用于衔接模式切换/重新播放，不改变自动过渡的整体节奏
      const alpha = 1 - Math.exp(-dt * 11);
      let diff = 0;
      const next: SeasonWeights = [0, 0, 0, 0];
      for (let i = 0; i < 4; i++) {
        next[i] = this.weights[i] + (desired[i] - this.weights[i]) * alpha;
        diff += Math.abs(desired[i] - this.weights[i]);
      }
      this.weights = diff < 0.0008 ? desired : next;
    }
    // autoSeason 关闭且没有手动过渡时：权重冻结（暂停时冻结季节进度）
  }

  /** 选择季节：2 秒平滑过渡；只暂停季节播放，保留正在进行的昼夜播放 */
  setSeason(index: number, opts: { immediate?: boolean } = {}): void {
    const idx = mod(Math.round(index), 4);
    const target = unit(idx);
    if (this.playing) {
      if (this.mode === 'season') {
        // 只有季节在播放：暂停后没有其它维度在播放
        this.playing = false;
      } else if (this.mode === 'both') {
        // 手动改季节只暂停季节播放，昼夜继续
        this.mode = 'day';
      }
      // mode === 'day' 时季节本就没有自动播放，昼夜继续
    }
    this.seasonIndex = idx;
    this.seasonPhase = idx;
    if (opts.immediate) {
      this.manualTween = null;
      this.weights = target;
      return;
    }
    this.manualTween = {
      from: [...this.weights] as SeasonWeights,
      to: target,
      elapsed: 0,
      duration: UI.seasonTransitionSeconds,
    };
  }

  /** 手动修改时间：只暂停昼夜播放；快速连续拖动不会闪烁 */
  setTimeMinutes(minutes: number): void {
    this.timeMinutes = clamp(minutes, 0, 1439.999);
    if (!this.playing) return;
    if (this.mode === 'both') {
      this.mode = 'season';
    } else if (this.mode === 'day') {
      this.playing = false;
    }
    // mode === 'season'：时间本来就不参与循环，季节继续播放
  }

  setMode(mode: PlaybackMode): void {
    this.mode = mode;
    if (!this.playing) this.playing = true;
    this.hasPlayed = true;
  }

  togglePlay(): void {
    if (this.playing) {
      this.playing = false;
    } else {
      this.playing = true;
      this.hasPlayed = true;
    }
  }

  play(): void {
    if (!this.playing) {
      this.playing = true;
      this.hasPlayed = true;
    }
  }

  pause(): void {
    this.playing = false;
  }

  setSpeed(speed: Speed): void {
    this.speed = speed;
  }

  setDayDuration(seconds: number): void {
    this.dayDuration = clamp(seconds, UI.dayDurationRange[0], UI.dayDurationRange[1]);
  }

  setSeasonDuration(seconds: number): void {
    this.seasonDuration = clamp(seconds, UI.seasonDurationRange[0], UI.seasonDurationRange[1]);
  }

  setQuality(quality: QualityMode): void {
    this.quality = quality;
  }

  setResolvedQuality(q: ResolvedQuality): void {
    this.resolvedQuality = q;
    this.qualityDefaultSet = true;
  }

  consumeQualityDefaultSet(): boolean {
    const v = this.qualityDefaultSet;
    this.qualityDefaultSet = false;
    return v;
  }

  setAmbient(on: boolean): void {
    this.ambient = on;
  }

  setUiHidden(hidden: boolean): void {
    this.uiHidden = hidden;
  }

  setCollapsed(collapsed: boolean): void {
    this.collapsed = collapsed;
  }

  /** 直接落到某个季节与时刻（仅用于截图/调试），不伪造渲染 */
  snapScene(seasonIndex: number, minutes: number): void {
    const idx = mod(Math.round(seasonIndex), 4);
    this.playing = false;
    this.manualTween = null;
    this.seasonIndex = idx;
    this.seasonPhase = idx;
    this.weights = unit(idx);
    this.timeMinutes = clamp(minutes, 0, 1439.999);
  }

  /** 将当前时间/季节/进度继续播放测试用：推进任意秒数 */
  simulate(seconds: number): void {
    let remaining = seconds;
    while (remaining > 1e-6) {
      const step = Math.min(remaining, 0.25);
      this.update(step);
      remaining -= step;
    }
  }
}
