# Les 7 corrections (25/12/2026)

Branche `refonte-motion`, dossier `refonte/`.

- **18 fichiers modifiés** : les 16 pages, `donnees-comparea.js` et `infobulles.js`.
- **Aucun mot, aucun chiffre ne change.** Le texte affiché est identique, aux espaces près.
- **Un seul lien change** : la balise de la police Montserrat est retirée sur 3 pages, comme tu l'as accepté. Aucun autre lien ne bouge (règle 2).
- **Pas de nouvelle couleur ni de nouvelle police** : seulement du blanc, du turquoise et la police Outfit (règle 3).
- **Le résultat le plus visible** : la page « Comparer 2 plateformes » ne saute plus au chargement. Au téléphone, l'indice passe de **0,27 à 0,035**, sur ordinateur de **0,16 à 0,012**. Le seuil de Google est 0,1.
- **Captures et vidéos avant/après** : `rapports/captures-7-corrections/` (7 captures, 2 vidéos).

| # | Correction | Résultat |
|---|---|---|
| 1 | Espace insécable devant « : », « ; », « ! », « » » et après « « » | 21 signes seuls en début de ligne avant, **0** après (16 pages, 11 largeurs d'écran) |
| 2 | Champs e-mail en 16 px | Newsletter du blog : 13 → **16 px**. « Recevoir le PDF » : 14 → **16 px** |
| 3 | Réaction au survol à la souris | **84** liens et boutons réagissent de nouveau. Rien ne change au doigt |
| 4 | Balise Montserrat retirée | Blog, page d'achat, guide des frais : **1 téléchargement de police en moins** par page |
| 5 | Restes en Arial passés en Outfit | Flèche « ↑ » (5 pages), champ et bouton « Recevoir le PDF » |
| 6 | Règle de l'ancien menu supprimée | 5 pages, rien ne change à l'écran |
| 7 | Place réservée de l'outil « Comparer » | Saut de page **0,27 → 0,035** au téléphone, **0,16 → 0,012** sur ordinateur |

## 1. Ponctuation : espace insécable

Une espace insécable attache le signe au mot qui le précède. Si la ligne doit se couper dans « source : notice », « source : » reste ensemble en fin de ligne et « notice » passe à la ligne suivante.

- **Texte des pages : 357 espaces.**
  - Répartition : 314 devant « : », 35 devant « ; », 4 devant « » », 4 après « « ».
  - Par page : a-propos 9, binance-vs-coinbase 29, calculateur 5, comment-acheter 29, comparer 5, fiscalité 32, frais-achat 18, guide des frais 24, index 16, kraken 62, meilleure-plateforme 40, mentions légales 17, méthodologie 55, refonte-test 16.
  - Le blog et le glossaire n'en avaient aucune à corriger dans leur texte.
- **Textes écrits par les scripts des pages : 52.**
  - Répartition : glossaire 37 (les définitions), calculateur 3, comparer 3, frais-achat 3, index 2, refonte-test 2, meilleure-plateforme 2.
- **Fichiers partagés : 31.** `donnees-comparea.js` 25, `infobulles.js` 6.
- **Non touchés** :
  - titres d'onglet ;
  - descriptions pour Google (balises meta) ;
  - données structurées (JSON-LD), y compris la description de l'accueil qui sert à les fabriquer ;
  - attributs des balises.

**Résultat** : sur les 16 pages, à 11 largeurs de 320 à 1920 px, plus aucune ligne ne commence par un signe de ponctuation. Il y en avait 21 avant.

Captures `6-ponctuation-ordinateur.png` (page d'achat, 1440 px) et `7-ponctuation-telephone.png` (guide des frais, 390 px).

## 2. Champs e-mail en 16 px

- **Newsletter du blog** : 13 px → 16 px. Capture `3-champ-newsletter-blog.png`.
- **« Recevoir le PDF » (fiscalité)** : 14 px → 16 px, et le champ passe en Outfit (voir la correction 5). Capture `4-formulaire-pdf-fiscalite.png`.

L'iPhone zoome sur tout champ écrit en moins de 16 px. J'ai vérifié que la taille calculée est bien 16 px. Le zoom lui-même ne se reproduit pas dans un navigateur de test : le seul vrai contrôle est de toucher ces deux champs sur ton iPhone.

## 3. Réaction au survol : 84 liens et boutons

Sous la souris, ces liens changent légèrement de couleur, en 0,15 s :
- **77 deviennent blancs**. Ce sont les liens et boutons turquoise (texte, FAQ, podium, « Tout voir ») et les boutons « S'inscrire sur … », qui gardent leur couleur de plateforme au repos.
- **7 deviennent turquoise** : les liens du pied de page d'À propos (4) et de Méthodologie (3). Ils sont gris clair au repos, et un passage au blanc se serait à peine vu.

| Page | Éléments | Lesquels |
|---|---|---|
| meilleure-plateforme-crypto-france-2026 | 22 | liens du texte, 3 boutons « S'inscrire sur … », 10 boutons « Tout voir » du classement, pied de page |
| binance-vs-coinbase | 13 | liens du texte, bouton « S'inscrire sur … », pied de page |
| methodologie | 11 | liens du texte, pied de page |
| a-propos | 9 | liens du texte, pied de page |
| index et refonte-test | 8 chacune | liens de la FAQ, sous le podium, du parcours |
| fiscalite-crypto-france-2026 | 5 | liens du texte, pied de page |
| mentions-legales | 4 | liens des rubriques |
| calculateur et frais-achat | 2 chacune | renvoi vers le guide, lien croisé |

- **Au téléphone, rien ne change.** Les règles ne s'appliquent qu'aux appareils qui ont une vraie souris. Un toucher ne laisse donc pas de couleur « collée ».
- **Rien ne bouge** : seule la couleur change, pas la taille ni la position.
- **`!important`** : certains liens ont leur couleur écrite directement dans la balise. Pour ceux-là, la règle du survol doit porter `!important` pour pouvoir la remplacer. C'est noté en commentaire dans le CSS.

**Pourquoi 84, et pas 80 ni 78.** Je t'avais annoncé 80, puis corrigé à tort en 78. Mon relevé reconnaissait les liens par leur texte, et deux liens du texte (« Combien coûte vraiment… » sur le calculateur, « Calcule et compare les frais… » sur la page d'achat) commencent comme un lien du menu : il les avait confondus. Je l'ai refait en repérant chaque élément par sa place dans la page. Il trouve **84** : les 80 d'origine, plus 4 boutons « Tout voir » du classement que mon premier relevé, fait à 1440 px, ne voyait pas. Ils sont cachés sur grand écran, mais visibles sur les écrans plus étroits.

**Contrôle** :
- 84 sur 84 réagissent au survol ;
- aucun élément ne change d'aspect au repos ;
- aucun autre élément ne change au survol.

Capture `2-survol-souris.png` : 5 exemples, au repos, puis sous la souris avant et après.

## 4. Balise Montserrat retirée

La ligne `<link href="https://fonts.googleapis.com/css2?family=Montserrat…" rel="stylesheet">` est retirée sur :
- le blog ;
- comment-acheter-bitcoin-france ;
- frais-crypto-guide-2026.

Plus aucun texte n'utilisait cette police depuis le lot précédent. Les liens de préconnexion et celui d'Outfit restent en place.

**Résultat** : 0 téléchargement de Montserrat sur ces pages (1 avant), et aucun élément ne demande cette police.

## 5. Restes en Arial passés en Outfit

- **Flèche « ↑ » de retour en haut** : calculateur, comparer, frais-achat, index, refonte-test.
  - La flèche est maintenant dessinée par Outfit, et elle est **plus épaisse** qu'avant.
  - La règle demandait déjà du gras, et Outfit dessine sa flèche en gras.
  - Capture `5-fleche-retour-haut.png`.
- **Champ et bouton « Recevoir le PDF »** (fiscalité) : Arial → Outfit. Capture `4-formulaire-pdf-fiscalite.png`.

## 6. Ménage dans le CSS

La règle `#mainNav a.nav-btn:focus-visible { … }` est supprimée sur calculateur, comparer, frais-achat, index et refonte-test. Le menu `#mainNav` n'existe plus sur aucune page, et aucun script ne le recrée : rien ne change à l'écran.

## 7. Page « Comparer 2 plateformes » : place réservée

**Ce qui se passait.** Le tableau du comparatif était vide au chargement, puis le script le remplissait d'un coup vers 2,5 s. Tout ce qui se trouvait dessous, pied de page compris, était alors repoussé hors de l'écran du téléphone.

**Ce qui change.** Dès le chargement, le tableau a déjà ses 10 lignes :
- les vrais intitulés des critères, de « CRITÈRE » à « NOTE COMPAREA » ;
- des barres grises discrètes à la place des valeurs.

Quand les données arrivent, le script remplace le tout exactement comme avant. Son fonctionnement n'a pas changé : seules 3 espaces de ponctuation ont changé dans ses textes (correction 1). Les barres sont vides, donc aucun chiffre ni lien n'est ajouté.

**Hauteur.** La place réservée a la même hauteur que le vrai tableau, ligne par ligne. Je l'ai vérifié :
- à 13 largeurs de 320 à 1440 px ;
- de 4 px en 4 px entre 416 et 596 px, là où les lignes changent de hauteur.

| Paire affichée | Téléphone avant | Téléphone après | Ordinateur avant | Ordinateur après |
|---|---|---|---|---|
| Kraken / Coinbase (par défaut) | 0,2713 | **0,0353** | 0,1570 | **0,0119** |
| Binance / Bitpanda | 0,2795 | **0,0353** | 0,1634 | **0,0050** |
| Trade Republic / SwissBorg | 0,3043 | **0,0353** | 0,1570 | **0,0049** |
| Crypto.com / OKX | 0,2713 | **0,0353** | 0,1634 | **0,0119** |
| Bitvavo / Coinhouse | 0,2713 | **0,0353** | 0,1634 | **0,0119** |

Les autres paires sont celles des liens qui ouvrent la page sur deux plateformes précises. Leur tableau n'a pas tout à fait la même hauteur, mais l'écart se trouve sous le bas de l'écran : il ne compte pas, et la page ne saute pas non plus.

**Ce qui reste au téléphone (0,035).** Quand la police Bebas Neue arrive, le titre passe de 2 à 3 lignes. Ce petit saut existait déjà avant (0,0348) et ne fait pas partie des 7 corrections. Voir « Relevé, sans y toucher ».

**Vidéos** :
- `8-comparer-chargement-390-avant-apres.mp4` (téléphone) ;
- `9-comparer-chargement-1440-avant-apres.mp4` (ordinateur).

Avant à gauche, après à droite. Connexion lente (Slow 4G), cache vidé, processeur ralenti 4 fois au téléphone. Chaque saut est entouré de rouge. Pour qu'on voie bien la phase de chargement, le fichier de données est retenu 1,5 s de plus, dans les deux versions.

Capture `1-comparer-chargement-telephone.png` : avant et après pendant le chargement, puis après une fois chargé.

## 8. Sauts au chargement sur les 16 pages

Connexion lente (Slow 4G), cache vidé, processeur ralenti 4 fois au téléphone. Seuil de Google : 0,1.

| Page | 390 px avant | 390 px après | 1440 px avant | 1440 px après |
|---|---|---|---|---|
| a-propos | 0,0677 | 0,0677 | 0,0141 | 0,0141 |
| binance-vs-coinbase | 0,0413 | 0,0413 | 0,0037 | 0,0037 |
| blog | 0,0009 | 0,0009 | 0,0006 | 0,0006 |
| calculateur-frais-crypto | 0,0641 | 0,0641 | 0,0671 | 0,0533 (\*) |
| comment-acheter-bitcoin-france | 0,0003 | 0,0003 | 0,0052 | 0,0052 |
| **comparer-2-plateformes-crypto** | **0,2713** | **0,0353** | **0,1570** | **0,0119** |
| fiscalite-crypto-france-2026 | 0,0014 | 0,0014 | 0,0010 | 0,0010 |
| frais-achat-crypto | 0,0266 | 0,0266 | 0,0547 | 0,0575 (\*) |
| frais-crypto-guide-2026 | 0,0003 | 0,0003 | 0,0002 | 0,0002 |
| glossaire | 0,0564 | 0,0564 | 0,0158 | 0,0158 |
| index | 0,0112 | 0,0112 | 0,0101 | 0,0093 (\*) |
| kraken-avis-2026 | 0,0042 | 0,0042 | 0,0129 | 0,0129 |
| meilleure-plateforme-crypto-france-2026 | 0,0285 | 0,0285 | 0,0014 | 0,0014 |
| mentions-legales | 0,0031 | 0,0031 | 0,0009 | 0,0009 |
| methodologie | 0,0449 | 0,0449 | 0,0032 | 0,0032 |
| refonte-test | 0,0112 | 0,0112 | 0,0076 | 0,0115 (\*) |

(\*) Valeurs qui varient d'une mesure à l'autre. J'ai refait 3 mesures et le détail des éléments qui bougent :
- **calculateur** : de 0,053 à 0,067 avant, de 0,053 à 0,065 après. Même résultat.
- **frais-achat** :
  - de 0,022 à 0,055 avant, de 0,047 à 0,058 après ;
  - la page bougeait déjà à l'arrivée des polices : les cellules du tableau changent de taille quand la vraie police remplace la police de secours ;
  - deux cellules du tableau ont maintenant leurs espaces insécables : « Simulation : 6,68 € » et « … trading ; SEPA et Apple Pay : 0,25 € » ;
  - elles passent à la ligne un peu autrement quand la police change, ce qui ajoute quelques millièmes ;
  - on reste à la moitié du seuil.
- **refonte-test** : un petit saut du menu (0,008) apparaît ou non selon l'instant où les polices arrivent. Je l'ai vu aussi dans la version d'avant, pendant le diagnostic.
- **index** : une seule mesure, un peu plus basse après.

## 9. Contrôles

- **Contrôle des fichiers : 310 contrôles réussis, 0 échec.** Il vérifie que les éléments suivants ne changent pas :
  - liens, titres, texte visible (aux espaces près) et chiffres ;
  - scripts, données structurées et plan du site.

  J'ai aussi relu toutes les différences de CSS.
- **Pages affichées, à 3 largeurs : 238 contrôles réussis.** Les 2 seuls écarts venaient du compteur animé de l'accueil, lu en pleine animation. Relu après 5 s, il est identique dans les deux versions (6 sur 6).
- **Interactions : 6 sur 6 identiques, sans erreur de script.**
  - choix d'une autre paire dans « Comparer » : 10 lignes, plus aucune barre grise ;
  - arrivée par un lien `?a=okx&b=kraken` ;
  - calculateur avec un autre montant ;
  - recherche « staking » dans le glossaire ;
  - « Tout voir » du classement puis infobulle MiCA ;
  - question de la FAQ de l'accueil.
- **Le dossier `refonte/` est identique, octet pour octet, à la copie d'essai** sur laquelle tous ces contrôles ont tourné.

## 10. Relevé, sans y toucher

1. **« Comparer » au téléphone : la colonne de droite est coupée.**
   - C'est un défaut qui existait déjà.
   - À 320 et 390 px, les 3 colonnes du comparatif demandent environ 95 + 200 + 108 px, plus que la largeur du cadre.
   - Le cadre coupe ce qui dépasse : on ne voit qu'une partie des valeurs de la deuxième plateforme.
   - À corriger dans un prochain lot si tu veux : c'est de la mise en page.
2. **« Comparer » : le titre change de hauteur quand sa police arrive** (0,035 au téléphone). On peut le supprimer en réglant la police de secours sur les mesures de Bebas Neue. C'est du CSS seulement, sans changement de lien.
3. **Il reste d'autres règles de l'ancien menu `#mainNav`, sans aucun effet** :
   - 31 lignes de CSS qui le mentionnent sur chacune des 5 pages calculateur, comparer, frais-achat, index et refonte-test ;
   - 5 lignes sur À propos et 4 sur Méthodologie.

   On peut les supprimer sans rien changer à l'écran.
4. **Cache des fichiers partagés** :
   - `donnees-comparea.js` et `infobulles.js` ont changé, mais leur numéro de version dans les pages (`?v=2026-12-22`) est resté le même : le changer est un changement de lien (règle 2) ;
   - un visiteur dont le navigateur a gardé l'ancienne version verra l'ancien espacement jusqu'à ce que son cache expire ;
   - aucun chiffre n'est en jeu ;
   - si tu veux, je passe ce numéro à `2026-12-25` sur les pages qui chargent ces fichiers, avec ton accord.

## Skills utilisés (règles 1 et 5)

- **fix-layout-shift** :
  - mesure des 16 pages avant et après, en connexion lente, cache vidé, à 390 et 1440 px, avec des mesures répétées là où les valeurs variaient ;
  - cause du saut de « Comparer » : un tableau vide rempli 2,5 s plus tard ;
  - correction : une place réservée de la taille exacte du résultat, sans rien cacher ni retarder ;
  - preuve : les vidéos côte à côte, avec les sauts entourés de rouge.
- **break-ui** :
  - place réservée comparée au vrai tableau à 13 largeurs, et de 4 px en 4 px là où les lignes changent de hauteur ;
  - 4 autres paires de plateformes ;
  - ponctuation testée à 11 largeurs, sur les pages et dans les 10 fiches ouvertes de la proposition.
- **emil-design-eng** : le survol ne change que la couleur, en 0,15 s avec la courbe `ease` (la règle pour un changement de couleur). Rien ne grossit, rien ne bouge sous la souris.
- **mobile-native** :
  - survol réservé aux appareils à souris : aucune couleur ne reste collée après un toucher ;
  - champs e-mail en 16 px, plutôt que de bloquer le zoom.
- **ui-ux-pro-max** : 3 recherches dans sa base UX, toutes appliquées.
  - « Content Jumping » : réserver la place du contenu qui arrive, gravité élevée ;
  - « Hover States » : un retour visuel discret au survol ;
  - « Readable Font Size » : 16 px minimum au téléphone.

  Aucune n'est passée avant tes consignes ni avant les règles 2 et 3 : les seules couleurs utilisées sont le blanc et le turquoise.
- **Impeccable, prototype, learn-taste** : pas utilisés.

## À téléverser sur IONOS

**Les 16 pages de `refonte/`** :
- `a-propos.html`
- `binance-vs-coinbase.html`
- `blog.html`
- `calculateur-frais-crypto.html`
- `comment-acheter-bitcoin-france.html`
- `comparer-2-plateformes-crypto.html`
- `fiscalite-crypto-france-2026.html`
- `frais-achat-crypto.html`
- `frais-crypto-guide-2026.html`
- `glossaire.html`
- `index.html`
- `kraken-avis-2026.html`
- `meilleure-plateforme-crypto-france-2026.html`
- `mentions-legales.html`
- `methodologie.html`
- `refonte-test.html`

**Les 2 fichiers partagés** : `donnees-comparea.js` et `infobulles.js`.

Le plan du site et les images n'ont pas changé.

## Proposition des fiches (toujours en attente de ton accord)

Je l'ai recalée sur la page de classement corrigée, en y appliquant la même règle de ponctuation, pour qu'elle ne réintroduise pas le problème le jour où tu la valides :

- **2 espaces insécables dans le correctif de la page** :
  - « Profil : », visible dans chaque argument ;
  - « Avantage : » / « Inconvénient : », lus seulement par les lecteurs d'écran.
- **19 dans `fiches-comparea.js`** :
  - 13 sont des textes affichés : à l'écran, ils avaient déjà l'espace insécable, que la proposition ajoute au moment de l'affichage. Les mettre dans le fichier les protège si ce texte est un jour affiché ailleurs ;
  - 6 sont des clés : le début d'un argument de `donnees-comparea.js`, qui sert à le retrouver. Elles doivent rester identiques au fichier de données, lui aussi corrigé.
- **Une protection ajoutée contre le cache** :
  - le fichier de données garde son numéro de version, donc un visiteur peut avoir l'ancien en cache le jour où tu ajoutes les fiches ;
  - les 6 clés ne retrouvaient alors plus leur argument, et **6 lignes auraient disparu** de ses fiches, par exemple « Juin 2024 : une… » chez Kraken ;
  - j'ai changé une seule ligne de la proposition : la recherche traite maintenant l'espace insécable comme une espace normale ;
  - testé dans le navigateur, avec l'ancien fichier de données à la place du nouveau : les 10 fiches ouvertes affichent exactement le même texte et le même nombre de lignes, au téléphone et sur ordinateur.
- **Le correctif** :
  - il s'applique à la page actuelle et redonne exactement la copie de travail ;
  - ses lignes ajoutées sont les mêmes qu'avant, à ces 2 espaces et à la ligne de recherche près.
- **142 contrôles réussis, 0 échec.**
- **Fiches ouvertes** : 0 signe de ponctuation en début de ligne dans les 10 fiches ouvertes, à 11 largeurs.
- **L'aperçu** `rapports/apercu-classement-fiches-v1.html` a été refait.

La vraie page ne contient toujours pas la proposition.
