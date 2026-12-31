# Décisions du 31/12, suite (rien en ligne)

## Appliqué

### 1. Comment acheter
**Étape « virement »**
- Avant : « Évite la carte bancaire pour les gros montants (de 0,99 % à 3,99 % selon la grille de la plateforme, et 6,68 % sur ma simulation d'achat chez Kraken). »
- Après : « Évite la carte bancaire pour les gros montants : pour 100 € par carte, les frais annoncés, sans le coût caché, vont de 0,99 € à 5 € parmi les plateformes que je peux comparer. Pour Kraken, ma simulation du 29/09 : 6,68 €. »

**FAQ**
- Avant : « Oui, mais les frais sont élevés — de 0,99 % à 3,99 % selon la grille de la plateforme, et jusqu'à 6,68 % sur ma simulation d'achat chez Kraken. »
- Après : « Oui, mais les frais sont élevés : pour 100 € par carte, les frais annoncés, sans le coût caché, vont de 0,99 € à 5 € parmi les plateformes que je peux comparer. Pour Kraken, ma simulation du 29/09 : 6,68 €. »

### 2. « vraiment »
- Titre Frais d'achat : « … combien coûte un achat de 100 € ? »
- Ligne du menu : « Combien coûte un achat de 100 € par carte » (13 pages).

### 3. Kraken
| Où | Avant | Après |
|---|---|---|
| Frais d'achat, colonne carte | Simulation : 6,68 € (sans test en argent réel) | affiché avant de valider |
| Frais d'achat, sous le tableau | (rien) | Kraken, ma simulation du 29/09 : 6,68 € pour 100 € par carte, sans test en argent réel. |
| Accueil (fiche), Comparer, Classement | 6.68% | affiché avant de valider |

### 4. Plus aucun « ≥ »
| Où | Avant | Après |
|---|---|---|
| SwissBorg, Frais d'achat | ≥ 5 € minimum de sa grille… | 5 € (minimum) de sa grille… |
| SwissBorg, Accueil, Comparer, Classement | ≥ 5 € | 5 € (minimum) |
| Bybit, Frais d'achat | ≥ 1,10 € frais affichés, hors écart de prix (grille…) | 1,10 €, écart de prix en plus (grille…) |
| Méthodologie, barème | carte ≥ 3% | carte à partir de 3% |

Comparer : la couleur « meilleure valeur » est revenue pour SwissBorg face à Bitpanda, Bitvavo et Coinhouse (l'autre plateforme est en couleur). Aucune couleur face à Kraken et Bybit (pas comparables).

Technique : `donnees-comparea.js?v=2026-12-31` sur l'accueil, Frais d'achat, Comparer et Classement.

Contrôles à 390, 320 et 1280 px : aucun débordement, aucune erreur. Calculateur : seule la ligne du menu change.

## 5. Méthodologie : proposé, RIEN appliqué
Image : `methodologie-5-ans-avant-apres-31-12.png`

### Tableau (100 € par mois, 60 achats de 100 €)
| Plateforme | Avant | Après | Calcul « après » |
|---|---|---|---|
| Bitpanda | 59 € | 59 € | 60 × 0,99 € = 59,40 € |
| Bitvavo | 75 € | 75 € | 60 × 1,25 € = 75 € |
| Binance | 108 € | 108 € | 60 × 1,80 € = 108 € |
| SwissBorg | 135 € | 300 € | 60 × 5 € (2,25 € est sous le minimum de 5 €) |
| Crypto.com | 179 € | hors tableau | « jusqu'à 4 % » |
| Coinbase | 239 € | hors tableau | affiché avant de valider |
| Kraken | 401 € | hors tableau | affiché avant de valider |

### Trois encadrés
| Profil | Avant | Après | Calcul « après » |
|---|---|---|---|
| 50 € par mois | ≈ 165 € | ≈ 270 € | SwissBorg 60 × 5 = 300 € ; Bitpanda 60 × 0,495 = 29,70 € ; écart 270,30 € |
| 100 € par mois | ≈ 325 € | ≈ 240 € | 300 − 59,40 = 240,60 € |
| 200 € par mois | ≈ 650 € | ≈ 180 € | SwissBorg 60 × 5 = 300 € ; Bitpanda 60 × 1,98 = 118,80 € ; écart 181,20 € |

- Les encadrés actuels comparent Kraken à **Bitvavo**, pas à Bitpanda (la moins chère) : 200,40 − 37,50 ; 400,80 − 75 ; 801,60 − 150. Les « après » comparent à Bitpanda.
- L'écart baisse quand le montant monte : le minimum de 5 € de SwissBorg joue sur tout achat jusqu'à 222 €.

### Phrases qui en dépendent (avant → après)
1. **Sous le tableau**
   - Après : « Écart entre la plateforme la moins chère (Bitpanda, 59 €, achat de Bitcoin) et la plus chère (SwissBorg, 300 €, avec son minimum de 5 € par achat) : 241 € de différence sur 6 000 € investis. Soit l'équivalent d'environ 2,4 mois d'investissement (241 € pour 100 € investis par mois). »
   - La phrase « Hors Kraken… » disparaît.
2. **Nouvelle note** : « Hors tableau, faute de tarif précis : Crypto.com (jusqu'à 4 %), Coinbase et Kraken (affiché avant de valider). Pour Kraken, ma simulation du 29/09 : 6,68 € pour 100 € par carte. »
3. **Puce « Source des frais »** : « grilles tarifaires officielles publiées par chaque plateforme, datées de décembre 2026. Pour SwissBorg, le taux de 2,25 % (offre Standard, France, minimum 5 €) provient de sa Pricing Policy, mise à jour du 8 octobre 2026. » (le passage sur la simulation Kraken passe dans la note).
4. **Puce « Les frais affichés peuvent évoluer »** : retirer « (à l'exception de Kraken, basé sur une simulation d'achat — voir note ci-dessus) ».
5. **Après les encadrés** : « Sur 5 000 € investis en achats de 100 €, le mauvais choix (achat carte sur la plateforme la plus chère de ce tableau) peut te coûter jusqu'à **250 €** de frais, contre 49,50 € sur la moins chère (Bitpanda : 0,99 % pour un achat de Bitcoin, d'après sa grille officielle) : environ **200 €** d'écart. » (avant : 334 € et 285 € ; calcul : 50 achats × 5 € = 250 €). La suite « c'est un calcul à partir de chiffres publics, de simulations et de mes propres tests » : retirer « de simulations ».
6. **À propos** : « Sur 5 000 € investis en crypto en achats de 100 €, le mauvais choix de plateforme peut te coûter jusqu'à **250 €** de frais, contre 49,50 € sur la moins chère du tableau (grilles officielles ; pour Bitpanda, 0,99 % sur un achat de Bitcoin — détail en section 4 de la méthodologie). »

## 6. Journal des corrections : ligne proposée (non ajoutée)
« 31/12/2026 : pour l'achat par carte, le site affiche les frais annoncés, sans le coût caché (SwissBorg : 5 € minimum). Mes tests en argent réel et ma simulation Kraken du 29/09 sont indiqués à part. Notes inchangées. »

## À décider
- Appliquer le point 5 (tableau, encadrés, phrases) et la ligne du journal ?
- Ajouter Coinhouse au tableau (tarif précis : 60 × 1,99 € = 119 €) ? Garder Binance (non agréée en France) ?
- Deux phrases disent Kraken « le plus élevé » : Comment acheter (« des plateformes comparées ») et Méthodologie, partie partenaire (« de toutes les plateformes »). Proposé : « le plus élevé que j'ai relevé ».
- Bybit sur l'accueil, Comparer et Classement reste « 1.10% (hors écart de prix) ». L'aligner sur « 1,10 €, écart de prix en plus » ?
- Barème de la méthodologie : deux lignes gardent « ≤ » (notes 10 et 8-9).
- Page avis Kraken, « Chiffres clés » : « 6,68€/100€ » sans le mot simulation. Proposé : « ma simulation du 29/09 : 6,68 € ».
- La note Kraken « Frais » (3/10) cite toujours la simulation. Non modifiée.
- Le guide gelé garde « vraiment » dans son menu.
