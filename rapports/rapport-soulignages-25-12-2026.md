# Plus aucun soulignement au clic, et 3 corrections (25/12/2026)

Branche `refonte-motion`, dossier `refonte/`.

- **16 pages modifiées**, uniquement du CSS et des espaces. Aucun chiffre, aucun lien, aucun mot, aucun script ne change (règle 2). Aucune couleur ni police nouvelle (règle 3).
- **Plus aucun soulignement n'apparaît quand on clique, touche ou survole** un lien ou un bouton. Test sur 1 766 liens et boutons des 16 pages, sur ordinateur et au téléphone : avant, un trait apparaissait dans 317 cas ; après, dans aucun.
- **Les 3 corrections** :
  - texte du blog, de la page d'achat et du guide des frais en Outfit ;
  - champ de recherche du glossaire en 16 px ;
  - espace insécable avant « ? » (87, sur 12 pages).
- **Captures avant/après** : `rapports/captures-soulignages/` (9 captures).

## 1. Les soulignements au clic

| Où | Avant | Après |
|---|---|---|
| Menus déroulants de l'en-tête (16 pages) | Liens toujours soulignés d'un trait turquoise fin, encore visible au clic (capture 1) | Plus de trait. Sous la souris, le lien passe toujours en turquoise. |
| Liens du texte et du pied de page : à propos, méthodologie, Binance vs Coinbase, fiscalité, classement, mentions légales | Soulignés au survol (capture 2). Au téléphone, le trait restait affiché après le toucher. | Plus de trait |
| Accueil et refonte-test : liens de la FAQ, du podium (« Voir le classement complet → ») et du parcours | Soulignés sous la souris | Plus de trait |
| Calculateur et frais d'achat : liens croisés et renvois vers le guide | Trait plus épais sous la souris | Trait inchangé (voir la partie 2) |
| Classement : bouton « Tout voir (2 autres) » des fiches | Souligné sous la souris (capture 4) | Plus de trait |
| Effet au toucher (accueil, refonte-test, calculateur, comparer 2 plateformes, frais d'achat) | Le lien touché grossit (x1,06), passe en turquoise et se souligne (capture 3) | Il grossit et passe en turquoise, sans trait |

## 2. Ce qui garde un trait, et pourquoi

- **Repère clavier**. Quand on navigue avec la touche Tab, l'élément de l'en-tête qui a le focus est souligné (2 px, turquoise).
  - Ce repère n'apparaît jamais au clic ni au toucher : il disparaît dès qu'on clique.
  - Je l'ai gardé parce que c'est le seul repère de focus de l'en-tête. Sans lui, un visiteur au clavier ne voit plus où il se trouve.
  - Les liens des menus déroulants l'ont désormais aussi, puisqu'ils ont perdu leur trait.
- **Liens soulignés en permanence au milieu du texte**. Ce sont les liens croisés et les renvois du calculateur et de la page d'achat, les noms de plateformes du tableau de la méthodologie, et les liens du texte sans style particulier (que le navigateur souligne par défaut).
  - Ils sont soulignés avant le clic, et le clic ne fait rien apparaître de plus.
  - Sans ce trait, seule la couleur les distinguerait du texte. Or l'écart de luminosité entre ce turquoise et le gris du texte n'est que de 1,2 pour 1, loin des 3 pour 1 demandés par les règles d'accessibilité (WCAG).
  - Si tu veux les retirer aussi, dis-le-moi : il faudra alors un autre repère.

## 3. Les 3 corrections

**Texte en Outfit (blog, page d'achat, guide des frais)**

- Avant :
  - le texte et les titres étaient en Montserrat ;
  - les boutons de filtre et le bouton de la newsletter du blog étaient en Arial, la police par défaut des boutons.
- Après : tout est en Outfit, avec la police de secours réglée aux dimensions d'Outfit (« Outfit Fallback », déjà définie sur chaque page), comme sur le reste du site.

Part du texte réellement affiché en Outfit :

| Page | Avant | Après |
|---|---|---|
| Blog | 7 % | 97 % |
| Page d'achat | 5 % | 99,7 % |
| Guide des frais | 2 % | 99,7 % |

Le reste correspond à des symboles qu'Outfit ne contient pas (→ ⇒ ✓ ✗ ≠). Ils sont dessinés par une police du système, comme sur les autres pages.

Bon à savoir :
- Les titres de ces 3 pages étaient en Montserrat très gras. Outfit n'y est chargée que jusqu'à la graisse 700, comme sur les autres pages (sauf l'avis Kraken, chargé jusqu'à 800). Les titres sont donc un peu moins massifs, comme sur le reste du site (captures 5, 6 et 8).
- Outfit est un peu plus étroite : certains paragraphes prennent une ligne de moins.

**Champ de recherche du glossaire en 16 px**

- Il passe de 15,2 à 16 px : l'iPhone ne zoome plus la page quand on touche le champ.
- J'ai ajouté une retouche. Au téléphone, le texte d'exemple « Rechercher un terme... ex: Bitcoin, staking, DCA » est trop long pour le champ, avant comme après.
  - Avant, il était coupé net au milieu d'un mot.
  - Maintenant, il finit par « … » (une propriété CSS, `text-overflow: ellipsis`).
  - Le texte lui-même ne change pas (capture 9).
- La recherche marche toujours : « bitcoin » donne 8 termes, et une carte s'ouvre au toucher.

**Espace insécable avant « ? »**

- Ta question ne nommait pas de page : je l'ai donc fait sur les 16 pages.
- Résultat : 87 espaces insécables, sur 12 pages. Les 4 autres n'en avaient pas besoin.
- Le « ? » ne peut plus se retrouver seul en début de ligne. Par exemple, au téléphone sur la page d'achat, la ligne « ? Consulte mon comparatif… » a disparu (capture 7).
- Test sur les 16 pages, à 11 largeurs de 320 à 1920 px : plus aucune ligne ne commence par « ? ».
- Le texte reste identique mot pour mot : seule la nature de certaines espaces change.
- Les titres d'onglet ne sont pas touchés. Un titre d'onglet ne passe jamais à la ligne, et c'est aussi le titre affiché par Google.

| Page | Espaces insécables ajoutées |
|---|---|
| kraken-avis-2026 | 21 |
| comment-acheter-bitcoin-france | 18 |
| binance-vs-coinbase | 10 |
| fiscalite-crypto-france-2026 | 10 |
| frais-crypto-guide-2026 | 8 |
| meilleure-plateforme-crypto-france-2026 | 5 |
| methodologie | 4 |
| a-propos, blog | 3 chacune |
| index, refonte-test | 2 chacune |
| glossaire | 1 |
| calculateur, comparer 2 plateformes, frais d'achat, mentions légales | 0 |
| **Total** | **87** |

## 4. Décalages au chargement

Conditions de mesure : connexion lente « Slow 4G », cache vidé, processeur ralenti 4 fois au téléphone. Le seuil de Google est de 0,1.

| Page | Téléphone (390 px), avant → après | Ordinateur (1440 px), avant → après |
|---|---|---|
| blog | 0,003 → 0,001 | 0,002 → 0,001 |
| comment-acheter-bitcoin-france | 0,005 → 0,000 | 0,001 → **0,005** |
| frais-crypto-guide-2026 | 0,023 → 0,000 | 0,000 → 0,000 |
| glossaire | 0,057 → 0,056 | 0,016 → 0,016 |

Au téléphone, le texte des 3 pages passées en Outfit ne saute plus : la police de secours réglée le garde à sa place pendant qu'Outfit arrive.

**Le seul écart en hausse : la page d'achat sur ordinateur, de 0,001 à 0,005.** C'est 20 fois moins que le seuil de Google.
- Le paragraphe d'introduction tient sur 2 lignes avec la police de secours et sur 3 lignes avec Outfit. La 3e ligne ne contient que « 2026. ».
- Quand Outfit arrive, ce qui se trouve dessous descend donc d'une ligne, une seule fois.
- En moyenne, la police de secours a la bonne largeur (100,0 % de celle d'Outfit sur cette page), mais ce paragraphe tombe pile à la limite.
- Je n'ai pas réservé de hauteur : ce serait fragile dès que le texte change. Retirer la balise Montserrat n'y change rien (testé).

**Les autres pages**
- Au téléphone : mêmes valeurs avant et après.
- Sur ordinateur, les pages remplies par script (accueil, refonte-test, calculateur, comparer 2 plateformes, frais d'achat) varient d'une mesure à l'autre, dans les deux sens. Exemples sur 3 mesures répétées :

| Page | Avant | Après |
|---|---|---|
| Calculateur | 0,058 | de 0,053 à 0,067 |
| Frais d'achat | de 0,064 à 0,083 | de 0,052 à 0,065 |
| Accueil | de 0,008 à 0,009 | de 0,001 à 0,008 |

Sur ces pages, le lot ne change que des soulignements, qui ne déplacent rien, plus 2 espaces insécables sur l'accueil et refonte-test. Je n'attribue donc pas ces écarts au lot.

**Comparer 2 plateformes : 0,27 au téléphone.** Le problème existait déjà et n'a pas changé. Vers 2,5 secondes, le pied de page visible est repoussé quand l'outil se remplit par script, faute de place réservée. C'est au-dessus du seuil de Google (voir la partie 6, point 5).

## 5. Contrôles

| Contrôle | Résultat |
|---|---|
| Fichiers avant/après, 16 pages : liens, chiffres, texte mot pour mot, scripts, titres d'onglet, plus de Montserrat dans le CSS, plus aucun « ? » précédé d'une espace sécable | 112 réussis, 0 échec |
| Survol, clic et toucher simulés sur chaque lien et bouton (16 pages, 1440 et 390 px) | 1 766 éléments testés : un trait apparaissait dans 317 cas avant, dans 0 après |
| Navigateur, 16 pages à 1440, 390 et 320 px : erreurs JavaScript, défilement horizontal, menus de l'en-tête ouverts, différences de CSS | 192 réussis, 0 échec. Aucune erreur nouvelle, aucun défilement horizontal, menus de même hauteur. Côté CSS, seules les règles prévues changent. |
| Débuts de ligne, 16 pages, 11 largeurs (320 à 1920 px) | Aucune ligne ne commence par « ? » |
| Glossaire | 33 termes. « bitcoin » donne 8 termes, et une carte s'ouvre au toucher. |
| Décalages au chargement | Voir la partie 4 |

**À confirmer sur un vrai iPhone** : l'absence de zoom dans le champ du glossaire. Le navigateur de test ne reproduit pas ce zoom ; je l'ai vérifié par la taille du texte (16 px).

## 6. Relevé, sans y toucher

1. **Liens qui ne réagissent plus au survol.** Pour 80 liens et boutons, le soulignement était la seule réaction au survol. Il s'agit :
   - des liens du texte et du pied de page de 6 pages ;
   - des boutons « S'inscrire sur… » ;
   - des liens de la FAQ et du podium de l'accueil ;
   - du bouton « Tout voir » du classement.

   Sous la souris, seul le curseur en forme de main les signale maintenant. Proposition : un léger changement de couleur au survol, réservé à la souris, sans effet au téléphone.
2. **Autres signes de ponctuation en début de ligne.** Sur les 16 pages et aux 11 largeurs, 21 lignes commencent par « : » (17), « ; » (2) ou « » » (2).
   - Une seule est nouvelle, à cause d'Outfit : sur la page d'achat, « …source / : notice du… », de 768 à 1920 px.
   - Correctif proposé, sur le même principe que pour « ? » : espace insécable avant « : », « ; », « ! » et « » », et après « « ».
3. **Champs e-mail encore sous 16 px au téléphone** : la newsletter du blog (13 px) et le formulaire « Recevoir le PDF » de la fiscalité (14 px). L'iPhone zoome quand on les touche.
4. **Balise Montserrat inutile.** Le blog, la page d'achat et le guide des frais chargent encore la feuille de style de Montserrat, alors qu'aucun texte ne l'utilise plus. Le navigateur ne télécharge plus la police elle-même. Retirer cette balise `<link>` revient à changer un lien (règle 2) : j'attends ton accord.
5. **Comparer 2 plateformes** : décalage de 0,27 au téléphone (voir la partie 4). Le correctif consiste à réserver la place de l'outil.
6. **Restes en Arial** : la flèche « ↑ » de retour en haut (5 pages), ainsi que le champ et le bouton « Recevoir le PDF » de la fiscalité.
7. **Règle inutile** : une règle de soulignement au clavier reste dans le CSS de 5 pages, pour un ancien menu (`#mainNav`) qui n'existe plus. Elle n'a aucun effet.

## Skills utilisés (règles 1 et 5)

- **fix-layout-shift** : décalages mesurés avant et après sur les 16 pages, en connexion lente, à 390 et 1440 px, avec des mesures répétées là où les valeurs variaient. J'ai expliqué l'écart de la page d'achat et relevé le 0,27 de Comparer 2 plateformes.
- **break-ui** : 320 px vérifié sur les 16 pages, menus ouverts, texte d'exemple trop long du glossaire (terminé par « … »), ponctuation testée à 11 largeurs.
- **emil-design-eng** : l'effet au toucher garde son zoom et sa couleur, donc le retour reste immédiat. Seul le trait part.
- **mobile-native** : les traits qui restaient affichés après un toucher sont supprimés, et le champ du glossaire passe en 16 px contre le zoom de l'iPhone.
- **ui-ux-pro-max** : ses règles « ne pas retirer les repères de focus », « champs en 16 px » et « retour visible au toucher » sont appliquées. Elles ne passent pas avant ta consigne : les soulignements au clic sont retirés comme tu l'as demandé.
- **Impeccable, prototype, learn-taste** : pas utilisés.

## À téléverser sur IONOS

Les 16 pages de `refonte/` :

`a-propos.html`, `binance-vs-coinbase.html`, `blog.html`, `calculateur-frais-crypto.html`, `comment-acheter-bitcoin-france.html`, `comparer-2-plateformes-crypto.html`, `fiscalite-crypto-france-2026.html`, `frais-achat-crypto.html`, `frais-crypto-guide-2026.html`, `glossaire.html`, `index.html`, `kraken-avis-2026.html`, `meilleure-plateforme-crypto-france-2026.html`, `mentions-legales.html`, `methodologie.html`, `refonte-test.html`.

Aucun autre fichier n'a changé : ni le fichier de données, ni les infobulles, ni le plan du site.

## Proposition des fiches (toujours en attente de ton accord)

Je l'ai recalée sur les pages corrigées :
- le correctif s'applique et redonne exactement la copie de travail ;
- 142 contrôles réussis, 0 échec ;
- une fois les fiches ouvertes, aucun trait n'apparaît au survol, au clic ou au toucher (332 éléments testés) ;
- l'aperçu `rapports/apercu-classement-fiches-v1.html` a été refait.

La vraie page ne contient toujours pas la proposition.
