# v29 : liens Kraken et frais par carte (02/01/2027)

Branche refonte-motion. Rien en ligne.

**Mis à jour en v30** : Coinbase par carte s'affiche avec son montant seul, sans mention du spread.

## 1. Liens Kraken remplacés par https://www.kraken.com/ (sans « sponsored »)

Ancien lien partout : `https://invite.kraken.com/JDNW/y2v1ml9c`. Il n'apparaît plus nulle part dans `refonte/`.

| Page | Endroit |
|---|---|
| kraken-avis-2026.html (l. 826) | bouton « Ouvrir un compte » |
| kraken-avis-2026.html (l. 1522) | bouton « Ouvrir mon compte Kraken » |
| kraken-avis-2026.html (l. 1809) | bouton « Ouvrir un compte Kraken → 15€ offerts » |
| kraken-avis-2026.html (l. 1832) | bouton « Ouvrir un compte » |
| donnees-comparea.js | lien de parrainage retiré, site officiel ajouté |
| Meilleure plateforme crypto | bouton « Ouvrir un compte » de la fiche Kraken (par le fichier de données) |
| Accueil | bouton « Ouvrir un compte » de la fiche Kraken (ronde) |
| Comparer 2 plateformes | bouton « Voir la plateforme » de Kraken |

Les liens de parrainage des autres plateformes sont inchangés.

## 2. Phrases qui présentent encore Kraken comme partenaire (non modifiées)

Urgent : sans lien de parrainage, l'offre « 15€ offerts » n'est plus garantie. Décide avant de téléverser kraken-avis.

| Page | Phrase actuelle | Proposition |
|---|---|---|
| kraken-avis (l. 829 et 1835) | « 15€ offerts après 1er trade de 100€ » | supprimer |
| kraken-avis (l. 1525) | « Trade 100€ et reçois 15€ offerts · Lien partenaire COMPAREA » | supprimer |
| kraken-avis (l. 1810) | bouton « Ouvrir un compte Kraken → 15€ offerts » | « Ouvrir un compte Kraken → » |
| kraken-avis (l. 1812) | « Après ton premier trade de 100€ · Lien partenaire COMPAREA · Investir comporte des risques » | « Investir comporte des risques » |
| kraken-avis (l. 1755, FAQ) | « Oui. Kraken propose actuellement une offre de bienvenue : trade 100€ et reçois 15€ en crypto (conditions susceptibles de changer, voir le lien partenaire). Tu peux également parrainer des proches via un lien dédié. Les récompenses… » | « Oui. Tu peux parrainer des proches via un lien dédié. Les récompenses… » |
| mentions-legales (l. 579) | « Kraken — programme de parrainage » | supprimer la ligne |
| methodologie (l. 1678) | « Kraken · Actif » dans « Mes partenaires de parrainage » | supprimer |
| methodologie (l. 1684) | « OKX, Bybit. Je les analyse mais ne perçois aucune récompense… » | « Kraken, OKX, Bybit. Je les analyse… » |
| methodologie (l. 1693) | « Exemple avec Kraken, partenaire actif. … ça me coûte en visibilité sur un lien rémunérateur » | « partenaire à l'époque » et « ça me coûtait » |
| Accueil, fiche Kraken | « Certains liens sur ce site sont des liens de parrainage. » sous le bouton | masquer cette ligne pour Kraken |

## 3. Frais par carte : ce qui a changé

