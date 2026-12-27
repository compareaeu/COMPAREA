# Espaces insécables avant % et € : rapport du 27/12/2026

Branche `refonte-motion`. Rien n'a été mis en ligne par moi.

## Ce qui a changé

- Un seul fichier : `refonte/donnees-comparea.js`, 14 lignes.
- 33 espaces ordinaires placées entre un chiffre et « % » ou « € » sont devenues des espaces insécables.
- Aucun chiffre, mot ni lien ne change. Vérifié : en remplaçant les espaces insécables par des espaces ordinaires, le fichier est identique à celui d'avant.
- Les textes écrits en dur dans les pages (méthodologie, avis, etc.) ne sont pas touchés : ta demande portait sur le fichier de données.

## Contrôle

« % » ou « € » en début de ligne dans les avantages et inconvénients, de 280 à 1440 px tous les 4 px :

| Où | Avant | Après |
|---|---|---|
| Classement (détails fermés et ouverts) | des cas trouvés | aucun |
| Fiches de l'accueil (9 plateformes) | des cas trouvés | aucun |

## Ce que le site sert aujourd'hui (lecture seule)

| Fichier | En ligne |
|---|---|
| infobulles.js et 8 pages (comparer, calculateur, frais d'achat, classement, avis Kraken, comment acheter, méthodologie, glossaire) | identiques au dépôt |
| donnees-comparea.js | version d'hier, sans les espaces insécables |
| index.html | ancien accueil, sans la fiche depuis la ronde |
| a-propos.html, blog.html, fiscalite-crypto-france-2026.html, mentions-legales.html | anciennes versions (elles ont encore les émojis, par exemple) |

Mes LISEZ-MOI précédents disaient que, sur ces 4 pages, seul le numéro `?v=` changeait. C'était vrai par rapport au premier ZIP du livrable 1, pas par rapport au site en ligne.

## Le numéro ?v=

`?v=2026-12-26` est maintenant en ligne. Je ne l'ai pas changé (il faudrait ton accord) et je ne le conseille pas : le changement ne touche que la coupure des lignes.

## Fichiers

- `a-televerser-27-12-2026.zip` : les 6 fichiers qui manquent au site, avec leur ordre dans LISEZ-MOI.txt.
- Aperçus : `rapports/apercu-accueil-podium-v17.html`, `rapports/apercu-meilleure-plateforme-crypto-france-2026-v6.html`.
