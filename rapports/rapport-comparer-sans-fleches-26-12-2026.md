# Comparer : flèches et badge « Meilleur » retirés (26/12/2026)

Branche `refonte-motion`, commit `e2a4dcd`. Une seule page change : `refonte/comparer-2-plateformes-crypto.html`. Rien n'a été mis en ligne.

## Ce qui change

- Dans le tableau des deux plateformes, il n'y a plus de flèche (vers le haut ou vers le bas) à côté des valeurs, ni de badge « MEILLEUR ».
- La meilleure valeur garde sa couleur turquoise. La moins bonne reste en blanc, comme avant (seule sa flèche était rouge).
- Le CSS des flèches et du badge est retiré. Au téléphone, la hauteur gardée pour le badge (80 px) est retirée aussi : les lignes de chiffres sont maintenant aussi hautes que les autres (54 px).
- Aucun chiffre, texte, lien ni couleur ne change. Le fichier de données ne change pas.

## Skills

- Règle 1 : fix-layout-shift (décalages mesurés au chargement), break-ui (les 45 paires, 320 px), emil-design-eng (aucune animation ajoutée), mobile-native (pas de défilement horizontal au téléphone).
- Règle 5 : ui-ux-pro-max. Il signale qu'une information donnée seulement par la couleur n'est pas perçue par tout le monde (voir « À décider »). Ta consigne passe avant.
- Non utilisés : impeccable, prototype, learn-taste. Design inchangé (règle 3).

## Vérifications

- **Les 45 paires**, avant / après, à 1280 et 390 px : 0 flèche, 0 badge. Le texte de chaque case est identique, au mot « MEILLEUR » près. Les classes et la couleur de chaque valeur sont identiques.
- **Défilement horizontal :** aucun à 390 ni à 320 px.
- **Erreurs de console :** aucune.
- **Décalages au chargement** (4G lente, cache coupé, paire OKX / Crypto.com), avant → après :
  - 390 px : 0,0353 → 0,0353 (haut de page et arrivée sur le tableau) ;
  - 1440 px : 0,0130 → 0,0113 (haut de page), 0,0130 → 0,0049 (arrivée sur le tableau).
- **Aperçu :** `rapports/apercu-comparer-2-plateformes-crypto-v5.html` (noindex, sans Google Analytics). Ouvert comme fichier : aucune erreur, 0 flèche, 0 badge.
- **Captures** (`rapports/captures-comparer-sans-fleches-26-12-2026/`) : paire OKX / Crypto.com à 390, 320 et 1280 px, avant et après.

## Diff

```diff
diff --git a/refonte/comparer-2-plateformes-crypto.html b/refonte/comparer-2-plateformes-crypto.html
index 063fdf7..24ee707 100644
--- a/refonte/comparer-2-plateformes-crypto.html
+++ b/refonte/comparer-2-plateformes-crypto.html
@@ -809,9 +809 @@ tbody td {
-.h2h-ico { width: 0.5em; height: 0.5em; flex: none; }
-.h2h-val.est-mieux { color: var(--teal); }
-.h2h-val.est-moins .h2h-ico { color: var(--red); }
-.h2h-badge {
-  display: inline-block; margin-left: 10px; padding: 3px 9px; vertical-align: middle;
-  border-radius: 999px; background: rgba(0,229,196,0.12); color: var(--teal);
-  font-family: 'Outfit', 'Outfit Fallback', sans-serif; font-size: 12px; font-weight: 700; line-height: 1.4;
-  letter-spacing: 0.06em; text-transform: uppercase;
-}
+.h2h-val.est-mieux { color: var(--teal); }   /* flèches et badge « Meilleur » retirés le 26/12/2026 ; la couleur de la meilleure valeur reste */
@@ -821 +812,0 @@ tbody td {
-  .h2h-badge { margin-left: 8px; }
@@ -850,2 +840,0 @@ tbody td {
-  .h2h-table tr.h2h-chiffre .h2h-val { min-height: 80px; }   /* place réservée pour « Meilleur » : même hauteur quelle que soit la paire */
-  .h2h-badge { margin-left: 0; }
@@ -2635,2 +2623,0 @@ const H2H_BOOL = ['france', 'supportFR', 'staking', 'beginner'];
-const H2H_ICO_MIEUX = '<svg class="h2h-ico" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M6 2.5 10.5 9.5H1.5Z" fill="currentColor"/></svg>';
-const H2H_ICO_MOINS = '<svg class="h2h-ico" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M6 9.5 1.5 2.5H10.5Z" fill="currentColor"/></svg>';
@@ -2664,2 +2651,2 @@ function h2hCellule(contenu, etat, texte) {
-  const v = `<span class="h2h-v${texte ? ' ' + texte : ''}">${etat === 'mieux' ? H2H_ICO_MIEUX : etat === 'moins' ? H2H_ICO_MOINS : ''}<span>${contenu}</span></span>`;
-  return { html: v + (etat === 'mieux' ? '<span class="h2h-badge">Meilleur</span>' : ''), cls: 'h2h-val' + (etat ? ' est-' + etat : '') };
+  // Ni flèche ni badge « Meilleur » (retirés le 26/12/2026) : la meilleure valeur garde seulement sa couleur (classe est-mieux)
+  return { html: `<span class="h2h-v${texte ? ' ' + texte : ''}"><span>${contenu}</span></span>`, cls: 'h2h-val' + (etat ? ' est-' + etat : '') };
```

## À décider

1. **La couleur turquoise de la meilleure valeur :** je l'ai gardée, car tu as demandé de retirer les flèches et la mention. Si tu veux toutes les valeurs en blanc, dis-le moi.
2. **Lecteurs d'écran :** le mot « Meilleur » était le seul indice lu à voix haute. Il ne reste que la couleur, que les lecteurs d'écran ne lisent pas. Je peux ajouter le mot « meilleur » en texte caché (lu, mais jamais affiché). C'est un ajout de texte, donc j'attends ton accord.

## Téléversement

- Ne téléverse que `grande-commande-livrable-1-v4.zip` : il remplace le v3 du livrable 1, et seule la page Comparer y change.
- Le ZIP v3 du livrable 2 reste valable.
- Le ?v= ne change pas.
