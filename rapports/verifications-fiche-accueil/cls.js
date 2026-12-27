const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const out = [];
  for (const [lab, port] of [['avant', 8797], ['après', 8765]]) for (const L of [390, 1440]) for (let run = 0; run < 2; run++) {
    const mob = L < 900; const c = await b.newContext({ viewport: { width: L, height: mob ? 844 : 900 }, isMobile: mob, hasTouch: mob }); const p = await c.newPage();
    await p.route(/googletagmanager|google-analytics|sibforms\.com/, x => x.abort());
    await p.addInitScript(() => { window.__s = []; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__s.push([e.startTime, e.value]); }).observe({ type: 'layout-shift', buffered: true }); });
    const cdp = await c.newCDPSession(p); await cdp.send('Network.enable'); await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 562.5, downloadThroughput: 1.6 * 1024 * 1024 / 8 * 0.9, uploadThroughput: 750 * 1024 / 8 * 0.9 });
    if (mob) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await p.goto(`http://127.0.0.1:${port}/refonte/index.html`, { waitUntil: 'load', timeout: 120000 }); await p.waitForLoadState('networkidle').catch(() => {}); await p.waitForTimeout(3000);
    const s = await p.evaluate(() => window.__s);
    let best = 0, cur = 0, st = 0, last = -1e9; for (const [t, v] of s) { if (t - last > 1000 || t - st > 5000) { cur = 0; st = t; } cur += v; last = t; best = Math.max(best, cur); }
    out.push(`${lab} ${L} essai ${run + 1} : CLS ${best.toFixed(4)} (${s.length} décalages)`); await c.close(); }
  console.log(out.join('\n')); await b.close(); })();
