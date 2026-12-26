# Tes décisions sur le livrable 2 : frais d'achat par carte, coupe à 3 lignes, tagline d'OKX (26/12/2026)

- **Branche** : `refonte-motion`.
- **Mise en ligne** : rien n'est mis en ligne et rien n'est envoyé à Brevo.
- **Fichiers modifiés** (3) :
  - `refonte/comparer-2-plateformes-crypto.html` ;
  - `refonte/meilleure-plateforme-crypto-france-2026.html` ;
  - `refonte/donnees-comparea.js` (seulement la tagline d'OKX).
- **Inchangés** :
  - les champs `fees.buy` et `table.buy` du fichier de données (RÈGLE 2) ;
  - les `?v=` (explication à la décision 3) ;
  - aucun lien n'est ajouté.

## En bref

1. **Frais d'achat par carte.**
   - La ligne « Frais Achat Carte » de la page Comparer affiche la valeur de la grille (`table.buy`), telle qu'elle est écrite.
   - Le repère « Meilleur » se calcule sur cette valeur, lue par un analyseur strict. Si la lecture échoue, il n'y a pas de repère.
   - Les fiches courtes du classement affichent aussi `table.buy`. C'était l'objet du point 1 de mon rapport, et ta raison (« colle aux arguments ») vise ces fiches : les arguments ne s'affichent que là.
   - **Si tu voulais seulement la page Comparer, dis-le-moi** : je remets `fees.buy` dans les fiches (une ligne).
2. **Coupe à 3 lignes retirée.**
   - Les arguments de la fiche fermée s'affichent en entier, à toutes les largeurs.
   - SwissBorg fait 716 px à 390 px.
   - La place réservée pendant le chargement suit les nouvelles hauteurs.
3. **Tagline d'OKX corrigée.**
   - Nouveau texte : « L'alternative puissante & DeFi avancé ».
   - Elle ne s'affiche qu'à un seul endroit du site : la fiche courte d'OKX.

## 1. Frais d'achat par carte

### a) `fees.buy` et `table.buy`, lus dans le fichier de données réel

| Plateforme | `fees.buy` | `table.buy` (texte) | Diffère |
|---|---|---|---|
| Bitvavo | 1.25 | « 1.25% » | non |
| Bitpanda | 1.86 | « 0.99% » | **oui** |
| Trade Republic | 2.01 | « 2.01% » | non |
| Coinhouse | 2.63 | « 1.99% » | **oui** |
| Kraken | 6.68 | « 6.68% » | non |
| Coinbase | 4.86 | « 3.99% » | **oui** |
| Crypto.com | 5.31 | « 2.99% » | **oui** |
| OKX | 1.99 | « 1.99% » | non |
| SwissBorg | 2.25 (note : « Coût caché non publié ») | « 2,25% » (virgule) | non (même taux) |
| Binance | vide (note : « Non dispo ») | « 1.8% » | **oui** |

- **Ta lecture de l'aperçu v8 est juste** : ce sont les 5 mêmes différences.
- **Les textes écrits en dur sur le site donnent déjà les taux de la grille** :
  - Méthodologie, tableau « Frais d'achat (carte) » : Bitpanda 0,99 % (Bitcoin), Binance 1,80 %, Crypto.com 2,99 %, Coinbase 3,99 % ;
  - guide des frais : Binance 1,80 %, Coinbase 3,99 %, Bitpanda 0,99 % ;
  - Binance vs Coinbase : 1.8 % et 3.99 % ;
  - Comment acheter : « de 0,99 % à 3,99 % selon la grille » ; À propos : 0,99 % pour Bitpanda.

  Aucune page n'écrit 4,86, 5,31, 2,63 ou 1,86.
- **Kraken** : `table.buy` (6,68 %) ne vient pas de la grille, mais d'une simulation d'achat. Selon la page Méthodologie, la grille officielle indique 1,50 % et « sous-estimait fortement le coût annoncé au moment du devis ».

### b) Tous les endroits du dépôt qui lisent `fees.buy` ou `table.buy`

| Endroit | Champ lu | Ce qui s'affiche | Changé ici ? |
|---|---|---|---|
| Page Comparer, ligne « Frais Achat Carte » (`comparer-2-plateformes-crypto.html`) | `table.buy` (avant : `fees.buy`) | Le texte de la grille et le repère « Meilleur ». Paire par défaut : Kraken 6.68 % / Coinbase **3.99 %** (avant 4.86 %) | **oui** (ta décision) |
| Classement, fiches courtes, « Frais Achat Carte » (`meilleure-plateforme-crypto-france-2026.html`) | `table.buy` (avant : `fees.buy`) | Bitpanda 0.99 %, Coinhouse 1.99 %, Coinbase 3.99 %, Crypto.com 2.99 %, SwissBorg 2,25 %, Binance 1.8 % (avant « Non dispo ») | **oui** (voir « En bref ») |
| Calculateur, opération « Achat carte bancaire » (`calculateur-frais-crypto.html`) | `fees.buy` (+ la note `buyNote` si vide) | Pour 100 € : Bitvavo 1.25 % / 1.25 € « Meilleur », puis Bitpanda 1.86 %, OKX 1.99 %, Trade Republic 2.01 %, SwissBorg 2.25 %, Coinhouse 2.63 %, Coinbase 4.86 %, Crypto.com 5.31 %, Kraken 6.68 %, Binance « Non dispo » | non |
| Archive `index-original.html` (calculateur et ancien Versus) | `fees.buy` | Les mêmes chiffres que le calculateur. Archive, jamais téléversée ni modifiée | non |

**Ne lisent ni `fees.buy` ni `table.buy`** :
- l'accueil (`index.html`) et sa copie `refonte-test.html` : le hero lit `fees.spot`, le podium lit les notes ;
- la page Frais d'achat (`frais-achat-crypto.html`) : son panneau de vérification trimestrielle lit seulement spot, maker et taker ;
- le panneau de vérification de la page Comparer et celui du calculateur ;
- les autres pages.

Les anciens aperçus de `rapports/` contiennent des copies des pages ; ce ne sont pas des pages du site.

**Conséquence à trancher** : le calculateur lit toujours `fees.buy`.
- Il désigne donc Bitvavo « Meilleur » pour l'achat par carte. Les fiches et le comparatif placent maintenant Bitpanda devant (0,99 % contre 1,25 %).
- Il compte aussi 2,63 € pour Coinhouse, 4,86 € pour Coinbase et 5,31 € pour Crypto.com sur 100 €, quand les fiches affichent 1,99 %, 3,99 % et 2,99 %.

Je ne l'ai pas touché, comme tu l'as demandé. Dis-moi s'il doit passer lui aussi sur la grille.

### c) Le libellé « Frais Achat Carte » laisse-t-il croire à un coût total ?

**Oui, je pense qu'il le laisse croire.** Je ne l'ai pas changé.

- **Le mot « Frais »** n'a pas de précision, et la ligne ne montre qu'un seul pourcentage.
- **La ligne n'a pas d'infobulle**, contrairement à « Trading Spot ».
- **Le repère « Meilleur »** invite à lire ce taux comme le coût complet d'un achat par carte.
- **Les chiffres ne sont pas de même nature** (d'après la page Méthodologie et les arguments du fichier de données) :
  - Bitpanda : 0,99 % vaut pour le Bitcoin seulement ; les autres cryptos sont à 1,49 %, les petites capitalisations à 2,49 % ;
  - Bitvavo : 1,25 % additionne 1 % de dépôt par carte et 0,25 % de trading ;
  - Kraken : 6,68 % vient d'un devis ;
  - SwissBorg : 2,25 % (offre Standard, minimum 5 €), avec un coût caché non publié.
- **Les arguments eux-mêmes montrent l'écart** entre le taux et ce que l'utilisateur perd sur un aller-retour de 100 € par carte :

  | Plateforme | Taux de la grille | Perte mesurée sur un aller-retour de 100 € (septembre 2026) |
  |---|---|---|
  | Coinbase | 3,99 % | 8,66 € |
  | Crypto.com | 2,99 % | 8,83 € |
  | SwissBorg | 2,25 % | 9,15 € |
  | Bitpanda | 0,99 % | 3,48 € |

  L'aller-retour compte aussi la vente : ces deux colonnes ne se comparent pas directement, mais elles montrent l'écart de prix et les frais fixes qui s'ajoutent.
- **Pistes, à ta décision** (aucune n'est appliquée) :
  - une infobulle sur le libellé, par exemple « Taux de la grille officielle, hors écart de prix (spread) et frais fixes » ; le composant d'infobulles a déjà un terme « spread » ;
  - ou un libellé du type « Taux achat carte (grille) ».

### d) Analyseur strict et repère « Meilleur »

**Règle** : un taux se lit seulement s'il s'écrit ainsi, sans aucun autre caractère :
- des chiffres ;
- au plus un séparateur décimal, « . » ou « , », suivi de chiffres ;
- puis « % ».

Tout le reste est refusé (espace, signe, « ≈ », texte). Si l'une des deux valeurs ne se lit pas, la ligne n'a aucun repère : ni « Meilleur », ni flèche. En cas d'égalité, pas de repère non plus, comme sur les autres lignes.

**Test de la fonction de la page, 26 cas sur 26 conformes** :

| Résultat | Valeurs testées |
|---|---|
| Lues | « 1.8% » → 1,8 ; « 2,25% » → 2,25 ; « 0.99% » ; « 3% » ; « 10,5% » |
| Refusées | « 2,25 % » (espace ou espace insécable) ; « ≈2% » ; « 2.25 » ; « 1.2.3% » ; « 1,5% + spread » ; vide ; absent ; le nombre 2.25 ; « 1.8% » précédé ou suivi d'un espace ; « -1% » ; « +1% » ; « .5% » ; « 5.% » ; « 1e2% » ; « 1 000% » ; « 1,8,0% » ; « Non dispo » ; chiffres pleine chasse |

**Valeurs réelles lues** :

| Plateforme | Texte de la grille | Valeur lue |
|---|---|---|
| Bitpanda | « 0.99% » | 0,99 |
| Bitvavo | « 1.25% » | 1,25 |
| Binance | « 1.8% » | 1,8 |
| OKX | « 1.99% » | 1,99 |
| Coinhouse | « 1.99% » | 1,99 |
| Trade Republic | « 2.01% » | 2,01 |
| SwissBorg | « 2,25% » | 2,25 |
| Crypto.com | « 2.99% » | 2,99 |
| Coinbase | « 3.99% » | 3,99 |
| Kraken | « 6.68% » | 6,68 |

Les 10 valeurs se lisent : aucun repère n'est perdu faute de lecture.

**Effet sur les 45 paires du comparatif**, toutes testées dans le navigateur :
- 39 paires changent d'affichage. Dans 25 d'entre elles, seule la valeur change (par exemple Coinbase 4.86 % → 3.99 %).
- **Le repère change dans 14 paires** :

| Paire | Avant (`fees.buy`) | Après (`table.buy`) |
|---|---|---|
| Binance face à Coinbase, Kraken, OKX, Crypto.com, Coinhouse, Trade Republic, SwissBorg (7 paires) | pas de repère (« Non dispo ») | **Binance « Meilleur »** (1.8 %) |
| Binance / Bitpanda | pas de repère | Bitpanda « Meilleur » |
| Binance / Bitvavo | pas de repère | Bitvavo « Meilleur » |
| Coinbase / Crypto.com | Coinbase | **Crypto.com** |
| Bitpanda / Bitvavo | Bitvavo | **Bitpanda** |
| Coinhouse / Trade Republic | Trade Republic | **Coinhouse** |
| Coinhouse / SwissBorg | SwissBorg | **Coinhouse** |
| OKX / Coinhouse | OKX | **aucun** (égalité à 1,99 %) |

**Deux points à savoir** :
- **Binance**, non accessible en France, affiche maintenant 1.8 % au lieu de « Non dispo ». Elle reçoit « Meilleur » face à 7 plateformes, comme elle le reçoit déjà sur la ligne spot. Si tu préfères, je peux priver de repère les plateformes indisponibles en France ; c'est à toi de décider.
- **SwissBorg** s'affiche « 2,25% » avec une virgule, à côté de « 1.99% » avec un point, parce que le fichier l'écrit ainsi. Je n'ai rien reformaté. Pour harmoniser, il faut écrire « 2.25% » dans le fichier, ou passer toute la ligne à la virgule : accord nécessaire.

**Cas limites testés dans la page** (les données sont modifiées dans le navigateur seulement) :
- une valeur non conforme (« 2,25 % », « ≈2% », « 1,5% + spread ») ou un nombre s'affiche tel quel, en texte, sans repère ni d'un côté ni de l'autre ;
- une valeur vide ou absente affiche la note de la plateforme, ou « — » ;
- aucune erreur de script.

**Hauteur de la ligne et du tableau** : identiques avant et après pour toutes les paires testées (ligne de 60 px et tableau de 604 px à 1440 px ; 117 px et 996 px au téléphone).

**Décalages de la page Comparer** (4G lente, cache coupé) : identiques à l'état précédent.
- 0,0353 à 390 px ;
- 0,013 à 1440 px ;
- 0,0353 pour Binance / Coinbase reçue de l'accueil ;
- le comparatif lui-même ne bouge pas.

## 2. Coupe à 3 lignes retirée

Tous les arguments de la fiche fermée (3 avantages et 3 inconvénients au plus) s'affichent en entier. Aucun texte n'a été raccourci.

**Contrôle de troncature** : 46 arguments, 0 tronqué à 320, 360, 390, 820 et 1440 px (aucune coupe CSS, aucun débordement caché).

**Hauteurs finales des fiches fermées** (px), avec les mots visibles à 390 px entre parenthèses :

| Fiche | 390 px | 320 px | 820 px | 1440 px |
|---|---|---|---|---|
| Bitvavo | 552 (97) | 645 | 451 | 431 |
| Bitpanda | 483 (86) | 576 | 383 | 383 |
| Trade Republic | 524 (98) | 605 | 383 | 363 |
| Coinhouse | 527 (98) | 588 | 354 | 354 |
| Kraken | 598 (119) | 711 | 403 | 403 |
| Coinbase | 625 (123) | 759 | 451 | 451 |
| Crypto.com | 396 (60) | 416 | 314 | 314 |
| OKX | 511 (84) | 572 | 431 | 431 |
| SwissBorg | **716** (155) | **869** | 464 | 464 |
| Binance | 477 (85) | 558 | 400 | 400 |

- **Plus de 640 px** :
  - à 390 px : SwissBorg seulement ;
  - à 320 px : Bitvavo, Kraken, Coinbase et SwissBorg.

  Tu as accepté ces dépassements.
- **Changements dus à la coupe** : seuls SwissBorg (634 → 716 px) et Bitvavo (531 → 552 px) changent de hauteur à 390 px. À 820 et 1440 px, rien ne change.
- **Autres changements de mots** : OKX gagne un mot avec sa tagline corrigée. Binance en perd un, parce que « Non dispo » devient « 1.8% ».

**Place réservée pendant le chargement**, recalée sur la hauteur mesurée de la liste. Un palier par groupe de largeurs, calé sur les téléphones courants :

| Largeurs | Place réservée | Hauteur mesurée de la liste |
|---|---|---|
| 900 px et plus | 4 100 px | 4 102 px |
| 641 à 899 px | 4 300 px | 4 142 px à 820, 4 232 px à 768 |
| 481 à 640 px | 4 580 px | 4 562 px à 600 |
| 421 à 480 px | 5 180 px | 5 181 px à 430, 5 220 px à 428 |
| 401 à 420 px | 5 400 px | 5 394 px à 412, 5 374 px à 414 |
| 361 à 400 px | 5 540 px | 5 516 px à 390, 5 496 px à 393, 5 618 px à 375 |
| 341 à 360 px | 5 680 px | 5 679 px à 360 |
| 340 px et moins | 6 400 px | 6 406 px à 320 |

Sans JavaScript, rien n'est réservé ; la liste vide mesure 0 px.

**Décalages au chargement** (4G lente, cache coupé, processeur ralenti 4 fois au téléphone ; 3 mesures identiques par cas) :

| Arrivée | Largeur | Avec la coupe (livrable 2) | Sans la coupe |
|---|---|---|---|
| Haut de page | 390 / 1440 / 320 | 0,0285 / 0,0014 / 0,0017 | identique |
| `#classement-kraken` | 390 / 1440 | 0,141 / 0,0025 | identique |
| `#classement-kraken` | 320 | 0,171 | 0,193 |
| `#classement-swissborg` | 390 | 0,144 | **0,215** |
| `#classement-swissborg` | 320 | 0,171 | 0,171 |
| `#classement-binance` | 390 | 0,128 | **0,178** |
| `#classement-binance` | 1440 | 0,0019 | 0,0022 |
| `#classement-binance` | 320 | 0,357 | **0,163** |
| `#classement-bitvavo` | 390 | 0,144 | 0,144 |
| `#coinbase` (fiche détaillée) | 390 | 0,036 | 0,031 |

- **Cause de la hausse** à l'arrivée par une ancre sur SwissBorg et Binance à 390 px : l'arrivée de la police Outfit.
  - Le saut se produit à 2 182 ms ; le chargement des polices se termine à 2 191 ms.
  - Avec la coupe, chaque argument gardait une hauteur fixe de 3 lignes, quelle que soit la police.
  - Entiers, les arguments changent de nombre de lignes quand Outfit remplace la police de secours. Le texte en dessous bouge.
- **Le premier saut**, à l'affichage de la liste (0,134 et 0,115), est le même qu'avant.
- **Le remède** est le point 7 du rapport 1 : des polices de secours mieux calées. Il attend ta réponse.
- **Je n'ai rien ajouté pour masquer ce saut** (pas de fondu, pas de délai), et je n'ai pas remis de coupe.

**Autres contrôles** :
- clavier inchangé : « Voir les 2 autres », « Voir le détail », « Ouvrir un compte → » ;
- à l'ouverture, le bouton touché ne bouge pas (0 px) ;
- les ancres arrivent à 16 px sous l'en-tête, fiche fermée et entière, SwissBorg compris à 390 px ;
- mouvement réduit respecté ;
- aucune erreur de script si `donnees-comparea.js` ne se charge pas ;
- aucun défilement horizontal ;
- console : seulement Google Analytics, bloqué pendant les tests.

## 3. Tagline d'OKX

- **Fichier de données** : « L'alternative puissante & DeFi.Avancé » devient « L'alternative puissante & DeFi avancé ». Rien d'autre ne change dans ce fichier.
- **Où elle s'affiche** : à un seul endroit du site, la fiche courte d'OKX (`#classement-okx`) de la page de classement. Le script la lit dans le fichier de données.
- **Où elle ne s'affiche pas** :
  - Comparer, le calculateur et Frais d'achat gardent une règle CSS `.pc-tagline` inutilisée, mais aucun script n'y écrit de tagline ;
  - les fiches détaillées du classement ont leurs propres accroches, écrites en dur ; il n'y en a pas pour OKX ;
  - l'archive `index-original.html` garde l'ancienne faute dans sa propre copie des données (non modifiée) ;
  - les anciens aperçus (v1, v2) gardent l'ancien texte.
- **Numéro `?v=` non changé** : le site en ligne charge `donnees-comparea.js?v=2026-12-22`.
  - La version `?v=2026-12-26` (livrable 1) n'a jamais été en ligne : aucun navigateur n'a pu en garder l'ancienne copie.
  - La corriger sous le même numéro est donc sans risque, à une condition : téléverser le `donnees-comparea.js` des ZIP v2, pas celui du ZIP 1 de ce matin.
- **À noter** : ta commande suivante remplace de toute façon la tagline d'OKX par « Agréé MiCA à Malte ; plus de 300 paires de trading ».

## 4. Trade Republic et Crypto.com

Toujours sans bouton partenaire. Aucun lien n'est ajouté (RÈGLE 2).

## Intégrité (livrable 2 contre l'état actuel, texte affiché ligne à ligne, détails ouverts)

| Page | Texte | Liens et en-tête |
|---|---|---|
| Classement | Seuls changent les 7 valeurs « Frais Achat Carte » : Bitpanda, Coinhouse, Coinbase, Crypto.com, SwissBorg (2.25% → 2,25%), Binance (Non dispo → 1.8%), et la tagline d'OKX | identiques (40 liens), `link`, `script` et `meta` identiques |
| Comparer, paire par défaut | Seul « 4.86% » devient « 3.99% » | identiques (29 liens) |
| Calculateur, Frais d'achat, accueil, refonte-test | identiques | identiques |

Ces quatre pages chargent aussi le fichier de données.

## Aperçus et ZIP (rien n'est écrasé)

**Aperçus**, à ouvrir d'un double-clic (noindex, sans Google Analytics) :
- `rapports/apercu-comparer-2-plateformes-crypto-v3.html`
- `rapports/apercu-meilleure-plateforme-crypto-france-2026-v3.html`

Les v2 existaient déjà (retouches du comparatif et livrable 2) : les nouveaux aperçus sont donc des v3, pour ne rien écraser.

**ZIP v2** :
- `/tmp/claude-0/s/001199216511/scratchpad/livrables/grande-commande/grande-commande-livrable-1-v2.zip` : les 16 fichiers du site du livrable 1, dans leur état actuel ;
- `/tmp/claude-0/s/001199216511/scratchpad/livrables/grande-commande/livrable-2-fiches-courtes-26-12-2026-v2.zip` : la page de classement et `donnees-comparea.js`.

Les fichiers présents dans les deux ZIP sont identiques : l'ordre de téléversement entre les deux ZIP n'a pas d'importance. **Ne plus utiliser** les ZIP v1 ni le ZIP des retouches du comparatif.

**Captures** : dans `rapports/captures-decisions-livrable-2/`.
- `swissborg-390-coupe-avant-apres.png` : avant et après la coupe ;
- `comparer-390-*.png` : les paires par défaut, Binance / Coinbase, OKX / Coinhouse (égalité), SwissBorg / Coinhouse et Bitpanda / Bitvavo ;
- `comparer-1440-kraken-coinbase.png`, `comparer-320-kraken-coinbase.png` ;
- `fiches-390-debut.png`, `fiche-390-swissborg-fermee.png`, `fiche-320-swissborg-fermee.png`.

## Skills (RÈGLES 1 et 5)

- **fix-layout-shift** :
  - place réservée recalée ;
  - décalages mesurés en 4G lente, à froid, à 320, 390 et 1440 px, 3 fois par cas ;
  - cause de la hausse identifiée (police), sans masquage.
- **break-ui** : pire cas testés :
  - SwissBorg, ses textes les plus longs, à 320 px ;
  - valeurs de grille non conformes, vides ou numériques ;
  - égalité ;
  - plateforme indisponible en France.
- **emil-design-eng** : aucune animation ajoutée ni modifiée. Le fondu des valeurs du comparatif est inchangé.
- **mobile-native** : cibles et retour au toucher inchangés, vérifiés au doigt (bouton touché immobile).
- **ui-ux-pro-max** :
  - lisibilité de la ligne de frais ;
  - analyse du libellé (point c) ;
  - aucune couleur ni police nouvelle (RÈGLE 3).
- **Non utilisés** : impeccable, prototype, learn-taste.
