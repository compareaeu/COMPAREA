# Accueil : fiche de chaque plateforme depuis la ronde du hero (et rappel d'OKX) : rapport du 27/12/2026

Branche `refonte-motion`. Code : commit 5feeab6. Rien n'a été mis en ligne.
Seuls `refonte/index.html` et sa copie de test `refonte/refonte-test.html` changent.

## En bref

- **Parties 1 à 3 (OKX) : déjà faites hier, dans le commit aab7f59.** Je n'ai rien refait. J'ai revérifié l'état actuel : tout est en place, et le calcul relancé aujourd'hui donne exactement le même résultat (collé plus bas).
- **Partie 4 :** liste reprise plus bas, sans rien modifier.
- **Partie 5 :** chaque logo de la ronde ouvre maintenant la fiche de la plateforme par-dessus l'accueil. Sans JavaScript, ou avec Ctrl/Cmd + clic, le lien mène à la fiche du classement.
- **Partie 5 d :** 8 contradictions entre `table`, `fees` et les textes, listées sans rien corriger.
- **Rendu :** aperçu v16 de l'accueil, ZIP v6 du livrable 1, captures.

## Skills utilisés

- **Règle 1 :** fix-layout-shift, break-ui, emil-design-eng et mobile-native.
  - emil-design-eng : ouverture de 180 ms avec la courbe `cubic-bezier(0.23, 1, 0.32, 1)`, depuis le logo touché ; fermeture plus courte (140 à 160 ms) ; `scale(0.97)` à l'appui des boutons ; survol réservé à la souris.
  - mobile-native : panneau du bas au téléphone, pas de flash au toucher, `touch-action: manipulation` sur les boutons, `touch-action: pan-y` sur la fiche (le balayage gauche / droite est géré par la fiche, le défilement vertical reste au navigateur), `overscroll-behavior: contain`, marge du bas pour la barre de l'iPhone.
  - fix-layout-shift : la fiche flotte au-dessus de la page, rien derrière ne bouge ; la place de la barre de défilement est gardée quand la page est bloquée ; CLS mesuré en 4G lente avant et après.
  - break-ui : fiche la plus courte (Trade Republic, 2 lignes de frais, pas de bouton), la plus longue (Bitvavo), textes longs, 320 px.
- **Règle 5 :** ui-ux-pro-max, utilisé. Ses recommandations suivies : focus déplacé dans la fenêtre à l'ouverture, Tab retenu dedans, Échap, focus rendu au logo à la fermeture, contour de focus visible, boutons en plus du balayage (le geste n'est jamais le seul moyen).
- **Aussi consulté :** gestures (courbe du panneau du bas `cubic-bezier(0.32, 0.72, 0, 1)`, la fiche suit le doigt, résistance aux bouts du classement).
- **Pas utilisés :** impeccable, prototype, learn-taste.

## Parties 1 à 3 : OKX (déjà livrées dans le commit aab7f59)

### Ce que j'ai regardé avant de modifier (ta partie 2)

- **Une seule page :** Comparer et la comparaison deux à deux sont la même page (`comparer-2-plateformes-crypto.html`), avec un seul tableau.
- **Libellés exacts :** `france` s'affiche « Régulé France (MiCA) », `supportFR` s'affiche « Support en Français ».
- **Quand la valeur est true :** « ✓ Oui ». Toute autre valeur (false, 'à confirmer') affiche « ✗ Non ».
- **PSAN :** le libellé France parle de MiCA, pas de PSAN ni d'un statut disparu depuis le 02/07/2026. La valeur a donc été modifiée.
- **Endroits du code qui lisent `france` et `supportFR` (lignes actuelles) :**
  - comparer-2-plateformes-crypto.html : 2623 (`H2H_BOOL`) et 2685 (affichage Oui / Non).
  - calculateur-frais-crypto.html : 2516, `e.table.france !== false`. 'à confirmer' et true donnent le même résultat.
  - index.html et refonte-test.html : 2613 (c'était 2477 avant l'ajout du style de la fiche), même test, dans la carte masquée du hero.
  - `supportFR` n'est lu que par Comparer. La nouvelle fiche de l'accueil ne lit ni l'un ni l'autre.
  - Aucun compteur, tri ou filtre ne lit ces deux valeurs. « Voir seulement les différences » n'existe plus.
