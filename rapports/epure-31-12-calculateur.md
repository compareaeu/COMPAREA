# Calculateur : l'épure, 31/12/2026

Branche `refonte-motion`. Rien en ligne.

- Aperçu : `rapports/apercu-calculateur-frais-crypto-v9.html`
- Captures 390×760 : `rapports/captures-calculateur-31-12-epure/` (les 4 actions, « À mon prix », jauges en cours de remplissage)
- Skills utilisés : fix-layout-shift, break-ui, emil-design-eng, mobile-native, ui-ux-pro-max, animate.

## Fait

- Trade Republic est hors classement à « À mon prix » ; OKX passe à 0,20 % et 0,10 %.
- Tous les retraits de ta liste. Aucune ligne du comparatif ne contenait de lien partenaire.
- Une seule date visible, en haut. Les autres sont dans des blocs repliés.
- Jauges : blanc puis couleur, rejoué quand l'action change, glissement quand le montant change, couleur directe si les animations sont réduites.
- 48 px entre les sections, 24 px entre les blocs, texte de 16 px minimum (sauf le menu du haut, commun au site).
- La moins chère et ses frais sont visibles sans défiler à 390×760.
- Testé : 320 px, 1280 px, texte à 200 %, 1 € et 1 000 000 €, sans JavaScript, aucune erreur.

## Hauteur de page à 390 px, blocs repliés

| Écran | Avant | Après |
|---|---|---|
| Par carte, 100 € | 3 683 px | 2 885 px |
| Après un virement, 100 € | 4 338 px | 3 421 px |
| Après un virement, 1 000 € | 4 243 px | 3 421 px |
| Déposer, 100 € | 4 051 px | 3 232 px |
| Retirer, 100 € | 4 109 px | 3 209 px |

Pire cas mesuré (montant invalide) : 3 500 px.

## Pages alignées

| Où | Avant | Après |
|---|---|---|
| OKX, fichier de données (accueil, Classement, Comparer, calculateur) | 0,35 % ; à mon prix 0,20 % ; « de 0,20 % à 0,35 % » | 0,20 % ; 0,10 % ; « de 0,10 % à 0,20 % » |
| SwissBorg après virement, fichier de données (Classement, accueil, Comparer) | « spread (coût caché) » ou « Coût caché non publié » | 0,99 % |
| Coinbase, Trade Republic, Bybit, fichier de données | « écart de prix » | « coût caché (spread) » |
| Frais d'achat, OKX | 0,20 % / 0,35 % | 0,10 % / 0,20 % |
| Frais d'achat, SwissBorg carte | « 5 € (minimum) de sa grille, hors coût caché » | « Dépôt par carte 2,25 % (au moins 5 €), puis échange : total non vérifié » |
| Frais d'achat, SwissBorg virement | « spread (coût caché) » | 0,99 % |
| Frais d'achat, mots | « écart de prix », « trading spot » | « coût caché (spread) », « achat après virement » |
| Comparer, libellé | Frais Trading Spot | Frais après virement (spot) |
| Comparer, SwissBorg carte | « 5 € (minimum) », comparé | « Dépôt par carte 2,25 % (au moins 5 €), puis échange : total non vérifié », non comparé |
| Classement, critères | « De 0,25 % à 0,99 % […] de 2,50 € à 9,90 € » | « De 0,20 % à 0,99 % […] de 2 € à 9,90 € » |
| Classement, FAQ et JSON-LD | « Pour le trading spot, Bitvavo, Bitpanda (mode avancé Fusion) et Bybit […] : 0,25 % pour un achat immédiat. […] plus un écart de prix. » | « Pour acheter après un virement (spot), OKX (mode avancé), puis Bitvavo, Bitpanda (mode avancé Fusion) et Bybit […] : de 0,20 % à 0,25 % pour un achat immédiat. […] plus un coût caché (spread). » |
| Classement, fiches | Frais de trading (spot) | Frais après virement (spot) |
| Comment acheter (2 phrases) | de 0,99 € à 5 € | de 0,99 € à 1,99 € |
| Avis Kraken | Trading spot | Après virement (spot) |
| Méthodologie, bulle OKX | 0,20 % (maker) à 0,35 % (taker) | 0,10 % (maker) à 0,20 % (taker) |
| Méthodologie, tableau 5 ans | SwissBorg : 2,25 %, 135 € | « Dépôt par carte 2,25 % (au moins 5 €), puis échange », « total non vérifié », ligne en bas |
| Pied de page (calculateur, Comparer, Frais d'achat) | Données indicatives — Mise à jour continue | retiré |

Le `?v=` du fichier de données passe à `2026-12-31c` sur les 5 pages qui le lisent.

## Notes et rangs (rien changé)

- OKX, « Frais » 6/10 : ses nouveaux tarifs entrent dans les tranches 8-10 de ta grille pour le spot, mais elle demande aussi une carte à 2 % ou moins, et OKX ne publie pas ce prix. À 8/10 : note 7,25, rang 7 inchangé. À 9/10 : 7,43, rang 5.
- Aucune autre note n'est touchée par ce changement.

## Pas fait

- Frais d'achat : la même épure, après ton accord sur le calculateur.
- OKX en français : je n'ai pas trouvé de version française. Les pages OKX et Trade Republic ne s'ouvrent pas d'ici : je me fie à tes sources et à la recherche.
- Tableau sur 5 ans avec Coinhouse et sans Binance : toujours en attente de ton accord.

## À décider

1. « Ces tarifs peuvent demander le mode avancé » s'affiche aussi quand Trade Republic gagne seul (au-dessus de 500 €). L'afficher seulement si un gagnant a un mode avancé ?
2. SwissBorg carte « 5 € (minimum) » reste sur les fiches du Classement et de l'accueil : l'aligner sur « total non vérifié » ?
3. Fiches de l'accueil : « Frais de trading (spot) » devient « Frais après virement (spot) » ?
4. Méthodologie, bulle Bybit : « écart de prix » devient « coût caché (spread) » ?
5. La bulle « spread » dit « Il est déjà compris dans le prix affiché », juste à côté de « non compris ». Proposition : « Il se cache dans le prix de la crypto, pas dans la ligne des frais. » (bulle commune au site)
6. Comparer écrit « 0,2 % » pour OKX : écrire « 0,20 % » ?
7. Menu du haut en 16 px (il est à 15 px, « comparea.eu » à 11 px) ?

## Détails que je retirerais, avec ton accord

1. « En décembre 2026 : » dans le bloc retrait (la date est déjà en haut).
2. La phrase « Acheter après un virement (spot) : d'abord tu déposes des euros… » (elle répète le choix).
3. L'exemple « 100 € × 0,99 % = 0,99 € » (il répète la réponse).
4. « 0 € de frais » sous « Gratuit sur 9 plateformes ».

## À vérifier

SwissBorg 0,99 %, Crypto.com 0,50 % après virement, et OKX avec compte dérivés (0,08 % / 0,10 %, gardé sur Frais d'achat et Méthodologie).

## Fichiers modifiés (à téléverser quand tu décides)

`calculateur-frais-crypto.html`, `donnees-comparea.js`, `index.html`, `meilleure-plateforme-crypto-france-2026.html`, `comparer-2-plateformes-crypto.html`, `frais-achat-crypto.html`, `comment-acheter-bitcoin-france.html`, `kraken-avis-2026.html`, `methodologie.html`
