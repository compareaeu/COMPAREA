# Accroches et « Idéal pour », puis OKX : rapport du 26/12/2026

Branche `refonte-motion`. Deux commits séparés, pour que chaque diff se lise seul :

- `f1590b5` : accroches et « Idéal pour » (ta commande « À faire après la commande en cours ») ;
- `aab7f59` : OKX (ta commande « à faire en dernière »).

Rien n'a été mis en ligne.

## En bref

- Les 20 textes sont en place, copiés sans rien reformuler. 5 accroches gardent l'espace insécable que le fichier met avant « ; » (typographie du fichier, comme demandé).
- L'accroche n'est plus dans l'en-tête des fiches fermées : c'est la première ligne du détail replié. Binance n'a plus de ligne « Idéal pour », sans trou.
- Aucune ligne « Idéal pour » ne passe sur plus de 2 lignes à 390 px : rien à signaler.
- OKX : « Régulé France (MiCA) » et « Support en Français » passent à « Oui », Support FR passe de 2 à 4, la note de 6,24 à 6,44. OKX est 7e, Crypto.com 8e.
- J'ai vérifié page par page et sur les 45 paires de Comparer : seuls les endroits validés changent.
- Les deux ZIP v3 sont prêts (livrables 1 et 2). Trois aperçus : classement v4, Comparer v4, méthodologie v2.

## Skills utilisés

- Règle 1, skills Emil : fix-layout-shift, break-ui, emil-design-eng, mobile-native.
  - fix-layout-shift : place gardée pendant le chargement recalée sur la nouvelle hauteur de la liste ; décalages mesurés en 4G lente, cache coupé, à 320, 390 et 1440 px ; cause du décalage restant cherchée pas à pas.
  - break-ui : textes les plus longs à 320 px ; Binance sans « Idéal pour » ; ponctuation en début de ligne cherchée de 280 à 1440 px.
  - emil-design-eng : même écart sous l'en-tête qu'avant (8 px, 6 px au téléphone) ; aucune animation ajoutée ; le fondu du détail reste à 160 ms, et rien ne bouge en mouvement réduit.
  - mobile-native : « Voir le détail » reste une cible de 44 px ; rien ne bouge sous le doigt.
- Règle 5 : ui-ux-pro-max (accessibilité, place réservée contre les décalages). Ses recommandations ne sont jamais passées avant tes consignes.
- Non utilisés : impeccable, prototype, learn-taste.
- Design inchangé (règle 3) : aucune couleur, police ou taille nouvelle.

## Partie A : accroches et « Idéal pour » (commit f1590b5)

### A1. Ce qui a changé

**Fichier de données** (`refonte/donnees-comparea.js`) : 19 champs. La tagline de Binance était déjà ton texte.

- **Binance** : accroche inchangée, « Non agréée MiCA — PSAN radié (07/2026) ». « Idéal pour » : « Traders & gros volumes (hors cadre PSAN France) » → vide, et la ligne est masquée.
- **Coinbase** : accroche « L'exchange le plus simple » → « Agréé MiCA au Luxembourg ; site et application en français ». « Idéal pour » : « Débutants & sécurité max » → « Débuter, puis passer à la version avancée (Coinbase Advanced) ».
- **Kraken** : « La référence sécurité absolue » → « Agréé MiCA en Irlande, autorisé en France ». « Sécurité & investisseurs sérieux » → « Utilisateurs avancés : Kraken Pro et futures réglementés ».
- **Bitpanda** : « Le meilleur exchange européen » → « Cryptos, actions, ETF et métaux dans une seule application ». « Débutants & investisseurs EU » → « Débuter, avec un plan d'épargne automatique ».
- **OKX** : « L'alternative puissante & DeFi avancé » → « Agréé MiCA à Malte ; plus de 300 paires de trading ». « Traders avancés & DeFi » → « Utilisateurs avancés : wallet pour la finance sans intermédiaire ».
- **Crypto.com** : « Les cartes crypto & cashback » → « Carte Visa avec cashback en crypto ». « Carte crypto & cashback » → « Ceux qui veulent surtout la carte Visa à cashback ».
- **Bitvavo** : « Licence MiCA européenne, frais bas » → « Agréé MiCA par l'AFM (Pays-Bas) ; frais de trading de 0,15 % à 0,25 % au palier d'entrée ». « Rapport qualité/prix/sécurité » → « Débuter avec un dépôt par virement SEPA gratuit ».
- **Coinhouse** : « Pionnier français (1er PSAN, 2020) — 100% français » → « Société française, agréée MiCA par l'AMF ». « Sécurité & accompagnement » → « Débuter avec un service client en France, joignable par téléphone ».
- **Trade Republic** : « La néo-banque qui démocratise l'investissement » → « Banque supervisée par la BaFin ; actions, ETF et cryptos dans une seule application ». « Débutants & investisseurs long terme » → « Ajouter des cryptos à tes actions et ETF ».
- **SwissBorg** : « Gestion de patrimoine crypto intelligente » → « Agréé MiCA par l'AMF ; achats récurrents automatiques (Auto-Invest) ». « Investisseurs long terme & staking » → « Investir régulièrement, sans y penser ».

**Page de classement** (`refonte/meilleure-plateforme-crypto-france-2026.html`) :

- Fiche fermée : l'accroche n'est plus sous le nom. « Idéal pour » vient juste sous l'en-tête, avec le même écart que l'accroche avant elle (8 px, 6 px au téléphone).
- Détail replié : l'accroche est sa première ligne, juste avant « Avantages et inconvénients de … ».
- Binance : pas de ligne « Idéal pour ». Il n'y a ni libellé seul ni espace vide : les 3 chiffres viennent directement sous l'en-tête.
- Accroches des 4 fiches détaillées plus bas sur la page (texte statique, dans le HTML) :
  - Coinbase, ligne 882 : « L'interface la plus simple et intuitive » → « Agréé MiCA au Luxembourg ; site et application en français » ;
  - Bitpanda, ligne 905 : « La plateforme européenne la plus complète » → « Cryptos, actions, ETF et métaux dans une seule application » ;
  - Kraken, ligne 928 : « Agréée MiCA, virement SEPA gratuit — mais achat carte à éviter » → « Agréé MiCA en Irlande, autorisé en France » ;
  - Binance, ligne 953 : « Plus grand exchange mondial — non accessible légalement en France » → « Non agréée MiCA — PSAN radié (07/2026) ».
