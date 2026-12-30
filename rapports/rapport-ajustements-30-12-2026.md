# Ajustements du 30/12/2026

Base : ajustements du 28/12 (faits dans une autre session, branche `claude/confident-goldberg-vxizxg`), repris ici dans `refonte-motion`. Rien n'a été téléversé. Le site en ligne est exactement le v10 : les changements du 28/12 n'y sont pas, d'où l'infobulle « staking » absente.

## Fait
1. Accueil : « plateformes comparées » (le chiffre 10 ne change pas).
2. « Code de sécurité en plus du mot de passe » : critère Sécurité, FAQ, JSON-LD, avis Kraken (3 endroits, dont « 2FA obligatoire » devenu « Code de sécurité obligatoire en plus du mot de passe ») et méthodologie (« authentification forte »). Infobulle avec ton texte.
3. Menu du haut : plus aucune ancre sur 13 pages. Sur l'accueil, le logo mène à `index.html` au lieu de `#`.
4. Infobulle « staking » : texte exact, détection, « stakés » reconnu aussi. « stacking » n'apparaît nulle part.
5. `?v=2026-12-30` pour `infobulles.js` (seul fichier partagé modifié).

## « staking » : chaque endroit (54 mots, 27 avec bulle)

| Page | Endroit | Bulle | Pourquoi si non |
| --- | --- | --- | --- |
| Meilleure plateforme | « Voir le détail » : Bitvavo, Trade Republic, Bybit | oui (3) | |
| Meilleure plateforme | cases fermées | — | le mot n'y est pas |
| Accueil | fiches des plateformes | — | le mot n'y est pas (3 premiers avantages seulement) |
| Comparer 2 plateformes | tableau, ligne « Staking disponible » (11 plateformes essayées) | oui (1) | |
| Méthodologie | tableau des critères | oui (1) | |
| Méthodologie | barème des cryptos et services | oui (4) | |
| Méthodologie | petites bulles des notes, au survol | non (10) | une bulle dans une bulle ne s'ouvre pas |
| Avis Kraken | texte (application, staking, fiscalité, profils) | oui (9) | |
| Avis Kraken | 2 tableaux | oui (2) | |
| Avis Kraken | réponses de la FAQ (dont « stakés ») | oui (4) | |
| Avis Kraken | 2 titres | non | titre |
| Avis Kraken | question de la FAQ | non | titre qui ouvre la réponse |
| Avis Kraken | sommaire | non | lien |
| Avis Kraken | balises Google et partage | non (3) | texte non affiché |
| Fiscalité | texte et sources | oui (2) | |
| Fiscalité | titre de rubrique et titre de carte | non (2) | titre |
| Fiscalité | sommaire | non | lien |
| Glossaire | définition, carte ouverte | oui (1) | |
| Glossaire | nom du terme | non | titre |
| Glossaire | texte grisé de la recherche | non | un champ ne peut pas porter de bulle |
| Glossaire | balises Google et données JSON-LD | non (5) | texte non affiché |

Aucune occurrence : à propos, blog, calculateur, comment acheter, frais d'achat, guide des frais, mentions légales.

Chaque bulle a été touchée par script à 320, 390 et 1280 px : texte exact, bulle entière à l'écran, au premier plan.

Dans les cases or, argent et bronze, le mot est en gras navy (règle du podium), pas en turquoise.

## Liens avec ancre hors du menu (non changés)

| Page | Liens |
| --- | --- |
| Accueil | 10 plateformes de la ronde et « Voir la fiche complète » → page Meilleure, `#classement-…` |
| Accueil | « Vois le détail des notes » → `methodologie.html#notes-detaillees` |
| Accueil | « Voir les 5 étapes… » (2) → `comment-acheter…#etapes` |
| Accueil (pied) | `#faq`, `mentions-legales.html#donnees-personnelles` |
| Meilleure plateforme | `#criteres`, `#classement-7-criteres`, `#psan`, `#faq`, `methodologie.html#notes-detaillees` |
| Comment acheter | sommaire (8) |
| Fiscalité | sommaire (9) |
| Avis Kraken | sommaire (16), « /#avis » (fil d'Ariane), pied : page Meilleure `#classement-7-criteres` |
| Méthodologie | sommaire (11) |
| À propos | `methodologie.html#cout-mauvais-choix`, `#remuneration` |
| Calculateur, Comparer, Frais d'achat (pied) | `index.html#faq`, `mentions-legales.html#donnees-personnelles` |
| Frais d'achat | `methodologie.html#cout-mauvais-choix` |
| Guide des frais | sommaire (7), `methodologie.html#cout-mauvais-choix` |

Sans être un lien : les anciennes adresses de l'accueil (`/#classement`, `/#tutoriel`, `/#avis`) renvoient encore vers une page avec ancre.

## Pas fait / à décider
- Guide des frais : son menu garde les 2 ancres (page gelée pour la mesure Search Console).
- Méthodologie : si tu veux la définition près des 10 bulles de notes, je peux ajouter une phrase sous ce tableau.
- « plateformes comparées » est écrit sans majuscule, comme dans ta demande ; le libellé voisin dit « Critères notés ».
- `.htaccess` : toujours absent en ligne (`binance-vs-coinbase.html` répond 404). Il n'est pas dans ce ZIP.
- Pas testé sur un vrai téléphone.

## Contrôles
- Menu : 302 clics depuis une page déjà défilée (390 et 1280 px), arrivée en haut sans ancre. Seule exception : le menu du guide.
- 14 pages ouvertes à 320, 390 et 1280 px : aucune ne défile seule, aucun débordement, aucune erreur.
- Données identiques entre pages : 330 contrôles, 0 écart. Fiches de l'accueil : 0 écart.
- Liens internes : 423, 1 signalé comme avant (`/#avis`, qui renvoie bien vers le classement).
- Décalages au chargement : identiques à la version en ligne.

## Skills
fix-layout-shift, break-ui, mobile-native et ui-ux-pro-max : leurs consignes, chargées plus tôt dans la session, appliquées aux contrôles. emil-design-eng : sans objet (aucune animation). Impeccable : non.
