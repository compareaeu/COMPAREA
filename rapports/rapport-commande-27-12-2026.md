# Commande du 27/12/2026 : livrable 1 (parties 1 à 7 + podium)

Branche `refonte-motion`. Rien n'a été mis en ligne, rien n'a été installé.
Skills utilisés : fix-layout-shift, break-ui, emil-design-eng, mobile-native, ui-ux-pro-max. Impeccable : non.

## Fait

- Partie 1 : « Décembre 2026 » pour les frais, textes simplifiés (CASP, SEPA, palier d'entrée, intuitive, exchange (plateforme), lecture 8 min, actions/ETF/métaux, 305 €). `?v=2026-12-27` sur les scripts modifiés (le guide garde l'ancien numéro).
- Partie 2 : infobulles sur tous les termes, partout sauf titres, liens, menu, pied de page. Aussi dans les introductions d'article.
- Partie 3 : page Binance vs Coinbase supprimée, redirection 301 dans `.htaccess`, liens, sitemap et carte de blog retirés. KuCoin retiré. « 10 plateformes ».
- Partie 4 : frais, notes, OKX, couleurs Coinhouse et OKX, liens de parrainage, accroches, avantages et inconvénients, Bybit (logo de @web3icons/core 4.1.1, licence MIT, symbole seul).
- Parties 5 et 6 : page classement et méthodologie.
- Ajout : les 3 premières cases du classement ont tes visuels or, argent et bronze (`refonte/img/`, fichiers non modifiés ; textes navy, pastille navy sous le logo). Reçus en JPEG : nommés `.jpg`, pas `.webp`.
- Accueil : avec « réduire les animations », Bitvavo restait caché derrière la planète depuis l'ajout de Bybit ; les 10 logos sont visibles.
- Kraken (avis) : débordement de 43 px à 320 px corrigé (il existait avant), rang mis à jour (n°6, 7,37).

## Notes recalculées (4.3)

Poids : Régulation 20, Sécurité 18, Frais 18, Facilité 15, Support FR 10, Offre 10, Dépôt/retrait 9.

| Rang | Plateforme | Note calculée par script | Note du fichier de données |
|---|---|---|---|
| 1 | Bitvavo | 9,01 | 9,01 |
| 2 | Bitpanda | 8,70 | 8,70 |
| 3 | Trade Republic | 8,39 | 8,39 |
| 4 | Coinhouse | 7,85 | 7,85 |
| 5 | Coinbase | 7,42 | 7,42 |
| 6 | Kraken | 7,37 | 7,37 |
| 7 | OKX | 6,89 | 6,89 |
| 8 | Crypto.com | 6,36 | 6,36 |
| 9 | SwissBorg | 6,24 | 6,24 |
| 10 | Bybit | 6,22 | 6,22 |
| dernier | Binance (non autorisée) | inchangée | 5,88 |

## Recherche avant / après (dossier refonte/)

