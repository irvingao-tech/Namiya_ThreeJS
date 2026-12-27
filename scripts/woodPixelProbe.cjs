const { BASE_URL, launchBrowser, waitReady, sleep } = require('./lib.cjs');
(async () => {
  const browser = await launchBrowser();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 1 });
  await page.goto(BASE_URL + '?ui=0&quality=high', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await waitReady(page);
  const res = await page.evaluate(async () => {
    const api = window.__NAMIYA__.debug;
    api.setScene({ season: 'winter', time: '12:00', mode: 'day', playing: false });
    const { cameraRig, scene, world } = window.__NAMIYA_INTERNALS__;
    const cam = cameraRig.camera;
    const s = cameraRig.getDebugState();
    const az = (-25 * Math.PI) / 180, el = (42 * Math.PI) / 180, d = s.defaultDistance * 0.58;
    const target = [0, 6.6, 0.2];
    cameraRig.controls.target.set(target[0], target[1], target[2]);
    cam.position.set(target[0] + Math.sin(az) * Math.cos(el) * d, target[1] + Math.sin(el) * d, target[2] + Math.cos(az) * Math.cos(el) * d);
    cam.lookAt(target[0], target[1], target[2]);
    cameraRig.controls.update();
    cam.updateMatrixWorld(true);
    cam.updateProjectionMatrix();
    api.applyNow();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    scene.updateMatrixWorld(true);
    const targets = [{ name: 'A', px: 483, py: 945 }, { name: 'B', px: 1345, py: 585 }, { name: 'C', px: 865, py: 97 }];
    const found = {};
    for (const t of targets) found[t.name] = [];
    const woodMat = world.mats.woodTrimMat;
    let meshCount = 0;
    scene.traverse((o) => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      if (!mats.includes(woodMat)) return;
      meshCount++;
      const pos = o.geometry.getAttribute('position');
      const m = o.matrixWorld.elements;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        const wx = m[0] * x + m[4] * y + m[8] * z + m[12];
        const wy = m[1] * x + m[5] * y + m[9] * z + m[13];
        const wz = m[2] * x + m[6] * y + m[10] * z + m[14];
        const v = cam.position.clone().set(wx, wy, wz).project(cam);
        const sx = (v.x + 1) * 0.5 * 1400, sy = (1 - v.y) * 0.5 * 1000;
        for (const t of targets) {
          if (Math.hypot(sx - t.px, sy - t.py) < 22) {
            if (found[t.name].length < 8) found[t.name].push({ screen: [Number(sx.toFixed(1)), Number(sy.toFixed(1))], world: [Number(wx.toFixed(3)), Number(wy.toFixed(3)), Number(wz.toFixed(3))], mesh: o.name });
          }
        }
      }
    });
    return { meshCount, found, camera: cam.position.toArray(), target };
  });
  for (const key of ['A', 'B', 'C']) {
    const unique = [];
    for (const item of res.found[key]) {
      const sig = item.world.join(',');
      if (!unique.some((u) => u.sig === sig)) unique.push({ sig, world: item.world, screen: item.screen });
    }
    console.log(key, JSON.stringify(unique));
  }
  await browser.close();
})();
