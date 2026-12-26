# Comparer : la colonne coupée au téléphone (26/12/2026)

Page : `refonte/comparer-2-plateformes-crypto.html`, bloc « Comparaison directe ».

## En bref

- Au téléphone, la deuxième plateforme du comparatif était coupée à droite. La colonne des critères changeait aussi de place d'une ligne à l'autre, et les noms étaient tronqués dans les deux menus (« Trade Rep », « Crypto.co »).
- Correction en CSS seulement : 17 lignes ajoutées, rien retiré, dans ce seul fichier.
- Jusqu'à 480 px, chaque critère passe au-dessus des deux valeurs, sur toute la largeur, et les deux menus se placent l'un sous l'autre.
- De 481 à 600 px, les trois colonnes restent ; seules les marges des valeurs sont réduites.
- Au-dessus de 600 px, rien ne change (vérifié au pixel près).
- Aucun chiffre, aucun lien, aucun script et aucun texte n'a changé. Un seul détail visible de contenu : jusqu'à 480 px, le mot « Critère » de la ligne d'en-tête est masqué, puisqu'il ne nomme plus aucune colonne.

## Ce qui était cassé (état c45e145)

Mesure sur les 90 paires possibles (10 plateformes, chacune à gauche et à droite).

| Largeur d'écran | Valeurs de droite coupées | Colonne des critères décalée | Noms coupés dans les menus |
|---|---|---|---|
| 320 px | 900 lignes sur 900, jusqu'à 185 px cachés | 90 paires sur 90, jusqu'à 57 px | 9 noms sur 10 |
| 360 px | 900 sur 900, jusqu'à 145 px | 90 sur 90, jusqu'à 57 px | 6 sur 10 |
| 390 px | 900 sur 900, jusqu'à 115 px | 90 sur 90, jusqu'à 57 px | 4 sur 10 |
| 430 px | 288 sur 900, jusqu'à 75 px | 90 sur 90, jusqu'à 47 px | 1 sur 10 |
| 480 px | 124 sur 900, jusqu'à 25 px | 90 sur 90, jusqu'à 23 px | 0 |
| 500 px | 4 sur 900, jusqu'à 5 px | 18 sur 90, jusqu'à 7 px | 0 |
| 520 px et plus | 0 | 0 | 0 |

Cause : la colonne du milieu était fixée à 200 px et les valeurs gardaient 24 px de marge de chaque côté. Il fallait plus de place que l'écran n'en offre. Comme chaque ligne calcule ses colonnes séparément, chaque ligne se décalait à sa façon, et le cadre (aux coins arrondis) coupait ce qui dépassait à droite.

## Ce qui change

**Jusqu'à 480 px (téléphones en vertical)**
- Chaque ligne affiche le critère en bandeau sur toute la largeur (même fond bleu nuit, mêmes majuscules), puis les deux valeurs côte à côte, chacune sur la moitié de la largeur.
- Un trait vertical sépare les deux plateformes, dans le prolongement de l'ancienne colonne du milieu.
- Les deux menus se placent l'un sous l'autre, avec « VS » entre les deux : les noms s'affichent en entier.
- La ligne d'en-tête garde les deux noms de plateforme dans leur couleur. Le mot « Critère » y est masqué.

**De 481 à 600 px**
- Les trois colonnes restent, avec la colonne du milieu à 200 px comme sur ordinateur.
- Les marges des valeurs passent de 24 à 8 px.
- Les colonnes sont désormais identiques sur toutes les lignes, donc alignées.

**Au-dessus de 600 px**
- Rien ne change. Le comparatif est identique au pixel près à 601, 768, 1024 et 1440 px.

Filet de sécurité : si un mot ne tient vraiment pas dans sa moitié, il passe à la ligne au lieu d'être coupé (`overflow-wrap: anywhere`). Cela n'arrive qu'en dessous d'environ 250 px de large, c'est-à-dire avec un zoom de 150 % ou plus sur un téléphone.

Couleurs et polices : rien de nouveau. Bleu nuit, turquoise, Bebas Neue et Outfit, avec les mêmes variables (`--navy3`, `--border`) que le reste du comparatif.

## Pourquoi le critère au-dessus plutôt que trois colonnes plus serrées

J'ai d'abord essayé de garder les trois colonnes au téléphone, avec une colonne du milieu plus étroite. Deux mesures m'ont fait changer d'approche :

1. **La place.** Il faut au moins 280 px pour trois colonnes sans couper de mot : « Crypto.com » mesure 76 px et « DISPONIBLE » 79 px, plus les marges. À 360 px, le cadre n'en offre que 296. Il ne restait qu'environ 5 px de marge par colonne, et les intitulés passaient sur 2 ou 3 lignes.
2. **La stabilité au chargement.** Dans une colonne étroite, un intitulé passe à la ligne à quelques pixels près. Ce point de coupure n'est pas le même avec Outfit et avec la police de secours (Arial sur iPhone, Roboto sur Android). Quand Outfit arrive, un intitulé pouvait passer de 2 lignes à 1, et toute la page remontait. Dans la version empilée, les intitulés tiennent sur une ligne avec au moins 75 px de marge dès 320 px : la police ne change rien.

## Contrôles (tous réussis)

