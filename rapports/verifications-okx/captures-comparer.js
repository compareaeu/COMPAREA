// Comparer OKX / Crypto.com à 390 et 1280, avant / après : seul l'en-tête du site est masqué (l'en-tête du tableau reste visible)
const { chromium } = require('playwright');
const AV = 'http://127.0.0.1:8794/', AP = 'http://127.0.0.1:8765/refonte/';
(async () => { const b = await chromium.launch();
  for (const L of [390, 1280]) for (const [k, base] of [['avant', AV], ['apres', AP]]) {
    const c = await b.newContext(Object.assign(L < 900 ? { viewport: { width: L, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: L, height: 900 } }, { deviceScaleFactor: 2 }));
    const p = await c.newPage(); await p.route(/googletagmanager|google-analytics|sibforms\.com/, x => x.abort());
    await p.goto(base + 'comparer-2-plateformes-crypto.html?a=okx&b=crypto', { waitUntil: 'load' }); await p.waitForLoadState('networkidle').catch(() => {});
    await p.evaluate(() => document.fonts.ready); await p.waitForFunction(() => document.querySelectorAll('#h2hCorps .h2h-attente').length === 0); await p.waitForTimeout(400);
    const caches = await p.evaluate(() => { const h = document.getElementById('h2h'); const out = [];
      document.querySelectorAll('body *').forEach(e => { if (/^(fixed|sticky)$/.test(getComputedStyle(e).position) && !h.contains(e)) { e.style.visibility = 'hidden'; out.push(e.tagName.toLowerCase() + (e.id ? '#' + e.id : '')); } }); return out; });
    await p.locator('#h2h').screenshot({ path: `captures/comparer-okx-crypto-${L}-${k}.png` });
    console.log(L, k, 'masqués :', caches.join(', ') || 'aucun'); await c.close(); }
  await b.close(); })();