- **Effet de bord :** aucun sur les autres plateformes.
  - Changement depuis hier : le repère « Meilleur » de Comparer n'existe plus (retiré à ta demande dans le commit e2a4dcd). Le seul effet signalé hier (le repère de la ligne « NOTE COMPAREA » qui passait de Crypto.com à OKX) n'est donc plus qu'une couleur : la meilleure note s'écrit en turquoise, et c'est celle d'OKX (6.44) face à Crypto.com (6.36).

### Les deux valeurs (ta partie 1)

- `donnees-comparea.js : 117` (OKX, objet table) : `france:true, supportFR:true` (avant : `'à confirmer'` et `false`).

### La note (ta partie 3)

- **Notes d'OKX avant le changement :** 8, 7, 6, 5, 2, 9, 5. C'est exactement ta liste.
- **Calcul exécuté aujourd'hui sur l'état actuel** (`rapports/verifications-okx/calcul-notes.py`, résultat identique octet pour octet à celui d'hier) :

```
Poids lus dans l'en-tête du tableau : 20 %, 18 %, 18 %, 15 %, 10 %, 10 %, 9 % | somme 100.00 %
Score recalculé pour chaque ligne du tableau (notes lues dans les cellules) :
  Bitvavo         notes [10, 9, 8, 9, 8, 6, 10] -> 8.71 | écrit 8.71 | identique
  Bitpanda        notes [9, 8, 7, 10, 9, 7, 9] -> 8.41 | écrit 8.41 | identique
  Trade Republic  notes [10, 9, 7, 10, 7, 4, 9] -> 8.29 | écrit 8.29 | identique
  Coinhouse       notes [10, 9, 4, 8, 10, 5, 9] -> 7.85 | écrit 7.85 | identique
  Kraken          notes [9, 10, 3, 6, 8, 8, 9] -> 7.45 | écrit 7.45 | identique
  Coinbase        notes [9, 9, 1, 10, 8, 7, 8] -> 7.32 | écrit 7.32 | identique
  OKX             notes [8, 7, 6, 5, 4, 9, 5] -> 6.44 | écrit 6.44 | identique
  Crypto.com      notes [8, 7, 1, 8, 5, 9, 8] -> 6.36 | écrit 6.36 | identique
  SwissBorg       notes [8, 6, 1, 9, 5, 7, 7] -> 6.04 | écrit 6.04 | identique
  Bybit           notes [6, 6, 7, 5, 3, 9, 5] -> 5.94 | écrit 5.94 | identique
  Binance         notes [1, 7, 10, 4, 3, 10, 8] -> 5.88 | écrit 5.88 | identique
  KuCoin          notes [2, 5, 5, 5, 1, 10, 3] -> 4.32 | écrit 4.32 | identique

OKX avant (Support FR 2) : 8×0,20 + 7×0,18 + 6×0,18 + 5×0,15 + 2×0,10 + 9×0,10 + 5×0,09 = 1,60 + 1,26 + 1,08 + 0,75 + 0,20 + 0,90 + 0,45 = 6,24
OKX après (Support FR 4) : 8×0,20 + 7×0,18 + 6×0,18 + 5×0,15 + 4×0,10 + 9×0,10 + 5×0,09 = 1,60 + 1,26 + 1,08 + 0,75 + 0,40 + 0,90 + 0,45 = 6,44
```

- **Où la note est écrite (6,24 devenu 6,44) :**
  - `donnees-comparea.js : 105` (score) et `: 117` (table.note) ;
  - `methodologie.html : 1387` (cellule Support FR, 4 et la nouvelle infobulle, texte exact de ton message) et `: 1390` (score final) ;
  - `meilleure-plateforme-crypto-france-2026.html : 809` (tableau comparatif complet).
  - L'accueil et Comparer lisent la note dans le fichier de données. Le JSON-LD n'a ni note ni liste classée.
  - Plus aucun « 6.24 » ni « 6,24 » dans refonte/, sauf dans l'archive index-original.html (à ne pas toucher).
- **Rangs écrits à la main que j'ai corrigés :**
  - `methodologie.html : 1678` : « Crypto.com en #7 » devient « Crypto.com en #8 ».
  - `methodologie.html`, tableau des notes (écrit à la main, trié par score) : la ligne d'OKX passe au-dessus de celle de Crypto.com (lignes 1381 à 1391 pour OKX, 1393 à 1403 pour Crypto.com).
  - Les autres rangs (fiches du classement, podium, nouvelle fiche de l'accueil) sont calculés par tri : ils se mettent à jour seuls.
- **Pages à ne pas modifier :** ni binance-vs-coinbase.html ni frais-crypto-guide-2026.html ne contiennent la note ou le rang d'OKX ou de Crypto.com. Il n'y a rien à lister.
  - binance-vs-coinbase.html cite OKX aux lignes 764, 776 et 869 ; frais-crypto-guide-2026.html cite Crypto.com à la ligne 566.
- **Classement complet calculé** (fonction `classement()` du fichier de données, exécutée aujourd'hui avec Node) :

| Rang | Plateforme | Score |
|---|---|---|
| 1 | Bitvavo | 8,71 |
| 2 | Bitpanda | 8,41 |
| 3 | Trade Republic | 8,29 |
| 4 | Coinhouse | 7,85 |
| 5 | Kraken | 7,45 |
| 6 | Coinbase | 7,32 |
| 7 | OKX | 6,44 |
| 8 | Crypto.com | 6,36 |
| 9 | SwissBorg | 6,04 |
| 10 | Binance | 5,88 (non disponible en France) |

### Captures d'OKX avant et après (Comparer, OKX face à Crypto.com)

Dossier `rapports/captures-okx-27-12-2026/` :

- `comparer-okx-crypto-390-avant.png` et `comparer-okx-crypto-1280-avant.png` : état d'avant le commit aab7f59 (« ✗ Non » sur les deux lignes, 6.24) ;
- `comparer-okx-crypto-390-apres.png` et `comparer-okx-crypto-1280-apres.png` : état actuel, refait aujourd'hui (« ✓ Oui » sur les deux lignes, 6.44 en turquoise, sans flèches ni badge).

Les captures des fiches du classement et de l'infobulle de la méthodologie sont restées dans `rapports/captures-okx-26-12-2026/` : ces pages n'ont pas changé depuis.

## Partie 4 : liste seulement, sans rien modifier

Lignes vérifiées aujourd'hui (elles n'ont pas bougé depuis hier).

**a) Textes du site qui disent encore sur OKX :**

| Expression | Où (fichier : ligne) | Texte |
|---|---|---|
| « Pas PSAN France officiel » | methodologie.html : 1383 (infobulle Régulation d'OKX) | « 8/10 — Agrément MiCA obtenu janvier 2025 (OKX Europe Limited, Malte, régulateur MFSA), passeporté dans 29 États de l'UE. Pas de PSAN France (l'entité OKX France a été radiée le 28/07/2025 pour arrêt d'activité, remplacée par le service depuis l'entité maltaise agréée). Note corrigée le 30/09/2026. » |
| « MiCA en cours » | aucune sur OKX | seulement dans le barème général : methodologie.html : 1201, « 4-5 Régulation européenne hors France, MiCA en cours, pas PSAN » |
| « zone grise » | aucune sur OKX | seulement dans le barème général : methodologie.html : 1202, « 0-3 Aucune régulation FR/EU, zone grise, risque sanction AMF » |
| « Pas de support FR » | plus aucune sur OKX | c'était l'infobulle remplacée en partie 3 |
| « Support FR inexistant » | aucune occurrence | — |
| « à confirmer » | plus aucune sur OKX | c'était `france:'à confirmer'`, remplacé en partie 1 |
| le pictogramme d'avertissement (U+26A0) | aucune occurrence | — |

Deux autres textes, à savoir :

- frais-achat-crypto.html : 2407 : le statut France d'OKX est « Agréée* », avec une note de bas de page.
  - Note 2484 : « *Statut France = agrément MiCA à confirmer sur le registre officiel de l'AMF / ESMA … ».
  - Le même astérisque est sur toutes les lignes « Agréée* » du tableau (lignes 2407 à 2455).
- meilleure-plateforme-crypto-france-2026.html : 807 : dans le tableau comparatif complet (statique), la colonne Support FR d'OKX affiche « ✗ ». Le fichier de données dit maintenant « oui ». Je ne l'ai pas modifié : ce n'était pas dans ta liste de changements.

Hors OKX, pour information :

- methodologie.html : 1395, Crypto.com : « Pas de PSAN France historique » ;
- 1407, SwissBorg : « pas de PSAN historique » ;
- 1419, Bybit, et 1444, KuCoin : « Statut MiCA à confirmer sur le registre AMF / ESMA » ;
- 1436, Binance : « Pas de support FR natif » ;
- frais-achat-crypto.html : 2461 (Bybit) et 2467 (KuCoin) : « À confirmer* ».

**b) Les 7 infobulles d'OKX de la méthodologie**

Ce sont les lignes de l'état final. Avant le commit OKX, elles étaient aux lignes 1395 à 1401.

| Ligne | Critère | Note | Infobulle |
|---|---|---|---|
| 1383 | Régulation | 8 | « 8/10 — Agrément MiCA obtenu janvier 2025 (OKX Europe Limited, Malte, régulateur MFSA), passeporté dans 29 États de l'UE. Pas de PSAN France (l'entité OKX France a été radiée le 28/07/2025 pour arrêt d'activité, remplacée par le service depuis l'entité maltaise agréée). Note corrigée le 30/09/2026. » |
| 1384 | Sécurité | 7 | « 7/10 — Proof of reserves publié, pas de hack majeur récent, mais moins établi historiquement. » |
| 1385 | Frais | 6 | « 6/10 — Spot seul dans l'UE : 0,20 % maker / 0,35 % taker (grille OKX Europe, vérifiée le 08/12/2026) ; le barème 0,08 % / 0,10 % est réservé au compte avec dérivés. Note recalculée le 08/12/2026 (10→6). » |
| 1386 | Expérience utilisateur | 5 | « 5/10 — Interface complexe orientée pro. » |
| 1387 | Support et accompagnement FR | 4 | « 4/10 — Service client en français annoncé par OKX (communiqué du 18/02/2025) ; canaux et délais non testés. » (nouvelle) |
| 1388 | Offre | 9 | « 9/10 — 350+ cryptos, DeFi, futures, Web3 wallet intégré. » |
| 1389 | Dépôt et retrait | 5 | « 5/10 — SEPA limité EU, carte. » |

À savoir : au téléphone (760 px et moins), ces infobulles ne s'affichent pas. C'était déjà le cas avant, la page dit « fais défiler le tableau horizontalement ».

## Partie 5 : la fiche de chaque plateforme depuis la ronde du hero

### Ce qui se passait avant, au clic et au toucher sur un logo

- **Souris :** au survol, la ronde s'arrête et la plateforme passe au premier plan, avec son nom et « Voir la fiche → ». Un clic ouvre la page du classement, à la fiche de la plateforme.
- **Doigt :** le 1er toucher affiche le nom et « Voir la fiche » ; il faut un 2e toucher pour ouvrir la page du classement. Sans 2e toucher, tout disparaît après 3,8 s.
- **Clavier :** les 9 logos étaient déjà des liens ; le focus arrêtait la ronde, et Entrée ouvrait la page du classement.
- **Lecteurs d'écran :** la ronde n'était déjà pas cachée (aucun `aria-hidden` sur elle) ; chaque lien se lisait « [Nom] : note, frais et avis ».
- **Sans JavaScript :** les logos n'étaient pas cliquables à la souris (seulement au clavier).

### a) Liens

- Les 9 logos restent de vrais liens vers `meilleure-plateforme-crypto-france-2026.html#classement-...` (l'ancre du fichier de données), avec `aria-label="Voir la fiche de [Nom]"`.
  - Binance n'est pas dans la ronde (non disponible en France) : rien ne change pour elle.
- **Avec JavaScript :** clic, toucher (un seul, au lieu de deux) ou Entrée ouvrent la fiche par-dessus l'accueil, sans changer de page ni d'adresse.
- **Ctrl/Cmd + clic, Maj + clic, clic du milieu :** le lien marche normalement (testé : nouvel onglet ouvert sur la fiche du classement, pas de fiche par-dessus).
- **Sans JavaScript :** clic et Entrée mènent à la fiche du classement (testé).
  - Pour que le clic marche, j'ai laissé passer les clics à travers les deux boîtes transparentes du hero, seulement sans JavaScript (`@media (scripting: none)`). Le texte et les boutons du hero restent cliquables.
- **La ronde se met en pause** au survol, au focus clavier et pendant que la fiche est ouverte. Le nom au survol reste.

### b) Contenu, dans cet ordre, tout lu dans donnees-comparea.js

1. Logo, nom, note sur 10 (« 8,71/10 »), rang calculé par tri sans Binance (« 1er au classement »), accroche.
2. « [Nom] : autorisée en France ? », puis l'avantage qui contient « MiCA », mot pour mot.
3. « [Nom] : quels frais ? » : Achat par carte (`table.buy`), Frais de trading (spot) (`table.spot`, avec l'infobulle existante), Retrait (`table.withdraw`).
   - Valeurs écrites telles qu'elles sont dans le fichier, comme sur la page Comparer pour la carte (par exemple « 1.25% », « ≈ 0.9€ », « 1€ fixe »).
   - Valeur « N/A » : ligne masquée. C'est le cas du retrait de Trade Republic.
4. Avantages et inconvénients : 3 et 3 au plus, dans l'ordre du fichier, texte inchangé, sans répéter l'avantage MiCA, jamais repliés.
   - ▲ turquoise pour les avantages, ▼ rouge #FB1110 pour les inconvénients.
5. « Idéal pour : » suivi du champ `best`.
6. Bouton partenaire existant et mention de parrainage.
   - Même libellé (« Ouvrir un compte → »), même lien, même `target="_blank" rel="noopener sponsored"` que sur le classement.
   - Mention reprise du classement : « Certains liens sur ce site sont des liens de parrainage. »
   - **Suivi :** aucun bouton partenaire du site n'a de suivi aujourd'hui (pas d'événement Google Analytics sur ces liens). Je n'en ai pas ajouté.
   - **Plateformes avec bouton :** Bitvavo, Bitpanda, Coinbase, SwissBorg, Kraken (lien du classement et de l'avis Kraken) et Crypto.com (le lien de la page Comment acheter du Bitcoin, ligne 861, le même que dans le fichier de données).
   - **Sans bouton existant, donc sans bouton dans la fiche : OKX, Coinhouse, Trade Republic.**
7. « Voir la fiche complète » vers le classement ; pour Kraken, en plus, « Lire mon avis complet » vers kraken-avis-2026.html.

Rien d'autre : ni année, ni siège, ni nombre de cryptos, ni staking, ni KYC.

### c) Visuel et interactions

- **Design system seulement :** fond navy #0b1426 uni, bordure turquoise à 20 %, coins de 12 px, chiffres et titres en Bebas Neue, texte en Outfit. Blanc, turquoise, rouge et le gris-bleu #a8bdd4 déjà utilisé pour les textes secondaires du site. Aucun dégradé, aucun halo ; une ombre légère seulement.
- **Ordinateur :** fenêtre centrée de 560 px au plus, défilable si la fiche est longue ; avantages et inconvénients côte à côte.
- **Téléphone (600 px et moins) :** panneau qui monte du bas, pleine largeur, défilable ; bouton partenaire sur toute la largeur, 48 px de haut.
- **Ouverture :** 180 ms depuis le logo touché sur ordinateur, 200 ms depuis le bas au téléphone (transform et opacity seulement). Instantanée si « réduire les animations » (testé : aucune animation en cours).
- **Précédente / suivante :** flèches en haut de la fiche, dans l'ordre du classement, sans fermer la fiche ; aux bouts du classement, la flèche est grisée et le focus passe sur l'autre.
  - Au doigt : balayage gauche / droite (la fiche suit le doigt, résiste aux bouts du classement).
  - Au clavier, en plus : flèches gauche et droite.
  - Un lecteur d'écran annonce la nouvelle plateforme (« Trade Republic, 3e au classement »).
- **Fermeture :** croix, Échap, toucher ou clic à côté de la fiche.
  - Si l'infobulle MiCA ou spot est ouverte dans la fiche, Échap la ferme d'abord, puis un 2e Échap ferme la fiche.
- **Focus :** il entre dans la fiche à l'ouverture, Tab et Maj + Tab tournent dans la fiche, puis il revient au logo à la fermeture. La page derrière est inerte (clavier et lecteurs d'écran).
- **La page derrière ne défile pas.** Quand la barre de défilement prend de la place (souris, Windows), cette place est gardée : rien ne se décale.

### d) Contrôle des chiffres (rien corrigé : tu tranches)

Pour chaque plateforme de la ronde, j'ai comparé `table.buy`, `table.spot` et `table.withdraw` avec l'objet `fees` et avec les textes des avantages et inconvénients (`donnees-comparea.js`).
La fiche de l'accueil écrit les valeurs de `table`. La page Comparer écrit `table.buy` pour la carte, mais `fees.spot` et `fees.withdraw` pour le spot et le retrait.

| # | Plateforme | Valeur 1 | Valeur 2 | Fichier : ligne |
|---|---|---|---|---|
| 1 | Coinbase | `table.buy` « 3.99% » | `fees.buy` 4.86 | donnees-comparea.js : 67 et 54 |
| 2 | Bitpanda | `table.buy` « 0.99% » (et l'inconvénient « Achat de Bitcoin à 0,99 % selon la grille », ligne 98) | `fees.buy` 1.86 | donnees-comparea.js : 100 et 90 |
| 3 | Crypto.com | `table.buy` « 2.99% » | `fees.buy` 5.31 | donnees-comparea.js : 131 et 123 |
| 4 | Coinhouse | `table.buy` « 1.99% » (et l'inconvénient « 1,99 % par carte », ligne 163) | `fees.buy` 2.63 | donnees-comparea.js : 167 et 155 |
| 5 | Trade Republic | `table.spot` « 1€ fixe » (et l'inconvénient « frais d'ordre : 1 € à l'achat et 1 € à la vente », ligne 181) | `fees.spot` 0, `maker` 0, `taker` 0 ; la page Comparer affiche « 0% » | donnees-comparea.js : 184 et 173 |
| 6 | Trade Republic | `table.withdraw` « N/A » (ligne masquée dans la fiche) | `fees.withdraw` 0 ; la page Comparer affiche « ≈ 0€ » | donnees-comparea.js : 184 et 173 |
| 7 | Coinhouse | `table.withdraw` « 0,29% (min 1,49€, max 150€) » (un pourcentage) | `fees.withdraw` 0.29 ; la page Comparer affiche « ≈ 0.29€ » (des euros) | donnees-comparea.js : 167 et 155 |
| 8 | SwissBorg | `table.withdraw` « 0,10% » (un pourcentage) | `fees.withdraw` 0.10 ; la page Comparer affiche « ≈ 0.1€ » (des euros) | donnees-comparea.js : 203 et 190 |

- **Pour les lignes 1 à 4 :** `fees.buy` semble être un coût mesuré (frais et écart de prix), `table.buy` le taux de la grille. Les textes « 8,66 € perdus » (Coinbase, ligne 63), « 3,48 € perdus » (Bitpanda, ligne 98) et « 8,83 € perdus » (Crypto.com, ligne 129) parlent d'un aller-retour : ce n'est pas la même mesure, je ne les compte pas comme des contradictions.
- **Concordants :** Bitvavo, Kraken, OKX, et le spot et la carte de SwissBorg. Les maker / taker des textes de Bitvavo (ligne 142), Kraken (ligne 80) et OKX (ligne 110) correspondent à `fees`.
- **Hors ronde, pour information :** Binance a `table.buy` « 1.8% » (ligne 48) mais `fees.buy` null et `buyNote` « Non dispo » (lignes 38 et 39). La page Comparer affiche « 1.8% ».

## Vérifications

### Diff : seuls changent les points des parties 1 et 3 et la ronde avec sa fiche

- **Parties 1 et 3 (commit aab7f59, hier) :** 3 fichiers, 16 lignes modifiées : donnees-comparea.js (2 lignes : france et supportFR, score et note), meilleure-plateforme-crypto-france-2026.html (1 ligne : 6.44/10), methodologie.html (13 lignes : cellule et infobulle Support FR, score, ordre du tableau, « #8 »).
- **Partie 5 (commit 5feeab6) :** seuls index.html et sa copie refonte-test.html changent. Le diff complet est dans `rapports/verifications-fiche-accueil/diff-index.patch` (472 lignes) :
  - un bloc de style ajouté à la fin du style de la page ;
  - les 9 liens de la ronde : seul l'`aria-label` est ajouté (vérifié par script : en retirant les 9 `aria-label`, la ligne est identique à celle d'avant) ;
  - le script de la ronde : le blocage du 1er toucher est retiré, le clic ouvre la fiche ;
  - le script de la fiche ajouté à la fin de la page.
  - Aucun chiffre, aucun lien, aucun texte existant ne change. Aucune balise `<link>` ni aucun `?v=` ne change.
- refonte-test.html reste identique à index.html, sauf sa balise noindex (comme avant).

### Contrôles

| Contrôle | Résultat |
|---|---|
| Fiche de Bitvavo, Kraken et Trade Republic à 1440, 820, 390 et 320 px | ouverte, contenu dans l'ordre, aucun débordement |
| Défilement horizontal à 320 et 390 px | aucun (largeur de page = largeur de l'écran) |
| Zones cliquables | toutes d'au moins 44 × 44 px (boutons de 44 px, bouton partenaire de 48 px, liens de 44 px de haut) |
| Contrastes | blanc sur navy 18,38:1 ; turquoise sur navy 11,38:1 ; #a8bdd4 sur navy 9,54:1 ; navy sur turquoise (bouton) 11,38:1 |
| Clavier | focus dans la fiche, Tab et Maj + Tab tournent dans la fiche, flèches, Échap, focus rendu au logo |
| Infobulle dans la fiche | s'ouvre ; Échap la ferme d'abord, puis ferme la fiche |
| Souris | survol, clic : fiche ouverte, adresse inchangée ; clic à côté : fiche fermée |
| Doigt (390 px) | un toucher ouvre la fiche ; balayage : Kraken, puis Coinbase, puis Kraken ; défilement dans la fiche, la page derrière ne bouge pas ; toucher à côté : fiche fermée |
| Ctrl + clic | pas de fiche ; nouvel onglet sur la fiche du classement |
| Sans JavaScript | clic et Entrée mènent à la fiche du classement, pas de fiche par-dessus |
| Réduire les animations | ouverture et fermeture instantanées |
| Lecteurs d'écran | aucun `aria-hidden` sur la ronde ; liens « Voir la fiche de [Nom] », avec `aria-haspopup="dialog"` ; fiche `role="dialog"` et `aria-modal`, titrée par le nom |
| Barre de défilement visible (1440 px) | largeur de l'en-tête et du podium identique fiche ouverte et fermée ; aucun décalage enregistré |
| CLS de l'accueil en 4G lente, cache coupé (2 essais chacun) | 390 px : 0,0112 avant, 0,0112 après ; 1440 px : 0,0012 et 0,0093 avant, 0,0093 et 0,0093 après (les mêmes décalages qu'avant) |
| Erreurs de console | aucune |
| Aperçu v16 ouvert en fichier | la fiche s'ouvre (OKX : 6,44/10, 7e, sans bouton) ; en noindex |

À savoir :
- Pendant le test Ctrl + clic, le nouvel onglet a tenté de charger Google Tag Manager. Le réseau de ma machine l'a refusé : rien n'a été envoyé. Rien n'a été envoyé à Brevo.
- Le balayage et le blocage du défilement ont été testés dans un navigateur qui imite un téléphone. Sur un vrai iPhone, vérifie en priorité que la page derrière ne défile pas et que le balayage ne gêne pas le défilement de la fiche.

### Captures

- **La fiche :** dossier `rapports/captures-fiche-accueil-27-12-2026/`.
  - `fiche-[bitvavo|kraken|traderepublic]-[1440|820|390|320].png` : la fiche ouverte (12 captures).
  - `...-bas.png` : la même fiche défilée jusqu'en bas, quand elle est plus haute que l'écran (12 captures).
- **OKX :** dossier `rapports/captures-okx-27-12-2026/` (voir plus haut).
- **Scripts des contrôles :** `rapports/verifications-fiche-accueil/` (verif.js, clavier.js, cls.js, t2.js, t3.js).

## À décider (je n'ai rien fait sans ton accord)

1. **Les 8 contradictions de la partie d.** Laquelle des deux valeurs est la bonne, pour chacune ? Elles touchent aussi la page Comparer (lignes 5 à 8).
2. **Pourcentage seul en début de ligne dans les avantages et inconvénients.** Dans la fiche de Kraken à 820 px, « 0,40 » est en fin de ligne et « % (maker) » en début de la suivante (texte « Frais Pro au palier d'entrée : 0,40 % (maker) / 0,80 % (taker) », donnees-comparea.js : 80). C'est le même cas que l'accroche de Bitvavo. Je propose de mettre une espace insécable avant chaque « % » et chaque « € » des textes du fichier de données (cela change des textes : il faut ton accord).
3. **Point ou virgule :** la fiche écrit les frais comme la page Comparer (« 1.25% »), alors que les textes utilisent la virgule (« 1,25 % »). C'est la même question que celle encore ouverte pour Comparer.
4. **Boutons partenaires :** OKX, Coinhouse et Trade Republic n'ont pas de bouton (aucun lien de parrainage existant). Veux-tu leur en ajouter un, plus tard ?
5. **Suivi des clics :** aucun bouton partenaire du site n'a de suivi. Veux-tu un événement Google Analytics sur ces boutons (dans la fiche et ailleurs) ?
6. Les points encore ouverts des rapports précédents (notamment le « ✗ » du tableau statique d'OKX, meilleure-plateforme ligne 807, et « Agréée* » sur frais-achat-crypto).

## Téléversement

- **ZIP v6 du livrable 1** (`grande-commande-livrable-1-v6.zip`). Il remplace le ZIP v5 : seuls index.html et refonte-test.html changent. Le reste est identique octet pour octet (vérifié).
- Comme d'habitude : les 2 scripts d'abord (inchangés), puis les pages. refonte-test.html n'est pas à téléverser.
- Si tu as déjà mis en ligne la v5, il suffit de téléverser index.html.
- Rien n'a été mis en ligne : tu téléverses toi-même après vérification.
