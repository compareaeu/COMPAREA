# Accroche de Bitvavo : espace insécable avant « % » (26/12/2026)

Branche `refonte-motion`, commit `79db35e`. C'est un changement de texte fait avec ton accord (règle 2). Rien n'a été mis en ligne.

## Ce qui change

- Fichier : `refonte/donnees-comparea.js`, ligne 134, accroche (tagline) de Bitvavo.
- Avant : « … frais de trading de 0,15 % à 0,25 % au palier d'entrée », avec une espace ordinaire avant chaque « % ».
- Après : le même texte, avec une espace insécable (U+00A0) avant chacun des deux « % ».
- Rien d'autre ne change : aucun autre texte, chiffre ou lien.

## Décision sur la lecture

Tu as refusé le mot « meilleur » en texte caché sur Comparer. Rien n'est ajouté.

## Vérifications

- **Où l'accroche s'affiche :** elle n'est affichée qu'à un seul endroit, la première ligne du détail replié de la fiche Bitvavo (page de classement).
- **Recherche de 280 à 1440 px, tous les 2 px :**
  - Avant : un « % » commençait une ligne à 424, 426, 428, 430, 432 et 434 px, puis de 478 à 488 px. C'était plus de largeurs que les 3 que je t'avais signalées, car l'infobulle MiCA faussait ma première mesure.
  - Après : aucun « % » en début de ligne, à aucune largeur.
- **Nombre de lignes de l'accroche :** il est identique avant et après à toutes les largeurs (3 lignes à 320 px, 2 à 390 et 430 px, 1 à partir de 820 px).
- **Hauteurs :** identiques avant et après.
  - Fiche Bitvavo fermée : 642, 549 et 409 px (à 320, 390 et 1280 px).
  - Liste du classement : 6213, 5383 et 3850 px (aux mêmes largeurs).
  - La place gardée pendant le chargement reste donc juste.
- **Comparaison octet par octet avec ton message :** l'accroche de Bitvavo diffère maintenant de 3 caractères, tous des espaces insécables (avant « ; » et avant les deux « % »). Le script compte toujours 15 textes identiques, 5 qui ne diffèrent que par la typographie, et aucune autre différence.
- **Erreurs de console :** aucune.
- **Capture :** `rapports/captures-bitvavo-26-12-2026/`, fiche Bitvavo ouverte à 430 px, avant et après.
- **Aperçu :** `rapports/apercu-meilleure-plateforme-crypto-france-2026-v5.html`. Il est en noindex, sans Google Analytics. Je l'ai vérifié : l'accroche contient bien les espaces insécables, et l'ordre du classement est inchangé.

## Diff

```diff
diff --git a/refonte/donnees-comparea.js b/refonte/donnees-comparea.js
index e6b32b2..297994c 100644
--- a/refonte/donnees-comparea.js
+++ b/refonte/donnees-comparea.js
@@ -134 +134 @@ var plateformes = [
-    id:'bitvavo', ancre:'classement-bitvavo', availableFR:true, name:'Bitvavo', letter:'BV', tagline:'Agréé MiCA par l\'AFM (Pays-Bas)\u00a0; frais de trading de 0,15 % à 0,25 % au palier d\'entrée',
+    id:'bitvavo', ancre:'classement-bitvavo', availableFR:true, name:'Bitvavo', letter:'BV', tagline:'Agréé MiCA par l\'AFM (Pays-Bas)\u00a0; frais de trading de 0,15\u00a0% à 0,25\u00a0% au palier d\'entrée',
```

## Téléversement

- Livrable 1 : `grande-commande-livrable-1-v5.zip`. Seul donnees-comparea.js change par rapport à la v4.
- Livrable 2 : `livrable-2-fiches-courtes-26-12-2026-v4.zip`. Seul donnees-comparea.js change par rapport à la v3.
- Les fichiers communs aux deux ZIP sont identiques octet pour octet.
- Le ?v= ne change pas.
