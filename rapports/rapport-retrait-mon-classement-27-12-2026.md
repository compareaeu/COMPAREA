# Retrait de la rubrique détaillée « Mon classement 2026 » (27/12/2026)

## Fait
- Section supprimée (Coinbase, Bitpanda, Kraken, Binance, « Voici mon verdict… ») et ses 4 lignes du sommaire.
  La ligne « Mon classement 2026 » mène au classement sur 7 critères.
- Kraken, inconvénients, 1re ligne : ton texte sur l'achat par carte (simulation du 29/09/2026).
- Coinbase, avantages : « Simple à prendre en main, site et application en français ».
- Binance, inconvénients : « Compte déjà ouvert : retire tes cryptos avant la clôture annoncée au 31/12/2026 (selon la presse) ».
- Bitpanda : rien ajouté.
- Ajouté ensuite à ta demande (points 1 et 5 de la liste ci-dessous) :
  Binance, avantages : « Le plus grand exchange (plateforme) mondial en volume » ;
  Kraken, inconvénients : « Frais de trading de base élevés : 0,40 % (maker) à 0,80 % (taker) » (chiffres inchangés,
  maker et taker ouvrent leur infobulle).
- Ces 3 lignes viennent du fichier de données : la fiche de la ronde (accueil) affiche les mêmes pour Coinbase et Kraken.
- Nom de chaque plateforme en h3, titre du détail en h4 : même apparence, mesurée à 10 largeurs.
- Anciennes adresses (#classement, #coinbase, #bitpanda, #kraken, #binance) : elles mènent au classement.
- Boutons « Ouvrir un compte » : présents sur les 8 cases qui ont un lien de parrainage, aperçu et détail ouvert.
  Les liens de la section retirée étaient identiques.
- Numéro ?v= du fichier de données : 2026-12-27-3. Place réservée au chargement recalée.

## Une phrase changée sans que tu l'aies demandé
Encadré « Mise à jour importante (septembre 2026) » : « elle est présentée en fin d'article à titre informatif uniquement »
devient « elle est présentée en fin de classement à titre informatif uniquement » (la fin d'article n'existe plus).

## Images du podium : les tiennes (en ligne) reprises dans le dépôt
Les 3 images en ligne (mises le 27/12 à 16 h UTC) n'étaient pas celles du dépôt. Je les ai copiées telles quelles
dans le dépôt et le ZIP, pour qu'un téléversement ne les écrase pas. Contraste du texte navy, mesuré derrière
chaque ligne (1280, 390, 320 px, cases fermées et ouvertes) : bronze 4,50:1 au plus bas (avant 2,23:1),
or 4,60:1 (avant 4,10:1), argent 6,20:1. Les anciennes images restent dans le dépôt (version aaef791).

## Informations de la section qui ne sont pas dans les cases
Cette liste devait venir avant la suppression : je ne l'ai pas envoyée à ce moment-là. Rien n'est perdu
(texte complet dans le dépôt, version aaef791) : toute phrase peut être remise dans une case.

1. REMIS : Binance, « le plus grand exchange (plateforme) mondial en volume ».
2. Binance : « reste l'exchange (plateforme) le plus liquide au monde ».
3. Binance : « des frais spot parmi les plus bas du marché » (le 0,10 % est dans la case).
4. Kraken : « agréée MiCA par la Banque centrale d'Irlande » (la case dit « en Irlande » ; le nom reste sur la page Avis Kraken).
5. REMIS : Kraken, « 0,40 % (maker) à 0,80 % (taker) ».

Nuances, reprises autrement :
- Bitpanda : « plateforme autrichienne » (la case dit « Agréé MiCA en Autriche »).
- Binance : « les comptes existants ne servent plus qu'à retirer ses fonds » (la case dit « retire tes cryptos avant la clôture »).
- Binance : « Pas de lien d'inscription : la plateforme n'est plus accessible légalement aux résidents français »
  (la case dit « Non disponible en France » et n'a pas de bouton ; l'encadré du haut donne la raison).

## Contrôles
- 320, 390 et 1280 px : aucun débordement, aucune erreur, aucun niveau de titre sauté, aucune infobulle dans un titre.
- Cohérence entre pages : 330 contrôles, 0 écart. Fiche de l'accueil = données.
- Liens internes : 423, 1 cassé, déjà présent avant (fil d'Ariane de l'avis Kraken vers /#avis).
- Décalage au chargement : 0 à 390 px ; 0,010 à 1280 px, identique avant et après.
- Pas testé sur un vrai téléphone.

## Skills
fix-layout-shift, break-ui, mobile-native, ui-ux-pro-max (déjà chargés plus tôt). emil-design-eng : rien à animer.

## À téléverser sur IONOS (comparé au site en ligne, en lecture seule)
1. donnees-comparea.js
2. meilleure-plateforme-crypto-france-2026.html, index.html, comparer-2-plateformes-crypto.html,
   calculateur-frais-crypto.html, frais-achat-crypto.html
3. .htaccess : il manque en ligne (binance-vs-coinbase.html répond 404 au lieu de rediriger).
   Fichier caché ; son texte est aussi dans htaccess-a-renommer.txt.
Rien à faire pour img/ ni pour les autres fichiers : ils sont déjà à jour.

Captures : captures-commande-27-12/retrait-mon-classement-390.jpg et -1280.jpg, ajout-binance-kraken.jpg, podium-*.jpg.
