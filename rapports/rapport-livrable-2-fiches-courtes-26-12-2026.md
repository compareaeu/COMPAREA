# Livrable 2 de la grande commande : fiches courtes du classement (partie 6, 26/12/2026)

- **Page modifiée** : `refonte/meilleure-plateforme-crypto-france-2026.html`, et seulement elle.
- **Fichier de données** : `donnees-comparea.js` ne change pas. Aucun `?v=` ne change, aucune balise `<link>` non plus.
- **Mise en ligne** : rien n'est mis en ligne et rien n'est envoyé à Brevo.
- **Aperçu à ouvrir au téléphone** : `rapports/apercu-meilleure-plateforme-crypto-france-2026-v2.html`. La v1 reste à sa place.

## En bref

- **Fiches fermées** : les 10 fiches `classement-<id>` sont maintenant courtes et fermées au chargement. À 390 px, elles font **634 px au plus** (limite : 640).
- **Le reste** est dans un `<details>` natif : « Voir le détail » l'ouvre, « Masquer le détail » le ferme.
- **Inchangés** :
  - le hero, le podium, les 5 étapes, la FAQ, la newsletter, le pied de page et le menu ;
  - binance-vs-coinbase et frais-crypto-guide.
- **Contrôle automatique, avant et après** :
  - en dehors de la liste, le texte (12 259 caractères), les 35 liens et l'en-tête de la page (`link`, `script`, `meta`) sont identiques ;
  - dans la liste, l'ordre, les ancres, les rangs, les noms et les notes sont identiques ;
  - les seuls ajouts sont ceux listés plus bas.