- Place gardée pendant le chargement (lignes 282 à 289) : je l'ai recalée sur la nouvelle hauteur de la liste, sinon la page aurait sauté au chargement. Ce sont des hauteurs de mise en page (CSS), pas des chiffres affichés.
  - Grand écran : 4100 → 3850 px.
  - 899 px et moins : 4300 → 3940 px ; 640 px : 4580 → 4320 px ; 480 px : 5180 → 5020 px ; 420 px : 5400 → 5230 px.
  - 400 px : 5540 → 5380 px ; 360 px : 5680 → 5530 px ; 340 px : 6400 → 6210 px.
  - Écart avec la vraie hauteur de la liste : 0 px à 1280 et 1440 ; −3 px à 390 ; −3 px à 320 ; entre −41 et +49 px aux autres largeurs testées. C'est égal ou plus juste qu'avant aux largeurs courantes.

### A2. Comparaison octet par octet des 20 textes

Le script est `rapports/verifications-accroches/comparer-textes.js`. Il compare le fichier de données aux textes de ton message, extraits tels quels dans `rapports/verifications-accroches/textes-eder.json`. Je l'ai relancé sur l'état final (après OKX). Résultat collé :

```
binance.tagline : IDENTIQUE octet pour octet (43 octets)
binance.best : IDENTIQUE octet pour octet (0 octets)
coinbase.tagline : DIFFÉRENT (61 octets dans le message, 62 dans le fichier) — typographie du fichier seulement
    caractère 25, avant « ; » : message U+0020 espace [20] → fichier U+00A0 espace insécable [c2 a0]
coinbase.best : IDENTIQUE octet pour octet (64 octets)
kraken.tagline : IDENTIQUE octet pour octet (44 octets)
kraken.best : IDENTIQUE octet pour octet (59 octets)
bitpanda.tagline : IDENTIQUE octet pour octet (59 octets)
bitpanda.best : IDENTIQUE octet pour octet (45 octets)
okx.tagline : DIFFÉRENT (53 octets dans le message, 54 dans le fichier) — typographie du fichier seulement
    caractère 19, avant « ; » : message U+0020 espace [20] → fichier U+00A0 espace insécable [c2 a0]
okx.best : IDENTIQUE octet pour octet (66 octets)
crypto.tagline : IDENTIQUE octet pour octet (34 octets)
crypto.best : IDENTIQUE octet pour octet (50 octets)
bitvavo.tagline : DIFFÉRENT (92 octets dans le message, 93 dans le fichier) — typographie du fichier seulement
    caractère 32, avant « ; » : message U+0020 espace [20] → fichier U+00A0 espace insécable [c2 a0]
bitvavo.best : IDENTIQUE octet pour octet (50 octets)
coinhouse.tagline : IDENTIQUE octet pour octet (45 octets)
coinhouse.best : IDENTIQUE octet pour octet (68 octets)
traderepublic.tagline : DIFFÉRENT (84 octets dans le message, 85 dans le fichier) — typographie du fichier seulement
    caractère 31, avant « ; » : message U+0020 espace [20] → fichier U+00A0 espace insécable [c2 a0]
traderepublic.best : IDENTIQUE octet pour octet (41 octets)
swissborg.tagline : DIFFÉRENT (70 octets dans le message, 71 dans le fichier) — typographie du fichier seulement
    caractère 21, avant « ; » : message U+0020 espace [20] → fichier U+00A0 espace insécable [c2 a0]
swissborg.best : IDENTIQUE octet pour octet (39 octets)

Résultat : 15 identiques octet pour octet, 5 différents seulement par l'espace insécable du fichier avant « ; » ou « % », 0 autre(s) différence(s).

Accroches des fiches détaillées (refonte/meilleure-plateforme-crypto-france-2026.html) :
  Coinbase : IDENTIQUE octet pour octet à la tagline du fichier de données (« Agréé MiCA au Luxembourg ; site et application en français »)
  Bitpanda : IDENTIQUE octet pour octet à la tagline du fichier de données (« Cryptos, actions, ETF et métaux dans une seule application »)
  Kraken : IDENTIQUE octet pour octet à la tagline du fichier de données (« Agréé MiCA en Irlande, autorisé en France »)
  Binance : IDENTIQUE octet pour octet à la tagline du fichier de données (« Non agréée MiCA — PSAN radié (07/2026) »)
  4 accroche(s) lue(s).
```

Les 5 différences viennent toutes de la typographie du fichier, que tu m'as demandé de garder : une espace insécable avant « ; » au lieu d'une espace ordinaire. Il n'y a aucune autre différence.

### A3. Texte présent sans JavaScript

- Les 4 accroches des fiches détaillées sont dans le HTML statique. Je l'ai vérifié en coupant JavaScript.
- Les fiches courtes du classement (accroche, « Idéal pour », chiffres) étaient déjà construites par JavaScript à partir du fichier de données. Sans JavaScript, leur liste reste vide, comme avant la commande. Aucun texte statique n'a été remplacé par du texte injecté.

### A4. Lignes « Idéal pour » et hauteur des fiches fermées

Nombre de lignes de « Idéal pour » et hauteur de la fiche fermée (avant → après). Toutes les plateformes sont mesurées à 390 et 320 px.

| Plateforme | Lignes à 390 | Lignes à 320 | Fiche fermée à 390 | Fiche fermée à 320 |
|---|---|---|---|---|
| Bitvavo | 2 | 2 | 552 → 549 px | 645 → 642 px |
| Bitpanda | 2 | 2 | 483 → 480 px | 576 → 573 px |
| Trade Republic | 1 | 2 | 524 → 502 px | 605 → 562 px |
| Coinhouse | 2 | 2 | 527 → 524 px | 588 → 565 px |
| Kraken | 2 | 2 | 598 → 595 px | 711 → 708 px |
| Coinbase | 2 | 2 | 625 → 622 px | 759 → 756 px |
| Crypto.com | 2 | 2 | 396 → 393 px | 416 → 414 px |
| OKX | 2 | 2 | 511 → 508 px | 572 → 569 px |
| SwissBorg | 1 | 2 | 716 → 693 px | 869 → 847 px |
| Binance | aucune | aucune | 477 → 409 px | 558 → 470 px |

- Aucune ligne « Idéal pour » ne dépasse 2 lignes à 390 px, et le texte n'est jamais coupé.
- À partir de 820 px, chaque « Idéal pour » tient sur 1 ligne.
- Binance : aucun « Idéal pour » et aucun trou à 320, 390, 820, 1280 et 1440 px.

### A5. Endroits modifiés et occurrences laissées

Les endroits modifiés sont ceux de A1. Après le changement, la même recherche que l'étape A trouve encore 30 occurrences. Elle est tolérante : espaces, entités, apostrophes, morceaux de phrase. Toutes sont laissées, pour la raison indiquée. Les numéros de ligne sont ceux de l'état final.