| Terme | Avant | Après |
|---|---|---|
| KuCoin | 7 (frais d'achat, méthodologie) | 0 |
| binance-vs-coinbase | 17 dans 12 fichiers | 1 : la redirection dans `.htaccess` |
| 12 plateformes | 4 | 1 : le guide (non modifié) |
| 6 plateformes | 2 | 0 |
| octobre 2026 | 23 | 6 : guide 4, Krak Card (avis Kraken) 1, date d'une source SwissBorg 1 |
| CASP | 9 | 0 |
| virement SEPA | 43 | 14 : le guide (non modifié) |
| palier d'entrée | 14 | 3 : le guide (non modifié) |
| 305 | tous sur le total des ventes | la phrase demandée ; aucune ne parle de « gains » |
| ETF | 10 | 0 |
| métaux | 8 | 0 |
| #FF6B35 | 2 | 0 |

Hors refonte/ (`index-original.html`, anciens rapports) : rien n'a été touché.

## Qui lit les frais (4.1)

| Fichier | fees.spot | fees.buy | fees.withdraw | table.buy |
|---|---|---|---|---|
| calculateur-frais-crypto.html | oui (« spot ») | oui (« carte ») | oui (SwissBorg en %, minimum 1,50 €) | non |
| comparer-2-plateformes-crypto.html | oui (ligne spot) | non | non (affiche table.withdraw) | oui (ligne carte) |
| meilleure-plateforme-crypto-france-2026.html | non (lit table.spot) | non | non | oui |
| index.html et refonte-test.html | carte « frais spot » cachée | non | non | oui (fiche de la ronde) |
| frais-achat-crypto.html | non (lit maker et taker) | non (tableau écrit à la main) | non | non |

Vérifié au calculateur : Trade Republic n'affiche jamais « 0 % » et n'est pas classée moins chère ; « affiché avant de valider » n'est jamais compté comme 0 ; son ancien 2,01 % n'existe plus.

## Contrôles

- Mêmes notes, rangs, frais et textes partout : 330 contrôles, 0 écart.
- Liens internes : 427 contrôlés, 1 cassé, présent avant : « Avis plateformes » (`/#avis`) dans le fil d'Ariane de l'avis Kraken.
- Liens de parrainage : 8 sur 8 exacts, `noopener sponsored`, nouvel onglet. Aucun pour OKX, Bybit, Binance.
- 15 pages à 320, 390 et 1280 px : aucun débordement, aucune erreur de console.
- Podium, texte navy sur tes visuels (1280, 390, 320 px, fermées et ouvertes) : argent 6,2:1 au moins ; or 4,15:1 à deux endroits sur ordinateur ; bronze jusqu'à 2,27:1. Avec un voile blanc (or 6 %, bronze 28 %, **non appliqué**) : 4,58:1 au moins partout. Contour de focus navy, bulle d'infobulle inchangée.
- Classement : place réservée au chargement remise à la nouvelle hauteur de la liste.
- Arrivée par une ancre au téléphone : décalage de 0,08 le plus souvent (0,13 une fois sur 7), contre 0,03 avant. Il vient de l'arrivée des polices web sur les nouveaux textes (0 sans elles).

## Mots techniques sans infobulle (non ajoutés)

KYC (hors accueil et FAQ), AML / blanchiment, staking, futures, levier, marge, produits dérivés, perpétuels (X-Perps), jeton / token, flat tax, PFU, plus-value, IFU, BOFiP, BNC, DAC8, BCE, USDC, stablecoin, altcoin, blockchain, NFT, DeFi, BNB, CRO, Nasdaq / cotée en Bourse, Auto-Invest, Earn, custody, proof of reserves, liquidité, MFSA, CBI, DASP / PSCA, CIF, clé privée, phrase de récupération, satoshi, IBAN, API, APY / APR, ordre limit / market, air gap, SEPA (libellé « Euros (SEPA) » de Kraken).

Le guide `frais-crypto-guide-2026.html` n'affiche que MiCA et AMF (mesure en cours).

## Phrases qui contredisent tes chiffres (non modifiées)

Comment acheter du Bitcoin :
1. « Pour minimiser les frais en virement, Kraken reste une option sérieuse » (0,40 à 0,80 %).
2. « de 0,99 % à 3,99 % » (deux fois) et « 3,99 % chez Coinbase » : Coinbase affiche le prix avant de valider, Crypto.com va jusqu'à 4 %.
3. « Coinbase ou Bitpanda » pour débuter : la FAQ du classement dit Bitvavo ou Bitpanda.
4. L'encadré garde « Je n'ai pas trouvé cette annonce » (tu ne demandais ce retrait que sur le classement).
5. Kraken porte encore un badge « Sécurité » (même note que quatre autres, 9/10).

Avis Kraken :
6. « Jamais hackée » (deux fois) : faille de juin 2024.
7. « Kraken gagne haut la main » (sécurité) et « la plateforme de référence pour la sécurité ».
8. « 500+ » cryptos (quatre fois) : le classement dit plus de 600.

Frais d'achat :
9. Le tableau garde tes anciens relevés sur grille : OKX 1,99 €, Coinbase 4,86 €, Crypto.com 5,31 € pour 100 € (les autres pages disent « affiché avant de valider » ou « jusqu'à 4 % »).

Autres pages :
10. Glossaire (données pour Google) : « inférieur à 305 € » au lieu de « 305 € ou moins ».
11. Méthodologie : l'exemple Kraken « 8,35 à 7,45, de la 2e à la 5e place » est historique (aujourd'hui 7,37, n°6).
12. Classement, sous « support en français » : « Rares sont les plateformes à le proposer ».
13. Accueil (description et données pour Google) : la liste des plateformes n'a ni Bybit, ni OKX, ni Crypto.com.
14. Calculateur : achat par carte Bitpanda 1,86 % et Coinhouse 2,63 % ; Comparer affiche 0,99 % et 1,99 %.
15. Comparer, frais spot de Coinhouse : « 0.99% » ; ailleurs « 0,99 % achat / 1,29 % vente ».
16. Classement : `dateModified` reste au 08/12/2026 dans les données pour Google.

## Guide frais-crypto (non modifié)

En ligne, il n'a déjà ni KuCoin ni lien vers Binance vs Coinbase : **ne le téléverse pas** (la version du dépôt contient d'autres changements).
À revoir après la mesure : « 12 plateformes », « virement SEPA » (14), « palier d'entrée » (3), « octobre 2026 » (4), « 7 min » de lecture, réponse « frais les plus bas », pied de page.