| Contrôle | Résultat |
|---|---|
| 90 paires, 29 largeurs de 195 à 1440 px | 0 valeur coupée, 0 cellule qui déborde, 0 colonne décalée, aucun défilement horizontal |
| Noms dans les menus | entiers à toutes les largeurs à partir de 240 px (avant : coupés jusqu'à 456 px) |
| Place réservée pendant le chargement, paire par défaut (Kraken / Coinbase) | même hauteur que le vrai tableau, ligne par ligne, de 240 à 1440 px, avec Outfit comme avec la police de secours (avant : écart de 22,5 px à 480 px avec la police de secours) |
| Place réservée, paire Trade Republic / SwissBorg (lien `?a=traderepublic&b=swissborg`) | écart maximal ramené de 90 à 45 px ; aucun écart de 390 à 480 px, où il était de 90 px |
| Sauts au chargement, 4G lente, paire par défaut | 320 px : 0,0024 → 0,0029 ; 360 px : 0,0347 = ; 390 px : 0,0353 = ; 430 px : 0,0011 → 0,0014 ; 480 px : 0,0021 → 0,0024 ; 540 px : 0,0015 = |
| Sauts au chargement, 4G lente, 4 autres paires à 390 px | 0,0353 avant comme après, pour les 4 |
| Sauts à 1440 px | 0,005 à 0,016 selon le chargement, avant comme après. Un témoin de même taille sans aucune règle donne les mêmes valeurs : c'est le menu du haut qui saute ou non vers 1,3 s selon le moment où arrive la police, pas le comparatif |
| Interactions à 390 px | menus de 292 × 46 px, texte en 16 px (pas de zoom forcé sur iPhone), le tableau suit le choix, l'infobulle MiCA reste dans l'écran, aucune erreur JavaScript |
| Au-dessus de 600 px | identique au pixel près (601, 768, 1024, 1440 px) |

Le score de 0,035 à 360 et 390 px existait déjà. Il vient du titre de la page, qui passe de 2 à 3 lignes quand Bebas Neue arrive et pousse le comparatif vers le bas.

## Limites

- **Zoom à 200 % sur un téléphone de 390 px** (195 à 213 px de large) : le tableau reste complet, mais les noms longs sont encore tronqués dans les menus. Le texte des menus doit rester en 16 px, sinon l'iPhone zoome la page dès qu'on touche un menu.
- **Liens qui ouvrent directement une paire avec SwissBorg ou Trade Republic** : à certaines largeurs, la note de SwissBorg « Coût caché non publié » et le nom « Trade Republic » passent sur 2 lignes. La place réservée, calée sur Kraken / Coinbase, est alors plus basse de 22,5 à 45 px (avant : jusqu'à 90 px). La paire par défaut, elle, est exacte.
- **Zoom vers 150 %** (autour de 240 px de large) : trois intitulés peuvent passer de 2 lignes à 1 à l'arrivée d'Outfit. Il n'y a rien de tel aux largeurs normales des téléphones.
- **À regarder sur ton téléphone** : l'émulateur ne reproduit pas tout (rendu exact des polices, menus déroulants natifs). Ouvre la page Comparer sur ton iPhone ou ton Android et choisis deux plateformes au nom long, par exemple Trade Republic et Crypto.com.

## Captures (`rapports/captures-colonne-comparer/`)

1. `1-comparer-390-avant-apres.png` : Kraken / Coinbase à 390 px. Avant, « 0.5 », « 4.8 » et « Coinbase » sont coupés à droite.
2. `2-comparer-320-avant-apres.png` : Trade Republic / Crypto.com à 320 px. Avant, toute la colonne de droite est cachée et les menus affichent « Trade » et « Crypt ».
3. `3-comparer-zoom-150-avant-apres.png` : la même paire avec un zoom à 150 % (260 px de large). Avant, les menus n'affichent que « T » et « C ».
4. `4-comparer-500-avant-apres.png` : Binance / Crypto.com à 500 px. Les trois colonnes restent ; la case « Critère » était décalée de 7 px sur l'en-tête, elle est maintenant alignée.

## À téléverser sur IONOS

Un seul fichier : `comparer-2-plateformes-crypto.html` (dossier `refonte/`). Les fichiers `donnees-comparea.js` et `infobulles.js` n'ont pas changé.

## Skills utilisés

- **break-ui** : le pire cas réel, avec les 90 paires, le nom le plus large (« Crypto.com ») et la note la plus longue (« Coût caché non publié ») ; tests à 320 px, en dessous, et au zoom de 150 et 200 %.
- **fix-layout-shift** : sauts au chargement en 4G lente, cache coupé, à plusieurs largeurs de téléphone et à 1440 px, avant et après ; place réservée vérifiée avec les deux polices ; témoin pour isoler le saut du menu à 1440 px.
- **mobile-native** : texte des menus gardé en 16 px, zones de toucher de 46 px de haut, test du toucher sur l'infobulle, et ce qui reste à voir sur un vrai téléphone.
- **emil-design-eng** : le trait central dans le prolongement de l'ancienne colonne du milieu, le mot « Critère » masqué quand il ne nomme plus rien, et « VS » resserré entre les deux menus.
- **ui-ux-pro-max** (règle 5) : recherche « comparison table mobile columns ». Sa règle « Table Handling » propose un défilement horizontal ou une disposition en cartes. J'ai choisi la disposition empilée : avec un défilement, la deuxième plateforme serait encore cachée. Sa règle « Long Token Wrapping » a donné le filet de sécurité (`overflow-wrap: anywhere`). Ses recommandations n'ont touché ni aux couleurs ni aux polices.
