/**
 * 默认时长下连续运行两个完整四季循环（联合播放 60 秒/季、4× 倍速 → 每年 60 秒真实时间，两年 120 秒）。
 * 结果写入 docs/performance/default-two-year-run.json。需要已构建的 dist 或正在运行的预览服务器。
 */
const fs = require('fs');
const path = require('path');
const { BASE_URL, ROOT, ensureServer, launchBrowser, attachDiagnostics, waitReady, sleep } = require('./lib.cjs');

function approx(a, b, tol) {
  return Math.abs(a - b) <= tol;
}

(async () => {
  const server = await ensureServer();
  const browser = await launchBrowser();
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  const diag = attachDiagnostics(page);
  const result = { startedAt: new Date().toISOString(), settings: { mode: 'both', dayDuration: 60, seasonDuration: 15, speed: 4, viewport: '1600×1000' } };
  try {
    await page.goto(server.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await waitReady(page);
    await page.evaluate(() => {
      const api = window.__NAMIYA__.debug;
      api.setScene({ season: 'spring', time: '12:00', mode: 'both', playing: false });
      api.setSpeed(4);
      api.setDayDuration(60);
      api.setSeasonDuration(15);
      // 把环境天气时钟对齐到阵雨开始，使第一年夏季就覆盖雨丝、涟漪、积水与雨歇萤火虫的全部 GPU 资源
      api.setWeatherTime(0);
      api.clearAirParticles();
    });
    await sleep(350);
    const before = await page.evaluate(() => window.__NAMIYA__.debug.getStats());
    await page.locator('.play-btn').click();
    await sleep(100);
    const t0 = Date.now();
    const samples = [];
    let mid = null;
    while (Date.now() - t0 < 122500) {
      const s = await page.evaluate(() => {
        const st = window.__NAMIYA__.debug.getState();
        return { idx: st.seasonIndex, phase: st.seasonPhase, time: st.timeMinutes, playing: st.playing, mode: st.mode, w: st.weights };
      });
      samples.push({ t: (Date.now() - t0) / 1000, idx: s.idx, phase: s.phase, time: s.time, playing: s.playing, mode: s.mode, w: s.w.map((x) => Number(x.toFixed(3))) });
      if (!mid && Date.now() - t0 >= 61000) mid = await page.evaluate(() => window.__NAMIYA__.debug.getStats());
      await sleep(200);
    }
    await page.locator('.play-btn').click();
    await sleep(300);
    const after = await page.evaluate(() => window.__NAMIYA__.debug.getStats());
    const idxSeq = [];
    for (const s of samples) if (!idxSeq.length || idxSeq[idxSeq.length - 1] !== s.idx) idxSeq.push(s.idx);
    let wraps = 0;
    for (let i = 1; i < samples.length; i++) if (samples[i].time < samples[i - 1].time) wraps++;
    const mixed = samples.filter((s) => s.w.filter((x) => x > 0.02).length >= 2).length;
    const okSeq = JSON.stringify(idxSeq.slice(0, 9)) === JSON.stringify([0, 1, 2, 3, 0, 1, 2, 3, 0]);
    const checks = {
      seasonSequence: okSeq,
      idxSeq: idxSeq.slice(0, 10),
      midnightWraps: wraps,
      expectedMidnightWraps: 8,
      samples: samples.length,
      mixedWeightSamples: mixed,
      allPlaying: samples.every((s) => s.playing && s.mode === 'both'),
      objectsStable: before.objectCount === after.objectCount && before.meshCount === after.meshCount,
      geometryStableAfterWarmup: mid ? Math.abs(after.geometries - mid.geometries) <= 1 : false,
      texturesStableAfterWarmup: mid ? Math.abs(after.textures - mid.textures) <= 1 : false,
      before: { objects: before.objectCount, geometries: before.geometries, textures: before.textures },
      afterFirstYear: mid ? { objects: mid.objectCount, geometries: mid.geometries, textures: mid.textures } : null,
      afterSecondYear: { objects: after.objectCount, geometries: after.geometries, textures: after.textures },
      errors: diag.consoleErrors.length + diag.pageErrors.length + diag.failedRequests.length,
    };
    result.checks = checks;
    result.pass =
      checks.seasonSequence &&
      checks.midnightWraps >= 8 &&
      checks.allPlaying &&
      checks.mixedWeightSamples > 10 &&
      checks.objectsStable &&
      checks.geometryStableAfterWarmup &&
      checks.texturesStableAfterWarmup &&
      checks.errors === 0;
    result.finishedAt = new Date().toISOString();
    result.durationSeconds = samples.length ? samples[samples.length - 1].t : 0;
    const outDir = path.join(ROOT, 'docs', 'performance');
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'default-two-year-run.json'), JSON.stringify(result, null, 2), 'utf8');
    console.log(JSON.stringify(checks, null, 2));
    console.log(result.pass ? 'DEFAULT TWO-YEAR RUN PASS' : 'DEFAULT TWO-YEAR RUN FAIL');
    process.exitCode = result.pass ? 0 : 1;
  } catch (err) {
    result.error = String(err && err.stack ? err.stack : err);
    fs.mkdirSync(path.join(ROOT, 'docs', 'performance'), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'docs', 'performance', 'default-two-year-run.json'), JSON.stringify(result, null, 2), 'utf8');
    console.error(err);
    process.exitCode = 1;
  } finally {
    await browser.close();
    await server.stop();
  }
})();