## À signaler

- Les 3 visuels du podium pèsent 1,05 Mo au total (compression en WebP possible, à ton accord).
- Bybit sur « Frais d'achat » : ligne « ≥ 1,10 €, frais affichés, hors écart de prix (grille Bybit) », sans coche « relevé ». L'ancien relevé « au moins 2,10 € (26/11) » a été retiré.
- « 6 articles » n'existe pas sur le blog (ni dans le dépôt, ni en ligne).
- OKX (4.2) : « France » et « Support FR » étaient déjà à oui ; le libellé parle de MiCA, pas de PSAN.
- Le journal des corrections dit « OKX 6,24 → 6,89 » ; depuis le 26/12 le site affichait 6,44.
- FAQ de l'accueil sur Binance : gardée (retrait avant le 31/12) ; seul son lien est retiré. Les phrases « 31 décembre » (accueil, classement, comment acheter, méthodologie) seront à réécrire après cette date.
- Impôts : la phrase demandée est en place partout ; aucune phrase « exonéré si les gains » ne reste.
- Actions : une seule mention reste (fiscalité, « contrairement aux actions… »), gardée car elle sert à comparer.
- Mots-clés (balise meta) : « exchange » sans « (plateforme) », invisible pour le lecteur.

## À décider

0. Voile clair sur le bronze (28 %) et l'or (6 %) ? Sans lui, des textes du bronze restent sous 4,5:1.
1. Frais d'achat : garder « ≥ 1,10 € » (grille) pour Bybit, ou remettre ton relevé « au moins 2,10 € » ? Je garde la grille.
2. Tableau des frais d'achat : mettre à jour OKX, Coinbase et Crypto.com (point 9) ?
3. Comparer : écrire « 0,99 % achat / 1,29 % vente » pour Coinhouse (point 15) ?
4. Fil d'Ariane de l'avis Kraken : pointer « Avis plateformes » vers le classement ?
5. Décalage à l'arrivée par ancre : je peux précharger les 2 polices (ajout de 2 balises `<link>`, avec ton accord).

## Fichiers

À téléverser (dossier refonte/ du ZIP) : `.htaccess`, `donnees-comparea.js`, `infobulles.js`, `a-propos.html`, `blog.html`, `calculateur-frais-crypto.html`, `comment-acheter-bitcoin-france.html`, `comparer-2-plateformes-crypto.html`, `fiscalite-crypto-france-2026.html`, `frais-achat-crypto.html`, `glossaire.html`, `index.html`, `kraken-avis-2026.html`, `meilleure-plateforme-crypto-france-2026.html`, `mentions-legales.html`, `methodologie.html`, `sitemap.xml`, `img/podium-or.jpg`, `img/podium-argent.jpg`, `img/podium-bronze.jpg`.

Fichiers supprimés (à effacer aussi sur IONOS) : `binance-vs-coinbase.html`.

À ne pas téléverser : `frais-crypto-guide-2026.html`, `refonte-test.html`, le dossier `rapports/`.
