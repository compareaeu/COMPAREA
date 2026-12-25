# Émojis retirés de toutes les pages du site (25/12/2026)

Branche `refonte-motion`, dossier `refonte/`.

- **11 pages modifiées.** Les 5 autres pages (accueil, refonte-test, calculateur, comparer 2 plateformes, frais d'achat) n'avaient aucun émoji : elles ne changent pas.
- **350 émojis traités** : 249 retirés, 90 remplacés par leur version texte (41 coches, 49 étoiles), 11 flèches gardées mais forcées en version texte.
- **Aucun émoji** dans les titres d'onglet, les descriptions Google, les données structurées, les fichiers JavaScript partagés ni le plan du site. Rien n'y change.
- **Captures avant/après** : `rapports/captures-emojis/` (10 captures).

## Ce qui change à l'écran

| Usage | Nombre | Traitement |
|---|---|---|
| Pastilles d'icône et icônes seules : encadrés, cartes, en-têtes de rubrique, vignettes du blog, loupes du glossaire | 80 | L'élément part entier. Le texte prend sa place, sans case vide. Sur le blog, les vignettes (bloc de 100 px de haut) des 6 cartes sont retirées, y compris celle de la 3e carte (₿, qui n'est pas un émoji) : sinon, une seule carte en aurait gardé une. Dans le glossaire, la marge gauche du champ de recherche passe de 48 à 20 px, puisque la loupe n'y est plus. |
| Émojis collés au texte (titres, boutons de filtre, badges, lignes d'infos, sommaire Kraken) | 138 | L'émoji part avec son espace. Le texte reste identique. |
| Glossaire : icônes des 33 termes (dans le script de la page) | 31 | Les tuiles d'icône sont retirées des 33 cartes, y compris celles de ₿ et ⬡, qui ne sont pas des émojis, pour que toutes les cartes restent pareilles. |
| Notes en étoiles émoji (Binance vs Coinbase, avis Kraken) | 49 étoiles, 12 notes | Étoiles texte ★, en or (#ffc947, la couleur or du design system), comme la note « ★★★½ » déjà présente sur la page Kraken. Même nombre d'étoiles. |
| Coches émoji épaisses (U+2714) | 41 | Coche texte ✓, même sens. |
| Flèches des liens « grille officielle ↗ » (Méthodologie) | 11 | Gardées, mais forcées en version texte, parce que certains téléphones les dessinaient en émoji. |
| **Total** | **350** | |

**Détail par page**

| Page | Retirés | Remplacés | Flèches en version texte |
|---|---|---|---|
| a-propos | 6 | 0 | 0 |
| binance-vs-coinbase | 24 | 10 ✓ et 25 ★ | 0 |
| blog | 34 | 0 | 0 |
| comment-acheter-bitcoin-france | 16 | 11 ✓ | 0 |
| fiscalite-crypto-france-2026 | 16 | 2 ✓ | 0 |
| frais-crypto-guide-2026 | 22 | 3 ✓ | 0 |
| glossaire | 40 | 0 | 0 |
| kraken-avis-2026 | 54 | 24 ★ | 0 |
| meilleure-plateforme-crypto-france-2026 | 18 | 15 ✓ | 0 |
| mentions-legales | 9 | 0 | 0 |
| methodologie | 10 | 0 | 11 |
| **Total** | **249** | **90** | **11** |

**Bon à savoir** : dans le tableau comparatif de la page Kraken, sur ordinateur, les étoiles texte sont plus étroites que les étoiles émoji. Les colonnes se répartissent donc un peu autrement : « 0,15% / 0,25% » (Bitvavo) passe sur 2 lignes, comme « 0,40% / 0,80% » (Kraken) l'était déjà (capture 5).

Le CSS devenu inutile est retiré : uniquement les règles des pastilles disparues (`.alert-icon`, `.infobox-icon`, `.criteria-icon`, `.fee-card-icon`, `.fiscal-icon`, `.value-icon`, `.section-icon`, `.ic-icon`, `.box-icon`, `.card-thumb`, `.search-icon`, `.term-icon`). Une seule règle est ajoutée, `.etoiles`, pour la couleur or des étoiles (sur les 2 pages qui ont des étoiles).

## Ce qui ne change pas (règle 2)

- **Liens** : identiques sur les 11 pages (mêmes adresses, même ordre).
- **Chiffres** : identiques (tous les nombres du texte visible, dans l'ordre).
- **Texte** : identique mot pour mot, une fois les émojis retirés.
- **Scripts** : identiques, sauf celui du glossaire, qui perd seulement les 33 lignes d'icône et la ligne qui affichait la tuile.
- **©** : le « © 2026 COMPAREA » du pied de page est gardé (ce n'est pas un émoji). Seule l'icône © en pastille de la rubrique « 3. Propriété intellectuelle » des mentions légales est partie, avec les 6 autres pastilles de la page.

## Une correction en plus, pour éviter des décalages au chargement

Sans les émojis, le texte de certains encadrés se répartit autrement sur les lignes. Sur 3 pages, le texte bougeait donc davantage au moment où la police Outfit arrive sur une connexion lente : au téléphone, la page de classement passait de 0,045 à 0,105.

- **Cause** : sur ces 3 pages (classement, Binance vs Coinbase, Kraken), le texte attendait Outfit avec la police système brute. Le reste du site, lui, utilise déjà une police de secours réglée aux dimensions d'Outfit (« Outfit Fallback », déjà définie sur chaque page).
- **Correction** : j'ai ajouté cette police de secours au texte de ces 3 pages, avec 1 ligne de CSS par page (`font-family: 'Outfit', 'Outfit Fallback', sans-serif`). Aucune couleur ni police nouvelle (règle 3).
- **Rendu final** : une fois Outfit chargée, les pages s'affichent comme avant. L'écart maximal est de 0,3 px, seulement sur la flèche → et les étoiles ★, qu'Outfit ne contient pas. La hauteur des pages est identique.

**Décalages au chargement** (connexion lente « Slow 4G », cache vidé, processeur ralenti ×4 au téléphone ; le seuil de Google est 0,1) :

| Page | Téléphone (390 px), avant → après | Ordinateur (1440 px), avant → après |
|---|---|---|
| a-propos | 0,068 → 0,068 | 0,014 → 0,014 |
| binance-vs-coinbase | 0,042 → 0,041 | 0,004 → 0,004 |
| blog | 0,003 → 0,003 | 0,002 → 0,002 |
| comment-acheter-bitcoin-france | 0,000 → 0,005 | 0,001 → 0,001 |
| fiscalite-crypto-france-2026 | 0,001 → 0,001 | 0,001 → 0,001 |
| frais-crypto-guide-2026 | 0,023 → 0,023 | 0,000 → 0,000 |
| glossaire | 0,078 → 0,057 | 0,016 → 0,016 |
| kraken-avis-2026 | 0,004 → 0,004 | 0,013 → 0,013 |
| meilleure-plateforme-crypto-france-2026 | 0,045 → 0,029 | 0,008 → 0,001 |
| mentions-legales | 0,013 → 0,003 | 0,001 → 0,001 |
| methodologie | 0,045 → 0,045 | 0,003 → 0,003 |

**Le seul écart qui reste** se trouve sur la page d'achat au téléphone (0,000 → 0,005). La ligne d'infos (« Mis à jour : Décembre 2026 / 8 min de lecture / Spécial France ») y est en Montserrat. Sans les émojis, ses 3 éléments tiennent tout juste sur 2 lignes avec la police de secours, et le 2e passe à la ligne quand Montserrat arrive. Rien de cliquable ne bouge. Je n'y ai pas touché, parce que la correction passe par la police (voir plus bas).

## Relevé sans y toucher (déjà présent avant)

- **Glossaire** : le champ de recherche est en 15,2 px (`0.95rem`). Sur iPhone, la page zoome quand on touche le champ. Le correctif tient en 1 ligne : 16 px (`1rem`).
- **Blog, page d'achat et guide des frais** : le texte courant est en Montserrat (chargée depuis Google Fonts), pas en Outfit comme le prévoit le design system. Passer ces 3 pages en Outfit supprimerait aussi le petit décalage de la ligne d'infos de la page d'achat.
- **Page d'achat** : au téléphone, une ligne commence par « ? » (« …plusieurs plateformes ? Consulte… »), parce qu'il manque une espace insécable avant le point d'interrogation (capture 6).

## Contrôles

| Contrôle | Résultat |
|---|---|
| Fichiers, avant/après, 11 pages : plus aucun émoji (caractère ou code HTML), liens, chiffres, texte mot pour mot, scripts, © | 112 réussis, 0 échec |
| Navigateur, 16 pages à 1440, 390 et 320 px, avant/après : erreurs JavaScript, défilement horizontal, pastilles restantes, CSS retiré ou ajouté | 165 réussis, 0 échec. Aucune erreur nouvelle, aucun défilement horizontal, plus aucune pastille. Côté CSS, seuls changent les règles des pastilles, `.etoiles`, la marge du champ du glossaire et la police de secours. |
| Glossaire | 33 cartes avant et après, à toutes les largeurs. La recherche « bitcoin » donne 8 termes et une carte s'ouvre au toucher. |
| Rendu final des 3 pages qui reçoivent la police de secours | Écart maximal de 0,3 px (→ et ★), hauteur identique |
| Décalages au chargement | Voir le tableau ci-dessus |

**À confirmer sur un vrai iPhone et un vrai Android** : les étoiles ★ et les coches ✓ sont dessinées par la police du téléphone, comme la note « ★★★½ » déjà présente sur la page Kraken.

## Skills utilisés (règles 1 et 5)

- **fix-layout-shift** : décalages mesurés avant et après en connexion lente, à 390 et 1440 px, sur les 11 pages. J'ai trouvé la cause (police de secours non réglée sur 3 pages), je l'ai corrigée à la source et j'ai expliqué l'écart restant.
- **break-ui** : aucune case vide après le retrait, 320 px vérifié, et les cartes de longueurs différentes du blog et du glossaire contrôlées sur les captures.
- **emil-design-eng** : la pastille part entière plutôt que de laisser un cadre vide, et la hiérarchie (titres, badges, étiquettes) reste intacte.
- **mobile-native** : vérifications à 390 et 320 px au toucher. Le zoom iOS du champ du glossaire est relevé.
- **ui-ux-pro-max** : sa base ne renvoie rien sur ce sujet (3 recherches, 0 résultat). La règle appliquée vient de sa référence : « no-emoji-icons : utiliser des icônes SVG, pas des émojis » (priorité haute). Je n'ai pas mis d'icônes SVG à la place, parce que tu as demandé de retirer les émojis, pas de les remplacer.
- **Impeccable, prototype, learn-taste** : pas utilisés.

## À téléverser sur IONOS

Les 11 pages modifiées de `refonte/` :

`a-propos.html`, `binance-vs-coinbase.html`, `blog.html`, `comment-acheter-bitcoin-france.html`, `fiscalite-crypto-france-2026.html`, `frais-crypto-guide-2026.html`, `glossaire.html`, `kraken-avis-2026.html`, `meilleure-plateforme-crypto-france-2026.html`, `mentions-legales.html`, `methodologie.html`.

Aucun autre fichier n'a changé : ni le fichier de données, ni les infobulles, ni le plan du site. Si ce n'est pas déjà fait, `refonte/index.html` reste à téléverser (lot précédent).

## Proposition des fiches (toujours en attente de ton accord)

La proposition « rubriques et sommaire » avait été faite sur la page de classement avec ses émojis. Je l'ai recalée sur la page sans émojis :

- le correctif s'applique à la page actuelle et redonne exactement la copie de travail ;
- 142 contrôles réussis, 0 échec ;
- l'aperçu `rapports/apercu-classement-fiches-v1.html` a été refait.

La vraie page ne contient toujours pas la proposition.
