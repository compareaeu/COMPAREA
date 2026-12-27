const { chromium } = require('playwright');
const U = 'http://127.0.0.1:8765/refonte/index.html';
const OUT = '/home/user/comparea/rapports/captures-fiche-accueil-27-12-2026/';
const lum = h => { const c = h.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return ((x + 0.05) / (y + 0.05)).toFixed(2); };
(async () => {
  const b = await chromium.launch(); const err = []; const res = {};
  for (const L of [1440, 820, 390, 320]) {
    const mob = L < 900;
    const c = await b.newContext({ viewport: { width: L, height: mob ? 844 : 900 }, isMobile: mob, hasTouch: mob, deviceScaleFactor: 2 });
    const p = await c.newPage();
    await p.route(/googletagmanager|google-analytics|sibforms\.com/, x => x.abort());
    p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED|net::/.test(m.text())) err.push(L + ' ' + m.text()); }); p.on('pageerror', e => err.push(L + ' ' + e.message));
    await p.goto(U, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200);
    for (const id of ['bitvavo', 'kraken', 'traderepublic']) {
      await p.focus(`.pf[data-pf="${id}"]`); await p.keyboard.press('Enter'); await p.waitForTimeout(450);
      const m = await p.evaluate(() => { const bx = document.querySelector('.fp'); const r = bx.getBoundingClientRect();
        const petits = [...bx.querySelectorAll('a, button')].filter(e => e.getClientRects().length).map(e => { const q = e.getBoundingClientRect(); return { t: (e.getAttribute('aria-label') || e.textContent).trim().slice(0, 30), w: Math.round(q.width), h: Math.round(q.height) }; }).filter(o => o.h < 44 || o.w < 44);
        const deb = [...bx.querySelectorAll('*')].filter(e => { const q = e.getBoundingClientRect(); return q.width && (q.right > r.right + 0.5 || q.left < r.left - 0.5); }).map(e => e.className || e.tagName).slice(0, 5);
        const couleurs = [...new Set([...bx.querySelectorAll('h2,h3,p,dt,dd,li span,a,.fp-chiffre,.fp-lib,strong')].filter(e => e.getClientRects().length).map(e => getComputedStyle(e).color + '|' + (e.closest('.fp-partenaire') ? 'rgb(0, 229, 196)' : 'rgb(11, 20, 38)')))];
        return { box: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)], scrollH: bx.scrollHeight, sw: document.documentElement.scrollWidth, vw: innerWidth, petits, deb, couleurs,
          lignes: [...bx.querySelectorAll('.fp-frais dt')].map(e => e.textContent), nbPlus: bx.querySelectorAll('.fp-plus li').length, nbMoins: bx.querySelectorAll('.fp-moins li').length,
          partenaire: (bx.querySelector('.fp-partenaire') || {}).href || null, rel: (bx.querySelector('.fp-partenaire') || { rel: '' }).rel, liens: [...bx.querySelectorAll('.fp-liens a')].map(a => a.getAttribute('href')) }; });
      m.contrastes = m.couleurs.map(s => { const [f, g] = s.split('|'); return f + ' sur ' + g + ' = ' + ratio(f, g); });
      delete m.couleurs; res[L + ' ' + id] = m;
      await p.screenshot({ path: `${OUT}fiche-${id}-${L}.png` });
      if (m.scrollH > m.box[3] + 4) { await p.evaluate(() => { const bx = document.querySelector('.fp'); bx.scrollTop = bx.scrollHeight; }); await p.waitForTimeout(200); await p.screenshot({ path: `${OUT}fiche-${id}-${L}-bas.png` }); }
      await p.keyboard.press('Escape'); await p.waitForTimeout(350);
    }
    await c.close();
  }
  console.log(JSON.stringify(res, null, 1)); console.log('erreurs', err); await b.close();
})();
