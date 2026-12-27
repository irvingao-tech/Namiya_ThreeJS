const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { BASE_URL, ROOT, ensureServer, launchBrowser, attachDiagnostics, waitReady, sleep } = require('./lib.cjs');

const results = { passed: [], failed: [], diagnostics: [], performance: null, startedAt: new Date().toISOString() };

async function step(name, fn) {
  try {
    const detail = await fn();
    results.passed.push({ name, detail: detail ?? null });
    console.log(`✔ ${name}${detail !== undefined ? ` — ${typeof detail === 'string' ? detail : JSON.stringify(detail)}` : ''}`);
    return true;
  } catch (err) {
    results.failed.push({ name, error: String(err && err.stack ? err.stack : err) });
    console.error(`✘ ${name} — ${err.message}`);
    return false;
  }
}

function approx(actual, expected, tol, label) {
  assert.ok(Math.abs(actual - expected) <= tol, `${label}: 实际 ${actual}，期望 ${expected} ± ${tol}`);
}

async function state(page) {
  return page.evaluate(() => window.__NAMIYA__.debug.getState());
}
async function stats(page) {
  return page.evaluate(() => window.__NAMIYA__.debug.getStats());
}
async function callApi(page, method, ...args) {
  return page.evaluate(({ method, args }) => {
    const api = window.__NAMIYA__.debug;
    return api[method](...args);
  }, { method, args });
}
async function setSlider(page, value) {
  await page.locator('#time-slider').evaluate((el, v) => {
    el.value = String(v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await sleep(60);
}
async function clickAction(page, action) {
  await page.locator(`[data-action="${action}"]`).click();
  await sleep(60);
}
async function reloadDefault(page) {
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await waitReady(page);
}
async function ensureMoreOpen(page) {
  const btn = page.locator('[data-action="toggle-more"]');
  if ((await btn.getAttribute('aria-expanded')) !== 'true') {
    await btn.click();
    await sleep(80);
  }
}
async function dragCanvas(page, dx, dy, steps = 12) {
  const box = await page.locator('#scene').boundingBox();
  const sx = box.x + box.width * 0.5;
  const sy = box.y + box.height * 0.38;
  await page.mouse.move(sx, sy);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    await page.mouse.move(sx + (dx * i) / steps, sy + (dy * i) / steps);
    await sleep(12);
  }
  await page.mouse.up();
  await sleep(500);
}

async function main() {
  const server = await ensureServer();
  const browser = await launchBrowser();
  const context = await browser.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const diag = attachDiagnostics(page);
  let diagForMain = diag;

  // =====================================================================
  // 1. 首屏、默认状态、字体与控制栏存在性
  // =====================================================================
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await waitReady(page);

  await step('首屏加载：无控制台错误/警告、无失败请求', async () => {
    assert.deepStrictEqual(diag.pageErrors, []);
    assert.deepStrictEqual(diag.consoleErrors, []);
    assert.deepStrictEqual(diag.failedRequests, []);
    assert.deepStrictEqual(diag.badResponses, []);
    assert.deepStrictEqual(diag.consoleWarnings, []);
    return `${diag.requests} 个请求全部成功`;
  });

  await step('初始状态为春季 10:00、暂停、联合播放模式、1×', async () => {
    const s = await state(page);
    assert.strictEqual(s.seasonName, 'spring');
    assert.strictEqual(s.displayTime, '10:00');
    assert.strictEqual(s.playing, false);
    assert.strictEqual(s.mode, 'both');
    assert.strictEqual(s.speed, 1);
    assert.strictEqual(s.dayDuration, 60);
    assert.strictEqual(s.seasonDuration, 15);
    assert.deepStrictEqual(s.weights.map((x) => Math.round(x * 1000) / 1000), [1, 0, 0, 0]);
    assert.strictEqual(s.seasonIndex, 0);
    return `${s.seasonName} ${s.displayTime} ${s.mode} playing=${s.playing}`;
  });

  await step('日文字体加载成功且招牌所需字符可渲染', async () => {
    const s = await state(page);
    assert.strictEqual(s.fonts.loaded, true);
    assert.strictEqual(s.fonts.black, true);
    const check = await page.evaluate(() => document.fonts.check('900 64px "NamiyaJP"', 'ナミヤ雑貨店 浪 日用品 贈答品 文房具 荒物'));
    assert.strictEqual(check, true);
    return s.fonts.signSample;
  });

  await step('默认透视机位：右前 30°、俯视 22°、FOV 36°、相对缩放 1', async () => {
    const cam = (await state(page)).camera;
    approx(cam.azimuthDeg, 30, 0.05, 'azimuth');
    approx(cam.elevationDeg, 22, 0.05, 'elevation');
    approx(cam.zoom, 1, 0.001, '相对缩放');
    assert.strictEqual(cam.viewMode, 'default');
    assert.strictEqual(cam.projection, 'perspective', '必须使用透视投影');
    approx(cam.fov, 36, 0.01, '默认垂直视场角');
    const aspect = await page.evaluate(() => innerWidth / innerHeight);
    approx(cam.aspect, aspect, 0.01, '透视相机宽高比应匹配窗口');
    assert.ok(cam.distance > 10 && cam.distance < 80, `默认取景距离应在合理范围: ${cam.distance}`);
    assert.ok(cam.safeBottom > 60, '控制栏安全区应当留出');
    return cam;
  });

  await step('圆形街区底座：圆柱切片、所有地面分区裁切在圆内、矩形雪面被圆形遮罩', async () => {
    const info = await page.evaluate(() => {
      const { scene } = window.__NAMIYA_INTERNALS__;
      scene.updateMatrixWorld(true);
      const names = ['base-slab', 'asphalt-road', 'sidewalk-front', 'curb', 'alley-right', 'left-path', 'garden-soil', 'backyard'];
      const groundNames = names.filter((n) => n !== 'base-slab');
      const found = {};
      let groundMaxR = 0;
      let groundCount = 0;
      let snowMasked = 0;
      let snowOverlayCount = 0;
      for (const name of groundNames) {
        const mesh = scene.getObjectByName(name);
        found[name] = !!mesh;
        if (!mesh || !mesh.geometry) continue;
        const pos = mesh.geometry.getAttribute('position');
        const m = mesh.matrixWorld.elements;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          const wx = m[0] * x + m[4] * y + m[8] * z + m[12];
          const wz = m[2] * x + m[6] * y + m[10] * z + m[14];
          groundMaxR = Math.max(groundMaxR, Math.hypot(wx, wz - 0.2));
          groundCount++;
        }
      }
      const base = scene.getObjectByName('base-slab');
      found['base-slab'] = !!base;
      let diameterX = 0, diameterZ = 0, baseType = '';
      if (base && base.geometry) {
        baseType = base.geometry.type;
        const pos = base.geometry.getAttribute('position');
        const m = base.matrixWorld.elements;
        let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          const wx = m[0] * x + m[4] * y + m[8] * z + m[12];
          const wz = m[2] * x + m[6] * y + m[10] * z + m[14];
          minX = Math.min(minX, wx); maxX = Math.max(maxX, wx);
          minZ = Math.min(minZ, wz); maxZ = Math.max(maxZ, wz);
        }
        diameterX = maxX - minX;
        diameterZ = maxZ - minZ;
      }
      scene.traverse((o) => {
        if (!o.isMesh) return;
        if (/^snow-(sidewalk|road|alley|left-path|backyard|garden)$/.test(o.name)) {
          snowOverlayCount++;
          if (o.userData.noCameraFit === true) snowMasked++;
        }
      });
      return { found, groundMaxR, groundCount, snowMasked, snowOverlayCount, baseType, diameterX, diameterZ };
    });
    for (const [name, ok] of Object.entries(info.found)) assert.strictEqual(ok, true, `缺少地面网格 ${name}`);
    assert.strictEqual(info.baseType, 'CylinderGeometry', '底座本体应为圆柱切片');
    approx(info.diameterX, 13.2, 0.12, '圆形底座 X 直径');
    approx(info.diameterZ, 13.2, 0.12, '圆形底座 Z 直径');
    assert.ok(info.groundMaxR <= 6.555, `所有地面顶点应位于圆形裁切范围内: maxR=${info.groundMaxR}`);
    assert.ok(info.groundCount > 500, '地面分区应包含足够顶点');
    assert.ok(info.snowOverlayCount >= 6 && info.snowMasked === info.snowOverlayCount, '矩形雪面应全部带圆形裁切遮罩');
    return info;
  });

  await step('控制栏初始文案与控制项齐全', async () => {
    assert.strictEqual(await page.locator('.play-label').textContent(), '播放');
    assert.match(await page.locator('[data-testid="mode-status"]').textContent(), /联合播放 · 已暂停/);
    assert.strictEqual(await page.locator('#season-buttons button').count(), 4);
    assert.strictEqual(await page.locator('#mode-buttons button').count(), 3);
    assert.strictEqual(await page.locator('#speed-buttons button').count(), 4);
    assert.strictEqual(await page.locator('#preset-buttons button').count(), 4);
    const slider = page.locator('#time-slider');
    assert.strictEqual(await slider.getAttribute('min'), '0');
    assert.strictEqual(await slider.getAttribute('max'), '1439');
    assert.strictEqual(await slider.getAttribute('step'), '1');
    assert.strictEqual(await page.locator('#season-buttons button.is-active').textContent(), '春');
    assert.strictEqual(await page.locator('#mode-buttons button.is-active').textContent(), '联合播放');
    assert.strictEqual(await page.locator('#speed-buttons button.is-active').textContent(), '1×');
    assert.strictEqual(await page.locator('#ui-restore').isVisible(), false);
    return '季节 4 / 模式 3 / 倍速 4 / 快捷 4';
  });

  // =====================================================================
  // 2. 播放、暂停、继续与倍速（按真实经过时间）
  // =====================================================================
  await step('播放/暂停/继续：联合播放按实际秒数推进，暂停冻结并保留环境微动画', async () => {
    await page.locator('#speed-buttons button[data-speed="4"]').click();
    await sleep(80);
    await page.locator('.play-btn').click();
    await sleep(100);
    const s0 = await state(page);
    assert.strictEqual(s0.playing, true);
    assert.strictEqual(s0.mode, 'both');
    assert.strictEqual(s0.speed, 4);
    assert.strictEqual(await page.locator('.play-label').textContent(), '暂停');
    assert.match(await page.locator('[data-testid="mode-status"]').textContent(), /联合播放 · 播放中/);
    const wall0 = Date.now();
    await sleep(1300);
    const wall1 = Date.now();
    const s1 = await state(page);
    const elapsed = (wall1 - wall0 - 100) / 1000;
    const expectedTime = (s1.timeMinutes - s0.timeMinutes + 1440) % 1440;
    approx(expectedTime, (elapsed * 4 * 1440) / 60, 16, '联合播放时间推进(分钟)');
    const expectedPhase = (elapsed * 4) / 60;
    approx((s1.seasonPhase - s0.seasonPhase + 4) % 4, expectedPhase, 0.035, '联合播放季节进度');
    // 暂停：时间与季节进度冻结，环境天气时间仍前进
    await page.locator('.play-btn').click();
    await sleep(120);
    const p0 = await state(page);
    assert.strictEqual(p0.playing, false);
    assert.strictEqual(await page.locator('.play-label').textContent(), '继续');
    assert.match(await page.locator('[data-testid="mode-status"]').textContent(), /联合播放 · 已暂停/);
    await sleep(500);
    const p1 = await state(page);
    assert.strictEqual(p1.timeMinutes, p0.timeMinutes);
    assert.strictEqual(p1.seasonPhase, p0.seasonPhase);
    assert.ok(p1.weather.time > p0.weather.time + 0.25, '环境微动画（天气时钟）在暂停时应继续');
    // 继续：从当前时间与进度继续，不回到 10:00 或春季起点
    await page.locator('.play-btn').click();
    await sleep(450);
    const p2 = await state(page);
    assert.strictEqual(p2.playing, true);
    assert.notStrictEqual(p2.timeMinutes, 600, '继续播放不应重置回 10:00');
    assert.ok(p2.seasonPhase > p1.seasonPhase, '继续播放应从已有进度向前');
    await page.locator('.play-btn').click();
    await sleep(80);
    return { expectedTime, actualTime: expectedTime, elapsed };
  });

  await step('倍速 0.5×/2×/4× 可切换且 4× 约为 1× 的四倍进度', async () => {
    await reloadDefault(page);
    // 1× 测量
    await page.locator('#mode-buttons button[data-mode="day"]').click();
    await sleep(80);
    const a0 = await state(page);
    await sleep(800);
    const a1 = await state(page);
    const d1 = (a1.timeMinutes - a0.timeMinutes + 1440) % 1440;
    await page.locator('#speed-buttons button[data-speed="4"]').click();
    await sleep(80);
    const b0 = await state(page);
    await sleep(800);
    const b1 = await state(page);
    const d4 = (b1.timeMinutes - b0.timeMinutes + 1440) % 1440;
    approx(d4 / d1, 4, 0.65, '4×/1× 进度比');
    for (const sp of ['0.5', '1', '2', '4']) {
      await page.locator(`#speed-buttons button[data-speed="${sp}"]`).click();
      await sleep(50);
      assert.strictEqual((await state(page)).speed, Number(sp));
      assert.strictEqual(await page.locator('#speed-buttons button.is-active').textContent(), sp === '0.5' ? '0.5×' : `${sp}×`);
    }
    return { oneX: d1, fourX: d4, ratio: d4 / d1 };
  });

  // =====================================================================
  // 3. 手动改时间 / 季节与模式联动
  // =====================================================================
  await step('联合播放中手动改时间：只暂停昼夜，模式变为四季循环，季节继续推进', async () => {
    await reloadDefault(page);
    await page.locator('#mode-buttons button[data-mode="both"]').click();
    await sleep(120);
    const before = await state(page);
    assert.strictEqual(before.playing, true);
    await setSlider(page, 840);
    const after = await state(page);
    assert.strictEqual(after.mode, 'season');
    assert.strictEqual(after.playing, true);
    assert.strictEqual(after.displayTime, '14:00');
    assert.strictEqual(await page.locator('#mode-buttons button.is-active').textContent(), '四季循环');
    assert.match(await page.locator('[data-testid="mode-status"]').textContent(), /四季循环 · 播放中/);
    await sleep(900);
    const later = await state(page);
    assert.strictEqual(later.timeMinutes, 840, '昼夜播放已暂停，时间应保持不变');
    assert.ok(later.seasonPhase > after.seasonPhase, '季节循环应继续推进');
    await page.locator('.play-btn').click();
    await sleep(60);
    return { mode: after.mode, time: after.displayTime, seasonAdvance: later.seasonPhase - after.seasonPhase };
  });

  await step('联合播放中手动选季节：只暂停季节，模式变为昼夜循环，2 秒平滑过渡', async () => {
    await page.locator('#mode-buttons button[data-mode="both"]').click();
    await sleep(100);
    const t0 = await state(page);
    await page.locator('#season-buttons button[data-season="autumn"]').click();
    await sleep(100);
    const s1 = await state(page);
    assert.strictEqual(s1.mode, 'day');
    assert.strictEqual(s1.playing, true);
    assert.strictEqual(s1.seasonIndex, 2);
    assert.strictEqual(s1.seasonName, 'autumn');
    assert.strictEqual(s1.weights[2] < 0.99, true, '100ms 时应仍处于过渡中');
    assert.strictEqual(await page.locator('#mode-buttons button.is-active').textContent(), '昼夜循环');
    assert.match(await page.locator('[data-testid="mode-status"]').textContent(), /昼夜循环 · 播放中/);
    await sleep(600);
    const s2 = await state(page);
    assert.ok(((s2.timeMinutes - t0.timeMinutes + 1440) % 1440) > 15, '昼夜播放应继续推进');
    await sleep(1900);
    const s3 = await state(page);
    approx(s3.weights[2], 1, 0.002, '秋季权重');
    assert.ok(s3.weights[0] < 0.002 && s3.weights[1] < 0.002 && s3.weights[3] < 0.002);
    return { mode: s1.mode, timeAdvanced: (s2.timeMinutes - t0.timeMinutes + 1440) % 1440 };
  });

  await step('昼夜循环中手动改时间：暂停播放；手动改季节：只换季，昼夜继续', async () => {
    assert.strictEqual((await state(page)).mode, 'day');
    assert.strictEqual((await state(page)).playing, true);
    await setSlider(page, 600);
    const p = await state(page);
    assert.strictEqual(p.playing, false);
    assert.strictEqual(p.mode, 'day');
    assert.strictEqual(p.displayTime, '10:00');
    assert.strictEqual(await page.locator('.play-label').textContent(), '继续');
    await page.locator('.play-btn').click();
    await sleep(100);
    assert.strictEqual((await state(page)).playing, true);
    const before = await state(page);
    await page.locator('#season-buttons button[data-season="summer"]').click();
    await sleep(520);
    const after = await state(page);
    assert.strictEqual(after.mode, 'day');
    assert.strictEqual(after.playing, true, '昼夜模式中手动换季不应暂停昼夜');
    assert.strictEqual(after.seasonIndex, 1);
    assert.ok(((after.timeMinutes - before.timeMinutes + 1440) % 1440) > 5, '时间应继续推进');
    await page.locator('.play-btn').click();
    await sleep(60);
    return { mode: after.mode, playing: after.playing };
  });

  await step('四季循环中手动选季节：暂停播放；手动改时间：季节继续循环', async () => {
    await page.locator('#mode-buttons button[data-mode="season"]').click();
    await sleep(100);
    assert.strictEqual((await state(page)).mode, 'season');
    await sleep(250);
    await page.locator('#season-buttons button[data-season="winter"]').click();
    await sleep(100);
    const p = await state(page);
    assert.strictEqual(p.playing, false);
    assert.strictEqual(p.mode, 'season');
    assert.strictEqual(p.seasonIndex, 3);
    assert.strictEqual(p.weights[3] < 0.99, true);
    await sleep(2100);
    approx((await state(page)).weights[3], 1, 0.002, '冬季权重');
    await page.locator('.play-btn').click();
    await sleep(150);
    await setSlider(page, 1110);
    const s1 = await state(page);
    assert.strictEqual(s1.mode, 'season');
    assert.strictEqual(s1.playing, true, '四季循环中改时间不应暂停季节');
    assert.strictEqual(s1.displayTime, '18:30');
    await sleep(650);
    const s2 = await state(page);
    assert.ok(s2.seasonPhase > s1.seasonPhase, '季节循环应继续');
    assert.strictEqual(s2.timeMinutes, 1110);
    await page.locator('.play-btn').click();
    await sleep(60);
    return { mode: s1.mode, time: s1.displayTime };
  });

  await step('快速连续点击四季：权重始终归一、无 NaN、最终稳定到目标季节', async () => {
    await reloadDefault(page);
    for (const season of ['summer', 'autumn', 'winter', 'spring', 'summer']) {
      await page.locator(`#season-buttons button[data-season="${season}"]`).click();
      await sleep(35);
      const s = await state(page);
      const sum = s.weights.reduce((a, b) => a + b, 0);
      approx(sum, 1, 0.002, '权重和');
      assert.ok(s.weights.every((x) => Number.isFinite(x) && x >= -1e-6 && x <= 1 + 1e-6), '权重应为有限且非负');
    }
    await sleep(2300);
    const end = await state(page);
    assert.strictEqual(end.seasonName, 'summer');
    approx(end.weights[1], 1, 0.002, '最终夏季权重');
    return end.weights;
  });

  await step('时间滑杆 00:00–23:59 与四个快捷时刻', async () => {
    await setSlider(page, 0);
    assert.strictEqual((await state(page)).displayTime, '00:00');
    await setSlider(page, 1439);
    assert.strictEqual((await state(page)).displayTime, '23:59');
    for (const [label, expect] of [['清晨', '06:00'], ['正午', '12:00'], ['黄昏', '18:30'], ['夜晚', '22:00']]) {
      await page.locator('#preset-buttons button', { hasText: label }).click();
      await sleep(60);
      const s = await state(page);
      assert.strictEqual(s.displayTime, expect);
      assert.strictEqual(await page.locator('[data-testid="time-readout"]').textContent(), expect);
      assert.strictEqual(await page.locator('#time-slider').inputValue(), String(parseInt(expect.slice(0, 2), 10) * 60 + parseInt(expect.slice(3), 10)));
    }
    return '00:00 / 23:59 / 06:00 / 12:00 / 18:30 / 22:00';
  });

  // =====================================================================
  // 4. 更多设置：时长、画质、环境动态
  // =====================================================================
  await step('调节每昼夜/每季时长、环境动态开关与画质', async () => {
    await reloadDefault(page);
    await ensureMoreOpen(page);
    const dayInput = page.locator('#day-duration');
    const seasonInput = page.locator('#season-duration');
    await dayInput.fill('8');
    await dayInput.press('Enter');
    await dayInput.blur();
    await sleep(80);
    assert.strictEqual((await state(page)).dayDuration, 8);
    await seasonInput.fill('5');
    await seasonInput.press('Enter');
    await seasonInput.blur();
    await sleep(80);
    assert.strictEqual((await state(page)).seasonDuration, 5);
    // 超界输入会被夹取
    await dayInput.fill('1');
    await dayInput.blur();
    await sleep(80);
    assert.strictEqual((await state(page)).dayDuration, 6);
    await dayInput.fill('60');
    await dayInput.blur();
    await seasonInput.fill('15');
    await seasonInput.blur();
    await sleep(100);
    // 环境动态
    const ambient = page.locator('#ambient-toggle');
    await ambient.uncheck();
    await sleep(120);
    assert.strictEqual((await state(page)).ambient, false);
    const w0 = (await state(page)).weather.time;
    await sleep(450);
    const w1 = (await state(page)).weather.time;
    approx(w1, w0, 0.03, '关闭环境动态后天气时钟应冻结');
    await ambient.check();
    await sleep(450);
    assert.ok((await state(page)).weather.time > w1 + 0.2, '重新开启后天气时钟恢复');
    // 画质
    const qs = page.locator('#quality-select');
    await qs.selectOption('low');
    await sleep(350);
    let s = await state(page);
    assert.strictEqual(s.quality, 'low');
    assert.strictEqual(s.resolvedQuality, 'low');
    let st = await stats(page);
    assert.strictEqual(st.pixelRatio, 1);
    await qs.selectOption('high');
    await sleep(350);
    s = await state(page);
    assert.strictEqual(s.resolvedQuality, 'high');
    st = await stats(page);
    assert.ok(st.pixelRatio >= 1);
    assert.strictEqual(st.quality, 'high');
    await qs.selectOption('auto');
    await sleep(250);
    return { dayDuration: 60, seasonDuration: 15, resolved: (await state(page)).resolvedQuality };
  });

  // =====================================================================
  // 5. 24 小时光照曲线
  // =====================================================================
  await step('24 小时光照曲线：控制点、依次亮灯、夜间由冷蓝月光主导且跨午夜连续', async () => {
    const pts = await page.evaluate(() => {
      const api = window.__NAMIYA__.debug;
      const out = {};
      for (const m of [0, 120, 270, 330, 360, 390, 480, 720, 990, 1050, 1080, 1100, 1110, 1170, 1320, 1439, 1440]) out[m] = api.sampleDay(m);
      const seq = [];
      for (let m = 0; m <= 1440; m += 5) seq.push(api.sampleDay(m));
      return { out, seq };
    });
    const o = pts.out;
    // 05:30 蓝灰晨光、路灯减弱
    assert.ok(o[330].keyIntensity < 1.4 && o[330].keyIntensity > 0.5);
    assert.ok(o[330].lights.streetLamp > 0.08 && o[330].lights.streetLamp < 0.45, '05:30 路灯应逐渐熄灭');
    assert.ok(o[330].night > 0.4 && o[330].night < 0.85);
    // 06:00 起直到 18:00，路灯必须完全熄灭；06:30 起室外已是白天
    assert.strictEqual(o[360].lights.streetLamp, 0, '06:00 起路灯应完全熄灭');
    for (const m of [360, 390, 480, 720, 990, 1050, 1080]) {
      assert.strictEqual(o[m].lights.streetLamp, 0, `${m} 分钟白天路灯必须为 0`);
    }
    // 08:00 低角度暖阳，12:00 高角度中性日光，16:30 低角度斜阳
    assert.ok(o[480].keyElevationDeg > 10 && o[480].keyElevationDeg < 40, '08:00 太阳应低角度');
    assert.ok(o[480].lights.streetLamp === 0 && o[480].lights.interior < 0.1);
    assert.ok(o[720].keyElevationDeg > 60, '12:00 太阳应接近头顶');
    assert.ok(o[990].keyElevationDeg < 40 && o[990].keyElevationDeg > 5, '16:30 太阳应低角度');
    assert.ok(o[990].keyIntensity > 2);
    // 18:30 蓝调黄昏与依次亮起
    assert.ok(o[1110].night > 0.85 && o[1110].lights.interior === 1 && o[1110].lights.showcase === 1 && o[1110].lights.upstairs === 1 && o[1110].lights.streetLamp === 1);
    assert.ok(o[1080].lights.interior > o[1080].lights.showcase && o[1080].lights.showcase > o[1080].lights.upstairs && o[1080].lights.streetLamp === 0, '18:00 室内/橱窗/楼上应依次亮起');
    assert.ok(o[1100].lights.streetLamp > 0.3 && o[1100].lights.streetLamp < 1, '18:20 路灯随后亮起');
    // 22:00 至 04:30 冷蓝月光下暖光持续
    for (const m of [1320, 0, 270, 120]) {
      assert.ok(o[m].night === 1, `${m} 应为夜晚`);
      assert.ok(o[m].lights.interior >= 0.85, '室内暖光应持续点亮');
      assert.ok(o[m].lights.streetLamp >= 0.9, '路灯应持续点亮');
      assert.ok(o[m].lights.showcase >= 0.85 && o[m].lights.upstairs >= 0.8, '橱窗与楼上暖光应持续点亮');
      const r = parseInt(o[m].keyColor.slice(1, 3), 16);
      const b = parseInt(o[m].keyColor.slice(5, 7), 16);
      assert.ok(b > r + 20, '夜间主光应为冷蓝月光');
      assert.ok(o[m].keyIntensity > 1.8, '夜间月光应能读出屋顶与木墙');
      assert.ok(o[m].keyElevationDeg > 20, '月光应从高处照下');
    }
    // 跨午夜与整条曲线的连续性：每 5 分钟采样最大相邻突变
    let maxJumpKey = 0, maxJumpNight = 0, maxJumpLight = 0;
    for (let i = 1; i < pts.seq.length; i++) {
      const a = pts.seq[i - 1], b = pts.seq[i];
      for (const k of ['keyIntensity', 'night', 'hemiIntensity', 'exposure']) {
        assert.ok(Number.isFinite(b[k]), `${k} 应有限`);
      }
      maxJumpKey = Math.max(maxJumpKey, Math.abs(b.keyIntensity - a.keyIntensity));
      maxJumpNight = Math.max(maxJumpNight, Math.abs(b.night - a.night));
      for (const k of ['interior', 'showcase', 'upstairs', 'streetLamp']) {
        assert.ok(Number.isFinite(b.lights[k]) && b.lights[k] >= 0 && b.lights[k] <= 1.0001);
        maxJumpLight = Math.max(maxJumpLight, Math.abs(b.lights[k] - a.lights[k]));
      }
    }
    assert.ok(maxJumpKey < 0.35, `光照曲线相邻 5 分钟跳变过大: ${maxJumpKey}`);
    assert.ok(maxJumpNight < 0.12, `昼夜系数跳变过大: ${maxJumpNight}`);
    assert.ok(maxJumpLight < 0.3, `灯光系数跳变过大: ${maxJumpLight}`);
    assert.ok(Math.abs(o[0].keyIntensity - o[1440].keyIntensity) < 1e-6, '00:00 与 24:00 应一致');
    return { maxJumpKey: maxJumpKey.toFixed(4), maxJumpNight: maxJumpNight.toFixed(4), maxJumpLight: maxJumpLight.toFixed(4) };
  });

  await step('白天路灯真正熄灭：灯泡自发光/路灯聚光/暖色辉光/地面光斑全为 0，夜间恢复', async () => {
    await reloadDefault(page);
    const readings = await page.evaluate(async () => {
      const api = window.__NAMIYA__.debug;
      const out = {};
      for (const t of ['06:00', '08:00', '12:00', '16:30', '18:00', '18:30', '22:00']) {
        api.setScene({ season: 'spring', time: t, mode: 'day', playing: false });
        api.applyNow();
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const { world } = window.__NAMIYA_INTERNALS__;
        out[t] = {
          emissive: world.mats.lampGlassMat.emissiveIntensity,
          spot: world.rig.street.intensity,
          glow: world.rig.glows.street[0].material.opacity,
          spills: world.rig.spills.street.map((m) => m.opacity),
          wetSpills: world.rig.spills.wetStreet.map((m) => m.opacity),
        };
      }
      return out;
    });
    for (const t of ['06:00', '08:00', '12:00', '16:30', '18:00']) {
      const r = readings[t];
      assert.strictEqual(r.emissive, 0, `${t} 灯泡不应自发光: ${r.emissive}`);
      assert.strictEqual(r.spot, 0, `${t} 路灯聚光应为 0: ${r.spot}`);
      assert.strictEqual(r.glow, 0, `${t} 路灯光晕应为 0: ${r.glow}`);
      assert.ok(r.spills.every((v) => v === 0), `${t} 路灯地面光斑应为 0`);
      assert.ok(r.wetSpills.every((v) => v === 0), `${t} 路灯湿地反射应为 0`);
    }
    assert.ok(readings['22:00'].emissive > 1, '夜间灯泡应恢复自发光');
    assert.ok(readings['22:00'].spot > 0, '夜间路灯聚光应恢复');
    assert.ok(readings['22:00'].glow > 0, '夜间路灯辉光应恢复');
    return { dayEmission: readings['12:00'].emissive, nightEmission: readings['22:00'].emissive, nightSpot: readings['22:00'].spot };
  });

  // =====================================================================
  // 6. 昼夜循环、跨午夜、进度继续
  // =====================================================================
  await step('昼夜循环：固定季节，24 小时按实际时长推进并跨午夜回绕', async () => {
    await reloadDefault(page);
    await callApi(page, 'setDayDuration', 6); // 6 秒/24h
    await callApi(page, 'setSpeed', 4); // 4× → 1.5 秒/24h
    await callApi(page, 'setScene', { season: 'spring', time: '23:58', mode: 'day', playing: true });
    await sleep(650); // 约 1.7 个游戏小时? 240min/s*4? 实际 6s/24h ×1/4 = 960 min/s ×0.65 ≈ 624 min → 次日 10:22
    const s = await state(page);
    assert.strictEqual(s.mode, 'day');
    assert.strictEqual(s.playing, true);
    assert.strictEqual(s.seasonName, 'spring');
    assert.deepStrictEqual(s.weights.map((x) => Math.round(x * 1000) / 1000), [1, 0, 0, 0]);
    assert.ok(s.timeMinutes >= 0 && s.timeMinutes < 1440);
    // 23:58 出发，跨午夜后应当落在 00:00–23:59 的次日时段且正值上午
    assert.ok(s.timeMinutes > 60 && s.timeMinutes < 1000, `跨午夜后的时间异常: ${s.displayTime}`);
    await callApi(page, 'setPlaying', false);
    return `23:58 → ${s.displayTime}`;
  });

  await step('从当前时间、季节与进度继续播放：不强制跳回春季或午夜', async () => {
    await reloadDefault(page);
    await callApi(page, 'setDayDuration', 12);
    await callApi(page, 'setSeasonDuration', 5);
    await callApi(page, 'setScene', { season: 'autumn', time: '15:20', mode: 'both', playing: false });
    await page.locator('.play-btn').click();
    await sleep(700);
    await page.locator('.play-btn').click(); // 暂停后读取，避免读取与点击之间的时间差被误判
    await sleep(160);
    const a = await state(page);
    assert.strictEqual(a.playing, false);
    assert.strictEqual(a.seasonName, 'autumn');
    assert.ok(a.timeMinutes > 920, '不应跳回午夜');
    assert.ok(a.weights[2] > 0.95, '季节权重应仍为秋季');
    await sleep(550);
    const b = await state(page);
    assert.strictEqual(b.timeMinutes, a.timeMinutes);
    assert.strictEqual(b.seasonPhase, a.seasonPhase);
    await page.locator('.play-btn').click();
    await sleep(650);
    const c = await state(page);
    assert.ok(((c.timeMinutes - a.timeMinutes + 1440) % 1440) > 10, '应从当前时间继续');
    assert.ok(c.seasonPhase > a.seasonPhase, '应从当前季节进度继续');
    await page.locator('.play-btn').click();
    return { from: '秋 15:20', resumed: c.displayTime, phaseDelta: c.seasonPhase - a.seasonPhase };
  });

  // =====================================================================
  // 7. 四季循环（真实时间、两整年、平滑过渡、暂停冻结）
  // =====================================================================
  await step('四季循环：速度 4×、每季 5 秒，连续运行两个完整四季循环并采样过渡平滑性', async () => {
    await reloadDefault(page);
    await callApi(page, 'setScene', { season: 'spring', time: '12:00', mode: 'season', playing: false });
    await callApi(page, 'setSeasonDuration', 5);
    await callApi(page, 'setSpeed', 4);
    await page.locator('.play-btn').click();
    await sleep(120);
    const start = await state(page);
    const samples = [];
    const sampleEvery = 80;
    const totalMs = Math.round((2 * 4 * 5) / 4 * 1000) + 600; // 2 年 + 过渡余量
    const t0 = Date.now();
    while (Date.now() - t0 < totalMs) {
      const s = await state(page);
      samples.push({ t: Date.now() - t0, idx: s.seasonIndex, phase: s.seasonPhase, w: s.weights, time: s.timeMinutes, playing: s.playing, mode: s.mode });
      await sleep(sampleEvery);
    }
    const idxSeq = [];
    for (const sm of samples) {
      if (idxSeq.length === 0 || idxSeq[idxSeq.length - 1] !== sm.idx) idxSeq.push(sm.idx);
    }
    assert.deepStrictEqual(idxSeq.slice(0, 9), [0, 1, 2, 3, 0, 1, 2, 3, 0], `应经历两个完整四季循环，实际序列 ${idxSeq.join('→')}`);
    for (const sm of samples) {
      assert.strictEqual(sm.playing, true);
      assert.strictEqual(sm.time, 720, '四季循环应固定当前时间 12:00');
      const sum = sm.w.reduce((a, b) => a + b, 0);
      assert.ok(Math.abs(sum - 1) < 0.003, '权重归一');
      assert.ok(sm.w.every((x) => Number.isFinite(x) && x >= -1e-5 && x <= 1 + 1e-5));
    }
    const mixed = samples.filter((sm) => sm.w.filter((x) => x > 0.02).length >= 2);
    assert.ok(mixed.length > 10, '应采样到自动换季的平滑过渡');
    let maxStep = 0;
    for (let i = 1; i < samples.length; i++) {
      for (let k = 0; k < 4; k++) maxStep = Math.max(maxStep, Math.abs(samples[i].w[k] - samples[i - 1].w[k]));
    }
    assert.ok(maxStep < 0.38, `换季权重变化过陡（80ms 采样）: ${maxStep}`);
    const s = await state(page);
    assert.strictEqual(s.mode, 'season');
    assert.strictEqual(s.playing, true);
    await page.locator('.play-btn').click();
    return { idxSeq: idxSeq.slice(0, 9), samples: samples.length, mixedSamples: mixed.length, maxStep: Number(maxStep.toFixed(3)) };
  });

  await step('四季循环：暂停冻结季节进度，继续时从原进度恢复', async () => {
    await reloadDefault(page);
    await callApi(page, 'setScene', { season: 'spring', time: '09:00', mode: 'season', playing: false });
    await callApi(page, 'setSeasonDuration', 8);
    await callApi(page, 'setSpeed', 1);
    await page.locator('.play-btn').click();
    await sleep(900);
    await page.locator('.play-btn').click();
    await sleep(100);
    const p0 = await state(page);
    await sleep(600);
    const p1 = await state(page);
    assert.strictEqual(p1.seasonPhase, p0.seasonPhase, '暂停时季节进度应冻结');
    assert.strictEqual(p1.timeMinutes, p0.timeMinutes);
    await page.locator('.play-btn').click();
    await sleep(500);
    const p2 = await state(page);
    assert.ok(p2.seasonPhase > p1.seasonPhase + 0.02, '继续播放应从原进度向前');
    await page.locator('.play-btn').click();
    return { phaseAtPause: p0.seasonPhase, phaseAfterResume: p2.seasonPhase };
  });

  // =====================================================================
  // 8. 联合播放：短时长两整年、资源稳定性
  // =====================================================================
  await step('联合播放：每季一昼夜（短时长）连续两个完整四季循环，资源/对象数稳定', async () => {
    await reloadDefault(page);
    await callApi(page, 'setScene', { season: 'spring', time: '12:00', mode: 'both', playing: false });
    await callApi(page, 'setDayDuration', 8); // 每季 8 秒，1×；4× → 2 秒/季，8 秒/年
    await callApi(page, 'setSpeed', 4);
    await sleep(300);
    const before = await stats(page);
    const beforeState = await state(page);
    await page.locator('.play-btn').click();
    await sleep(120);
    const samples = [];
    const totalMs = 2 * 8 * 1000 + 700;
    const t0 = Date.now();
    let midStats = null;
    while (Date.now() - t0 < totalMs) {
      const s = await state(page);
      samples.push({ idx: s.seasonIndex, phase: s.seasonPhase, time: s.timeMinutes, w: s.weights, playing: s.playing, mode: s.mode });
      // 第一整年结束后先取一次资源快照：首次出现的季节资源（雪/雨/花/落叶）会在第一年惰性上传 GPU
      if (!midStats && Date.now() - t0 > totalMs / 2) midStats = await stats(page);
      await sleep(80);
    }
    const idxSeq = [];
    for (const sm of samples) if (!idxSeq.length || idxSeq[idxSeq.length - 1] !== sm.idx) idxSeq.push(sm.idx);
    assert.deepStrictEqual(idxSeq.slice(0, 9), [0, 1, 2, 3, 0, 1, 2, 3, 0], `联合播放两整年季节序列异常: ${idxSeq.join('→')}`);
    assert.ok(samples.every((sm) => sm.playing && sm.mode === 'both'));
    // 时间应至少跨越 8 个完整的昼夜回绕（两年 = 8 个季节 × 1 昼夜）
    let wraps = 0;
    for (let i = 1; i < samples.length; i++) {
      if (i > 0 && samples[i].time < samples[i - 1].time) wraps++;
    }
    assert.ok(wraps >= 7, `应跨越至少 7 次午夜回绕，实际 ${wraps}`);
    assert.ok(samples.some((sm) => sm.w.filter((x) => x > 0.02).length >= 2), '应捕捉到换季过渡');
    await page.locator('.play-btn').click();
    await sleep(250);
    const after = await stats(page);
    const afterState = await state(page);
    assert.strictEqual(after.objectCount, before.objectCount, '对象总数不应增长');
    assert.strictEqual(after.meshCount, before.meshCount, '网格总数不应增长');
    assert.strictEqual(after.sceneChildCount, before.sceneChildCount, '场景根节点数不应增长');
    assert.strictEqual(after.worldChildCount, before.worldChildCount, '世界子节点数不应增长');
    const mid = midStats || before;
    assert.ok(Math.abs(after.geometries - mid.geometries) <= 1, `第二年几何体数量应稳定: ${mid.geometries} → ${after.geometries}`);
    assert.ok(Math.abs(after.textures - mid.textures) <= 1, `第二年纹理数量应稳定: ${mid.textures} → ${after.textures}`);
    return {
      idxSeq: idxSeq.slice(0, 9),
      wraps,
      warmupGeometry: `${before.geometries} → ${mid.geometries}`,
      stableGeometry: `${mid.geometries} → ${after.geometries}`,
      stableTextures: `${mid.textures} → ${after.textures}`,
      objects: `${before.objectCount} → ${after.objectCount}`,
    };
  });

  // =====================================================================
  // 9. 页面切到后台暂停计时
  // =====================================================================
  await step('页面切到后台暂停计时，返回后从原进度继续（覆写 document.hidden 等价模拟）', async () => {
    await reloadDefault(page);
    await callApi(page, 'setScene', { season: 'spring', time: '10:00', mode: 'day', playing: false });
    await page.locator('.play-btn').click();
    await sleep(600);
    const beforeHide = await state(page);
    // Playwright 驱动的 Chrome 不会把其他标签页标记为 hidden，因此在页面内把 document.hidden 覆写为 true
    // 并派发 visibilitychange，等价触发应用监听的后台切换路径。
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await sleep(150); // 等当前一帧结算完毕后再取后台基线
    const hiddenStart = await state(page);
    await sleep(1500);
    const during = await state(page);
    assert.strictEqual(during.timeMinutes, hiddenStart.timeMinutes, '后台期间时间进度应冻结');
    assert.strictEqual(during.seasonPhase, hiddenStart.seasonPhase, '后台期间季节进度应冻结');
    const weatherDuring = during.weather.time;
    await sleep(350);
    assert.ok(Math.abs((await state(page)).weather.time - weatherDuring) < 0.05, '后台期间环境时钟应冻结');
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await sleep(260);
    const afterShow = await state(page);
    const delta = (afterShow.timeMinutes - beforeHide.timeMinutes + 1440) % 1440;
    assert.strictEqual(afterShow.playing, true, '返回后应保持播放状态');
    // 1× 时 14 分钟/秒；恢复瞬间最多推进约 0.26s × 14 ≈ 3.7 分钟
    assert.ok(delta < 22, `返回瞬间不应补算后台时间，实际推进了 ${delta} 分钟`);
    const t0 = await state(page);
    await sleep(650);
    const t1 = await state(page);
    assert.ok(((t1.timeMinutes - t0.timeMinutes + 1440) % 1440) > 5, '恢复后应继续计时');
    await page.locator('.play-btn').click();
    return { simulatedHiddenMs: 1850, deltaWhileHidden: 0, resumedDelta: Number(((t1.timeMinutes - t0.timeMinutes + 1440) % 1440).toFixed(2)) };
  });

  // =====================================================================
  // 10. 季节天气与粒子状态（夏雨/萤火虫/雪/环境动态）
  // =====================================================================
  await step('季节天气：夏夜阵雨→雨歇萤火虫→再下雨；冬季降雪；关闭环境动态冻结发射', async () => {
    await reloadDefault(page);
    await callApi(page, 'setScene', { season: 'summer', time: '22:00', playing: false });
    await callApi(page, 'setWeatherTime', 0);
    await sleep(450);
    let s = await state(page);
    assert.ok(s.weather.rainAmount > 0.8, '夏夜初始应正在下雨');
    assert.ok(s.weather.wetness > 0.8, '雨夜地面应湿润');
    assert.ok(s.weather.snowAmount < 0.01);
    assert.ok(s.weather.fireflies < 0.05);
    await callApi(page, 'setWeatherTime', 25);
    await sleep(450);
    s = await state(page);
    assert.ok(s.weather.rainAmount < 0.05, '雨歇阶段应停止下雨');
    assert.ok(s.weather.fireflies > 0.5, '雨歇后应出现萤火虫');
    assert.ok(s.weather.wetness > 0.12, '雨歇后地面应保留一定湿气');
    // 再回到阵雨
    await callApi(page, 'setWeatherTime', 3);
    await sleep(300);
    s = await state(page);
    assert.ok(s.weather.rainAmount > 0.8);
    // 夏昼不应下雨
    await callApi(page, 'setScene', { season: 'summer', time: '12:00', playing: false });
    await callApi(page, 'setWeatherTime', 3);
    await sleep(300);
    s = await state(page);
    assert.ok(s.weather.rainAmount < 0.01 && s.weather.fireflies < 0.01, '夏季白天应无雨、无萤火虫');
    // 冬季降雪
    await callApi(page, 'setScene', { season: 'winter', time: '12:00', playing: false });
    await sleep(350);
    s = await state(page);
    assert.ok(s.weather.snowAmount > 0.3, '冬季应降雪');
    // 关闭环境动态：环境时钟冻结、粒子组隐藏但不销毁
    const visBefore = await page.evaluate(() => {
      const { world } = window.__NAMIYA_INTERNALS__;
      return { weather: world.weather.group.visible, snowNear: world.weather.snowNear.visible, childCount: world.weather.group.children.length };
    });
    assert.strictEqual(visBefore.weather, true);
    assert.strictEqual(visBefore.snowNear, true);
    await callApi(page, 'setAmbient', false);
    await sleep(300);
    const visAfter = await page.evaluate(() => {
      const { world } = window.__NAMIYA_INTERNALS__;
      return { weather: world.weather.group.visible, snowNear: world.weather.snowNear.visible, childCount: world.weather.group.children.length, time: world.weather.time };
    });
    assert.strictEqual(visAfter.snowNear, false, '关闭环境动态后降雪粒子应隐藏');
    assert.strictEqual(visAfter.childCount, visBefore.childCount, '关闭环境动态不应销毁粒子池');
    const w0 = (await state(page)).weather.time;
    await sleep(350);
    approx((await state(page)).weather.time, w0, 0.03, '环境时钟冻结');
    await callApi(page, 'setAmbient', true);
    await sleep(250);
    const visBack = await page.evaluate(() => {
      const { world } = window.__NAMIYA_INTERNALS__;
      return { snowNear: world.weather.snowNear.visible, time: world.weather.time };
    });
    assert.strictEqual(visBack.snowNear, true);
    assert.ok(visBack.time > w0 + 0.15);
    return { summerRain: true, firefliesAfterRain: true, winterSnow: visBefore.snowNear };
  });

  // =====================================================================
  // 11. 视角交互：旋转、缩放、平移限制、界面不误触、复位、隐藏/恢复
  // =====================================================================
  await step('鼠标左键旋转、滚轮缩放与俯仰/缩放范围限制', async () => {
    await reloadDefault(page);
    const c0 = (await state(page)).camera;
    await dragCanvas(page, 180, 0);
    const c1 = (await state(page)).camera;
    assert.ok(Math.abs(c1.azimuthDeg - c0.azimuthDeg) > 8, `水平拖动应改变方位角: ${c0.azimuthDeg} → ${c1.azimuthDeg}`);
    approx(c1.zoom, c0.zoom, 0.001, '旋转不应改变缩放');
    // 限制俯视角：向上/向下大幅拖动
    await dragCanvas(page, 0, -900, 20);
    const up = (await state(page)).camera;
    assert.ok(up.polarDeg >= 25.9 && up.polarDeg <= 84.1, `仰视角应在范围内: ${up.polarDeg}`);
    await dragCanvas(page, 0, 1300, 24);
    const down = (await state(page)).camera;
    assert.ok(down.polarDeg >= 25.9 && down.polarDeg <= 84.1, `俯视角应在范围内: ${down.polarDeg}`);
    // 缩放
    await page.mouse.move(800, 360);
    for (let i = 0; i < 6; i++) {
      await page.mouse.wheel(0, -360);
      await sleep(40);
    }
    await sleep(350);
    const z1 = (await state(page)).camera;
    assert.ok(z1.zoom > 1.05, `滚轮应放大: ${z1.zoom}`);
    for (let i = 0; i < 30; i++) {
      await page.mouse.wheel(0, 600);
      await sleep(15);
    }
    await sleep(350);
    const z2 = (await state(page)).camera;
    assert.ok(z2.zoom >= 0.699 && z2.zoom <= 4.601, `缩放应被限制在 [0.7, 4.6]: ${z2.zoom}`);
    return { az0: c0.azimuthDeg, az1: c1.azimuthDeg, polarRange: [up.polarDeg, down.polarDeg], zoomRange: [z1.zoom, z2.zoom] };
  });

  await step('操作界面不会同时旋转模型；复位视角、隐藏界面与可见恢复入口', async () => {
    await reloadDefault(page);
    const az0 = (await state(page)).camera.azimuthDeg;
    // 在控制栏内拖动滑杆和点击按钮
    await page.locator('#mode-buttons button[data-mode="day"]').click();
    await sleep(100);
    const slider = page.locator('#time-slider');
    const sb = await slider.boundingBox();
    await page.mouse.move(sb.x + 20, sb.y + sb.height / 2);
    await page.mouse.down();
    await page.mouse.move(sb.x + sb.width * 0.55, sb.y + sb.height / 2, { steps: 8 });
    await page.mouse.up();
    await sleep(150);
    const c1 = (await state(page)).camera;
    approx(c1.azimuthDeg, az0, 0.05, '滑杆操作不应旋转相机');
    assert.strictEqual((await state(page)).playing, false, '滑杆操作后昼夜应暂停');
    // 旋转 + 缩放后复位
    await dragCanvas(page, 160, 40);
    await page.mouse.move(800, 360);
    await page.mouse.wheel(0, -500);
    await sleep(300);
    const moved = (await state(page)).camera;
    assert.ok(Math.abs(moved.azimuthDeg - 30) > 3 || moved.zoom > 1.05);
    await clickAction(page, 'reset-view');
    await sleep(1100);
    const reset = (await state(page)).camera;
    approx(reset.azimuthDeg, 30, 0.15, '复位方位角');
    approx(reset.elevationDeg, 22, 0.15, '复位俯仰角');
    approx(reset.zoom, 1, 0.005, '复位相对缩放');
    approx(reset.target[0], 0, 0.05, '复位目标 x');
    assert.ok(reset.target[1] > 4.2 && reset.target[1] < 5.3, `复位目标应位于场景竖向中心附近: ${reset.target[1]}`);
    approx(reset.target[2], 0.2, 0.05, '复位目标 z（圆形底座中心）');
    assert.strictEqual(reset.projection, 'perspective');
    approx(reset.fov, 36, 0.01, '复位后仍为透视相机');
    // 隐藏界面：恢复入口可见，并释放安全区
    await clickAction(page, 'hide-ui');
    await sleep(350);
    assert.strictEqual((await state(page)).uiHidden, true);
    assert.strictEqual(await page.locator('#ui-restore').isVisible(), true);
    assert.strictEqual(await page.locator('#ui-root .control-bar').isVisible(), true, '控制栏仍在 DOM 中，仅移出屏幕');
    approx((await state(page)).camera.safeBottom, 0, 0.5, '隐藏界面后相机安全区应为 0');
    await page.locator('#ui-restore').click();
    await sleep(350);
    assert.strictEqual((await state(page)).uiHidden, false);
    assert.strictEqual(await page.locator('#ui-restore').isVisible(), false);
    assert.ok((await state(page)).camera.safeBottom > 60, '恢复界面后安全区应重新留出');
    // 折叠/展开
    await clickAction(page, 'toggle-collapse');
    await sleep(250);
    assert.strictEqual((await state(page)).collapsed, true);
    assert.strictEqual(await page.locator('.bar-body').isVisible(), false);
    const collapsedH = await page.evaluate(() => document.querySelector('.control-bar').getBoundingClientRect().height);
    await clickAction(page, 'toggle-collapse');
    await sleep(250);
    assert.strictEqual(await page.locator('.bar-body').isVisible(), true);
    const expandedH = await page.evaluate(() => document.querySelector('.control-bar').getBoundingClientRect().height);
    assert.ok(expandedH > collapsedH + 40, '展开后控制栏应更高');
    return { resetAz: reset.azimuthDeg, collapsedH, expandedH };
  });

  await step('窗口缩放：相机宽高比与界面自适应，无横向溢出', async () => {
    await reloadDefault(page);
    await page.setViewportSize({ width: 1100, height: 760 });
    await sleep(450);
    let st = await page.evaluate(() => ({
      innerW: innerWidth,
      innerH: innerHeight,
      scrollW: document.documentElement.scrollWidth,
      canvasW: document.getElementById('scene').width,
      canvasH: document.getElementById('scene').height,
      bar: (() => {
        const r = document.querySelector('.control-bar').getBoundingClientRect();
        return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width };
      })(),
      cameraAspect: window.__NAMIYA__.debug.getState().camera.aspect,
      cameraFov: window.__NAMIYA__.debug.getState().camera.fov,
      cameraProjection: window.__NAMIYA__.debug.getState().camera.projection,
    }));
    assert.ok(st.scrollW <= st.innerW + 1, '不应出现横向溢出');
    assert.ok(st.bar.l >= -1 && st.bar.r <= st.innerW + 1 && st.bar.b <= st.innerH + 1, '控制栏应完整位于视口内');
    approx(st.canvasW, st.innerW, 2, '画布宽度');
    approx(st.canvasH, st.innerH, 2, '画布高度');
    approx(st.cameraAspect, st.innerW / st.innerH, 0.01, '透视相机宽高比应匹配窗口');
    approx(st.cameraFov, 36, 0.01, '缩放窗口不应改变透视 FOV');
    assert.strictEqual(st.cameraProjection, 'perspective');
    await page.setViewportSize({ width: 1600, height: 1000 });
    await sleep(350);
    return st;
  });

  // =====================================================================
  // 12. 白色背景、实时性能与收尾诊断
  // =====================================================================
  await page.close();

  // 植被/屋顶净空：用新页面验证穿模修复（不影响主流程页面）
  await step('净空检查：屋顶雪毯完整覆盖且高于立边/脊盖/博风板、山墙压低、植被不穿墙', async () => {
    const p = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1 });
    const pd = attachDiagnostics(p);
    await p.goto(`${BASE_URL}?quality=high&ui=0`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await waitReady(p);
    await p.evaluate(() => {
      const api = window.__NAMIYA__.debug;
      api.clearAirParticles();
      api.setScene({ season: 'summer', time: '12:00', mode: 'day', playing: false });
      api.applyNow();
    });
    await sleep(350);
    const summer = await p.evaluate(() => {
      const { scene } = window.__NAMIYA_INTERNALS__;
      scene.updateMatrixWorld(true);
      const worldVertexBounds = (name) => {
        const mesh = scene.getObjectByName(name);
        if (!mesh || !mesh.geometry || !mesh.geometry.getAttribute('position')) return null;
        const pos = mesh.geometry.getAttribute('position');
        const m = mesh.matrixWorld.elements;
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          const wx = m[0] * x + m[4] * y + m[8] * z + m[12];
          const wy = m[1] * x + m[5] * y + m[9] * z + m[13];
          const wz = m[2] * x + m[6] * y + m[10] * z + m[14];
          minX = Math.min(minX, wx); maxX = Math.max(maxX, wx);
          minY = Math.min(minY, wy); maxY = Math.max(maxY, wy);
          minZ = Math.min(minZ, wz); maxZ = Math.max(maxZ, wz);
        }
        return { minX, maxX, minY, maxY, minZ, maxZ };
      };
      const instanceWorldXZ = (mesh, i) => {
        const a = mesh.instanceMatrix.array;
        const x = a[i * 16 + 12], y = a[i * 16 + 13], z = a[i * 16 + 14];
        const m = mesh.matrixWorld.elements;
        return {
          x: m[0] * x + m[4] * y + m[8] * z + m[12],
          z: m[2] * x + m[6] * y + m[10] * z + m[14],
          scale: Math.max(
            Math.hypot(a[i * 16], a[i * 16 + 1], a[i * 16 + 2]),
            Math.hypot(a[i * 16 + 4], a[i * 16 + 5], a[i * 16 + 6]),
            Math.hypot(a[i * 16 + 8], a[i * 16 + 9], a[i * 16 + 10]),
          ),
        };
      };
      // 树枝最靠建筑一侧的顶点
      const branchBounds = worldVertexBounds('tree-trunk-branches');
      let treeLeafMaxEdge = -Infinity;
      let treeBlossomMaxEdge = -Infinity;
      let bushRightMinEdge = Infinity;
      let bushLeftMaxEdge = -Infinity;
      let puffRightMinEdge = Infinity;
      let puffLeftMaxEdge = -Infinity;
      let bushRightInstances = 0;
      let bushLeftInstances = 0;
      let puffsChecked = 0;
      scene.traverse((o) => {
        if (o.isInstancedMesh && /^tree-leaves-/.test(o.name)) {
          for (let i = 0; i < o.instanceMatrix.count; i++) {
            const inst = instanceWorldXZ(o, i);
            // 按卡片对角线最大外延估计最坏情况
            treeLeafMaxEdge = Math.max(treeLeafMaxEdge, inst.x + 0.34 * inst.scale * Math.SQRT1_2);
          }
        }
        if (o.isInstancedMesh && /^tree-blossoms-/.test(o.name)) {
          for (let i = 0; i < o.instanceMatrix.count; i++) {
            const inst = instanceWorldXZ(o, i);
            treeBlossomMaxEdge = Math.max(treeBlossomMaxEdge, inst.x + 0.3 * inst.scale * Math.SQRT1_2);
          }
        }
        if (o.isInstancedMesh && /^bush-leaves-/.test(o.name)) {
          const right = o.matrixWorld.elements[12] > 0;
          for (let i = 0; i < o.instanceMatrix.count; i++) {
            const inst = instanceWorldXZ(o, i);
            const half = 0.26 * inst.scale * Math.SQRT1_2;
            if (right) {
              bushRightInstances++;
              bushRightMinEdge = Math.min(bushRightMinEdge, inst.x - half);
            } else {
              bushLeftInstances++;
              bushLeftMaxEdge = Math.max(bushLeftMaxEdge, inst.x + half);
            }
          }
        }
        if (o.isInstancedMesh && o.name === 'hydrangea-puffs') {
          for (let i = 0; i < o.count; i++) {
            const inst = instanceWorldXZ(o, i);
            puffsChecked++;
            if (inst.x > 0) puffRightMinEdge = Math.min(puffRightMinEdge, inst.x - inst.scale);
            else puffLeftMaxEdge = Math.max(puffLeftMaxEdge, inst.x + inst.scale);
          }
        }
      });
      // ---------- 屋顶：雪毯完整覆盖 + 与博风板/脊盖/立边/山墙的净空 ----------
      const RIDGE_Y = 7.5;
      const HALF_W = 3.97;
      const EAVE_ROOF_Y = 7.5 - ((7.5 - 5.8) * (3.97 / 3.6));
      const COS_A = HALF_W / Math.hypot(HALF_W, RIDGE_Y - EAVE_ROOF_Y);
      const SIN_A = (RIDGE_Y - EAVE_ROOF_Y) / Math.hypot(HALF_W, RIDGE_Y - EAVE_ROOF_Y);
      const ROOF_Z_MIN = -4.48;
      const ROOF_Z_MAX = 4.64;
      const ROOF_ZC = (ROOF_Z_MIN + ROOF_Z_MAX) / 2;
      const ROOF_LEN = ROOF_Z_MAX - ROOF_Z_MIN;
      const slopes = { left: -1, right: 1 };
      // 把世界点转成坡面局部坐标：along 从屋脊沿坡向檐口，normal 为屋面外法线方向
      const slopeVerts = (mesh, side) => {
        const arr = [];
        const pos = mesh.geometry.getAttribute('position');
        const m = mesh.matrixWorld.elements;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          const wx = m[0] * x + m[4] * y + m[8] * z + m[12];
          const wy = m[1] * x + m[5] * y + m[9] * z + m[13];
          const wz = m[2] * x + m[6] * y + m[10] * z + m[14];
          arr.push({
            along: side * wx * COS_A - (wy - RIDGE_Y) * SIN_A,
            normal: side * wx * SIN_A + (wy - RIDGE_Y) * COS_A,
            z: wz,
          });
        }
        return arr;
      };
      const snowChecks = [];
      let gableMinClearance = Infinity;
      for (const name of ['left', 'right']) {
        const side = slopes[name];
        const snow = scene.getObjectByName(`roof-snow-${name}`);
        if (!snow) {
          snowChecks.push({ name, missing: true });
          continue;
        }
        const verts = slopeVerts(snow, side);
        let alongMin = Infinity, alongMax = -Infinity, zMin = Infinity, zMax = -Infinity, minNormal = Infinity;
        let nearRidgeMinNormal = Infinity, seamMinNormal = Infinity;
        for (const v of verts) {
          alongMin = Math.min(alongMin, v.along); alongMax = Math.max(alongMax, v.along);
          zMin = Math.min(zMin, v.z); zMax = Math.max(zMax, v.z);
          minNormal = Math.min(minNormal, v.normal);
          // 屋脊盖板区域（沿坡向 0–0.20 m，长度 trimLen = roofLen - 0.18）
          if (v.along <= 0.205 && Math.abs(v.z - ROOF_ZC) <= (ROOF_LEN - 0.18) / 2) {
            nearRidgeMinNormal = Math.min(nearRidgeMinNormal, v.normal);
          }
          // 金属立边区域（沿坡向 0.02–0.98 slopeLen，距两端 0.14 m 以内）
          const sl = Math.hypot(HALF_W, RIDGE_Y - EAVE_ROOF_Y);
          if (v.along >= 0.02 * sl && v.along <= 0.98 * sl && Math.abs(v.z - ROOF_ZC) <= ROOF_LEN / 2 - 0.15) {
            seamMinNormal = Math.min(seamMinNormal, v.normal);
          }
        }
        const rakeNames = [`roof-rake-${name}-front`, `roof-rake-${name}-back`];
        let rakeTopMax = -Infinity;
        for (const rn of rakeNames) {
          const rake = scene.getObjectByName(rn);
          if (!rake) continue;
          for (const v of slopeVerts(rake, side)) rakeTopMax = Math.max(rakeTopMax, v.normal);
        }
        snowChecks.push({ name, alongMin, alongMax, zMin, zMax, minNormal, nearRidgeMinNormal, seamMinNormal, rakeTopMax, slopeLen: Math.hypot(HALF_W, RIDGE_Y - EAVE_ROOF_Y) });
      }
      // 檐下横梁/山墙横梁必须整根位于屋面板底面以下，不得从屋面或积雪中穿出
      let beamMinUnderClearance = Infinity;
      const beamNames = ['eave-beam-front', 'eave-beam-back', 'eave-beam-left', 'eave-beam-right', 'gable-beam-front', 'gable-beam-back'];
      let beamsFound = 0;
      for (const bn of beamNames) {
        const beam = scene.getObjectByName(bn);
        if (!beam) continue;
        beamsFound++;
        const pos = beam.geometry.getAttribute('position');
        const m = beam.matrixWorld.elements;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          const wx = m[0] * x + m[4] * y + m[8] * z + m[12];
          const wy = m[1] * x + m[5] * y + m[9] * z + m[13];
          const roofTopY = RIDGE_Y - ((RIDGE_Y - EAVE_ROOF_Y) / HALF_W) * Math.abs(wx);
          const roofUnderY = roofTopY - 0.065 / COS_A;
          beamMinUnderClearance = Math.min(beamMinUnderClearance, roofUnderY - wy);
        }
      }
      // 山墙三角尖需低于屋面上表面至少 0.15 m，避免从屋面穿出
      scene.traverse((o) => {
        if (!o.isMesh || !o.material || Array.isArray(o.material) || !o.material.color) return;
        if (o.material.color.getHexString() !== 'e9d7b7') return;
        const pos = o.geometry.getAttribute('position');
        const m = o.matrixWorld.elements;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          const wx = m[0] * x + m[4] * y + m[8] * z + m[12];
          const wy = m[1] * x + m[5] * y + m[9] * z + m[13];
          const roofTopY = RIDGE_Y - ((RIDGE_Y - EAVE_ROOF_Y) / HALF_W) * Math.abs(wx);
          gableMinClearance = Math.min(gableMinClearance, roofTopY - wy);
        }
      });
      const snowL = worldVertexBounds('roof-snow-left');
      const snowR = worldVertexBounds('roof-snow-right');
      return { branchBounds, treeLeafMaxEdge, treeBlossomMaxEdge, bushRightMinEdge, bushLeftMaxEdge, puffRightMinEdge, puffLeftMaxEdge, bushRightInstances, bushLeftInstances, puffsChecked, snowL, snowR, snowChecks, gableMinClearance, beamMinUnderClearance, beamsFound, roofZMin: ROOF_Z_MIN, roofZMax: ROOF_Z_MAX };
    });
    assert.ok(summer.branchBounds && summer.branchBounds.maxX < -3.98, `树枝不得进入墙体/屋檐: ${summer.branchBounds && summer.branchBounds.maxX}`);
    assert.ok(summer.treeLeafMaxEdge < -3.97, `树冠叶片卡片不得碰到屋檐/墙体（含对角线最大外延与摇摆）: ${summer.treeLeafMaxEdge}`);
    assert.ok(summer.treeBlossomMaxEdge < -3.97, `树冠花朵卡片不得碰到屋檐/墙体（含对角线最大外延与摇摆）: ${summer.treeBlossomMaxEdge}`);
    assert.ok(summer.bushRightInstances > 100 && summer.bushLeftInstances > 100);
    assert.ok(summer.bushRightMinEdge >= 3.74, `右墙灌木叶片不得插进墙体（含对角线最大外延与摇摆）: ${summer.bushRightMinEdge}`);
    assert.ok(summer.bushLeftMaxEdge <= -4.44, `左侧灌木叶片不得越过围栏/墙体（含对角线最大外延与摇摆）: ${summer.bushLeftMaxEdge}`);
    assert.ok(summer.puffsChecked > 20, '应有可见绣球花团');
    assert.ok(summer.puffRightMinEdge >= 3.76, `右侧绣球不得插进墙体: ${summer.puffRightMinEdge}`);
    assert.ok(summer.puffLeftMaxEdge <= -4.46, `左侧绣球不得越过围栏: ${summer.puffLeftMaxEdge}`);
    assert.ok(summer.snowL && summer.snowR, '左右屋顶雪毯应存在');
    assert.strictEqual(summer.snowChecks.length, 2);
    for (const sc of summer.snowChecks) {
      assert.ok(!sc.missing, `缺少 ${sc.name} 屋顶雪毯`);
      // 完整覆盖：Z 方向盖过屋面板并略微越过博风板，沿坡向从屋脊到檐口
      assert.ok(sc.zMin <= summer.roofZMin - 0.06 && sc.zMax >= summer.roofZMax + 0.06, `${sc.name} 雪毯应完整覆盖前后屋面: z=[${sc.zMin}, ${sc.zMax}]`);
      assert.ok(sc.alongMin <= 0.01 && sc.alongMax >= sc.slopeLen - 0.01, `${sc.name} 雪毯应沿坡向从屋脊铺到檐口: [${sc.alongMin}, ${sc.alongMax}] / ${sc.slopeLen}`);
      // 雪边底面（0.029）贴近但高于博风板顶面（约 0.0275），既不穿入也不留明显木色缝
      assert.ok(sc.rakeTopMax > 0 && sc.minNormal > sc.rakeTopMax + 0.0008 && sc.minNormal < sc.rakeTopMax + 0.01, `${sc.name} 雪毯最低点应略高于博风板顶面且不悬空: snowMin=${sc.minNormal}, rakeTop=${sc.rakeTopMax}`);
      // 屋脊盖板区域：雪面底面高于盖板顶面 0.1005
      assert.ok(sc.nearRidgeMinNormal > 0.11, `${sc.name} 屋脊盖板区域雪面应高于脊盖: ${sc.nearRidgeMinNormal}`);
      // 金属立边区域：雪面底面高于立边顶面 0.043
      assert.ok(sc.seamMinNormal > 0.06, `${sc.name} 金属立边区域雪面应高于立边: ${sc.seamMinNormal}`);
    }
    assert.ok(summer.gableMinClearance > 0.15, `山墙顶点应低于屋面上表面至少 0.15 m，实际 ${summer.gableMinClearance}`);
    assert.strictEqual(summer.beamsFound, 6, `六根檐下/山墙横梁应可单独检查，实际 ${summer.beamsFound}`);
    assert.ok(summer.beamMinUnderClearance > 0.01, `檐下/山墙横梁应整根低于屋面板底面至少 0.01 m，实际 ${summer.beamMinUnderClearance}`);
    // 雪面材质应当完整不透明覆盖（贴图 base alpha = 1）
    const snowOpacityCheck = await p.evaluate(async () => {
      const api = window.__NAMIYA__.debug;
      api.setScene({ season: 'winter', time: '12:00', mode: 'day', playing: false });
      api.applyNow();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const { scene, world } = window.__NAMIYA_INTERNALS__;
      const left = scene.getObjectByName('roof-snow-left');
      const mat = left && left.material;
      return {
        opacity: mat ? mat.opacity : 0,
        transparent: mat ? mat.transparent : false,
        winterWeight: api.getState().weights[3],
        snowPlainOpacity: world.mats.snowPlainMat.opacity,
      };
    });
    assert.ok(snowOpacityCheck.winterWeight > 0.99 && snowOpacityCheck.opacity > 0.99, `冬季屋顶雪毯应以完整不透明度显示: ${JSON.stringify(snowOpacityCheck)}`);
    // 回到夏季主体状态无关紧要，本页只用于净空检查
    // 秋季地面落叶：不得进入建筑/石阶安全区，必须全部位于圆形地面内
    await p.evaluate(() => {
      const api = window.__NAMIYA__.debug;
      api.setScene({ season: 'autumn', time: '12:00', mode: 'day', playing: false });
      api.applyNow();
    });
    await sleep(300);
    const autumn = await p.evaluate(() => {
      const { scene } = window.__NAMIYA_INTERNALS__;
      scene.updateMatrixWorld(true);
      const mesh = scene.getObjectByName('ground-leaves');
      if (!mesh) return { missing: true };
      const a = mesh.instanceMatrix.array;
      const m = mesh.matrixWorld.elements;
      let count = 0, insideBuildingSafeZone = 0, maxR = 0;
      for (let i = 0; i < mesh.count; i++) {
        const x = a[i * 16 + 12], y = a[i * 16 + 13], z = a[i * 16 + 14];
        const wx = m[0] * x + m[4] * y + m[8] * z + m[12];
        const wz = m[2] * x + m[6] * y + m[10] * z + m[14];
        count++;
        if (wx > -3.86 && wx < 3.86 && wz > -4.45 && wz < 4.75) insideBuildingSafeZone++;
        maxR = Math.max(maxR, Math.hypot(wx, wz - 0.2));
      }
      return { count, insideBuildingSafeZone, maxR };
    });
    assert.ok(!autumn.missing && autumn.count > 80, `秋季地面落叶数量不足: ${autumn.count}`);
    assert.strictEqual(autumn.insideBuildingSafeZone, 0, '地面落叶不得进入墙体/石阶安全带');
    assert.ok(autumn.maxR <= 6.47, `地面落叶应在圆形地面内: maxR=${autumn.maxR}`);
    const errs = pd.consoleErrors.length + pd.pageErrors.length + pd.failedRequests.length;
    assert.strictEqual(errs, 0, `净空检查页面出现错误: ${JSON.stringify(pd)}`);
    await p.close();
    return {
      branchMaxX: Number(summer.branchBounds.maxX.toFixed(3)),
      treeLeafEdge: Number(summer.treeLeafMaxEdge.toFixed(3)),
      rightBushEdge: Number(summer.bushRightMinEdge.toFixed(3)),
      leftBushEdge: Number(summer.bushLeftMaxEdge.toFixed(3)),
      snowCoverZ: [Number(summer.snowL.minZ.toFixed(3)), Number(summer.snowL.maxZ.toFixed(3))],
      snowMinNormal: Number(Math.min(...summer.snowChecks.map((s) => s.minNormal)).toFixed(3)),
      snowNearRidgeNormal: Number(Math.min(...summer.snowChecks.map((s) => s.nearRidgeMinNormal)).toFixed(3)),
      gableClearance: Number(summer.gableMinClearance.toFixed(3)),
      beamUnderClearance: Number(summer.beamMinUnderClearance.toFixed(3)),
      groundLeaves: autumn.count,
    };
  });

  // 移动端触摸与窄屏布局
  await step('移动端（390×844，触摸）：自动低画质、折叠布局、触摸旋转与双指捏合缩放', async () => {
    const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const mp = await mobileCtx.newPage();
    const md = attachDiagnostics(mp);
    await mp.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await waitReady(mp);
    const s0 = await state(mp);
    assert.strictEqual(s0.quality, 'auto');
    assert.strictEqual(s0.resolvedQuality, 'low', '窄屏自动模式应使用低画质');
    assert.strictEqual(s0.collapsed, true, '窄屏初始应折叠控制栏');
    const layout = await mp.evaluate(() => {
      const bar = document.querySelector('.control-bar').getBoundingClientRect();
      return { scrollW: document.documentElement.scrollWidth, innerW: innerWidth, innerH: innerHeight, bar, canvas: { w: document.getElementById('scene').width, h: document.getElementById('scene').height } };
    });
    assert.ok(layout.scrollW <= layout.innerW + 1, '移动端不应横向溢出');
    assert.ok(
      layout.bar.left >= -1 && layout.bar.right <= layout.innerW + 1 && layout.bar.bottom <= layout.innerH + 1,
      `移动端控制栏应贴边完整显示: inner=${layout.innerW}×${layout.innerH}, bar=${JSON.stringify(layout.bar)}`,
    );
    approx(layout.canvas.w, layout.innerW, 4, '低画质 DPR 上限 1 下画布宽度（应为 CSS 像素）');
    approx(layout.canvas.h, layout.innerH, 4, '低画质 DPR 上限 1 下画布高度');
    // 展开控制栏
    await mp.locator('[data-action="toggle-collapse"]').tap();
    await sleep(250);
    assert.strictEqual((await state(mp)).collapsed, false);
    const expanded = await mp.evaluate(() => {
      const r = document.querySelector('.control-bar').getBoundingClientRect();
      return { l: r.left, r: r.right, w: r.width, scrollW: document.documentElement.scrollWidth };
    });
    assert.ok(expanded.l >= -1 && expanded.r <= layout.innerW + 1 && expanded.scrollW <= layout.innerW + 1, '展开后仍不应横向溢出');
    const azBefore = (await state(mp)).camera.azimuthDeg;
    await mp.locator('#season-buttons button[data-season="autumn"]').tap();
    await sleep(150);
    assert.strictEqual((await state(mp)).seasonIndex, 2);
    approx((await state(mp)).camera.azimuthDeg, azBefore, 0.05, '点按界面不应旋转模型');
    // 单指拖动旋转（CDP 触摸事件）
    const cdp = await mp.context().newCDPSession(mp);
    const canvasBox = await mp.locator('#scene').boundingBox();
    const tx = canvasBox.x + canvasBox.width * 0.5;
    const ty = canvasBox.y + canvasBox.height * 0.35;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: tx, y: ty, id: 1, radiusX: 2, radiusY: 2, force: 1 }] });
    for (let i = 1; i <= 8; i++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: tx + i * 9, y: ty, id: 1, radiusX: 2, radiusY: 2, force: 1 }] });
      await sleep(16);
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await sleep(500);
    const afterDrag = await state(mp);
    assert.ok(Math.abs(afterDrag.camera.azimuthDeg - azBefore) > 3, `单指触摸应旋转: ${azBefore} → ${afterDrag.camera.azimuthDeg}`);
    // 双指捏合放大
    const z0 = afterDrag.camera.zoom;
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [
        { x: tx - 35, y: ty, id: 1, radiusX: 2, radiusY: 2, force: 1 },
        { x: tx + 35, y: ty, id: 2, radiusX: 2, radiusY: 2, force: 1 },
      ],
    });
    for (let i = 1; i <= 6; i++) {
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [
          { x: tx - 35 - i * 8, y: ty, id: 1, radiusX: 2, radiusY: 2, force: 1 },
          { x: tx + 35 + i * 8, y: ty, id: 2, radiusX: 2, radiusY: 2, force: 1 },
        ],
      });
      await sleep(20);
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await sleep(500);
    const z1 = (await state(mp)).camera.zoom;
    assert.ok(z1 > z0 + 0.03, `双指张开应放大: ${z0} → ${z1}`);
    assert.strictEqual(md.consoleErrors.length + md.pageErrors.length + md.failedRequests.length, 0, `移动端运行错误: ${JSON.stringify(md)}`);
    await mobileCtx.close();
    return { resolvedQuality: s0.resolvedQuality, collapsedInitially: s0.collapsed, azChange: afterDrag.camera.azimuthDeg - azBefore, zoomChange: z1 - z0 };
  });

  // =====================================================================
  // 13. 白盒调试接口与性能实测
  // =====================================================================
  await step('白盒接口：正视图/右侧视图禁用轨道控制，关闭后恢复默认交互', async () => {
    const p = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1 });
    await p.goto(`${BASE_URL}?whitebox=1&view=front&ui=0&quality=high&time=12:00`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await waitReady(p);
    const s = await state(p);
    assert.strictEqual(s.whitebox, true);
    assert.strictEqual(s.camera.viewMode, 'front');
    assert.strictEqual(s.camera.controlsEnabled, false);
    const wb = await p.evaluate(() => {
      const { scene, world } = window.__NAMIYA_INTERNALS__;
      let whiteMats = 0, meshes = 0;
      scene.traverse((o) => {
        if (o.isMesh) {
          meshes++;
          if (o.material && !Array.isArray(o.material) && o.material.color && o.material.color.getHexString() === 'e7e2d8') whiteMats++;
        }
      });
      return { whiteMats, meshes, weatherVisible: world.weather.group.visible, decorVisible: world.rig.decor.visible };
    });
    assert.strictEqual(wb.weatherVisible, false);
    assert.strictEqual(wb.decorVisible, false);
    assert.ok(wb.meshes > 100, `白盒场景应包含完整网格数量，实际 ${wb.meshes}`);
    assert.strictEqual(wb.whiteMats, wb.meshes, `白盒应替换所有网格材质，实际 ${wb.whiteMats}/${wb.meshes}`);
    await p.evaluate(() => window.__NAMIYA__.debug.setViewMode('right'));
    await sleep(120);
    let c = (await state(p)).camera;
    assert.strictEqual(c.viewMode, 'right');
    assert.strictEqual(c.controlsEnabled, false);
    await p.evaluate(() => {
      const api = window.__NAMIYA__.debug;
      api.setWhitebox(false);
      api.resetCamera();
    });
    await sleep(900);
    c = (await state(p)).camera;
    approx(c.azimuthDeg, 30, 0.2, '退出白盒复位方位');
    approx(c.elevationDeg, 22, 0.2, '退出白盒复位俯仰');
    assert.strictEqual(c.viewMode, 'default');
    assert.strictEqual(c.controlsEnabled, true);
    await p.close();
    return wb;
  });

  await step('性能实测：1920×1080 高画质稳态帧率与绘制统计', async () => {
    const p = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    const pd = attachDiagnostics(p);
    await p.goto(`${BASE_URL}?ui=0&quality=high&season=spring&time=12:00`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await waitReady(p);
    await p.waitForTimeout(2200); // 预热
    const perf = await p.evaluate(
      () =>
        new Promise((resolve) => {
          let frames = 0;
          const times = [];
          let last = performance.now();
          const start = last;
          function loop(now) {
            frames++;
            times.push(now - last);
            last = now;
            if (now - start < 5000) requestAnimationFrame(loop);
            else {
              const total = (now - start) / 1000;
              const sorted = times.slice().sort((a, b) => a - b);
              const p95 = sorted[Math.floor(sorted.length * 0.95)] || 0;
              const stats = window.__NAMIYA__.debug.getStats();
              const mem = performance.memory ? { usedJSHeapSize: performance.memory.usedJSHeapSize, totalJSHeapSize: performance.memory.totalJSHeapSize } : null;
              resolve({
                fps: frames / total,
                frames,
                totalSeconds: total,
                avgFrameMs: total * 1000 / frames,
                p95FrameMs: p95,
                stats,
                memory: mem,
                ua: navigator.userAgent,
                headless: true,
              });
            }
          }
          requestAnimationFrame(loop);
        }),
    );
    assert.ok(pd.consoleErrors.length + pd.pageErrors.length + pd.failedRequests.length === 0);
    results.performance = perf;
    assert.ok(perf.fps > 30, `1080p 高画质帧率过低: ${perf.fps.toFixed(1)}`);
    await p.close();
    return { fps: Number(perf.fps.toFixed(2)), avgFrameMs: Number(perf.avgFrameMs.toFixed(2)), p95FrameMs: Number(perf.p95FrameMs.toFixed(2)), webglRenderer: perf.stats.webglRenderer, drawCalls: perf.stats.drawCalls, triangles: perf.stats.triangles };
  });

  await step('全流程无控制台错误、资源失败或未处理异常', async () => {
    assert.deepStrictEqual(diag.pageErrors, []);
    assert.deepStrictEqual(diag.consoleErrors, []);
    assert.deepStrictEqual(diag.failedRequests, []);
    assert.deepStrictEqual(diag.badResponses, []);
    assert.deepStrictEqual(diag.consoleWarnings, []);
    return { requests: diag.requests };
  });

  await browser.close();
  await server.stop();

  results.finishedAt = new Date().toISOString();
  const perfDir = path.join(ROOT, 'docs', 'performance');
  fs.mkdirSync(perfDir, { recursive: true });
  fs.writeFileSync(path.join(perfDir, 'test-results.json'), JSON.stringify(results, null, 2), 'utf8');
  if (results.performance) {
    fs.writeFileSync(
      path.join(perfDir, 'performance.json'),
      JSON.stringify(
        {
          measuredAt: results.performance.measuredAt || new Date().toISOString(),
          environment: {
            browser: results.performance.ua,
            headless: results.performance.headless,
            viewport: '1920×1080',
            deviceScaleFactor: 1,
            platform: process.platform,
            node: process.version,
            webglVendor: results.performance.stats.webglVendor,
            webglRenderer: results.performance.stats.webglRenderer,
            hardwareConcurrency: results.performance.stats.hardwareConcurrency,
            deviceMemory: results.performance.stats.deviceMemory,
          },
          quality: results.performance.stats.quality,
          resolvedQuality: results.performance.stats.resolvedQuality,
          measurement: {
            seconds: results.performance.totalSeconds,
            frames: results.performance.frames,
            fps: results.performance.fps,
            avgFrameMs: results.performance.avgFrameMs,
            p95FrameMs: results.performance.p95FrameMs,
          },
          render: {
            drawCalls: results.performance.stats.drawCalls,
            triangles: results.performance.stats.triangles,
            geometries: results.performance.stats.geometries,
            textures: results.performance.stats.textures,
            programs: results.performance.stats.programs,
            meshCount: results.performance.stats.meshCount,
            objectCount: results.performance.stats.objectCount,
          },
          memory: results.performance.memory,
          notes: [
            '数据来自本机 Playwright 驱动的无头 Chrome 真实运行，不是预设目标值。',
            '移动端真实设备与 Safari/Firefox 未在本环境测试；移动端仅以 390×844 触控仿真验证布局、低画质与手势。',
          ],
        },
        null,
        2,
      ),
      'utf8',
    );
  }
  console.log(`\n通过 ${results.passed.length} 项，失败 ${results.failed.length} 项。`);
  if (results.failed.length) {
    for (const f of results.failed) console.error(`\n[FAILED] ${f.name}\n${f.error}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
