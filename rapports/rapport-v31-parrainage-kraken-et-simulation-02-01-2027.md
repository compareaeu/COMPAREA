# v31 : parrainage Kraken et montants de la simulation (02/01/2027)

Branche `refonte-motion`. Rien en ligne.

## 1. Parrainage Kraken retiré

| Page | Avant | Après |
|---|---|---|
| Avis Kraken, sous deux boutons | « 15€ offerts après 1er trade de 100€ » | supprimé |
| Avis Kraken, milieu de page | « Trade 100€ et reçois 15€ offerts · Lien partenaire COMPAREA » | supprimé |
| Avis Kraken, bouton du bas | « Ouvrir un compte Kraken → 15€ offerts » | « Ouvrir un compte Kraken → » |
| Avis Kraken, sous ce bouton | « Après ton premier trade de 100€ · Lien partenaire COMPAREA · Investir comporte des risques » | « Investir comporte des risques » |
| Avis Kraken, FAQ | « Oui. Kraken propose actuellement une offre de bienvenue : trade 100€ et reçois 15€ en crypto (…). Tu peux également parrainer des proches via un lien dédié. Les récompenses… » | « Oui. Tu peux parrainer des proches via un lien dédié. Les récompenses… » |
| Accueil, fiche Kraken | « Certains liens sur ce site sont des liens de parrainage. » | ligne retirée pour Kraken seulement |

**Mentions légales, « Les plateformes actuellement partenaires »**

- Avant : Bitvavo, Bitpanda, Coinbase, **Kraken**, Crypto.com, SwissBorg, Trade Republic (chacune suivie de « programme de parrainage »)
- Après : Bitvavo, Bitpanda, Coinbase, Crypto.com, SwissBorg, Trade Republic

Rien d'autre ne change sur cette page.

## 2. « à vérifier » sous les montants Kraken

La phrase d'à côté donne déjà la date : la note est « à vérifier » seule. Seul le 401 € du tableau porte « Simulation du 29/09/2026, à vérifier ».

| Page | Endroits |
|---|---|
| Comment acheter | 4 : encadré carte, étapes 1 et 3, FAQ |
| Avis Kraken | 7 : points faibles, 3 tableaux, FAQ des frais, bilan, « Frais en bref » |
| Classement et fiche de l'accueil | l'inconvénient « Achat par carte » |
| Méthodologie | tableau, hypothèses, phrase d'écart (401 € et 6,68 €), partenaires ; bulle de la note 3/10 : « …, à vérifier » |

- Méthodologie, tableau : Kraken « 6,68 € pour 100 € » et 401 €, en bas, en rouge (la plus chère). SwissBorg 356 € repasse en blanc.
- Calculateur et Comparer : Kraken par carte reste « Affiché avant de valider ».
- Réglages nécessaires : le montant restait à côté de sa phrase dans « Points faibles » (corrigé), le point ou la parenthèse ne se séparent plus du montant, la réponse FAQ des frais a plus de hauteur pour ne rien couper.

## 3. Coinbase

Déjà le montant seul (100 € : 3,84 € ; 1 000 € : 38,37 €). Rien à changer.

## 4. Guide gelé

Aucun « 3,99 € » pour 100 € : 3,99 % n'y figure qu'en pourcentage. **Non modifié.** Il affiche la simulation Kraken sans « à vérifier » (4 endroits).

## 5. Méthodologie : phrases avant → après

### Appliquées (tes points 1 et 2)

1. Tableau, Kraken : « affiché avant de valider » / « non calculé » → « 6,68 € pour 100 € » / « 401 € », avec les notes.
2. Bulle 3/10 : « …6,68 € pour 100 €. » → « …6,68 € pour 100 €, à vérifier. »
3. Pastille « Kraken · Actif » → supprimée.
4. « OKX, Bybit. Je les analyse mais ne perçois aucune récompense… » → « Kraken, OKX, Bybit. Je les analyse mais ne perçois aucune récompense… »
5. « Exemple avec Kraken, partenaire actif. » → « Exemple avec Kraken, partenaire à l'époque. »
6. « …alors même que ça me coûte en visibilité sur un lien rémunérateur. » → « …alors même que ça me coûtait en visibilité sur un lien rémunérateur. »

### À valider (non appliquées)

**A. Introduction du calcul**
- Avant : « …à partir des grilles tarifaires officielles publiées par chaque plateforme. »
- Après : « …à partir des grilles tarifaires officielles publiées par chaque plateforme (pour Kraken, ma simulation du 29/09 ; pour Coinbase, mon relevé dans l'application le 2 janvier 2027). »

**B. Hypothèse « Source des frais »**
- Avant : « …— à l'exception de Kraken. Pour Kraken, ma simulation du 29/09 : (…) Ce chiffre n'est pas une mesure en argent réel. Pour SwissBorg, (…) »
- Après : « …— à l'exception de Kraken et de Coinbase. Pour Kraken, ma simulation du 29/09 : (…) Ce chiffre n'est pas une mesure en argent réel. Pour Coinbase, relevé dans l'application le 2 janvier 2027, sans abonnement : 3,84 € pour 100 €. Pour SwissBorg, (…) »

**C. Hypothèse Coinbase** (fausse depuis que le tableau affiche 230 €)
- Avant : « Coinbase : le tarif s'affiche avant de valider, son coût sur 5 ans n'est pas calculé. »
- Après : supprimée.

**D. « Les frais affichés peuvent évoluer »**
- Avant : « …consultées en décembre 2026 pour Bitvavo, Bitpanda et SwissBorg (Kraken : ma simulation du 29/09, voir note ci-dessus), et sont mis à jour à chaque révision majeure. »
- Après : « …consultées en décembre 2026 pour Bitvavo, Bitpanda et SwissBorg (Kraken : ma simulation du 29/09 ; Coinbase : relevé du 2 janvier 2027, voir note ci-dessus), et sont mis à jour à chaque révision majeure. »

Inchangées : la phrase d'écart (342 €), « Sur 5 000 € investis… » (334 €) et les 3 encadrés.

## Contrôles

- 320, 390 et 1280 px : aucune page trop large, aucune erreur, décalage de mise en page 0 avant et après.
- Plus aucun « 15€ offerts » sur les pages modifiées. Aucun lien changé.
- Calculateur : identique avec et sans script.
- Design : consignes fix-layout-shift, break-ui, emil-design-eng et mobile-native appliquées ; ui-ux-pro-max consulté.

## Fichiers modifiés

`comment-acheter-bitcoin-france.html`, `kraken-avis-2026.html`, `mentions-legales.html`, `methodologie.html`, `meilleure-plateforme-crypto-france-2026.html`, `index.html`, `donnees-comparea.js`.

Pas de nouveau ZIP avant ton accord sur la méthodologie. **Ne téléverse pas le ZIP v30** : l'avis Kraken y contient encore « 15€ offerts ».

## À décider

1. Méthodologie : les phrases A à D.
2. 342 €, 334 € et les encadrés ≈ 165 / 325 / 650 € sont calculés avec la simulation : « à vérifier » dessous aussi ? (non ajouté)
3. Ancien écart : les encadrés partent de Bitvavo (≈ 325 € à 100 € par mois), la phrase d'écart de Bitpanda (342 €). Encadrés à ≈ 170 / 340 / 685 € ?
4. Avis Kraken, ancien défaut : la FAQ « Comment retirer de l'argent… » est coupée sur téléphone, « Kraken vs Coinbase » aussi à 320 px. Je corrige ?
5. Mentions légales : « Dernière mise à jour : Décembre 2026 » → « Janvier 2027 » ?
