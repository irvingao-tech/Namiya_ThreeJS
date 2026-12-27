import { Color, Vector3 } from 'three';
import { DAY_KEYFRAMES, type DayKeyframe } from '../config';
import { mod, smoothstep } from '../utils/math';

export interface DaySample {
  minutes: number;
  keyDir: Vector3;
  keyColor: Color;
  keyIntensity: number;
  hemiSky: Color;
  hemiGround: Color;
  hemiIntensity: number;
  exposure: number;
  envIntensity: number;
  night: number;
  lights: DayKeyframe['lights'];
}

const TMP_COLOR = new Color();

function lerpKey(a: DayKeyframe, b: DayKeyframe, t: number): DaySample {
  const keyDir = new Vector3(a.keyDir[0], a.keyDir[1], a.keyDir[2]).lerp(new Vector3(b.keyDir[0], b.keyDir[1], b.keyDir[2]), t).normalize();
  const keyColor = new Color(a.keyColor).lerp(TMP_COLOR.set(b.keyColor), t);
  const hemiSky = new Color(a.hemiSky).lerp(TMP_COLOR.set(b.hemiSky), t);
  const hemiGround = new Color(a.hemiGround).lerp(TMP_COLOR.set(b.hemiGround), t);
  return {
    minutes: a.t + (b.t - a.t) * t,
    keyDir,
    keyColor,
    keyIntensity: a.keyIntensity + (b.keyIntensity - a.keyIntensity) * t,
    hemiSky,
    hemiGround,
    hemiIntensity: a.hemiIntensity + (b.hemiIntensity - a.hemiIntensity) * t,
    exposure: a.exposure + (b.exposure - a.exposure) * t,
    envIntensity: a.envIntensity + (b.envIntensity - a.envIntensity) * t,
    night: a.night + (b.night - a.night) * t,
    lights: {
      interior: a.lights.interior + (b.lights.interior - a.lights.interior) * t,
      showcase: a.lights.showcase + (b.lights.showcase - a.lights.showcase) * t,
      upstairs: a.lights.upstairs + (b.lights.upstairs - a.lights.upstairs) * t,
      streetLamp: a.lights.streetLamp + (b.lights.streetLamp - a.lights.streetLamp) * t,
    },
  };
}

/**
 * 按分钟采样 24 小时光照。控制点之间使用 smoothstep 平滑过渡，
 * 最后一帧与第一帧通过循环连接，跨午夜连续。
 */
export function sampleDayCycle(minutes: number): DaySample {
  const m = mod(minutes, 1440);
  const kfs = DAY_KEYFRAMES;
  for (let i = 0; i < kfs.length - 1; i++) {
    const a = kfs[i];
    const b = kfs[i + 1];
    if (m >= a.t && m <= b.t) {
      const raw = b.t === a.t ? 0 : (m - a.t) / (b.t - a.t);
      return lerpKey(a, b, smoothstep(0, 1, raw));
    }
  }
  return lerpKey(kfs[kfs.length - 1], kfs[0], 0);
}

/** 仅采样主方向与强度（用于测试曲线连续性） */
export function lightPolar(minutes: number): { elevationDeg: number; intensity: number; night: number } {
  const s = sampleDayCycle(minutes);
  const d = s.keyDir;
  return { elevationDeg: (Math.asin(Math.max(-1, Math.min(1, d.y))) * 180) / Math.PI, intensity: s.keyIntensity, night: s.night };
}