- **Arrivée par un lien vers une fiche** (les logos de l'accueil pointent vers `#classement-<id>`) : la fiche arrive fermée, 16 px sous l'en-tête. La page ne saute plus (tableau des décalages plus bas).

**Trois points à trancher avant le téléversement** (détails plus bas, section « À valider ») :
1. Les frais d'achat par carte affichés ne disent pas la même chose que les arguments chez Coinhouse et Bitpanda.
2. La coupe à 3 lignes des arguments au téléphone.
3. La tagline d'OKX, qui contient une faute dans le fichier de données.

## Ce que montre une fiche fermée, dans l'ordre

1. **Rang, logo, nom et note** : inchangés.
2. **Tagline** : le champ `tagline` du fichier de données.
3. **« Idéal pour : »**, suivi du champ `best` du fichier de données.
4. **Trois chiffres** :

| Chiffre | Origine de la valeur |
|---|---|
| Frais de trading (spot) | La valeur affichée avant dans la fiche (même fonction) |
| Frais Achat Carte | Le champ `fees.buy`, que montre aussi le comparatif de la page Comparer |
| Dépôt Virement | Le champ `fees.deposit` : 0€ partout |

5. **3 avantages et 3 inconvénients**, sans la ligne « Profil » (elle reste dans le détail).
6. **« Voir les N autres »** : ouvre le détail et y place le focus. Il n'apparaît que s'il reste au moins 2 arguments à voir :
   - affiché : Bitvavo, Coinbase, OKX (2 autres chacun) ;
   - masqué pour 1 argument restant (Bitpanda, Trade Republic, Coinhouse) : « Voir le détail » suffit ;
   - masqué pour 0 argument restant : Kraken, Crypto.com, SwissBorg, Binance.
7. **« Voir le détail »** et, sur la même ligne quand la place le permet, le **bouton partenaire « Ouvrir un compte → »**.

**Fiche ouverte** :
- la liste complète des arguments, avec les profils, remplace les 3 + 3 de l'aperçu, sans doublon ;
- « Voir les N autres » disparaît ;
- le bouton partenaire passe sous le détail.

## Mesures des fiches fermées

Hauteur en px, mots visibles entre parenthèses :

| Rang | Fiche | 390 px | 320 px | 820 px | 1440 px | Partenaire |
|---|---|---|---|---|---|---|
| 1 | Bitvavo | 531 (95) | 604 | 451 | 431 (97) | oui |
| 2 | Bitpanda | 483 (86) | 556 | 383 | 383 (86) | oui |
| 3 | Trade Republic | 524 (98) | 564 | 383 | 363 (98) | non |
| 4 | Coinhouse | 527 (98) | 567 | 354 | 354 (98) | non |
| 5 | Kraken | 598 (119) | 670 | 403 | 403 (119) | oui |
| 6 | Coinbase | 625 (123) | 698 | 451 | 451 (123) | oui |
| 7 | Crypto.com | 396 (60) | 416 | 314 | 314 (60) | non |
| 8 | OKX | 511 (83) | 572 | 431 | 431 (83) | non |
| 9 | SwissBorg | 634 (136) | 747 | 464 | 464 (155) | oui |
| 10 | Binance | 477 (86) | 537 | 400 | 400 (86) | non |

- **Contrôles généraux** :
  - aucun détail ouvert au chargement ;
  - aucun défilement horizontal aux 4 largeurs.
- **Console, aux 4 largeurs** : une seule ligne, « Failed to load resource: net::ERR_FAILED ». C'est Google Analytics, que je bloque pendant les tests.
- **Mesure** : faite dans Chromium avec les vraies polices.
  - Sur un vrai téléphone, le moteur de rendu peut couper une ligne ailleurs : une fiche peut gagner ou perdre environ 20 px.
  - SwissBorg (634) est la plus proche de la limite.

## Textes ajoutés et d'où ils viennent

| Texte visible | D'où il vient |
|---|---|
| « Voir le détail » | Autorisé dans ta commande ; déjà sur l'accueil |
| « Masquer le détail » | Autorisé dans ta commande |
| « Voir les N autres » | Autorisé dans ta commande. Remplace « Tout voir (N autres) » (ordinateur) et « Voir tout (N autres) » (téléphone) |
| « Idéal pour : » | Nommé dans ta commande. Ce libellé n'existait pas encore sur le site |
| « Frais de trading (spot) » | Intitulé déjà dans la fiche. Il est maintenant au-dessus de sa valeur, donc sans « : » |
| « Frais Achat Carte », « Dépôt Virement » | Intitulés existants du comparatif de la page Comparer |
| « Ouvrir un compte → » | Intitulé existant de cette page (2 boutons des fiches détaillées) |
| Taglines, valeurs de « Idéal pour », valeurs des chiffres | Fichier de données, tel quel |

## Liens ajoutés : 5 boutons partenaires

Les 5 liens figuraient déjà sur la page, avec les mêmes attributs (`target="_blank" rel="noopener sponsored"`) :

| Plateforme | Lien | Déjà sur la page |
|---|---|---|
| Bitvavo | `https://bitvavo.com/invite?a=2EB3642D10` | 2 fois |
| Bitpanda | `https://www.bitpanda.com/?ref=354824805571018004` | 1 fois |
| Kraken | `https://invite.kraken.com/JDNW/y2v1ml9c` | 1 fois |
| Coinbase | `https://coinbase.com/join/99WQY8T?src=referral-link` | 1 fois |
| SwissBorg | `https://swissborg.com/fr/r/ederliDL3PJGAZ` | 1 fois |

**Pas de bouton** pour les autres plateformes (RÈGLE 2 : je n'ajoute pas de lien qui n'est pas déjà sur la page) :
- Trade Republic et Crypto.com : leur lien de parrainage existe dans le fichier de données, mais pas sur cette page ;
- Coinhouse : seulement le site officiel ;
- OKX : aucun lien ;
- Binance : aucun lien, et la plateforme n'est pas disponible en France.

Si tu veux un bouton pour Trade Republic et Crypto.com, dis-le-moi : j'utiliserai les liens du fichier de données.

## Comportement

- **Clavier** :
  - l'ordre de tabulation suit la lecture : « Voir les 2 autres », puis « Voir le détail », puis « Ouvrir un compte → », puis la fiche suivante ;
  - Entrée sur « Voir le détail » ouvre la fiche (le libellé devient « Masquer le détail ») ; Entrée à nouveau la referme ;
  - « Voir les 2 autres » ouvre le détail et place le focus sur son titre « Avantages et inconvénients de … », visible à l'écran ;
  - capture : `captures-livrable-2/clavier-1440-bitvavo-ouverte-focus.png`.
- **Au doigt et à la souris** : le bouton touché ne bouge pas à l'ouverture ni à la fermeture. Écart mesuré : 0,5 px au plus, sur les 10 fiches, à 320, 390, 820 et 1440 px.
- **Arrivée par une ancre** :
  - la fiche arrive fermée, 16 px sous l'en-tête, et la fiche entière est visible à 390 et 1440 px ;
  - testé avec Kraken, SwissBorg et Binance.
- **Mouvement réduit** : le chevron ne tourne plus en animation, le fondu d'ouverture et l'effet d'appui sont retirés.
- **Sans JavaScript** : la liste ne réserve plus de place vide. Avant, elle laissait un blanc de 1 200 px.
- **Si `donnees-comparea.js` ne se charge pas** : la liste reste vide sans blanc et sans erreur de script.
- **Recherche dans la page (Ctrl+F)** :
  - le code garde l'aperçu et « Voir les N autres » en accord avec l'état du détail quand le navigateur l'ouvre ;
  - je n'ai pas pu tester la recherche elle-même, qui ne se pilote pas depuis l'outil de test.

## Décalages au chargement

Conditions : 4G lente, cache coupé, processeur ralenti 4 fois au téléphone.

| Arrivée | Largeur | Avant (f9a8ad8) | Après |
|---|---|---|---|
| Haut de page | 390 | 0,0285 | 0,0285 |
| Haut de page | 1440 | 0,0014 | 0,0014 |
| Haut de page | 320 | 0,0017 | 0,0017 |
| `#classement-kraken` | 390 | 0,93 | 0,14 |
| `#classement-kraken` | 1440 | 0,48 | 0,0025 |
| `#classement-binance` | 390 | 1,00 | 0,13 |
| `#classement-binance` | 1440 | 0,50 | 0,0019 |
| `#classement-bitvavo` | 390 | 0,14 | 0,14 |

- **Cause du saut** :
  - la liste est construite par le script une fois `donnees-comparea.js` chargé ;
  - pendant ce temps, elle ne réservait que 1 200 px, pour 3 500 à 3 800 px avant cette partie et 4 100 à 6 000 px maintenant ;
  - à l'arrivée par une ancre, tout le bas de la page sautait de plusieurs milliers de pixels.
- **Correction** :
  - la place réservée suit maintenant la hauteur mesurée de la liste, par paliers de largeur (de 4 100 à 5 750 px) ;
  - un commentaire dans le CSS indique les mesures, à refaire si une plateforme s'ajoute ou si les textes changent beaucoup.
- **Ce qui reste, 0,13 à 0,14 à 390 px** : le changement de police Bebas Neue au-dessus de la fiche. Il était déjà là avant. C'est le point 7 du rapport 1 (polices de secours), qui attend ta réponse.

## À valider

1. **Frais Achat Carte : deux sources dans le fichier de données.**
   - J'affiche `fees.buy`, comme le comparatif de la page Comparer.
   - Le fichier contient aussi `table.buy`, et les deux valeurs diffèrent pour 4 plateformes :

     | Plateforme | `fees.buy` (affiché) | `table.buy` |
     |---|---|---|
     | Coinhouse | 2.63% | 1.99% |
     | Bitpanda | 1.86% | 0.99% |
     | Coinbase | 4.86% | 3.99% |
     | Crypto.com | 5.31% | 2.99% |

   - Chez Coinhouse et Bitpanda, la contradiction se voit dans la même fiche :
     - Coinhouse : « Frais Achat Carte 2.63% », et l'argument dit « 1,99 % par carte » ;
     - Bitpanda : « Frais Achat Carte 1.86% », et l'argument dit « Achat de Bitcoin à 0,99 % selon la grille ».
   - Je ne change aucun chiffre sans ton accord. Choix possibles :
     - (a) garder `fees.buy`, comme sur Comparer ;
     - (b) passer à `table.buy`, qui colle aux arguments ;
     - (c) corriger les données.
2. **Coupe à 3 lignes au téléphone.**
   - Jusqu'à 640 px de large, chaque argument de la fiche fermée s'arrête à 3 lignes, avec « … ». Le texte entier reste dans « Voir le détail ».
   - Sans cette coupe, SwissBorg fait 716 px à 390 px (au lieu de 634) et dépasse la limite de 640.
   - Arguments coupés à 390 px, 3 en tout :
     - Bitvavo, garantie de compte : « 90 jours) » est masqué ;
     - SwissBorg, achat par carte : « 2026) » est masqué ;
     - SwissBorg, faille Kiln : « annoncé utiliser sa trésorerie en SOL pour aider les utilisateurs à récupérer une part importante de leur solde » est masqué.
   - À 320 px, 12 arguments sont coupés. Fin masquée de chacun :
     - Bitvavo : « autorisé à ton compte (plainte et demande sous 90 jours) » ;
     - Bitpanda : « septembre 2026) » ;
     - Trade Republic : « (28/04/2025) » et « l'achat et 1 € à la vente) » ;
     - Coinhouse : « officielle du 6 décembre 2026) » ;
     - Kraken : « chypriote distincte) » et « (faille corrigée) » ;
     - Coinbase : « peuvent dépasser les remboursements) » et « accès direct aux fonds concernés » ;
     - SwissBorg : « aller-retour de 100 € (mesuré en septembre 2026) » et la fin de l'argument sur la faille Kiln ;
     - Binance : « page officielle trouvée) ».
   - Aucun élément cliquable n'est caché par la coupe. À 820 et 1440 px, rien n'est coupé.
   - Si tu préfères tout voir, je retire la coupe (une ligne de CSS) : SwissBorg dépassera alors de 76 px. Autre solution : des textes plus courts pour SwissBorg, que tu me fournis.
