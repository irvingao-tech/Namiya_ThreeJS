const { chromium } = require('playwright-core');
const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.NAMIYA_PORT || 4173);
const BASE_URL = process.env.NAMIYA_URL || `http://127.0.0.1:${PORT}/`;

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean);
  for (const c of candidates) if (fs.existsSync(c)) return c;
  throw new Error('未找到 Chrome/Edge，可通过 CHROME_PATH 指定浏览器路径');
}

function httpOk(url) {
  return new Promise((resolve) => {
    const req = http.get(url, (res) => {
      res.resume();
      resolve(res.statusCode >= 200 && res.statusCode < 500);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(1500, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function ensureServer(port = PORT) {
  const url = `http://127.0.0.1:${port}/`;
  if (await httpOk(url)) return { url, started: false, stop: async () => {} };
  const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  const child = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], {
    cwd: ROOT,
    stdio: 'ignore',
    env: { ...process.env, TEMP: path.join(ROOT, '.tmp'), TMP: path.join(ROOT, '.tmp'), npm_config_cache: path.join(ROOT, '.npm-cache') },
  });
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    if (await httpOk(url)) {
      return {
        url,
        started: true,
        stop: async () => {
          try {
            child.kill();
          } catch {
            /* ignore */
          }
        },
      };
    }
    await sleep(200);
  }
  try {
    child.kill();
  } catch {
    /* ignore */
  }
  throw new Error(`预览服务器未能在 ${url} 启动，请先运行 npm run build`);
}

async function launchBrowser() {
  return chromium.launch({
    executablePath: process.env.CHROME_PATH || findChrome(),
    headless: process.env.HEADED !== '1',
    args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
}

function attachDiagnostics(page) {
  const diag = { consoleErrors: [], consoleWarnings: [], pageErrors: [], failedRequests: [], badResponses: [], requests: 0 };
  page.on('console', (msg) => {
    const t = msg.type();
    if (t === 'error') diag.consoleErrors.push(msg.text());
    else if (t === 'warning') diag.consoleWarnings.push(msg.text());
  });
  page.on('pageerror', (err) => diag.pageErrors.push(String(err && err.message ? err.message : err)));
  page.on('request', () => {
    diag.requests++;
  });
  page.on('requestfailed', (req) => diag.failedRequests.push(`${req.method()} ${req.url()} :: ${req.failure() ? req.failure().errorText : 'failed'}`));
  page.on('response', (res) => {
    if (res.status() >= 400) diag.badResponses.push(`${res.status()} ${res.url()}`);
  });
  return diag;
}

async function waitReady(page, timeout = 60000) {
  await page.waitForFunction(() => window.__NAMIYA__ && window.__NAMIYA__.isReady === true, null, { timeout });
  await page.waitForFunction(() => {
    const el = document.getElementById('loading');
    return !el || el.classList.contains('is-done');
  }, null, { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(200);
}

async function getState(page) {
  return page.evaluate(() => window.__NAMIYA__.debug.getState());
}

module.exports = { ROOT, PORT, BASE_URL, findChrome, ensureServer, launchBrowser, attachDiagnostics, waitReady, getState, sleep };
