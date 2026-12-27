const { chromium } = require('playwright');
const U = 'http://127.0.0.1:8765/refonte/index.html';
(async () => { const b = await chromium.launch(); const err = [];
  const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await c.newPage();
  await p.route(/googletagmanager|google-analytics|sibforms\.com/, x => x.abort());
  p.on('pageerror', e => err.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text())) err.push(m.text()); });
  await p.goto(U, { waitUntil: 'load' }); await p.waitForTimeout(1200);
  const act = () => p.evaluate(() => { const a = document.activeElement; return (a.getAttribute('aria-label') || a.textContent || a.className).trim().replace(/\s+/g, ' ').slice(0, 40); });
  console.log('lecteurs d\'écran : ancêtre aria-hidden de la ronde ?', await p.evaluate(() => !!document.querySelector('.pf').closest('[aria-hidden="true"]')), '| aria-haspopup', await p.evaluate(() => document.querySelector('.pf').getAttribute('aria-haspopup')));
  await p.focus('.pf[data-pf="bitpanda"]'); await p.waitForTimeout(300);
  console.log('focus clavier sur la ronde : pause', await p.evaluate(() => getComputedStyle(document.querySelector('.carousel-ring .pf')).animationPlayState));
  await p.keyboard.press('Enter'); await p.waitForTimeout(400);
  const ordre = []; for (let i = 0; i < 12; i++) { await p.keyboard.press('Tab'); ordre.push(await act()); }
  console.log('Tab x12 :', ordre.join(' > '));
  const inv = []; for (let i = 0; i < 3; i++) { await p.keyboard.press('Shift+Tab'); inv.push(await act()); }
  console.log('Maj+Tab x3 :', inv.join(' > '));
  // précédente jusqu'au 1er : le focus passe sur "suivante"
  await p.focus('.fp-prec'); await p.keyboard.press('Enter'); await p.waitForTimeout(250);
  console.log('après précédente :', await p.evaluate(() => document.querySelector('#fp-nom').textContent), '| focus', await act());
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(250); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(250);
  console.log('flèche droite x2 :', await p.evaluate(() => document.querySelector('#fp-nom').textContent + ' | annonce : ' + document.querySelector('.fp [aria-live]').textContent));
  // infobulle spot : Échap ferme d'abord la bulle
  await p.focus('.fp .infobulle'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
  console.log('infobulle ouverte :', await p.evaluate(() => { const b = document.querySelector('.infobulle-bulle'); return b && getComputedStyle(b).visibility !== 'hidden' && b.textContent.slice(0, 60); }));
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  console.log('Échap 1 : fiche ouverte ?', await p.evaluate(() => !document.querySelector('.fp-voile').hidden), '| bulle', await p.evaluate(() => document.querySelector('.infobulle[aria-expanded="true"]') ? 'ouverte' : 'fermée'));
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  console.log('Échap 2 : fiche ouverte ?', await p.evaluate(() => !document.querySelector('.fp-voile').hidden), '| focus rendu à', await act());
  // Ctrl + clic et clic du milieu sur la plateforme au premier plan : pas de fiche, le lien s'ouvre normalement
  await p.mouse.move(5, 5); await p.waitForTimeout(400);
  const r = await p.evaluate(() => { const pfs = [...document.querySelectorAll('.pf')].map(e => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width }; }); return pfs.sort((a, b) => b.w - a.w)[0]; });
  await p.mouse.move(r.x, r.y); await p.waitForTimeout(500);
  const hot = await p.evaluate(() => { const h = document.querySelector('.pf-hot.on .pf-hot-logo'); const q = h.getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; });
  const [popup] = await Promise.all([c.waitForEvent('page', { timeout: 4000 }).catch(() => null), p.keyboard.down('Control').then(() => p.mouse.click(hot.x, hot.y)).then(() => p.keyboard.up('Control'))]);
  await p.waitForTimeout(400);
  console.log('Ctrl+clic : fiche ouverte ?', await p.evaluate(() => !document.querySelector('.fp-voile').hidden), '| nouvel onglet', popup ? popup.url().replace(/^.*refonte\//, '') : 'aucun');
  // mouvement réduit : rien n'anime
  const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }); const q = await c2.newPage();
  await q.route(/googletagmanager|google-analytics|sibforms\.com/, x => x.abort());
  await q.goto(U); await q.waitForTimeout(1000); await q.focus('.pf[data-pf="kraken"]'); await q.keyboard.press('Enter');
  console.log('mouvement réduit : animations en cours juste après l\'ouverture', await q.evaluate(() => document.getAnimations().filter(a => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.fp-voile')).length),
    '| fiche à sa place', await q.evaluate(() => getComputedStyle(document.querySelector('.fp')).transform));
  await q.keyboard.press('Escape'); console.log('fermeture instantanée :', await q.evaluate(() => document.querySelector('.fp-voile').hidden));
  console.log('erreurs', err); await b.close(); })();