3. **Tagline d'OKX.** Dans le fichier de données, elle s'écrit « L'alternative puissante & DeFi.Avancé » : un point est collé à un ancien mot « Avancé ». Elle s'affiche telle quelle, parce que je ne touche pas aux textes. À corriger dans `donnees-comparea.js` si tu veux, avec le `?v=` de ce fichier.
4. **Taglines différentes sur la même page.** Les taglines du fichier de données ne sont pas celles des fiches détaillées plus bas :

   | Plateforme | Tagline de la fiche du classement | Tagline de la fiche détaillée |
   |---|---|---|
   | Coinbase | L'exchange le plus simple | L'interface la plus simple et intuitive |
   | Bitpanda | Le meilleur exchange européen | La plateforme européenne la plus complète |
   | Kraken | La référence sécurité absolue | Agréée MiCA, virement SEPA gratuit — mais achat carte à éviter |
   | Binance | Non agréée MiCA — PSAN radié (07/2026) | Plus grand exchange mondial — non accessible légalement en France |

   La tagline de Kraken (« La référence sécurité absolue ») côtoie, plus bas, le paragraphe sur la faille de juin 2024. À toi de voir s'il faut l'aligner.
5. **« Environ 110 mots »** :
   - tenu pour 8 fiches sur 10 ;
   - Kraken (119) et Coinbase (123) sont proches ;
   - SwissBorg en a 136 à 390 px et 155 à 1440 px, parce que ses 3 + 3 arguments sont les plus longs du classement.
