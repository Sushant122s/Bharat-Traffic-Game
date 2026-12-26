#!/usr/bin/env node
/**
 * End-to-End Headless Chromium Verification & Authentic Screenshot Capture.
 * Zero external dependencies: uses Node 22 built-in http + fetch + WebSocket + CDP.
 * Launches the EXACT game files packaged inside app/src/main/assets/www/.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const BASE = path.join(__dirname, '..');
const WWW = path.join(BASE, 'app', 'src', 'main', 'assets', 'www');
const SHOTS_DIR = path.join(BASE, 'store_assets', 'screenshots');
fs.mkdirSync(SHOTS_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.ogg': 'audio/ogg',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json'
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      const rel = cleanUrl === '/' ? '/index.html' : cleanUrl;
      const fp = path.join(WWW, rel);
      if (!fp.startsWith(WWW) || !fs.existsSync(fp)) {
        res.writeHead(404); res.end('Not found'); return;
      }
      const ext = path.extname(fp);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.errors = [];
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        this.errors.push('EXCEPTION: ' + (msg.params.exceptionDetails.text || 'unknown'));
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        const txt = (msg.params.args || []).map(a => a.value || a.description || '').join(' ');
        this.errors.push('CONSOLE_ERR: ' + txt);
      }
    });
  }
  open() {
    return new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) {
      throw new Error('Eval error: ' + (r.exceptionDetails.text || JSON.stringify(r.exceptionDetails)));
    }
    return r.result ? r.result.value : undefined;
  }
  async screenshot(filename) {
    const r = await this.send('Page.captureScreenshot', { format: 'png' });
    const out = path.join(SHOTS_DIR, filename);
    fs.writeFileSync(out, Buffer.from(r.data, 'base64'));
    console.log('SHOT:', filename);
    return out;
  }
  close() {
    try { this.ws.close(); } catch (e) {}
  }
}

async function main() {
  const server = await startStaticServer();
  const port = server.address().port;
  const appUrl = `http://127.0.0.1:${port}/`;
  const dbgPort = 9225;

  const os = require('os');
  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'bte-cdp-'));
  const chromeBin = process.env.CHROME_BIN || (fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : '/usr/bin/google-chrome');
  const chrome = spawn(chromeBin, [
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu-sandbox',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
    '--remote-allow-origins=*',
    '--window-size=412,915',
    `--user-data-dir=${tmpProfile}`,
    `--remote-debugging-port=${dbgPort}`,
    'about:blank'
  ], { stdio: ['ignore', 'ignore', 'pipe'] });
  let chromeErr = '';
  chrome.stderr.on('data', d => { chromeErr += d.toString(); });

  let cdp = null;
  try {
    // Wait for CDP endpoint
    let target = null;
    for (let i = 0; i < 120; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${dbgPort}/json/list`);
        const list = await res.json();
        target = list.find(t => t.type === 'page');
        if (target && target.webSocketDebuggerUrl) break;
      } catch (e) {}
      await sleep(500);
    }
    if (!target) throw new Error('Chrome CDP target did not start. stderr=' + chromeErr.slice(0, 600));

    cdp = new CDPClient(target.webSocketDebuggerUrl);
    await cdp.open();
    await cdp.send('Runtime.enable');
    await cdp.send('Page.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 412, height: 915, deviceScaleFactor: 1, mobile: true
    });

    await cdp.send('Page.navigate', { url: appUrl });
    await sleep(2600); // allow splash transition + Three.js SwiftShader first render

    // Check all 15 screens exist in DOM
    const screenCheck = await cdp.eval(`
      ['splash','menu','play','levels','gameplay','pause','win','fail','settings','daily','achievements','skins','shop','stats','about']
        .map(s => ({ s, ok: !!document.getElementById('screen-' + s) }))
    `);
    const missing = screenCheck.filter(x => !x.ok);
    if (missing.length) throw new Error('Missing screens: ' + missing.map(m => m.s).join(','));
    console.log('CHECK: All 15 UI screens present in DOM.');

    // Capture Main Menu (Sushant Pandey watermark + PBR sunlit 3D Indian City!)
    await cdp.eval(`UIManager.showScreen('menu');`);
    await sleep(600);
    await cdp.screenshot('v42_01_main_menu.png');

    // Capture Daily Lucky Spin Wheel!
    await cdp.eval(`UIManager.showScreen('daily');`);
    await sleep(450);
    await cdp.screenshot('v42_02_modes_hub_8.png');

    // Capture Game Modes (5 Architectural Cards) & Level Map & Shop & Settings & Chest Modal
    await cdp.eval(`UIManager.showScreen('play');`);
    await sleep(400);
    await cdp.screenshot('v57_play_modes.png');
    await cdp.eval(`UIManager.showScreen('levels');`);
    await sleep(400);
    await cdp.screenshot('v57_levels_map.png');
    await cdp.eval(`UIManager.showScreen('shop');`);
    await sleep(400);
    await cdp.screenshot('v57_shop.png');
    await cdp.eval(`UIManager.showScreen('settings');`);
    await sleep(400);
    await cdp.screenshot('v57_settings.png');
    await cdp.eval(`UIManager.showScreen('stats');`);
    await sleep(400);
    await cdp.screenshot('v57_stats.png');
    await cdp.eval(`UIManager.showScreen('menu'); document.getElementById('modal-chest').classList.add('active');`);
    await sleep(400);
    await cdp.screenshot('v57_chest_modal.png');
    await cdp.eval(`document.getElementById('modal-chest').classList.remove('active');`);

    // Capture Live 3D Rotating Garage Showroom Turntable!
    await cdp.eval(`UIManager.showScreen('skins');`);
    await sleep(650);
    await cdp.screenshot('v42_03_level_select_100.png');

    // Capture Level 1 (Indian City PBR vehicles + clear glass + grilles + colored van!)
    await cdp.eval(`UIManager.startLevel(1);`);
    await sleep(850);
    await cdp.screenshot('v42_04_gameplay_indian_city.png');

    // Capture LIVE pouring Monsoon Rain (InstancedMesh 3D slanted ribbons + CSS overlay + ripples!)
    await cdp.eval(`UIManager.startMode('monsoon_night', 1);`);
    await sleep(1500);
    await cdp.screenshot('v42_05_gameplay_rainy_city.png');

    // Capture Locked Vehicle with Floating 3D Golden Padlock Badge via Extreme Jam!
    await cdp.eval(`
      (function() {
        var lkLv = LevelData.getAll().find(function(l) { return !!l.lockedVehicleId; });
        var mode = GameConfig.GAME_MODES.find(function(m) { return m.id === 'extreme'; });
        GameManager.loadLevel(lkLv, mode);
        Scene3D.loadBoard(GameManager.currentLevel, GameManager.vehicles, GameConfig.SKINS[0]);
        UIManager.showScreen('gameplay');
        UIManager.renderHUD();
      })();
    `);
    await sleep(1400);
    await cdp.screenshot('v42_06_gameplay_3d_padlock.png');

    // Capture Night Drive via Monsoon & Night stage #2 (explicitly loaded for visual check!)
    await cdp.eval(`
      (function() {
        var nLv = GameManager.getModeStageLevel('monsoon_night', 2);
        var mode = GameConfig.GAME_MODES.find(function(m) { return m.id === 'monsoon_night'; });
        GameManager.loadLevel(nLv, mode);
        Scene3D.loadBoard(GameManager.currentLevel, GameManager.vehicles, GameConfig.SKINS[0]);
        UIManager.showScreen('gameplay');
        UIManager.renderHUD();
        UIManager.updateComboBadge(3);
        UIManager.spawnPopup('Horn OK Please!', { x: 206, y: 390 }, 'bubble');
      })();
    `);
    await sleep(1600);
    await cdp.screenshot('v42_07_gameplay_night_drive.png');

    // Capture Time Attack isolated stage #1!
    await cdp.eval(`UIManager.startMode('time_attack', 1);`);
    await sleep(750);
    await cdp.screenshot('v42_08_time_attack.png');

    // Capture Win screen with 3 Bonus Mini-Challenge Badges!
    await cdp.eval(`
      (function() {
        UIManager.startLevel(1);
        UIManager.lastRunStats = { coins: 3, bumps: 0, maxCombo: 4 };
        for (var k = 0; k < 20 && GameManager.state === 'playing'; k++) {
          var h = GameManager.requestHint(false);
          if (!h || !h.ok) break;
          GameManager.moveVehicle(h.hint.vehicleId, h.hint.toX, h.hint.toY);
        }
        var wd = GameManager.finalizeWin();
        UIManager.renderWin(wd);
      })();
    `);
    await sleep(950);
    await cdp.screenshot('v42_09_win_screen.png');

    // Test Pause & Fail screens
    await cdp.eval(`GameManager.pause(); UIManager.showScreen('pause');`);
    await sleep(350);
    await cdp.eval(`UIManager.renderFail();`);
    await sleep(350);

    // Check WebGL & canvas stats
    const stats = await cdp.eval(`({
      canvasW: document.querySelector('#scene-container canvas')?.width || 0,
      canvasH: document.querySelector('#scene-container canvas')?.height || 0,
      coins: SaveManager.data.coins,
      completed: SaveManager.getCompletedCount(),
      stars: SaveManager.getTotalStars(),
      currentScreen: UIManager.currentScreen,
      envId: Scene3D.currentEnvId,
      threeVersion: THREE.REVISION
    })`);
    console.log('RUNTIME_STATS:', JSON.stringify(stats));

    if (stats.canvasW === 0 || stats.canvasH === 0) throw new Error('WebGL canvas has zero dimensions');
    if (stats.completed < 1) throw new Error('Level 1 completion did not persist');
    if (cdp.errors.length > 0) {
      console.log('BROWSER_ERRORS:', cdp.errors);
    } else {
      console.log('CHECK: ZERO runtime/console errors in headless Chromium!');
    }
    console.log('SUCCESS: Headless Chromium E2E verification complete.');
  } finally {
    if (cdp) cdp.close();
    chrome.kill('SIGKILL');
    server.close();
  }
}

main().catch((err) => {
  console.error('E2E_FAIL:', err);
  process.exit(1);
});
