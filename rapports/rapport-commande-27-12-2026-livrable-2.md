# Commande du 27/12/2026 : livrable 2 (partie 8, fiche depuis la ronde)

Branche `refonte-motion`. Rien n'a été mis en ligne, rien n'a été installé.
Skills utilisés : fix-layout-shift, break-ui, emil-design-eng, mobile-native, ui-ux-pro-max. Impeccable : non.

## Aujourd'hui, en ligne

- Ordinateur : au survol, le logo grossit (« Voir la fiche → ») ; au clic, on part sur la page du classement.
- Téléphone : 1er toucher, le logo grossit ; 2e toucher, on part sur la page du classement.
- Avec ce livrable : un seul clic ou toucher ouvre la fiche sur l'accueil.

## Fait

- Les 10 logos sont de vrais liens avec « Voir la fiche de [Nom] ». La ronde se met en pause au survol, au focus et fiche ouverte.
- La fiche lit le fichier de données : 10 fiches contrôlées, 0 écart.
- Fenêtre centrée sur ordinateur, panneau du bas au téléphone. Flèches, balayage, croix, Échap, toucher à côté. La page derrière ne bouge pas.
- Binance n'est pas dans la ronde : pas de fiche pour elle.

## Corrigé pendant les tests

1. Après les flèches, le clavier pouvait sortir de la fiche.
2. Le 1er clic après une fermeture était perdu.
3. Au téléphone, un toucher sur un logo voisin pouvait être perdu après une fermeture.
4. Une fiche rouverte s'affichait au milieu au lieu du haut.
5. Mots avec infobulle trop petits à toucher : au moins 44 × 44 px maintenant.
6. Bybit à 320 px : « (hors écart de prix) » dépassait de la marge.

## Contrôles

- Clavier : Tab jusqu'au logo, Entrée ouvre, Tab reste dans la fiche, Échap ferme (la bulle d'abord), le focus revient au logo.
- Sans JavaScript : les 10 logos mènent à leur ancre. Ctrl ou Cmd + clic : nouvel onglet.
- Ouverture 180 à 200 ms, fermeture 140 à 160 ms. Instantanées avec « réduire les animations ».
- 1440, 820, 390 et 320 px : aucun débordement, contraste d'au moins 4,5:1, aucune erreur de console.
- Pas testé sur un vrai téléphone.

## Contradictions entre la fiche et ses avantages ou inconvénients (8d)

1. Bitpanda : la fiche dit « Achat par carte : 0,99 % » ; l'inconvénient et la méthodologie disent que 0,99 % est l'achat simple de Bitcoin (1,49 % pour les autres cryptos), pas un tarif carte.
2. SwissBorg : « Achat par carte : 2,25 % » sans le minimum de 5 €.
3. Kraken : « Achat par carte : 6,68 % » sans dire que c'est une simulation (l'inconvénient le dit).

Les 7 autres fiches : aucune. Forme : la fiche écrit « 0.25% » (format du fichier de données), les textes « 0,25 % ».

## À décider

1. Bitpanda : préciser « achat simple de Bitcoin » à côté de 0,99 % ?
2. SwissBorg : ajouter « (minimum 5 €) » ?
3. Kraken : ajouter « (simulation) » ?
4. Afficher les chiffres de la fiche avec une virgule ?
5. La fiche Kraken renvoie vers ton avis, qui dit encore « Jamais hackée » : je le corrige ? (livrable 1, points 6 à 8)

## Fichiers

- Captures : `rapports/captures-commande-27-12/fiche-*.jpg` (Bitvavo, Kraken, Trade Republic, Bybit à 1440, 820, 390 et 320 px ; haut et bas de la fiche).
- Aperçu : `rapports/apercu-accueil-fiche-v19.html`.
- Le ZIP version 8 contient tout (livrables 1 et 2) et remplace les précédents. Le `?v=` des scripts ne change pas.