6. **320 px** : Kraken (670), Coinbase (698) et SwissBorg (747) dépassent 640 px. Ta limite porte sur 390 px.

## Écarts avec ta description (déjà réglés)

- **scroll-margin-top non ajouté** : la page a déjà `scroll-padding-top` (hauteur de l'en-tête + 16 px) sur `html`, qui place toute ancre sous l'en-tête. En ajouter un doublerait le décalage. La fiche arrive 16 px sous l'en-tête.
- **L'arrivée par une ancre n'ouvre plus le détail** : avant, elle ouvrait la fiche. Ta commande demande la fiche courte fermée.
- **Les lignes « Profil : … »** sont masquées dans la fiche fermée et visibles dans le détail.
- **Le titre du détail** « Avantages et inconvénients de … » est l'ancien titre, inchangé.
- **Alignement des chiffres** : quand un intitulé passe sur 2 lignes (« Frais de trading (spot) » au téléphone), les 3 valeurs restent sur la même ligne.
- **Bouton partenaire** : à 320 px, il passe sous « Voir le détail » et prend toute la largeur.

## Skills utilisés (RÈGLES 1 et 5)

- **fix-layout-shift** :
  - mesures en 4G lente, cache coupé, à 390, 1440 et 320 px, au chargement et à l'arrivée par une ancre ;
  - place réservée à la hauteur réelle de la liste ;
  - le bouton touché reste en place à l'ouverture.
- **break-ui** : pire cas testés :
  - SwissBorg et ses textes longs ;
  - 320 px ;
  - valeurs en texte (« spread (coût caché) », « 1€ fixe », « Non dispo ») ;
  - 0, 1 ou 2 arguments restants ;
  - sans JavaScript et sans données ;
  - éléments cliquables cachés par la coupe.
- **emil-design-eng** :
  - appui à 0,97 en 160 ms ;
  - chevron en 160 ms avec une courbe de sortie ;
  - fondu court à l'ouverture ;
  - aucune animation en mouvement réduit.
- **mobile-native** :
  - cibles de 44 px ;
  - survol seulement à la souris ;
  - pas de flash au toucher ;
  - pas de sélection du libellé au doigt.
- **ui-ux-pro-max** :
  - ordre de lecture et de tabulation ;
  - focus visible ;
  - contraste ;
  - valeurs alignées ;
  - bouton principal pleine largeur sur petit écran.

  Ses recommandations sont restées sous tes consignes et sous les RÈGLES 2 et 3 : aucune couleur ni police nouvelle.
- **Non utilisés** : impeccable, prototype, learn-taste.

## Captures (`rapports/captures-livrable-2/`)

- `avant-apres-390.png` : début du classement avant (gauche) et après (droite), à 390 px.
- `fiches-1440-debut.png`, `fiches-820-debut.png`, `fiches-390-debut.png`, `fiches-320-debut.png` : fiches fermées aux 4 largeurs.
- `fiche-390-swissborg-fermee.png` et `fiche-390-swissborg-ouverte.png` : la fiche la plus longue, fermée puis ouverte.
- `fiche-1440-swissborg-ouverte.png`, `fiche-320-kraken-fermee.png`.
- `clavier-1440-bitvavo-ouverte-focus.png` : fiche ouverte au clavier, focus visible sur « Masquer le détail ».

## Téléversement (quand tu l'auras validé)

- Un seul fichier : `refonte/meilleure-plateforme-crypto-france-2026.html`.
- Le ZIP du livrable 2 contient ce fichier avec son chemin du dépôt et un LISEZ-MOI.
