# FAQ : fond navy (26/12/2026)

Fichiers modifiés : `refonte/index.html` et `refonte/refonte-test.html` (copie noindex de l'accueil).

## La commande reçue

Seul le titre « FAQ : FOND NAVY » m'est parvenu. J'ai donc fait ce que dit le titre, et rien d'autre : la section FAQ de l'accueil passe du navy2 au navy. Si ta commande complète demandait autre chose (bordures, cartes, autres pages), renvoie-la.

## Ce qui change

- Avant, le fond de la FAQ était `#0f1d35` (navy2, classe `section-alt`). C'était la seule bande plus claire entre le hero et la newsletter.
- Maintenant, il est en `#0b1426` (navy), comme le hero, le podium, les 5 étapes et la newsletter.
- Une règle CSS ajoutée sous les règles de la FAQ, comme pour la newsletter le 25/12 : `#faq { background: var(--navy); }` (3 lignes avec le commentaire).
- Le HTML n'est pas touché : la section garde sa classe `section-alt`, mais la règle `#faq` passe devant.
- Aucun texte, aucun lien, aucune dimension ne change.
- Le pied de page reste en navy2 avec son trait en haut : c'est désormais la seule bande d'une autre couleur.

## Contrôles

| Contrôle | Résultat |
|---|---|
| Fond mesuré dans le navigateur, à 1440, 820, 390 et 320 px | `rgb(15, 29, 53)` → `rgb(11, 20, 38)` aux 4 largeurs |
| Mise en page | les 412 boîtes de la page (hors hero) ont exactement la même position et la même taille avant et après, aux 4 largeurs. Hauteur de la FAQ inchangée (807, 791, 1068, 1151 px). Un changement de couleur de fond ne peut provoquer aucun saut |
| Contrastes des textes de la FAQ | turquoise (#00e5c4) : 10,42 → 11,38:1 ; blanc : 16,83 → 18,38:1. Le fond est plus foncé, donc tous les textes gagnent en contraste |
| Infobulle « spread » (2e question), au toucher à 390 px | s'ouvre, reste entière dans l'écran (de 8 à 328 px). Elle a le même fond navy que la section mais se détache par son bord turquoise (contraste 11,38:1) |
| Erreurs JavaScript | aucune, aux 4 largeurs |
| Aperçu v14 | s'ouvre sans erreur, noindex, sans Google Analytics, FAQ en navy, 7 infobulles actives |

## Captures (`rapports/captures-faq-navy/`)

- `faq-1440-avant-apres.png`, `faq-820-avant-apres.png`, `faq-390-avant-apres.png`, `faq-320-avant-apres.png` : de la fin des 5 étapes jusqu'au début de la newsletter, avant à gauche, après à droite.
- `faq-390-infobulle-spread.png` : l'infobulle ouverte sur le nouveau fond.

## Aperçu

`rapports/apercu-accueil-podium-v14.html` : état actuel de la branche avec la FAQ en navy. Il reprend aussi les changements faits depuis le v13 (soulignements au clic, 7 corrections). À ne pas téléverser.

## À téléverser sur IONOS

`index.html`. `refonte-test.html` est la copie de test en noindex.

## Skills

- **fix-layout-shift** : vérification que rien ne bouge (412 boîtes comparées aux 4 largeurs).
- **emil-design-eng** : aucune animation ajoutée ; un seul fond pour toutes les sections de contenu, à plat comme le podium et la newsletter.
- **mobile-native** et **break-ui** : contrôle au toucher et à 320 px de l'infobulle sur le nouveau fond.
- **ui-ux-pro-max** : non relancé pour ce changement de couleur ; les contrastes ont été mesurés directement.
