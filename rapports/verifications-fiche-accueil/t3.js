const { chromium } = require('playwright');
const U = 'http://127.0.0.1:8765/refonte/index.html';
(async () => {
  // 1. Sans JavaScript : les liens de la ronde mènent au classement
  let b = await chromium.launch(); let c = await b.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false }); let p = await c.newPage();
  await p.route(/googletagmanager|google-analytics|sibforms\.com/, x => x.abort());
  await p.goto(U, { waitUntil: 'load' }); await p.waitForTimeout(1500);
  console.log('sans JS :', await p.evaluate(() => ({ scriptingNone: matchMedia('(scripting: none)').matches, pe: getComputedStyle(document.querySelector('.pf')).pointerEvents,
    liens: [...document.querySelectorAll('.pf')].map(a => a.getAttribute('aria-label') + ' -> ' + a.getAttribute('href').split('#')[1]), voile: !!document.querySelector('.fp-voile') })));
  // clic réel sur un logo
  const r = await p.evaluate(() => { const pfs = [...document.querySelectorAll('.pf')].map(e => { const r = e.getBoundingClientRect(); return { id: e.dataset.pf, x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width }; }); return pfs.sort((a, b) => b.w - a.w)[0]; });
  await Promise.all([p.waitForNavigation({ timeout: 5000 }).catch(() => null), p.mouse.click(r.x, r.y)]);
  console.log('clic sans JS sur', r.id, '→', p.url().replace(/^.*refonte\//, ''));
  await p.goto(U); await p.focus('.pf[data-pf="kraken"]'); await Promise.all([p.waitForNavigation({ timeout: 5000 }).catch(() => null), p.keyboard.press('Enter')]);
  console.log('Entrée sans JS →', p.url().replace(/^.*refonte\//, ''));
  await b.close();
  // 2. Barres de défilement visibles : rien ne se décale à l'ouverture
  b = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] }); c = await b.newContext({ viewport: { width: 1440, height: 900 } }); p = await c.newPage();
  await p.route(/googletagmanager|google-analytics|sibforms\.com/, x => x.abort());
  await p.goto(U, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  const mes = () => p.evaluate(() => { const q = s => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return [Math.round(r.left * 10) / 10, Math.round(r.width * 10) / 10]; };
    return { sb: innerWidth - document.documentElement.clientWidth, entete: q('#entete'), enteteLogo: q('#entete a'), titre: q('.hero-title'), podium: q('.bloc-podium') }; });
  const a = await mes();
  await p.evaluate(() => { window.__s = []; new PerformanceObserver(l => { for (const e of l.getEntries()) window.__s.push(e.value); }).observe({ type: 'layout-shift' }); });
  await p.focus('.pf[data-pf="bitvavo"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(500);
  const o = await mes(); await p.keyboard.press('Escape'); await p.waitForTimeout(500); const f = await mes();
  console.log('barre de défilement', a.sb, 'px | avant', JSON.stringify(a), '\n ouverte', JSON.stringify(o), '\n fermée', JSON.stringify(f), '\n décalages', await p.evaluate(() => window.__s));
  await b.close();
})();