| Fichier : ligne | Texte trouvé | Type | Raison |
|---|---|---|---|
| binance-vs-coinbase.html : 764 | « frais bas » | texte courant | page à ne pas modifier |
| binance-vs-coinbase.html : 834 | « Rapport qualité/prix » | intertitre en gras | page à ne pas modifier |
| binance-vs-coinbase.html : 852 | « Frais bas » | liste | page à ne pas modifier |
| frais-crypto-guide-2026.html : 471 | « Frais bas » | pastille du tableau (Binance) | page à ne pas modifier |
| comment-acheter-bitcoin-france.html : 903 | « frais bas » | texte courant | texte courant |
| comment-acheter-bitcoin-france.html : 1037 | « investisseurs long terme » | texte courant (DCA) | texte courant |
| meilleure-plateforme : 745 | « traders avancés » | texte courant (critère UX) | texte courant |
| meilleure-plateforme : 945 | « plus grand exchange mondial » | paragraphe de la fiche détaillée Binance | texte courant |
| kraken-avis-2026.html : 1732 | « idéal pour » | réponse de la FAQ | texte courant |
| meilleure-plateforme : 711 | « Bitpanda — Meilleur exchange européen » | sommaire | titre |
| meilleure-plateforme : 897 | « Bitpanda — Meilleur exchange européen » | titre H2 de la fiche détaillée | titre |
| meilleure-plateforme : 846 | « Bitvavo — Licence MiCA européenne (liste blanche AMF) » | bandeau partenaire (lien sponsorisé) | pas une fiche |
| meilleure-plateforme : 858 | « SwissBorg — Gestion de patrimoine crypto intelligente » | bandeau partenaire (lien sponsorisé) | pas une fiche (c'est l'ancienne accroche mot pour mot) |
| kraken-avis-2026.html : 1232 | « DeFi » | tableau de la page avis Kraken | pas une fiche |
| kraken-avis-2026.html : 1651 | « Traders avancés » | tableau de la page avis Kraken | pas une fiche |
| kraken-avis-2026.html : 1676 | « Investisseurs long terme », « Sécurité maximale » | encadré verdict de la page avis Kraken | pas une fiche du classement |
| glossaire.html : 664, 749 (2 fois), 750 | « DeFi » | exemple et définition du glossaire | texte courant |
| methodologie.html : 1326 | « Interface la plus simple » | infobulle de la note UX de Bitpanda | pas une fiche |
| methodologie.html : 1352 | « traders avancés » | infobulle de la note Offre de Coinhouse | pas une fiche |
| methodologie.html : 1388 | « DeFi » | infobulle de la note Offre d'OKX (ligne 1400 avant le commit OKX) | pas une fiche |
| methodologie.html : 1400 | « DeFi » | infobulle de la note Offre de Crypto.com (ligne 1388 avant le commit OKX) | pas une fiche |
| meilleure-plateforme : 302 | « Idéal pour » | commentaire CSS | non affiché |
| meilleure-plateforme : 1078 | « Idéal pour » | modèle JavaScript de la ligne (le libellé) | c'est le libellé lui-même |
| donnees-comparea.js : 35 et meilleure-plateforme : 953 | « Non agréée MiCA — PSAN radié (07/2026) » | tagline de Binance | c'est ton texte (inchangé) |

Il n'y a aucune occurrence dans les balises meta, le title, les H1 ou le JSON-LD.

### A6. Autres contrôles

- **Ponctuation en début de ligne :**
  - Seule l'accroche de Bitvavo commence une ligne par « % », à 428, 430 et 480 px. Le fichier a une espace ordinaire avant « % ». C'est à décider (voir la fin du rapport).
  - Rien dans les « Idéal pour » ni dans les accroches des fiches détaillées, de 280 à 1440 px.
- **Clavier :**
  - Dans la fiche Bitvavo, l'ordre du focus est : « Voir les 2 autres », puis « Voir le détail », puis « Ouvrir un compte → », puis la fiche suivante.
  - Entrée ouvre le détail, une seconde Entrée le ferme.
  - « Voir les N autres » ouvre le détail et met le focus sur le titre « Avantages et inconvénients de … », juste sous l'accroche.
- **Toucher :** le résumé de SwissBorg à 390 px ne bouge pas sous le doigt, et le détail s'ouvre.
- **Mouvement :** le fondu du détail reste de 0,16 s. En mouvement réduit, il n'y a aucune animation.
- **Défilement horizontal :** aucun à 390 ni à 320 px, même avec tous les détails ouverts.
- **Carte du hero de l'accueil :**
  - Elle est masquée à toutes les largeurs, mais elle lit « Idéal pour ».
  - Je l'ai testée en la forçant visible : chaque ligne tient sur 1 ligne à 1280 et 1440 px. Pour Binance, sans texte, la rangée garde la même hauteur.
  - Rien ne change à l'écran, puisqu'elle reste masquée.
