// Comparaison octet par octet des 20 textes (tagline et best) du fichier de données avec ceux du message d'Eder du 26/12/2026.
// Usage : node comparer-textes.js refonte/donnees-comparea.js rapports/verifications-accroches/textes-eder.json [refonte/meilleure-plateforme-crypto-france-2026.html]
// textes-eder.json a été extrait du message d'origine par un script (rien n'est recopié à la main) ;
// deux annotations du message y sont traduites : « (inchangée) » après la tagline de Binance est retiré, « vide » devient une chaîne vide.
// Seule différence admise par la consigne : la typographie du fichier pour « % », « ; » et les apostrophes.
const fs = require('fs'), vm = require('vm');
const [fichierDonnees, fichierTextes] = process.argv.slice(2);
const bac = { window: {} }; vm.createContext(bac); vm.runInContext(fs.readFileSync(fichierDonnees, 'utf8'), bac);
const PF = bac.window.COMPAREA_DONNEES.plateformes;
const ATTENDU = JSON.parse(fs.readFileSync(fichierTextes, 'utf8')).textes;
const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join(' ');
const nom = o => ({ 0x20: 'espace', 0xa0: 'espace insécable', 0x27: 'apostrophe droite', 0x2019: 'apostrophe courbe' }[o] || '');
let identiques = 0, admis = 0, autres = 0;
for (const id of Object.keys(ATTENDU)) {
  const p = PF.find(x => x.id === id);
  for (const champ of ['tagline', 'best']) {
    const msg = ATTENDU[id][champ], fic = p ? p[champ] : undefined;
    const bm = Buffer.from(msg, 'utf8'), bf = Buffer.from(fic == null ? '' : fic, 'utf8');
    if (fic != null && bm.equals(bf)) { identiques++; console.log(`${id}.${champ} : IDENTIQUE octet pour octet (${bf.length} octets)`); continue; }
    // différences caractère par caractère, avec les octets
    const a = [...msg], b = [...(fic || '')], diffs = []; let i = 0, j = 0;
    while (i < a.length || j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      diffs.push({ pos: i, message: a[i], fichier: b[j] }); i++; j++;
    }
    const seulementTypo = fic != null && a.length === b.length && diffs.every(d => d.message === ' ' && d.fichier === '\u00a0' && /^[;%]$/.test(a[d.pos + 1] || ''));
    if (seulementTypo) admis++; else autres++;
    console.log(`${id}.${champ} : DIFFÉRENT (${bm.length} octets dans le message, ${bf.length} dans le fichier) — ${seulementTypo ? 'typographie du fichier seulement' : 'À VÉRIFIER'}`);
    for (const d of diffs) {
      const cm = d.message == null ? '(rien)' : `U+${d.message.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} ${nom(d.message.codePointAt(0))} [${hex(Buffer.from(d.message, 'utf8'))}]`;
      const cf = d.fichier == null ? '(rien)' : `U+${d.fichier.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} ${nom(d.fichier.codePointAt(0))} [${hex(Buffer.from(d.fichier, 'utf8'))}]`;
      console.log(`    caractère ${d.pos + 1}, avant « ${a[d.pos + 1] || ''} » : message ${cm} → fichier ${cf}`);
    }
  }
}
console.log(`\nRésultat : ${identiques} identiques octet pour octet, ${admis} différents seulement par l'espace insécable du fichier avant « ; » ou « % », ${autres} autre(s) différence(s).`);
// Option : accroches écrites en dur dans les fiches détaillées d'une page (3e argument) : même texte que la tagline du fichier de données
const page = process.argv[4];
if (page) {
  const html = fs.readFileSync(page, 'utf8');
  const ent = t => t.replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const re = /<div class="ex-card"[^>]*>\s*<div class="ex-card-head">[\s\S]*?aria-label="([^"]+)"[\s\S]*?<div class="ex-tagline">([^<]*)<\/div>/g; let m, n = 0;
  console.log('\nAccroches des fiches détaillées (' + page + ') :');
  while ((m = re.exec(html))) {
    const p = PF.find(x => x.name === m[1]); const t = ent(m[2]); n++;
    const ok = p && Buffer.from(t, 'utf8').equals(Buffer.from(p.tagline, 'utf8'));
    if (!ok) autres++;
    console.log(`  ${m[1]} : ${ok ? 'IDENTIQUE octet pour octet à la tagline du fichier de données' : 'DIFFÉRENT'} (« ${t} »)`);
  }
  console.log(`  ${n} accroche(s) lue(s).`);
}
process.exitCode = autres ? 1 : 0;
