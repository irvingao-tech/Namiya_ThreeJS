const path = require('path');
const { BASE_URL, launchBrowser, waitReady, sleep } = require('./lib.cjs');
(async () => {
  const browser = await launchBrowser();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 1 });
  await page.goto(BASE_URL + '?ui=0&quality=high', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await waitReady(page);
  const out = path.join(__dirname, '..', 'docs', 'screenshots');
  const views = [
    ['front', -25, 42, 0.58, 6.6],
    ['left', -65, 40, 0.58, 6.6],
    ['back', -140, 38, 0.58, 6.6],
    ['rightback', 140, 34, 1, null],
  ];
  const setView = async (season, az, el, factor, targetY) => {
    await page.evaluate(async ({ season, az, el, factor, targetY }) => {
      const api = window.__NAMIYA__.debug;
      api.clearAirParticles();
      api.setWeatherTime(0);
      api.setScene({ season, time: '12:00', mode: 'day', playing: false });
      const { cameraRig } = window.__NAMIYA_INTERNALS__;
      const cam = cameraRig.camera;
      const s = cameraRig.getDebugState();
      const target = targetY !== null ? [0, targetY, 0.2] : s.target;
      const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, d = s.defaultDistance * factor;
      cameraRig.controls.target.set(target[0], target[1], target[2]);
      cam.position.set(target[0] + Math.sin(a) * Math.cos(e) * d, target[1] + Math.sin(e) * d, target[2] + Math.cos(a) * Math.cos(e) * d);
      cam.lookAt(target[0], target[1], target[2]);
      cameraRig.controls.update();
      cam.updateMatrixWorld(true);
      api.applyNow();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }, { season, az, el, factor, targetY });
    await sleep(300);
  };
  for (const [name, az, el, factor, targetY] of views) {
    await setView('winter', az, el, factor, targetY);
    await page.screenshot({ path: path.join(out, `_zz-winter-${name}.png`) });
  }
  // color-coded winter close-ups
  await setView('winter', -25, 42, 0.58, 6.6);
  await page.screenshot({ path: path.join(out, '_zz-winter-base.png') });
  await page.evaluate(() => {
    const { world, scene } = window.__NAMIYA_INTERNALS__;
    const m = world.mats;
    const set = (mat, color) => { mat.color.set(color); mat.metalness = 0; mat.roughness = 1; mat.map = null; mat.needsUpdate = true; };
    set(m.woodTrimMat, 0xff00ff);
    set(m.gutterMat, 0x0000ff);
    set(m.roofCapMat, 0xffff00);
    set(m.roofMetalMat, 0xff0000);
    set(m.roofEdgeMat, 0x00ff00);
    set(m.plasterGableMat, 0x00ffff);
    set(m.woodDarkMat, 0xff8800);
    set(m.galvanizedMat, 0x00ffff);
    for (const mat of m.snowMaterials) { mat.color.set(0xffffff); mat.map = null; mat.needsUpdate = true; }
    scene.traverse((o) => { if (o.isMesh) for (const mm of (Array.isArray(o.material) ? o.material : [o.material])) if (mm) mm.needsUpdate = true; });
    window.__NAMIYA__.debug.applyNow();
  });
  await sleep(350);
  await page.screenshot({ path: path.join(out, '_zz-winter-coded.png') });
  console.log('done');
  await browser.close();
})();
