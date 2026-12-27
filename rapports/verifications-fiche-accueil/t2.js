const { chromium, devices } = require('playwright');
const U = 'http://127.0.0.1:8765/refonte/index.html';
(async () => { const b = await chromium.launch(); const err = [];
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); const p = await c.newPage();
  await p.route(/googletagmanager|google-analytics|sibforms\.com/, x => x.abort());
  p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text())) err.push(m.text()); }); p.on('pageerror', e => err.push(e.message));
  await p.goto(U, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1800);
  await p.evaluate(() => document.querySelector('.space-carousel').scrollIntoView({ block: 'center' })); await p.waitForTimeout(600);
  const r = await p.evaluate(() => { const pfs = [...document.querySelectorAll('.pf')].map(e => { const r = e.getBoundingClientRect(); return { id: e.dataset.pf, x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width }; }); return pfs.sort((a, b) => b.w - a.w)[0]; });
  await p.touchscreen.tap(r.x, r.y); await p.waitForTimeout(500);
  const e1 = await p.evaluate(() => { const v = document.querySelector('.fp-voile'); return { url: location.href, ouvert: !!v && !v.hidden, nom: v && document.querySelector('#fp-nom').textContent }; });
  console.log('toucher', r.id, e1);
  await p.screenshot({ path: 'captures/t2-390-toucher.png' });
  const g = await p.evaluate(() => { const b = document.querySelector('.fp').getBoundingClientRect(); return { top: b.top, bottom: b.bottom, left: b.left, width: b.width, h: innerHeight, sw: document.documentElement.scrollWidth }; }); console.log('panneau', g);
  // balayage vers la gauche (suivante) par CDP
  const cdp = await c.newCDPSession(p);
  async function swipe(x0, x1, y) { const pts = 8; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y }] });
    for (let i = 1; i <= pts; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + (x1 - x0) * i / pts, y }] }); await p.waitForTimeout(16); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(400); }
  const avant = await p.evaluate(() => document.querySelector('#fp-nom').textContent);
  await swipe(320, 80, g.top + 300); const apres = await p.evaluate(() => ({ nom: document.querySelector('#fp-nom').textContent, ouvert: !document.querySelector('.fp-voile').hidden }));
  await swipe(80, 320, g.top + 300); const retour = await p.evaluate(() => document.querySelector('#fp-nom').textContent);
  console.log('balayage', avant, '→', apres, '→', retour);
  // défilement vertical dans le panneau, page derrière immobile
  const y0 = await p.evaluate(() => scrollY);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 200, y: g.top + 500 }] });
  for (let i = 1; i <= 8; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 200, y: g.top + 500 - i * 40 }] }); await p.waitForTimeout(16); }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(600);
  console.log('défilement : fiche', await p.evaluate(() => document.querySelector('.fp').scrollTop), '| page', y0, '→', await p.evaluate(() => scrollY));
  // toucher à côté (au-dessus du panneau)
  if (g.top > 30) { await p.touchscreen.tap(195, g.top / 2); await p.waitForTimeout(500); }
  console.log('toucher à côté :', await p.evaluate(() => ({ ouvert: !document.querySelector('.fp-voile').hidden, actif: document.activeElement.getAttribute('aria-label') })));
  console.log('erreurs', err); await b.close(); })();
