// Classement calculé par la fonction classement() du fichier de données, avant (commit des accroches) et après (OKX),
// et liste de toutes les valeurs du fichier de données qui diffèrent entre les deux (comparaison champ par champ).
const vm = require('vm'), fs = require('fs');
function charger(f) { const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(f, 'utf8'), ctx); return ctx.window.COMPAREA_DONNEES; }
const A = charger(process.argv[2]), B = charger(process.argv[3]);
for (const [etq, D] of [['AVANT (accroches, f1590b5)', A], ['APRÈS (OKX)', B]]) {
  console.log('Classement ' + etq + ' :');
  D.classement().forEach((p, i) => console.log('  ' + String(i + 1).padStart(2) + '  ' + p.name.padEnd(15) + D.noteTexte(p.score) + (p.availableFR ? '' : '  (non disponible en France)')));
}
const diffs = [];
(function cmp(a, b, chemin) {
  if (typeof a === 'object' && a && typeof b === 'object' && b) {
    const cles = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of cles) cmp(a[k], b[k], chemin + (Array.isArray(a) ? '[' + (a[k] && a[k].id ? a[k].id : k) + ']' : '.' + k));
  } else if (typeof a === 'function' || typeof b === 'function') {
    if (String(a) !== String(b)) diffs.push(chemin + ' : fonction modifiée');
  } else if (a !== b) diffs.push(chemin + ' : ' + JSON.stringify(a) + ' → ' + JSON.stringify(b));
})(A, B, 'DONNEES');
console.log('Valeurs du fichier de données qui changent (' + diffs.length + ') :'); diffs.forEach(d => console.log('  ' + d));
