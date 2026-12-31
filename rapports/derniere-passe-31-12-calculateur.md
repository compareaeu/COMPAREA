# Calculateur, dernière passe (31/12/2026)

Branche `refonte-motion`. Rien n'est en ligne. Mise à jour après ton accord sur les points 1 à 3.

- Aperçu à ouvrir sur ton téléphone : `apercu-calculateur-frais-crypto-v8.html`
- Captures 390×760 : `captures-calculateur-31-12-derniere-passe/`

## Hauteur de page à 390 px de large

| Action | Avant | Après |
|---|---|---|
| Acheter par carte, 100 € | 6 623 px | 3 683 px |
| Après un virement, 100 € | 7 055 px | 4 338 px |
| Après un virement, 1 000 € | 7 055 px | 4 243 px |
| Déposer, 100 € | 6 524 px | 4 051 px |
| Retirer, 100 € | 6 700 px | 4 109 px |

## Fait

1. Premier écran : à 390×760, nom et frais visibles sans défiler ; à 320×640, frais visibles.
2. Barre du bas : seulement quand la réponse est sortie par le haut.
3. Ticket COMPAREA pour les achats, imprimé en 0,22 à 0,46 s, immobile si les animations sont réduites.
4. Chaque info une seule fois : ligne « Chez le plus cher », bloc « sans chiffre » replié.
5. Même règle pour tous. Les 4 chiffres tiennent : Bybit 1,10 % par carte, Trade Republic 1 € par ordre, SwissBorg 0,99 % après virement, SwissBorg carte hors classement.
6. « mode avancé » : Bitpanda, Coinbase, Kraken, OKX, Bybit. Pas nécessaire : Bitvavo, Trade Republic, SwissBorg, Coinhouse. **Non vérifié : Crypto.com** (pas d'étiquette). Avertissement sous les frais, dans la réponse.
7. « coût caché (spread) » partout sur la page ; infobulles de 44 px sans déplacer le texte.
8. Exemple qui suit la réponse, « Calculateur de frais crypto » entier dans le menu.

## Points 1 à 3, appliqués

1. Calculateur, achats : l'étiquette et la phrase « coût caché » sont retirées, le ticket le dit. Seule exception : par carte, pour certains montants sous 9 € où Bybit est à égalité, son ticket n'a pas la ligne : la phrase reste.
2. Bulle « spot » : ton texte, dans `infobulles.js`.
3. Des frais ne s'arrondissent plus à « Gratuit » : ils s'affichent « 0,01 € ».

Fichiers changés par ces 3 points : `infobulles.js`, le calculateur, et 12 pages où seul le numéro `?v=` d'`infobulles.js` change (`2026-12-31b`, pour que les visiteurs reçoivent le nouveau texte) : accueil, à propos, blog, comment acheter, comparer, fiscalité, frais d'achat, glossaire, avis Kraken, classement, mentions légales, méthodologie. Le guide figé n'est pas touché.

Un déplacement à connaître : le choix « Tout de suite / À mon prix » est passé dans la carte réponse, pour que la réponse reste au premier écran.

## Pas tenu

- Bulle « spot » dans la phrase du guide à 320 px : environ 34 px de haut au lieu de 44 (le lien juste dessous passe devant).

## Pages que ces changements contredisent (non modifiées)

| Page | Elle dit | Le calculateur dit |
|---|---|---|
| Frais d'achat | SwissBorg carte « 5 € (minimum) » ; spot « spread (coût caché) » | Carte : hors classement ; virement : 0,99 % |
| Comment acheter (2 phrases) | Par carte, « de 0,99 € à 5 € » | de 0,99 € à 1,99 € |
| Comparer 2 plateformes | SwissBorg carte « 5 € (minimum) » ; spot « Coût caché non publié » | Carte : hors classement ; virement : 0,99 % |
| Méthodologie | Tableau sur 5 ans : SwissBorg 135 € | Total par carte non vérifié |
| Classement, Frais d'achat, Comparer, avis Kraken | « écart de prix », « trading spot » | « coût caché (spread) » (mots seulement) |

## Vu en vérifiant (non modifié)

- **OKX** : ma recherche sur okx.com donne, depuis le 25/09/2026, 0,10 % / 0,20 % en Europe (le site affiche 0,20 % / 0,35 %). OKX passerait premier à 100 € après un virement.
- **Crypto.com** : sa page Europe indique 0,80 % pour acheter en euros dans l'appli (la page affiche 0,50 %, toujours « à vérifier »).
- **Coinhouse** : ses grilles 2026 ajoutent 0,12 € fixe par transaction (date d'effet non confirmée).
- **Bybit** : son achat en un clic publie un écart de 1,30 % ou 1,80 %. À 1,10 % il est 2ᵉ par carte, son coût réel est sans doute plus haut. Son ticket n'écrit donc pas « non publié ».
- Retour au toucher (commun au site) : deux tapes à moins de 0,12 s laissent un halo sur le premier bouton.

## À décider

4. Trade Republic dans « À mon prix », nouvelle raison : « Pas d'ordre à ton prix pour les cryptos. »
5. OKX : passer à 0,10 % / 0,20 % après ta vérification.
6. Aligner les pages du tableau ci-dessus.

## Note : 7,5 / 10, relu comme un débutant sur téléphone

Ce qui marche : deux choix, la réponse au premier écran, et le ticket se comprend d'un coup.

Ce qui manque pour 10 :

- Après un virement, je lis trois gagnants, deux « mode avancé » et un long avertissement : je ne sais pas lequel prendre.
- « Le moins cher » ne compte pas le coût caché, que la plupart ne publient pas : je ne sais pas ce que je paierai vraiment.
- « taker » et « maker » restent des mots d'adulte.
- Après la réponse, aucune étape suivante : « comment acheter chez cette plateforme ».

## Contrôles

4 actions, 390, 320 et 1280 px, égalités, montants extrêmes, texte à 200 %, animations réduites, aperçu hors connexion : aucune erreur, aucun débordement. Non testé sur un vrai téléphone.

Skills appliqués : fix-layout-shift, break-ui, emil-design-eng, mobile-native, ui-ux-pro-max. Impeccable : non.
