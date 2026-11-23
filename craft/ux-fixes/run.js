// Replays a persona's action list from a fresh phone-emulated browser, screenshots after
// every action into results/<id>/NN.png, then describes the final screen.
// Usage: node run.js <persona-id>   (reads results/<id>/actions.json)
const { chromium, devices } = require('playwright');
const fs = require('fs'), path = require('path');
const id = process.argv[2];
const P = JSON.parse(fs.readFileSync(path.join(__dirname, 'personas.json')))[id];
const dir = path.join(__dirname, process.env.RESULTS || 'results', id);
const actions = JSON.parse(fs.readFileSync(path.join(dir, 'actions.json')));
const BASE = process.env.BASE || 'http://localhost:4350';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices[P.device], colorScheme: P.theme, deviceScaleFactor: 1 });
  const blocked = new Set();
  await ctx.route('**/*', route => {
    const u = new URL(route.request().url());
    if (u.hostname === 'localhost') return route.continue();
    if (u.hostname === 'matthewpaver.github.io') {
      const local = BASE + u.pathname + u.search;
      return route.continue({ url: local });
    }
    blocked.add(u.hostname); return route.abort();
  });
  const page = await ctx.newPage();
  if (P.network === 'slow3g') {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 400, downloadThroughput: 400 * 1024 / 8, uploadThroughput: 400 * 1024 / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  if (P.textScale !== 1) await page.addInitScript(s => { const st = document.createElement('style'); st.textContent = `html{font-size:${s * 100}% !important}`; const add = () => { const r = document.documentElement; if (r) { r.style.setProperty('font-size', (s*100)+'%', 'important'); return true; } return false; }; if (!add()) { const mo = new MutationObserver(() => { if (add()) mo.disconnect(); }); mo.observe(document, { childList: true }); } }, P.textScale);
  const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  let n = 0, lastLoad = null;
  for (const a of actions) {
    const t0 = Date.now();
    try {
      if (a.type === 'goto') { await page.goto(a.url.startsWith('http') ? a.url : BASE + a.url, { waitUntil: 'load', timeout: 60000 }); }
      else if (a.type === 'tapText') { await page.getByText(a.text, { exact: !!a.exact }).nth(a.nth || 0).tap({ timeout: 8000 }); }
      else if (a.type === 'tapRole') { await page.getByRole(a.role, { name: a.name, exact: !!a.exact }).nth(a.nth || 0).tap({ timeout: 8000 }); }
      else if (a.type === 'tapXY') { await page.touchscreen.tap(a.x, a.y); }
      else if (a.type === 'scroll') { await page.mouse.wheel(0, a.dy); }
      else if (a.type === 'back') { await page.goBack({ timeout: 15000 }); }
      else if (a.type === 'key') { await page.keyboard.press(a.key); }
      else if (a.type === 'type') { await page.keyboard.type(a.text); }
      else if (a.type === 'wait') { await page.waitForTimeout(a.ms); }
      await page.waitForLoadState('load', { timeout: 30000 }).catch(() => {});
      await page.waitForTimeout(a.settle ?? 450);
      a.result = 'ok';
    } catch (e) { a.result = 'FAILED: ' + e.message.split('\n')[0]; }
    a.ms = Date.now() - t0;
    n++; await page.screenshot({ path: path.join(dir, String(n).padStart(2, '0') + '.png') });
  }
  const info = await page.evaluate(kb => {
    const vis = e => { const r = e.getBoundingClientRect(); return r.width && r.height && r.bottom > 0 && r.top < innerHeight; };
    const els = [...document.querySelectorAll('a,button,summary,input,select,[role=button],[role=tab]')].filter(vis).map(e => { const r = e.getBoundingClientRect(); return `${e.tagName.toLowerCase()} "${(e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ').slice(0, 60)}" at ${Math.round(r.x + r.width / 2)},${Math.round(r.y + r.height / 2)} size ${Math.round(r.width)}x${Math.round(r.height)}${r.height < 44 || r.width < 24 ? ' SMALL' : ''}`; });
    const f = document.activeElement; let focus = null;
    if (f && f !== document.body) { const c = getComputedStyle(f); const r = f.getBoundingClientRect(); focus = `${f.tagName.toLowerCase()} "${(f.getAttribute('aria-label') || f.textContent).trim().replace(/\s+/g, ' ').slice(0, 60)}" outline=${c.outlineStyle} ${c.outlineWidth} onscreen=${r.bottom > 0 && r.top < innerHeight}`; }
    return { url: location.href, title: document.title, scrollY: Math.round(scrollY), pageHeight: document.documentElement.scrollHeight, viewport: `${innerWidth}x${innerHeight}`, overflowX: document.documentElement.scrollWidth > innerWidth, focus, interactiveOnScreen: els.slice(0, 40) };
  });
  let aria = null; if (P.keyboardOnly) { try { aria = await page.locator('body').ariaSnapshot(); aria = aria.slice(0, 6000); } catch (e) { aria = 'n/a'; } }
  console.log(JSON.stringify({ steps: actions.map((a, i) => `${String(i + 1).padStart(2, '0')} ${a.type} ${a.text || a.name || a.url || a.key || a.dy || ''} -> ${a.result} (${a.ms} ms)`), final: info, errors: errors.slice(0, 10), blockedExternalHosts: [...blocked], ariaSnapshot: aria }, null, 1));
  await b.close();
})();