- **Intégrité :** sur toutes les pages, seul change le texte des accroches et des « Idéal pour ». Les liens, l'en-tête et le JSON-LD sont identiques.
- **Décalages** (CLS en 4G lente, cache coupé, avant → après) :
  - Haut du classement : 0,0285 = 0,0285 à 390 px ; 0,0014 = 0,0014 à 1440 px ; 0,0017 = 0,0017 à 320 px.
  - Arrivée directe sur une fiche, sans changement : Kraken 0,141 à 390 px ; SwissBorg 0,215 à 390 px ; Bitvavo 0,144 à 390 px ; environ 0,002 partout à 1440 px.
  - Arrivée directe sur la fiche de Binance : 0,178 → 0,165 à 390 px, mais 0,163 → 0,199 à 320 px.
    - Cause, suivie pas à pas : la liste se construit avant l'arrivée de la police Outfit. Avec la police de secours, les lignes ne passent pas au même endroit. La liste n'a donc pas, à cet instant, la hauteur de la place gardée, qui est calée sur Outfit.
    - Résultat : la page se recale de 76 px quand la liste apparaît, puis encore quand Outfit arrive.
    - Ces arrivées directes dépassaient déjà 0,1 avant la commande, pour la même raison. Le remède durable reste le point 7 du rapport 1 (polices de secours plus proches d'Outfit), qui attend ta décision.
  - Accueil : 0,0093 avant et après sur 3 mesures à 1440 px. L'écart vu une première fois venait d'une variation d'une mesure à l'autre.

### A7. Captures

Dossier `rapports/captures-accroches-26-12-2026/` :

- fiches fermées à 390, 320 et 1280 px (Bitvavo, Binance, Kraken) ;
- Bitvavo fermée à 390 px avant et après ;
- Bitvavo et Binance ouvertes à 390, 320 et 1280 px ;
- fiches détaillées de Coinbase et de Binance à 390 et 1280 px.

### A8. Diff (commit f1590b5, dossier refonte/)

```diff
diff --git a/refonte/donnees-comparea.js b/refonte/donnees-comparea.js
index a60af30..397953b 100644
--- a/refonte/donnees-comparea.js
+++ b/refonte/donnees-comparea.js
@@ -40 +40 @@ var plateformes = [
-    best:'Traders & gros volumes (hors cadre PSAN France)',
+    best:'',
@@ -51 +51 @@ var plateformes = [
-    id:'coinbase', ancre:'classement-coinbase', availableFR:true, name:'Coinbase', letter:'C', tagline:'L\'exchange le plus simple',
+    id:'coinbase', ancre:'classement-coinbase', availableFR:true, name:'Coinbase', letter:'C', tagline:'Agréé MiCA au Luxembourg\u00a0; site et application en français',
@@ -55 +55 @@ var plateformes = [
-    best:'Débutants & sécurité max',
+    best:'Débuter, puis passer à la version avancée (Coinbase Advanced)',
@@ -70 +70 @@ var plateformes = [
-    id:'kraken', ancre:'classement-kraken', availableFR:true, name:'Kraken', letter:'K', tagline:'La référence sécurité absolue',
+    id:'kraken', ancre:'classement-kraken', availableFR:true, name:'Kraken', letter:'K', tagline:'Agréé MiCA en Irlande, autorisé en France',
@@ -74 +74 @@ var plateformes = [
-    best:'Sécurité & investisseurs sérieux',
+    best:'Utilisateurs avancés : Kraken Pro et futures réglementés',
@@ -87 +87 @@ var plateformes = [
-    id:'bitpanda', ancre:'classement-bitpanda', availableFR:true, name:'Bitpanda', letter:'P', tagline:'Le meilleur exchange européen',
+    id:'bitpanda', ancre:'classement-bitpanda', availableFR:true, name:'Bitpanda', letter:'P', tagline:'Cryptos, actions, ETF et métaux dans une seule application',
@@ -91 +91 @@ var plateformes = [
-    best:'Débutants & investisseurs EU',
+    best:'Débuter, avec un plan d\'épargne automatique',
@@ -103 +103 @@ var plateformes = [
-    id:'okx', ancre:'classement-okx', availableFR:true, name:'OKX', letter:'O', tagline:'L\'alternative puissante & DeFi avancé',
+    id:'okx', ancre:'classement-okx', availableFR:true, name:'OKX', letter:'O', tagline:'Agréé MiCA à Malte\u00a0; plus de 300 paires de trading',
@@ -107 +107 @@ var plateformes = [
-    best:'Traders avancés & DeFi',
+    best:'Utilisateurs avancés : wallet pour la finance sans intermédiaire',
@@ -120 +120 @@ var plateformes = [
-    id:'crypto', ancre:'classement-crypto-com', availableFR:true, name:'Crypto.com', letter:'C', tagline:'Les cartes crypto & cashback',
+    id:'crypto', ancre:'classement-crypto-com', availableFR:true, name:'Crypto.com', letter:'C', tagline:'Carte Visa avec cashback en crypto',
@@ -124 +124 @@ var plateformes = [
-    best:'Carte crypto & cashback',
+    best:'Ceux qui veulent surtout la carte Visa à cashback',
@@ -134 +134 @@ var plateformes = [
-    id:'bitvavo', ancre:'classement-bitvavo', availableFR:true, name:'Bitvavo', letter:'BV', tagline:'Licence MiCA européenne, frais bas',
+    id:'bitvavo', ancre:'classement-bitvavo', availableFR:true, name:'Bitvavo', letter:'BV', tagline:'Agréé MiCA par l\'AFM (Pays-Bas)\u00a0; frais de trading de 0,15 % à 0,25 % au palier d\'entrée',
@@ -138 +138 @@ var plateformes = [
-    best:'Rapport qualité/prix/sécurité',
+    best:'Débuter avec un dépôt par virement SEPA gratuit',
@@ -152 +152 @@ var plateformes = [
-    id:'coinhouse', ancre:'classement-coinhouse', availableFR:true, name:'Coinhouse', letter:'CH', tagline:'Pionnier français (1er PSAN, 2020) — 100% français',
+    id:'coinhouse', ancre:'classement-coinhouse', availableFR:true, name:'Coinhouse', letter:'CH', tagline:'Société française, agréée MiCA par l\'AMF',
@@ -156 +156 @@ var plateformes = [
-    best:'Sécurité & accompagnement',
+    best:'Débuter avec un service client en France, joignable par téléphone',
@@ -170 +170 @@ var plateformes = [
-    id:'traderepublic', ancre:'classement-trade-republic', availableFR:true, name:'Trade Republic', letter:'TR', tagline:'La néo-banque qui démocratise l\'investissement',
+    id:'traderepublic', ancre:'classement-trade-republic', availableFR:true, name:'Trade Republic', letter:'TR', tagline:'Banque supervisée par la BaFin\u00a0; actions, ETF et cryptos dans une seule application',
@@ -174 +174 @@ var plateformes = [
-    best:'Débutants & investisseurs long terme',
+    best:'Ajouter des cryptos à tes actions et ETF',
@@ -187 +187 @@ var plateformes = [
-    id:'swissborg', ancre:'classement-swissborg', availableFR:true, name:'SwissBorg', letter:'SB', tagline:'Gestion de patrimoine crypto intelligente',
+    id:'swissborg', ancre:'classement-swissborg', availableFR:true, name:'SwissBorg', letter:'SB', tagline:'Agréé MiCA par l\'AMF\u00a0; achats récurrents automatiques (Auto-Invest)',
@@ -192 +192 @@ var plateformes = [
-    best:'Investisseurs long terme & staking',
+    best:'Investir régulièrement, sans y penser',
diff --git a/refonte/meilleure-plateforme-crypto-france-2026.html b/refonte/meilleure-plateforme-crypto-france-2026.html
index 25fd3d9..068329a 100644
--- a/refonte/meilleure-plateforme-crypto-france-2026.html
+++ b/refonte/meilleure-plateforme-crypto-france-2026.html
@@ -279 +279 @@
-       arguments en entier (4102 px à 1440, 4142 à 820, 5394 à 412, 5516 à 390, 5679 à 360, 6406 à 320) : l'arrivée par
+       arguments en entier, accroche dans le détail (3850 px à 1440, 3891 à 820, 5242 à 412, 5383 à 390, 5525 à 360, 6213 à 320) : l'arrivée par
@@ -282,8 +282,8 @@
-    @media (scripting:enabled){#classement-7-criteres .cl-liste:not(.est-pret){min-height:4100px;}}
-    @media (scripting:enabled) and (max-width:899px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:4300px;}}
-    @media (scripting:enabled) and (max-width:640px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:4580px;}}
-    @media (scripting:enabled) and (max-width:480px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:5180px;}}
-    @media (scripting:enabled) and (max-width:420px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:5400px;}}
-    @media (scripting:enabled) and (max-width:400px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:5540px;}}
-    @media (scripting:enabled) and (max-width:360px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:5680px;}}
-    @media (scripting:enabled) and (max-width:340px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:6400px;}}
+    @media (scripting:enabled){#classement-7-criteres .cl-liste:not(.est-pret){min-height:3850px;}}
+    @media (scripting:enabled) and (max-width:899px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:3940px;}}
+    @media (scripting:enabled) and (max-width:640px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:4320px;}}
+    @media (scripting:enabled) and (max-width:480px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:5020px;}}
+    @media (scripting:enabled) and (max-width:420px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:5230px;}}
+    @media (scripting:enabled) and (max-width:400px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:5380px;}}
+    @media (scripting:enabled) and (max-width:360px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:5530px;}}
+    @media (scripting:enabled) and (max-width:340px){#classement-7-criteres .cl-liste:not(.est-pret){min-height:6210px;}}
@@ -302,2 +302,3 @@
-    /* Fiche courte (partie 6, 26/12/2026) : tagline, « Idéal pour », 3 chiffres ; skills : emil-design-eng (appui 0,97, chevron 160 ms),
-       mobile-native (cibles de 44 px, survol à la souris seulement), break-ui (valeurs en texte, 320 px), fix-layout-shift (rien ne bouge au chargement) */
+    /* Fiche courte (partie 6, 26/12/2026) : « Idéal pour », 3 chiffres ; l'accroche (tagline) est la première ligne du détail replié (commande du 26/12/2026) ;
+       skills : emil-design-eng (appui 0,97, chevron 160 ms), mobile-native (cibles de 44 px, survol à la souris seulement), break-ui (valeurs en texte, 320 px),
+       fix-layout-shift (rien ne bouge au chargement) */
@@ -305 +306 @@
-    #classement-7-criteres .cl-ideal{margin:2px 0 0;font-size:0.84rem;line-height:1.45;color:#a8bdd4;}
+    #classement-7-criteres .cl-ideal{margin:8px 0 0;font-size:0.84rem;line-height:1.45;color:#a8bdd4;}   /* juste sous l'en-tête : le même écart que l'accroche avant elle */
@@ -357 +358 @@
-      #classement-7-criteres .cl-tagline{margin-top:6px;}
+      #classement-7-criteres .cl-tagline,#classement-7-criteres .cl-ideal{margin-top:6px;}
@@ -881 +882 @@ html.nav-clavier #entete a.entete-cta:focus-visible { text-decoration: underline
-          <div class="ex-tagline">L'interface la plus simple et intuitive</div>
+          <div class="ex-tagline">Agréé MiCA au Luxembourg&nbsp;; site et application en français</div>
@@ -904 +905 @@ html.nav-clavier #entete a.entete-cta:focus-visible { text-decoration: underline
-          <div class="ex-tagline">La plateforme européenne la plus complète</div>
+          <div class="ex-tagline">Cryptos, actions, ETF et métaux dans une seule application</div>
@@ -927 +928 @@ html.nav-clavier #entete a.entete-cta:focus-visible { text-decoration: underline
-          <div class="ex-tagline">Agréée MiCA, virement SEPA gratuit — mais achat carte à éviter</div>
+          <div class="ex-tagline">Agréé MiCA en Irlande, autorisé en France</div>
@@ -952 +953 @@ html.nav-clavier #entete a.entete-cta:focus-visible { text-decoration: underline
-          <div class="ex-tagline">Plus grand exchange mondial — non accessible légalement en France</div>
+          <div class="ex-tagline">Non agréée MiCA — PSAN radié (07/2026)</div>
@@ -1077 +1077,0 @@ const EX = DONNEES.plateformes;
-      ${p.tagline ? `<p class="cl-tagline">${esc(p.tagline)}</p>` : ''}
@@ -1088,0 +1089 @@ const EX = DONNEES.plateformes;
+          ${p.tagline ? `<p class="cl-tagline">${esc(p.tagline)}</p>` : ''}
```

## Partie B : OKX (commit aab7f59)

### B1. Ce que j'ai regardé avant de modifier (ta partie 2)

- **Une seule page :** Comparer et la comparaison deux à deux sont la même page (`comparer-2-plateformes-crypto.html`), avec un seul tableau.
- **Libellés exacts :** `france` s'affiche « Régulé France (MiCA) » et `supportFR` « Support en Français ».
- **Affichage :**
  - La valeur true affiche « ✓ Oui ». Toute autre valeur (false, 'à confirmer') affiche « ✗ Non ».
  - Avant le changement, OKX affichait donc « ✗ Non » sur les deux lignes.
- **Libellé France :** il parle de MiCA, pas de PSAN ni d'un statut disparu depuis le 02/07/2026. J'ai donc modifié la valeur.
- **Endroits du code qui lisent `france` et `supportFR` :**
  - comparer-2-plateformes-crypto.html : 2634 (`H2H_BOOL`) et 2699 (affichage Oui / Non). Ces lignes n'ont ni repère « Meilleur » ni flèche.
  - calculateur-frais-crypto.html : 2516, `e.table.france !== false`. 'à confirmer' et true donnent le même résultat, donc rien ne change.
  - index.html et refonte-test.html : 2477, même test, dans la carte du hero masquée. Rien ne change.
  - `supportFR` n'est lu que par Comparer.
  - Aucun compteur, tri ou filtre ne lit ces deux valeurs. « Voir seulement les différences » n'existe plus (retiré à ta demande).
- **Effet de bord :** aucun sur les autres plateformes ni sur les autres lignes.
  - Le seul effet vient de la note : dans la paire OKX / Crypto.com, le repère « Meilleur » de la ligne « NOTE COMPAREA » passe de Crypto.com (6.36) à OKX (6.44).

### B2. Les deux valeurs (ta partie 1)

- `donnees-comparea.js : 117` (OKX, objet table) : `france:'à confirmer'` → `france:true`, et `supportFR:false` → `supportFR:true`.

### B3. La note d'OKX (ta partie 3)

- **Notes trouvées avant le changement :** 8, 7, 6, 5, 2, 9, 5. C'est exactement ta liste, donc j'ai continué.
- **Calcul exécuté :** en Python, en nombres décimaux exacts. Les notes et les poids sont lus dans le tableau de la méthodologie, et chaque ligne est recalculée.
  - Avant le changement (contrôle de la condition) :

```
Poids lus dans l'en-tête du tableau : 20 %, 18 %, 18 %, 15 %, 10 %, 10 %, 9 % | somme 100.00 %
Score recalculé pour chaque ligne du tableau (notes lues dans les cellules) :
  Bitvavo         notes [10, 9, 8, 9, 8, 6, 10] -> 8.71 | écrit 8.71 | identique
  Bitpanda        notes [9, 8, 7, 10, 9, 7, 9] -> 8.41 | écrit 8.41 | identique
  Trade Republic  notes [10, 9, 7, 10, 7, 4, 9] -> 8.29 | écrit 8.29 | identique
  Coinhouse       notes [10, 9, 4, 8, 10, 5, 9] -> 7.85 | écrit 7.85 | identique
  Kraken          notes [9, 10, 3, 6, 8, 8, 9] -> 7.45 | écrit 7.45 | identique
  Coinbase        notes [9, 9, 1, 10, 8, 7, 8] -> 7.32 | écrit 7.32 | identique
  Crypto.com      notes [8, 7, 1, 8, 5, 9, 8] -> 6.36 | écrit 6.36 | identique
  OKX             notes [8, 7, 6, 5, 2, 9, 5] -> 6.24 | écrit 6.24 | identique
  SwissBorg       notes [8, 6, 1, 9, 5, 7, 7] -> 6.04 | écrit 6.04 | identique
  Bybit           notes [6, 6, 7, 5, 3, 9, 5] -> 5.94 | écrit 5.94 | identique
  Binance         notes [1, 7, 10, 4, 3, 10, 8] -> 5.88 | écrit 5.88 | identique
  KuCoin          notes [2, 5, 5, 5, 1, 10, 3] -> 4.32 | écrit 4.32 | identique

OKX avant (Support FR 2) : 8×0,20 + 7×0,18 + 6×0,18 + 5×0,15 + 2×0,10 + 9×0,10 + 5×0,09 = 1,60 + 1,26 + 1,08 + 0,75 + 0,20 + 0,90 + 0,45 = 6,24
OKX après (Support FR 4) : 8×0,20 + 7×0,18 + 6×0,18 + 5×0,15 + 4×0,10 + 9×0,10 + 5×0,09 = 1,60 + 1,26 + 1,08 + 0,75 + 0,40 + 0,90 + 0,45 = 6,44
```

  - Après le changement :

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

- **Endroits mis à jour** (fichier : ligne, avant → après) :
  - `donnees-comparea.js : 105` : `score:6.24` → `score:6.44`.
  - `donnees-comparea.js : 117` : `note:6.24` → `note:6.44`.
  - `methodologie.html : 1399 → 1387` : cellule Support FR d'OKX.
    - La note passe de « 2 » à « 4 ».
    - L'infobulle passe de « 2/10 — Pas de support FR. » à « 4/10 — Service client en français annoncé par OKX (communiqué du 18/02/2025) ; canaux et délais non testés. »
    - Le texte est copié de ton message et vérifié octet par octet (tiret long U+2014, espace ordinaire avant « ; »).
    - La couleur de la cellule ne change pas : c'est celle des notes de 1 à 4.
  - `methodologie.html : 1402 → 1390` : score final 6.24 → 6.44.
  - `meilleure-plateforme-crypto-france-2026.html : 809` : tableau comparatif complet, « 6.24/10 » → « 6.44/10 ».
- **Rangs écrits en dur :**
  - `methodologie.html : 1678` : « Crypto.com en #7 » → « Crypto.com en #8 ». OKX n'est pas cité dans cette phrase.
  - `methodologie.html`, tableau des notes : il est trié par score décroissant, mais écrit en dur.
    - La ligne d'OKX était aux lignes 1393 à 1403 ; elle est maintenant aux lignes 1381 à 1391, au-dessus de Crypto.com.
    - Crypto.com était aux lignes 1381 à 1391 ; elle est maintenant aux lignes 1393 à 1403.
- **Rangs calculés,** qui se mettent à jour seuls :
  - Les fiches du classement placent OKX 7e et Crypto.com 8e (vérifié dans la page à 390 et 1280 px).
  - Le podium de l'accueil (les 3 premiers) ne change pas.
  - Comparer n'affiche pas de rang.
- **Rien d'autre à changer :**
  - Aucune note d'OKX n'est écrite sur l'accueil.
  - Le JSON-LD n'a ni note ni liste classée, sur aucune page.
  - Comparer n'écrit pas la note en dur : il la lit dans le fichier de données.
- **Pages à ne pas modifier :** elles ne contiennent ni la note ni le rang d'OKX ou de Crypto.com, donc il n'y a rien à lister. Je n'y ai pas touché.
  - binance-vs-coinbase.html : OKX est cité aux lignes 764, 776 et 869.
  - frais-crypto-guide-2026.html : Crypto.com est cité à la ligne 566.
- **Archive :** index-original.html (archive, à ne pas toucher) garde l'ancienne note d'OKX, 6.24, aux lignes 1770 et 1775. Je n'y ai pas touché.
- **Classement complet calculé après le changement,** avec la fonction `classement()` du fichier de données, exécutée avec Node :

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

- **Ordre du tableau de la méthodologie** (12 plateformes, par score) : Bitvavo 8.71, Bitpanda 8.41, Trade Republic 8.29, Coinhouse 7.85, Kraken 7.45, Coinbase 7.32, OKX 6.44, Crypto.com 6.36, SwissBorg 6.04, Bybit 5.94, Binance 5.88, KuCoin 4.32.

### B4. Liste seulement, sans rien modifier (ta partie 4)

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

### B5. Vérifications (ta partie 5)

**Diff du commit aab7f59** : seul le dossier refonte/ change, dans 3 fichiers. On y voit les deux valeurs, la note d'OKX, l'infobulle Support FR, la ligne d'OKX remontée au-dessus de Crypto.com et « #8 » pour Crypto.com. Rien d'autre.

```diff
diff --git a/refonte/donnees-comparea.js b/refonte/donnees-comparea.js
index 397953b..e6b32b2 100644
--- a/refonte/donnees-comparea.js
+++ b/refonte/donnees-comparea.js
@@ -105 +105 @@ var plateformes = [
-    score:6.24, tags:['pro'],
+    score:6.44, tags:['pro'],
@@ -117 +117 @@ var plateformes = [
-    table:{ spot:'0.35%', buy:'1.99%', withdraw:'≈\u00a01€', kyc:true, france:'à confirmer', supportFR:false, staking:true, futures:true, beginner:false, note:6.24 }
+    table:{ spot:'0.35%', buy:'1.99%', withdraw:'≈\u00a01€', kyc:true, france:true, supportFR:true, staking:true, futures:true, beginner:false, note:6.44 }
diff --git a/refonte/meilleure-plateforme-crypto-france-2026.html b/refonte/meilleure-plateforme-crypto-france-2026.html
index 068329a..a2a3084 100644
--- a/refonte/meilleure-plateforme-crypto-france-2026.html
+++ b/refonte/meilleure-plateforme-crypto-france-2026.html
@@ -809 +809 @@ html.nav-clavier #entete a.entete-cta:focus-visible { text-decoration: underline
-          <td><strong style="color:var(--gold)">6.24/10</strong></td>
+          <td><strong style="color:var(--gold)">6.44/10</strong></td>
diff --git a/refonte/methodologie.html b/refonte/methodologie.html
index 9bc39ba..9955320 100644
--- a/refonte/methodologie.html
+++ b/refonte/methodologie.html
@@ -1380,0 +1381,12 @@ html.nav-clavier #entete a.entete-cta:focus-visible { text-decoration: underline
+          <tr>
+            <td><svg class="logo-nom logo-okx" aria-hidden="true" focusable="false"><use href="#logo-okx"/></svg>OKX</td>
+            <td class="note-cell n-good" data-tip="8/10 — Agrément MiCA obtenu janvier 2025 (OKX Europe Limited, Malte, régulateur MFSA), passeporté dans 29 États de l'UE. Pas de PSAN France (l'entité OKX France a été radiée le 28/07/2025 pour arrêt d'activité, remplacée par le service depuis l'entité maltaise agréée). Note corrigée le 30/09/2026.">8</td>
+            <td class="note-cell n-mid"  data-tip="7/10 — Proof of reserves publié, pas de hack majeur récent, mais moins établi historiquement.">7</td>
+            <td class="note-cell n-mid" data-tip="6/10 — Spot seul dans l'UE : 0,20 % maker / 0,35 % taker (grille OKX Europe, vérifiée le 08/12/2026) ; le barème 0,08 % / 0,10 % est réservé au compte avec dérivés. Note recalculée le 08/12/2026 (10→6).">6</td>
+            <td class="note-cell n-mid"  data-tip="5/10 — Interface complexe orientée pro.">5</td>
+            <td class="note-cell n-low"  data-tip="4/10 — Service client en français annoncé par OKX (communiqué du 18/02/2025) ; canaux et délais non testés.">4</td>
+            <td class="note-cell n-good" data-tip="9/10 — 350+ cryptos, DeFi, futures, Web3 wallet intégré.">9</td>
+            <td class="note-cell n-mid"  data-tip="5/10 — SEPA limité EU, carte.">5</td>
+            <td class="score-final">6.44</td>
+          </tr>
+
@@ -1393,12 +1404,0 @@ html.nav-clavier #entete a.entete-cta:focus-visible { text-decoration: underline
-          <tr>
-            <td><svg class="logo-nom logo-okx" aria-hidden="true" focusable="false"><use href="#logo-okx"/></svg>OKX</td>
-            <td class="note-cell n-good" data-tip="8/10 — Agrément MiCA obtenu janvier 2025 (OKX Europe Limited, Malte, régulateur MFSA), passeporté dans 29 États de l'UE. Pas de PSAN France (l'entité OKX France a été radiée le 28/07/2025 pour arrêt d'activité, remplacée par le service depuis l'entité maltaise agréée). Note corrigée le 30/09/2026.">8</td>
-            <td class="note-cell n-mid"  data-tip="7/10 — Proof of reserves publié, pas de hack majeur récent, mais moins établi historiquement.">7</td>
-            <td class="note-cell n-mid" data-tip="6/10 — Spot seul dans l'UE : 0,20 % maker / 0,35 % taker (grille OKX Europe, vérifiée le 08/12/2026) ; le barème 0,08 % / 0,10 % est réservé au compte avec dérivés. Note recalculée le 08/12/2026 (10→6).">6</td>
-            <td class="note-cell n-mid"  data-tip="5/10 — Interface complexe orientée pro.">5</td>
-            <td class="note-cell n-low"  data-tip="2/10 — Pas de support FR.">2</td>
-            <td class="note-cell n-good" data-tip="9/10 — 350+ cryptos, DeFi, futures, Web3 wallet intégré.">9</td>
-            <td class="note-cell n-mid"  data-tip="5/10 — SEPA limité EU, carte.">5</td>
-            <td class="score-final">6.24</td>
-          </tr>
-
@@ -1678 +1678 @@ html.nav-clavier #entete a.entete-cta:focus-visible { text-decoration: underline
-    <p>Concrètement, le classement actuel place Bitvavo en #1, Bitpanda en #2, Trade Republic en #3, Kraken en #5 (rétrogradé depuis la 2ᵉ place), Coinbase en #6, Crypto.com en #7 et SwissBorg en #9 — des plateformes partenaires de parrainage, sauf Coinhouse (lien à venir). Si mon modèle économique influençait mes classements, ces écarts ne ressembleraient pas à ce qu'ils sont. Le 26/11/2026, mes propres mesures en argent réel ont d'ailleurs fait reculer Coinbase (de la 4ᵉ à la 6ᵉ place), Crypto.com et SwissBorg, trois plateformes partenaires.</p>
+    <p>Concrètement, le classement actuel place Bitvavo en #1, Bitpanda en #2, Trade Republic en #3, Kraken en #5 (rétrogradé depuis la 2ᵉ place), Coinbase en #6, Crypto.com en #8 et SwissBorg en #9 — des plateformes partenaires de parrainage, sauf Coinhouse (lien à venir). Si mon modèle économique influençait mes classements, ces écarts ne ressembleraient pas à ce qu'ils sont. Le 26/11/2026, mes propres mesures en argent réel ont d'ailleurs fait reculer Coinbase (de la 4ᵉ à la 6ᵉ place), Crypto.com et SwissBorg, trois plateformes partenaires.</p>
```

**Fichier de données, comparé champ par champ** (Node, avant / après) :

```
Valeurs du fichier de données qui changent (4) :
  DONNEES.plateformes[okx].score : 6.24 → 6.44
  DONNEES.plateformes[okx].table.france : "à confirmer" → true
  DONNEES.plateformes[okx].table.supportFR : false → true
  DONNEES.plateformes[okx].table.note : 6.24 → 6.44
```

**Comparer, les 45 paires avant / après**, ligne par ligne, texte et repères compris :

- 28 écarts, tous dans les 9 paires qui contiennent OKX.
- Dans ces paires, France et Support passent à « Oui » et la note passe de 6.24 à 6.44.
- Le repère « Meilleur » ne change de côté que dans la paire OKX / Crypto.com.
- Aucune paire sans OKX ne change.

```
coinbase/okx | Régulé France (MiCA) | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
coinbase/okx | Support en Français | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
coinbase/okx | NOTE COMPAREA | okx : 6.24/10 {h2h-val est-moins}  →  6.44/10 {h2h-val est-moins}
kraken/okx | Régulé France (MiCA) | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
kraken/okx | Support en Français | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
kraken/okx | NOTE COMPAREA | okx : 6.24/10 {h2h-val est-moins}  →  6.44/10 {h2h-val est-moins}
bitpanda/okx | Régulé France (MiCA) | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
bitpanda/okx | Support en Français | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
bitpanda/okx | NOTE COMPAREA | okx : 6.24/10 {h2h-val est-moins}  →  6.44/10 {h2h-val est-moins}
okx/crypto | Régulé France (MiCA) | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/crypto | Support en Français | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/crypto | NOTE COMPAREA | okx : 6.24/10 {h2h-val est-moins}  →  6.44/10 MEILLEUR {h2h-val est-mieux}
okx/crypto | NOTE COMPAREA | crypto : 6.36/10 MEILLEUR {h2h-val est-mieux}  →  6.36/10 {h2h-val est-moins}
okx/bitvavo | Régulé France (MiCA) | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/bitvavo | Support en Français | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/bitvavo | NOTE COMPAREA | okx : 6.24/10 {h2h-val est-moins}  →  6.44/10 {h2h-val est-moins}
okx/coinhouse | Régulé France (MiCA) | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/coinhouse | Support en Français | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/coinhouse | NOTE COMPAREA | okx : 6.24/10 {h2h-val est-moins}  →  6.44/10 {h2h-val est-moins}
okx/traderepublic | Régulé France (MiCA) | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/traderepublic | Support en Français | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/traderepublic | NOTE COMPAREA | okx : 6.24/10 {h2h-val est-moins}  →  6.44/10 {h2h-val est-moins}
okx/swissborg | Régulé France (MiCA) | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/swissborg | Support en Français | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/swissborg | NOTE COMPAREA | okx : 6.24/10 MEILLEUR {h2h-val est-mieux}  →  6.44/10 MEILLEUR {h2h-val est-mieux}
okx/binance | Régulé France (MiCA) | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/binance | Support en Français | okx : ✗ Non {h2h-val}  →  ✓ Oui {h2h-val}
okx/binance | NOTE COMPAREA | okx : 6.24/10 MEILLEUR {h2h-val est-mieux}  →  6.44/10 MEILLEUR {h2h-val est-mieux}
```

**Méthodologie :**

- Seuls changent la cellule Support FR d'OKX (note et infobulle), son score et l'ordre OKX / Crypto.com.
- Le tableau reste trié par score décroissant.
- L'infobulle est identique octet pour octet à ton texte.

**Texte affiché de toutes les pages** (16 pages, avant / après, lu 3 s après le chargement) :

- Seuls changent le classement (ordre OKX / Crypto.com, 6.44/10 dans le tableau) et la méthodologie (ligne d'OKX, « #8 »).
- L'accueil, Comparer (paire par défaut), le calculateur et toutes les autres pages sont identiques.
- Aucune erreur de console.

**Hauteur de la liste du classement :** identique avant et après (5383 px à 390, 3850 px à 1280). La place gardée reste juste.

**Captures** (dossier `rapports/captures-okx-26-12-2026/`, avant et après) :

- Comparer, paire OKX / Crypto.com, à 390 et 1280 px : lignes « Régulé France (MiCA) », « Support en Français » et « NOTE COMPAREA » ;
- fiches d'OKX et de Crypto.com à 390 et 1280 px ;
- infobulle Support FR d'OKX dans la méthodologie, à 1280 px.

**Aperçus** (dossier `rapports/`, à ouvrir d'un double-clic) :

- Tous ont les scripts du site intégrés, sans Google Analytics, et sont en noindex.
- Je les ai ouverts comme fichiers : aucune erreur, et la seule requête externe est la feuille de polices Google Fonts, comme sur le site.
- `apercu-meilleure-plateforme-crypto-france-2026-v4.html` : accroches, « Idéal pour » et OKX.
- `apercu-comparer-2-plateformes-crypto-v4.html` : ajoute `?a=okx&b=crypto` à l'adresse, ou choisis OKX et Crypto.com dans les listes.
- `apercu-methodologie-v2.html`.

**ZIP v3,** dans le même dossier que les v2 :

- `grande-commande-livrable-1-v3.zip` : 17 entrées. Changent depuis la v2 : donnees-comparea.js, la page de classement et la méthodologie.
- `livrable-2-fiches-courtes-26-12-2026-v3.zip` : 4 entrées, avec donnees-comparea.js, la page de classement et la méthodologie. J'y ai ajouté la méthodologie pour que la note d'OKX soit la même partout.
- Les fichiers communs aux deux ZIP sont identiques octet pour octet, et identiques au dépôt.
- Chaque ZIP contient un LISEZ-MOI avec les SHA-256.

## À décider (je n'ai rien fait sans ton accord)

1. **Bitvavo :** « % » en début de ligne à 428, 430 et 480 px dans son accroche. Je propose une espace insécable avant les 2 « % » de cette accroche, ou avant tous les « % » du fichier. C'est un changement de texte (règle 2).
2. **Kraken et OKX :** espace ordinaire avant « : » dans « Idéal pour », copiée de ton texte. Aucun « : » ne tombe en début de ligne aujourd'hui, mais une espace insécable l'empêcherait toujours.
3. **Fiches courtes sans JavaScript :** les écrire aussi dans le HTML, pour que leurs textes se lisent sans JavaScript et par les moteurs ?
4. **Textes laissés en A5 :**
   - titres « Bitpanda — Meilleur exchange européen » (sommaire et H2) ;
   - bandeaux partenaires Bitvavo et SwissBorg (ce dernier reprend l'ancienne accroche mot pour mot) ;
   - encadrés de la page avis Kraken ;
   - infobulles « DeFi » de la méthodologie.
5. **OKX, tableau comparatif statique du classement :** Support FR « ✗ » alors que le fichier dit maintenant oui (ligne 807).
6. **OKX :**
   - l'infobulle Régulation dit « Pas de PSAN France (…) » ;
   - la page frais d'achat affiche « Agréée* » avec « agrément MiCA à confirmer ».
7. **Méthodologie :** ajouter un encadré de correction pour la note d'OKX, comme celui du 28/09/2026 pour Binance ? Je ne l'ai pas ajouté.
8. **Comparer** écrit les notes avec un point (6.44/10), alors que le classement écrit 6,44 : faut-il harmoniser ?
9. **Décalages à l'arrivée directe sur une fiche :** polices de secours, point 7 du rapport 1.

## Téléversement

- Ne téléverse que les ZIP v3 : les v2 ont encore les anciens textes et l'ancienne note d'OKX.
- Dans le livrable 2, envoie les trois fichiers ensemble, le script d'abord.
- Le ?v=2026-12-26 n'est pas encore en ligne (le site sert 2026-12-22) : il ne change pas.
  - Si tu avais déjà mis la v2 en ligne, dis-le moi avant : il faudrait changer le ?v= de donnees-comparea.js, et il faut ton accord.
- Ne touche pas à binance-vs-coinbase.html ni à frais-crypto-guide-2026.html : elles ne sont pas dans les ZIP.
