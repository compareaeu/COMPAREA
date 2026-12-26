// Vérifications de la commande OKX : avant = commit des accroches (port 8794), après = refonte/ (port 8765).
const { chromium } = require('playwright'); const fs = require('fs');
const AV = 'http://127.0.0.1:8794/', AP = 'http://127.0.0.1:8765/refonte/';
const R = {}; const sauver = () => fs.writeFileSync('verif-okx.json', JSON.stringify(R, null, 1));
const BLOQUE = /googletagmanager|google-analytics|sibforms\.com/;
async function ctx(b, L, dsf) { return b.newContext(Object.assign(L < 900 ? { viewport: { width: L, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: L, height: 900 } }, { deviceScaleFactor: dsf || 1 })); }
async function page(c, erreurs) { const p = await c.newPage(); await p.route(BLOQUE, x => x.abort());
  if (erreurs) { p.on('console', m => { if (m.type() === 'error') erreurs.push(m.text()); }); p.on('pageerror', e => erreurs.push('pageerror ' + e.message)); } return p; }
async function pret(p) { await p.waitForLoadState('networkidle').catch(() => {}); await p.evaluate(() => document.fonts.ready); }
const cacherFixes = p => p.evaluate(() => document.querySelectorAll('body *').forEach(e => { if (/^(fixed|sticky)$/.test(getComputedStyle(e).position)) e.style.visibility = 'hidden'; }));
const IDS = ['coinbase', 'kraken', 'bitpanda', 'okx', 'crypto', 'bitvavo', 'coinhouse', 'traderepublic', 'swissborg', 'binance'];
const lireH2H = p => p.evaluate(() => [...document.querySelectorAll('#h2hCorps tr[data-ligne]')].map(tr => { const td = tr.querySelectorAll('td'); const th = tr.querySelector('th');
  return { ligne: tr.dataset.ligne, libelle: th ? th.innerText.replace(/\s+/g, ' ').trim() : '', a: td[0].innerText.replace(/\s+/g, ' ').trim() + ' {' + td[0].className + '}', b: td[1].innerText.replace(/\s+/g, ' ').trim() + ' {' + td[1].className + '}' }; }));
