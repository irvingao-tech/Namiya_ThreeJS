const path = require('path');
const fs = require('fs');
const { BASE_URL, ensureServer, launchBrowser, attachDiagnostics, waitReady, sleep } = require('./lib.cjs');

const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
const TIMES = [
  { key: '12-00', value: '12:00' },
  { key: '22-00', value: '22:00' },
];
const VIEWPORT = { width: 1920, height: 1080 };

async function main() {
  const server = await ensureServer();
  const outDir = path.resolve(__dirname, '..', 'docs', 'screenshots');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await launchBrowser();
  const results = [];
  const allErrors = [];
  try {
    // ---------- 同一默认机位：四季 × 12:00 / 22:00 ----------
    const page = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: 1 });
    const diag = attachDiagnostics(page);
    await page.goto(`${server.url}?ui=0&quality=high&season=spring&time=12:00`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await waitReady(page);
    for (const season of SEASONS) {
      for (const t of TIMES) {
        await page.evaluate(
          ({ season, time }) => {
            const api = window.__NAMIYA__;
            api.debug.setUiHidden(true);
            api.debug.setScene({ season, time, playing: false });
            api.debug.setWeatherTime(0);
            api.debug.clearAirParticles();
          },
          { season, time: t.value },
        );
        // 等几帧让权重、环境贴图、雨丝/初雪粒子与阴影都更新到定态
        await sleep(750);
        const state = await page.evaluate(() => {
          const api = window.__NAMIYA__;
          api.debug.applyNow();
          const s = api.debug.getState();
          return {
            season: s.seasonName,
            time: s.displayTime,
            weather: s.weather,
            camera: { az: s.camera.azimuthDeg, el: s.camera.elevationDeg, zoom: s.camera.zoom, viewMode: s.camera.viewMode },
            weights: s.weights,
          };
        });
        const file = path.join(outDir, `${season}-${t.key}.png`);
        await sleep(120);
        await page.screenshot({ path: file, type: 'png' });
        results.push({ file: path.relative(path.resolve(__dirname, '..'), file), season, time: t.value, state });
        console.log(`captured ${path.basename(file)}  camera az=${state.camera.az.toFixed(2)} el=${state.camera.el.toFixed(2)} zoom=${state.camera.zoom}`);
      }
    }
    // 默认机位的夏夜放晴阶段（额外验证：雨歇后的萤火虫；不是必需的 8 张之一）
    await page.evaluate(() => {
      const api = window.__NAMIYA__;
      api.debug.setScene({ season: 'summer', time: '22:00', playing: false });
      api.debug.setWeatherTime(25);
      api.debug.clearAirParticles();
    });
    await sleep(900);
    const ffState = await page.evaluate(() => {
      const api = window.__NAMIYA__;
      api.debug.applyNow();
      return api.debug.getState().weather;
    });
    const ffFile = path.join(outDir, 'summer-22-00-fireflies.png');
    await page.screenshot({ path: ffFile, type: 'png' });
    results.push({ file: path.relative(path.resolve(__dirname, '..'), ffFile), season: 'summer', time: '22:00', note: 'dry phase / fireflies', state: { weather: ffState } });
    console.log('captured summer-22-00-fireflies.png', JSON.stringify(ffState));
    if (diag.consoleErrors.length || diag.pageErrors.length || diag.failedRequests.length) {
      allErrors.push({ page: 'main', diag });
    }
    await page.close();

    // ---------- 默认界面（附赠，用于 README 展示 UI） ----------
    const uiPage = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: 1 });
    const uiDiag = attachDiagnostics(uiPage);
    await uiPage.goto(`${server.url}?quality=high`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await waitReady(uiPage);
    await sleep(600);
    const uiFile = path.join(outDir, 'interface-default.png');
    await uiPage.screenshot({ path: uiFile, type: 'png' });
    console.log('captured interface-default.png');
    if (uiDiag.consoleErrors.length || uiDiag.pageErrors.length || uiDiag.failedRequests.length) allErrors.push({ page: 'ui', diag: uiDiag });
    await uiPage.close();

    // ---------- 白盒结构检查：正视 / 右侧视 ----------
    for (const view of ['front', 'right']) {
      const p = await browser.newPage({ viewport: VIEWPORT, deviceScaleFactor: 1 });
      const d = attachDiagnostics(p);
      await p.goto(`${server.url}?whitebox=1&view=${view}&ui=0&quality=high&time=12:00`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await waitReady(p);
      await sleep(500);
      const cam = await p.evaluate(() => {
        window.__NAMIYA__.debug.applyNow();
        const c = window.__NAMIYA__.debug.getState().camera;
        return { viewMode: c.viewMode, projection: c.projection, az: c.azimuthDeg, el: c.elevationDeg, zoom: c.zoom, fov: c.fov, distance: c.distance };
      });
      const file = path.join(outDir, `whitebox-${view}.png`);
      await p.screenshot({ path: file, type: 'png' });
      results.push({ file: path.relative(path.resolve(__dirname, '..'), file), whitebox: view, camera: cam });
      console.log(`captured whitebox-${view}.png`, JSON.stringify(cam));
      if (d.consoleErrors.length || d.pageErrors.length || d.failedRequests.length) allErrors.push({ page: `whitebox-${view}`, diag: d });
      await p.close();
    }
  } finally {
    await browser.close();
    await server.stop();
  }
  const manifest = {
    generatedAt: new Date().toISOString(),
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
    url: server.url,
    note: '所有截图均由真实运行的 Three.js 场景通过 Playwright 截取；ui=0 仅隐藏界面，不替换或叠加参考图。',
    shots: results,
  };
  fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  if (allErrors.length) {
    console.error('页面运行出现错误：', JSON.stringify(allErrors, null, 2));
    process.exitCode = 1;
  } else {
    console.log(`完成 ${results.length} 张运行截图，已写入 docs/screenshots/。`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
