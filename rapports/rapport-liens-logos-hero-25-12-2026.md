# Hero : liens des logos vers les fiches du classement (25/12/2026)

Branche `refonte-motion`. Accord d'Eder pour les 9 liens (règle 2). Rien de téléversé.
Aperçu : `rapports/apercu-accueil-podium-v13.html` (dans l'aperçu ouvert hors du site, les liens ne mènent nulle part, puisque la page de classement n'est pas à côté). Captures : `rapports/captures-liens-v13/`.

## Ce qui a changé (index.html seulement)

- **Les 9 logos de l'anneau** (`<span class="pf">`) deviennent des liens `<a class="pf">` vers `meilleure-plateforme-crypto-france-2026.html#classement-…`. À l'arrivée, la page de classement ouvre la fiche et l'amène à l'écran : ce mécanisme existait déjà et la page est identique à la version en ligne.
- **Texte de chaque lien**, caché à l'écran mais lisible par Google et les lecteurs d'écran : « Coinbase : note, frais et avis », etc.
- **`aria-hidden` retiré de la scène.** Les dessins restent masqués aux lecteurs d'écran (`aria-hidden` sur les logos et les définitions SVG, `alt=""` sur la planète).
- **La plateforme mise en avant au premier plan est un lien.** Sous son nom s'affiche « Voir la fiche → » (turquoise, 13 px). Le nom est désormais centré.
- **Comportement** :
  - souris : survol (l'anneau s'arrête, comme avant), puis clic ;
  - doigt : 1er toucher = nom et « Voir la fiche », 2e toucher = la fiche ;
  - clavier : les logos viennent juste après le bouton « Calculer mes frais » dans l'ordre de tabulation ; le focus arrête l'anneau et met la plateforme en avant avec un contour turquoise, et Entrée ouvre la fiche.
- **Liens** : 9 ajoutés, aucun retiré ni modifié. Aucun chiffre touché.

## Contrôles

| Test | Résultat |
|---|---|
| Souris, 1440 px | Le lien est au premier plan, curseur main. Le clic ouvre #classement-kraken, fiche dépliée. |
| Doigt, 390 px | Le 1er toucher n'ouvre rien et affiche le nom et « Voir la fiche ». Le 2e ouvre la fiche, dépliée. |
| Clavier | Entrée sur Coinbase ouvre #classement-coinbase. |
| Sans JavaScript | Les 9 liens sont présents dans le HTML, avec leur texte. |
| Hero au repos (1440, 820, 390, 320) | Captures identiques pixel pour pixel à avant. |
| 320 px au doigt | Le nom reste dans l'écran, à 15 px au-dessus du bouton. Défilement horizontal : 0. |
| Console / `node --check` | Aucune erreur / 5 scripts OK. |

## Limites

- **Tablette tactile (768 à 1023 px)** : comme avant, toucher un logo n'active rien, car l'anneau passe derrière le titre. Les liens n'y sont accessibles qu'au clavier.
- **Sans JavaScript**, les logos ne sont pas cliquables à la souris, car la scène ne capte pas le pointeur. Ils le sont au clavier, et Google voit les liens.

## Skills

- **RÈGLE 1** :
  - mobile-native : comportement décidé d'après le pointeur réellement utilisé, pas la largeur ; zone de toucher d'au moins 44 px (déjà en place) ; pas de flash au toucher.
  - break-ui : 320 px, logo derrière la planète, sans JavaScript.
  - fix-layout-shift : hero identique au repos.
  - emil-design-eng : animations d'apparition inchangées, focus visible.
- **RÈGLE 5** : ui-ux-pro-max (toucher pour l'action principale, pas de survol seul).