(async () => {
  const b = await chromium.launch();
  // 1. Comparer : les 45 paires, avant / après, ligne par ligne
  { const res = { AV: {}, AP: {} };
    for (const [k, base] of [['AV', AV], ['AP', AP]]) { const c = await ctx(b, 1280); const p = await page(c);
      for (let i = 0; i < IDS.length; i++) for (let j = i + 1; j < IDS.length; j++) {
        await p.goto(base + `comparer-2-plateformes-crypto.html?a=${IDS[i]}&b=${IDS[j]}`, { waitUntil: 'load' });
        await p.waitForFunction(() => document.querySelectorAll('#h2hCorps .h2h-attente').length === 0 && document.querySelectorAll('#h2hCorps tr[data-ligne]').length > 0);
        const sel = await p.evaluate(() => [document.getElementById('h2hLeft').value, document.getElementById('h2hRight').value]);
        if (sel[0] !== IDS[i] || sel[1] !== IDS[j]) throw new Error('paire non appliquée ' + IDS[i] + '/' + IDS[j] + ' → ' + sel);
        res[k][IDS[i] + '/' + IDS[j]] = await lireH2H(p); }
      await c.close(); }
    const ecarts = []; for (const paire of Object.keys(res.AV)) res.AV[paire].forEach((l, n) => { const m = res.AP[paire][n];
      if (l.ligne !== m.ligne || l.libelle !== m.libelle) ecarts.push(paire + ' : ligne ' + l.ligne + ' (' + l.libelle + ') → ' + m.ligne + ' (' + m.libelle + ')');
      for (const cote of ['a', 'b']) if (l[cote] !== m[cote]) ecarts.push(paire + ' | ' + l.libelle + ' | ' + (cote === 'a' ? paire.split('/')[0] : paire.split('/')[1]) + ' : ' + l[cote] + '  →  ' + m[cote]); });
    R.comparer = { paires: Object.keys(res.AV).length, libelles: res.AP['okx/crypto'].map(l => l.ligne + ' = « ' + l.libelle + ' »'), ecarts, okxCrypto: { avant: res.AV['okx/crypto'], apres: res.AP['okx/crypto'] } }; sauver();
    console.log('Comparer :', R.comparer.paires, 'paires,', ecarts.length, 'écarts'); }
  // 2. Méthodologie : tableau des notes, avant / après
  { const lire = async base => { const c = await ctx(b, 1280); const p = await page(c); await p.goto(base + 'methodologie.html', { waitUntil: 'load' }); await pret(p);
      const t = await p.evaluate(() => [...document.querySelectorAll('.notes-table tbody tr')].map(tr => { const td = [...tr.querySelectorAll('td')];
        return { nom: td[0].innerText.trim(), notes: td.slice(1, 8).map(x => ({ v: x.innerText.trim(), cls: x.className, tip: x.getAttribute('data-tip') })), score: td[8].innerText.trim() }; }));
      const para = await p.evaluate(() => [...document.querySelectorAll('p')].map(x => x.innerText).find(x => x.startsWith('Concrètement, le classement actuel')));
      await c.close(); return { t, para }; };
    const av = await lire(AV), ap = await lire(AP);
    const ecarts = []; for (const r of av.t) { const s = ap.t.find(x => x.nom === r.nom); if (!s) { ecarts.push('ligne disparue ' + r.nom); continue; }
      r.notes.forEach((n, i) => { for (const f of ['v', 'cls', 'tip']) if (n[f] !== s.notes[i][f]) ecarts.push(r.nom + ' critère ' + (i + 1) + ' ' + f + ' : ' + JSON.stringify(n[f]) + ' → ' + JSON.stringify(s.notes[i][f])); });
      if (r.score !== s.score) ecarts.push(r.nom + ' score : ' + r.score + ' → ' + s.score); }
    const attendu = '4/10 — Service client en français annoncé par OKX (communiqué du 18/02/2025) ; canaux et délais non testés.';
    const tipOkx = ap.t.find(x => x.nom === 'OKX').notes[4].tip;
    const scores = ap.t.map(x => parseFloat(x.score));
    R.methodologie = { ordreAvant: av.t.map(x => x.nom + ' ' + x.score), ordreApres: ap.t.map(x => x.nom + ' ' + x.score), trieDecroissant: scores.every((s, i) => i === 0 || scores[i - 1] >= s), ecarts,
      infobulleIdentique: tipOkx === attendu, infobulleOctets: Buffer.from(tipOkx).toString('hex') === Buffer.from(attendu).toString('hex'), infobulle: tipOkx, paraAvant: av.para, paraApres: ap.para }; sauver();
    console.log('Méthodologie :', ecarts.length, 'écarts ; trié :', R.methodologie.trieDecroissant, '; infobulle identique :', R.methodologie.infobulleIdentique, R.methodologie.infobulleOctets); }
  // 3. Classement (fiches courtes) et tableau statique, 390 et 1280
  { R.classement = {}; for (const L of [390, 1280]) for (const [k, base] of [['avant', AV], ['apres', AP]]) { const c = await ctx(b, L); const p = await page(c);
      await p.goto(base + 'meilleure-plateforme-crypto-france-2026.html', { waitUntil: 'load' }); await pret(p);
      R.classement[L + '-' + k] = await p.evaluate(() => ({ fiches: [...document.querySelectorAll('#classementListe li.cl-ligne')].map(li => (li.querySelector('.cl-pos') || {}).innerText + ' ' + li.id.replace('classement-', '') + ' ' + ((li.querySelector('.cl-chiffre') || {}).innerText || '').replace(/\s+/g, '')),
        hauteurListe: Math.round(document.getElementById('classementListe').getBoundingClientRect().height),
        tableauOkx: [...document.querySelectorAll('#comparatif tr')].map(tr => tr.innerText.replace(/\s+/g, ' ').trim()).find(x => /^OKX/.test(x)) }));
      await c.close(); }
    sauver(); console.log('Classement 390 après :', R.classement['390-apres'].fiches.join(' | ')); }
  // 4. Texte affiché de toutes les pages, avant / après (1280, 3 s après le chargement), erreurs de console
  { R.pages = {}; const pages = fs.readdirSync('/home/user/comparea/refonte').filter(f => f.endsWith('.html')).sort();
    for (const f of pages) for (const [k, base] of [['avant', AV], ['apres', AP]]) { const err = []; const c = await ctx(b, 1280); const p = await page(c, err);
      await p.goto(base + f, { waitUntil: 'load' }); await pret(p); await p.waitForTimeout(3000);
      fs.mkdirSync('textes/' + k, { recursive: true }); fs.writeFileSync('textes/' + k + '/' + f + '.txt', await p.evaluate(() => document.body.innerText));
      (R.pages[f] = R.pages[f] || {})[k] = err.filter(e => !/net::ERR_FAILED/.test(e)); await c.close(); }
    sauver(); console.log('Pages lues :', pages.length); }
  // 5. Captures (deviceScaleFactor 2) : Comparer OKX / Crypto.com, fiche d'OKX, infobulle de la méthodologie
  for (const L of [390, 1280]) for (const [k, base] of [['avant', AV], ['apres', AP]]) { const c = await ctx(b, L, 2); const p = await page(c);
    await p.goto(base + 'comparer-2-plateformes-crypto.html?a=okx&b=crypto', { waitUntil: 'load' }); await pret(p);
    await p.waitForFunction(() => document.querySelectorAll('#h2hCorps .h2h-attente').length === 0); await p.waitForTimeout(400); await cacherFixes(p);
    await p.locator('#h2h').screenshot({ path: `captures/comparer-okx-crypto-${L}-${k}.png` });
    await p.goto(base + 'meilleure-plateforme-crypto-france-2026.html', { waitUntil: 'load' }); await pret(p); await cacherFixes(p);
    for (const id of ['okx', 'crypto-com']) await p.locator('#classement-' + id).screenshot({ path: `captures/fiche-${L}-${id}-${k}.png` });
    if (L === 1280) { await p.goto(base + 'methodologie.html', { waitUntil: 'load' }); await pret(p); await cacherFixes(p);
      const cel = p.locator('.notes-table tbody tr', { hasText: 'OKX' }).locator('td').nth(5); await cel.scrollIntoViewIfNeeded(); await p.mouse.move(0, 0); await cel.hover(); await p.waitForTimeout(250);
      const r = await p.evaluate(() => { const t = document.querySelector('.notes-table'); const tr = [...t.querySelectorAll('tbody tr')].find(x => /OKX/.test(x.innerText)); const a = tr.getBoundingClientRect(), w = t.getBoundingClientRect();
        return { x: w.left + scrollX, y: a.top + scrollY - 150, width: w.width, height: a.height * 3 + 150 }; });
      await p.screenshot({ path: `captures/methodologie-1280-infobulle-support-okx-${k}.png`, fullPage: true, clip: r }); }
    await c.close(); }
  console.log('Captures faites'); await b.close();
})();