| Page | Avant | Après |
|---|---|---|
| Calculateur, Coinbase | sans chiffre | classée : 3,84 € (100 €) |
| Calculateur, Trade Republic | sans chiffre | classée : 2 € (100 €) |
| Calculateur, liste repliée | « 3 plateformes sans chiffre » | « 1 plateforme sans chiffre » (Kraken) |
| Comparer, Coinbase | « Affiché avant de valider » | 3,84 €, en turquoise ou rouge comme les autres montants |
| Comparer, Trade Republic | « Non vérifié » | 2 € « + coût caché (spread) », sans couleur |
| Classement et fiche accueil, Coinbase | affiché avant de valider | 3,84 € pour 100 € |
| Classement et fiche accueil, Trade Republic | 1 € par ordre + coût caché (spread), frais de recharge par carte non vérifié | 1 % de recharge + 1 € par ordre, coût caché (spread) en plus |
| Comment acheter | « chez Coinbase, ils sont affichés avant de valider » | « chez Coinbase, 3,84 € pour 100 € » |
| Méthodologie, tableau, Coinbase | affiché avant de valider, non calculé | 3,84 € pour 100 €, **230 €** (entre Binance et Crypto.com) |
| Méthodologie, tableau, Kraken | 6,68 % (simulation d'achat), 401 € | en bas : affiché avant de valider, **non calculé** |
| Méthodologie, tableau, SwissBorg | 356 € en blanc | 356 € en rouge (la plus chère du tableau) |

« Je n'ai pas pu vérifier son frais de recharge par carte » et « non vérifié » sont retirés pour Trade Republic. Kraken par carte ne change pas.

La fiche Coinbase garde son inconvénient d'avant : « Un coût caché (spread) s'ajoute aux frais ».

## 4. Méthodologie : phrases avant → après (NON APPLIQUÉES)

1. Introduction du calcul
   - Avant : « …à partir des grilles tarifaires officielles publiées par chaque plateforme. »
   - Après : « …à partir des grilles tarifaires officielles publiées par chaque plateforme et, pour Coinbase, d'un relevé dans mon application. »
2. Hypothèse « Source des frais »
   - Avant : « …(consultées en décembre 2026 pour Bitvavo, Bitpanda et SwissBorg) — à l'exception de Kraken. Pour Kraken, ma simulation du 29/09 : 6,68 € pour 100 € […] Ce chiffre n'est pas une mesure en argent réel. Pour SwissBorg… »
   - Après : « …(consultées en décembre 2026 pour Bitvavo, Bitpanda et SwissBorg). Pour Coinbase, relevé dans mon application le 2 janvier 2027, sans abonnement : 3,84 € pour 100 €. Pour SwissBorg… »
3. Hypothèse Coinbase
   - Avant : « Coinbase : le tarif s'affiche avant de valider, son coût sur 5 ans n'est pas calculé. »
   - Après : « Kraken : le tarif s'affiche avant de valider, son coût sur 5 ans n'est pas calculé. »
4. Phrase d'écart
   - Avant : « …et Kraken (401 €, …) : 342 € de différence sur 6 000 € investis. Soit l'équivalent d'environ 3,4 mois d'investissement (342 € pour 100 € investis par mois). Hors Kraken […], l'écart avec SwissBorg (356 €) reste de 297 €. »
   - Après : « Écart entre la plateforme la moins chère (Bitpanda, 59 €, achat de Bitcoin) et la plus chère du tableau (SwissBorg, 356 €) : 297 € de différence sur 6 000 € investis. Soit l'équivalent d'environ 3 mois d'investissement (297 € pour 100 € investis par mois). »
5. Les 3 encadrés « écart maximum » (50, 100, 200 € par mois)
   - Avant : ≈ 165 € ; ≈ 325 € ; ≈ 650 €
   - Après : ≈ 295 € ; ≈ 295 € ; ≈ 340 €
   - À 200 € par mois, la plus chère devient Coinbase (460 €). Le plafond « jusqu'à » de Crypto.com n'est pas compté.
6. « Sur 5 000 € investis… »
   - Avant : « …peut te coûter jusqu'à 334 € de frais, contre 49,50 € sur la moins chère […] : environ 285 € d'écart. […] un calcul à partir de chiffres publics, de simulations et de mes propres tests… »
   - Après : « Sur 5 000 € investis par achats de 100 €, le mauvais choix (achat carte sur la plateforme la plus chère de ce tableau, SwissBorg) peut te coûter 297 € de frais, contre 49,50 € sur la moins chère […] : environ 250 € d'écart. […] un calcul à partir de chiffres publics, d'un relevé dans mon application et de mes propres tests… »
7. « Les frais affichés peuvent évoluer… »
   - Avant : « …consultées en décembre 2026 pour Bitvavo, Bitpanda et SwissBorg (Kraken : ma simulation du 29/09, voir note ci-dessus), et sont mis à jour… »
   - Après : « …consultées en décembre 2026 pour Bitvavo, Bitpanda et SwissBorg, et à un relevé dans mon application le 2 janvier 2027 pour Coinbase ; ils sont mis à jour… »

## 5. Comparer et calculateur : achat par carte

Les deux pages donnent les mêmes montants (110 paires, à 10, 100, 1 000 et 10 000 €, les 4 actions). Binance n'est pas dans le calculateur.

| Plateforme | 100 € | 1 000 € |
|---|---|---|
| Bitpanda (Bitcoin) | 0,99 € | 9,90 € |
| Bybit (+ coût caché) | 1,10 € | 11 € |
| Bitvavo | 1,25 € | 12,50 € |
| Coinhouse | 1,99 € | 19,90 € |
| OKX | 1,99 € | 19,90 € |
| Trade Republic (+ coût caché) | 2 € | 11 € |
| Coinbase | 3,84 € | 38,37 € |
| Crypto.com | jusqu'à 4 € | jusqu'à 40 € |
| SwissBorg | 5,94 € | 32,18 € |
| Kraken | Affiché avant de valider | Affiché avant de valider |
| Binance (Comparer seulement) | 1,80 € | 18 € |

## 6. Guide gelé : ce qu'il contredit

- `frais-crypto-guide-2026.html`, l. 473 : Coinbase, dépôt carte « 3,99% » (aussi « 0,99% à 3,99% » l. 448 et 531). Le reste du site dit 3,84 € pour 100 €.
- Trade Republic n'y apparaît que pour le virement (l. 566) : rien de contredit. Aucun lien Kraken de parrainage dans le guide.

## 7. Notes et classement

Inchangés. Les notes « frais » de Coinbase et Trade Republic viennent de mes tests en argent réel, pas de ces montants.

## 8. Kraken : la simulation du 29/09 reste citée (non modifié)

Le calculateur, Comparer et le classement disent « Affiché avant de valider ». La phrase « ma simulation du 29/09 : 6,68 € pour 100 € » reste dans Comment acheter, l'avis Kraken, la fiche Kraken, la méthodologie et le guide.
