# Retouches du comparatif « Comparer 2 plateformes » (26/12/2026)

Page concernée : `refonte/comparer-2-plateformes-crypto.html`, et seulement elle. Rien n'est mis en ligne.

## Tes deux demandes

1. « Changer la couleur des lettres Bitpanda » : adopter un vert proche du vert d'origine de Bitpanda (logo, plateforme), parce que le vert actuel ressemble trop à notre turquoise.
2. « Retirer Voir seulement les différences, retirer complètement son cadre. »

## 1. Bitpanda dans son vert d'origine

| | Avant | Après |
|---|---|---|
| Couleur du nom « Bitpanda » | `#00D4AA` (presque notre turquoise `#00e5c4`) | `#27D17F`, le vert du logo de Bitpanda |
| Contraste sur le navy de l'en-tête | 9,63:1 | 9,20:1 (minimum demandé : 4,5:1) |
| Lettre « P » du panneau « Vérification des frais » (même page) | `#00D4AA` sur fond turquoise léger | `#27D17F` sur fond vert léger (12 %) |

- **D'où vient `#27D17F`** :
  - Brandfetch, la base de logos et de couleurs de marques, le donne comme couleur de Bitpanda (« Shamrock »), avec le blanc et `#191919`.
  - Je n'ai pas pu ouvrir la charte de Bitpanda elle-même : le réseau de cette session n'autorise pas bitpanda.com. Simple Icons ne contient pas Bitpanda.
- **Autres valeurs trouvées, que je n'ai pas retenues** :
  - le site de Bitpanda depuis son changement d'identité en 2025 utilise un vert foncé (`#103e36`), illisible sur notre navy, et un vert menthe (`#2cec9a`), de la même teinte que `#27D17F` mais plus clair ;
  - BrandColorCode précise que ses valeurs pour Bitpanda sont approximatives.
- **Où ça change** : seulement sur cette page. Le fichier partagé `donnees-comparea.js` ne change pas, et aucun `?v=` ne change.
- **Le logo de Bitpanda reste blanc**, comme tous les logos du comparatif.
- **RÈGLE 3** : c'est la couleur de marque de Bitpanda, que tu as demandée pour cette page. Ce n'est pas une nouvelle couleur de la charte COMPAREA.

**À décider (je n'y touche pas sans ton accord)** : `#00D4AA` reste pour Bitpanda sur trois autres pages.
- Calculateur et Frais d'achat : la lettre « P » dans le panneau « Vérification des frais ».
- Accueil : la pastille de la carte masquée du hero.

Pour les aligner, il faudrait changer la couleur de Bitpanda dans `donnees-comparea.js` et donc le `?v=` de ce fichier dans les pages qui l'utilisent.

## 2. « Voir seulement les différences » retiré

- **Retiré complètement** :
  - le bouton et son cadre ;
  - son CSS (interrupteur, pastille, largeur réservée) ;
  - son JavaScript (calcul des lignes identiques, fondu de sortie des lignes).
- **« Inverser » reste**, sans changement.
- **Ordinateur (601 à 1440 px)** : « Inverser » est seul et centré. Hauteur du comparatif inchangée.
- **Téléphone (390 et 320 px)** : « Inverser » garde toute la largeur, comme les deux menus au-dessus. Le comparatif est 52 px plus court, soit la ligne retirée.

## 3. Un petit saut corrigé au passage (fix-layout-shift)

- **Ce qui sautait** : en 4G lente, la page arrive par morceaux. Quand un morceau s'arrête au milieu de l'en-tête du tableau, il manque la troisième cellule pendant un instant. La colonne de gauche s'étire alors de 36 % à 56 % de la largeur, puis revient.
  - Mesuré à 1440 px : 3 fois sur 8 chargements, un emplacement de nom glisse de 91 px (score 0,0001, invisible à l'œil).
- **Pourquoi maintenant** : la retouche raccourcit la page d'environ 2 Ko. Les coupures du téléchargement tombent donc à d'autres endroits. Le défaut existait déjà, il ne se voyait pas.
- **Correction** : les largeurs des trois colonnes sont déclarées dès l'ouverture du tableau (`<colgroup>`, 36 % / 28 % / 36 %). Au téléphone, le tableau passe en blocs, donc ces colonnes y sont masquées.
- **Résultat** : 0 saut du comparatif sur 8 nouveaux chargements. Largeurs de colonnes et hauteurs de lignes identiques à 1440, 820, 601, 600, 390 et 320 px.

## Vérifications

| Contrôle | Résultat |
|---|---|
| Bouton « Voir seulement les différences » | absent à 1440, 820, 390 et 320 px ; le texte n'apparaît plus nulle part |
| Boutons restants | « Inverser » seul (44 px de haut) ; Inverser à la souris et au clavier (Entrée) : les deux plateformes échangent leur place |
| Clavier | menu gauche, menu droite, Inverser, puis les infobulles du tableau |
| Couleur et contraste de Bitpanda | `#27D17F`, 9,20:1 sur le navy, à gauche comme à droite après Inverser |
| Valeurs du comparatif (RÈGLE 2) | les 90 paires possibles comparées avant / après : texte et repères (Meilleur, flèches) identiques, 0 différence |
| Défilement horizontal | aucun, y compris à 320 px |
| Console | aucune erreur ; seule la requête Google Analytics, bloquée exprès pendant les tests, échoue |
| Aperçu v2 ouvert d'un double-clic | 0 erreur, noindex, Bitpanda en vert, bouton retiré |

**Décalages au chargement (4G lente, cache coupé, processeur ×4 au téléphone)**

| Largeur | Paire | Avant | Après | Dont le comparatif |
|---|---|---|---|---|
| 390 | par défaut | 0,0353 | 0,0353 | 0,0351, préexistant (saut du titre quand la police arrive, point 7 du rapport 1) |
| 390 | Bitpanda / Kraken | 0,0353 | 0,0353 | idem |
| 1440 | par défaut | 0,0186 | 0,0049 | 0 |
| 1440 | Bitpanda / Kraken | 0,0186 | 0,0130 | 0 |
| 320 | par défaut | 0,0029 | 0,0029 | 0 |

À 1440 px, le score varie d'un chargement à l'autre (de 0,005 à 0,019). Il vient du menu du site, comme avant la retouche.

## Skills utilisés

- **RÈGLE 1** :
  - fix-layout-shift : mesures avant / après en 4G lente, correction des largeurs de colonnes ;
  - break-ui : 320 px, les 90 paires, le nom le plus long ;
  - emil-design-eng : aucune animation ajoutée, l'effet d'appui d'« Inverser » est inchangé ;
  - mobile-native : cible de 44 px, toute la largeur au téléphone, pas d'effet de survol au doigt.
- **RÈGLE 5** : ui-ux-pro-max : contraste d'au moins 4,5:1, et la couleur n'est jamais le seul repère (« Meilleur » reste écrit).
- Impeccable, prototype et learn-taste : non utilisés.

## Fichiers

- **Page modifiée** : `refonte/comparer-2-plateformes-crypto.html`.
- **Aperçu à ouvrir au téléphone** : `rapports/apercu-comparer-2-plateformes-crypto-v2.html`.
- **Captures** : `rapports/captures-retouches-comparatif/`.
  - `avant-apres-390.png`, `avant-apres-320.png` et `avant-apres-1440.png` ;
  - le comparatif complet à 1440, 820, 390 et 320 px ;
  - le panneau de vérification à 390 px.
- **Téléversement** : un seul fichier, `comparer-2-plateformes-crypto.html`. Il remplace celui du ZIP du livrable 1. Si tu téléverses le ZIP 1, téléverse cette page après lui.
