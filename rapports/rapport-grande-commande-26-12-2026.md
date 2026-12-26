# Rapport : grande commande du 26/12/2026, livrable 1 (parties 1 à 5)

Branche `refonte-motion`, à partir du commit 1a575fd (FAQ fond navy). Rien n'a été téléversé ni envoyé à Brevo.
Listes complètes (chaque occurrence de « spot », chaque nom et son logo, chaque « ≈ » avec la suite de ses chiffres) : `rapports/annexe-grande-commande-26-12-2026.md`.
Le livrable 2 (partie 6 : fiches courtes et repliables du classement) n'est pas encore fait : voir la dernière section.

## En bref

- **Partie 1** : la définition de « Trading spot » est remplacée mot pour mot (22 mots), et 4 libellés sont balisés en plus des 15 qui l'étaient déjà. Le numéro `?v=` du composant change dans 14 pages.
- **Partie 2** : OKX passe en blanc dans les données. Dans l'en-tête du comparatif, chaque nom est en couleur de marque si elle atteint 4,5:1 sur le fond, sinon en blanc, en 18 px graisse 600.
- **Partie 3** : 62 logos posés devant des noms isolés, sur 6 pages. Aucun dans une phrase, un titre, un lien, le menu, la FAQ, une infobulle ou le podium.
- **Partie 4** : dans `refonte/`, 30 occurrences à remplacer (29 « ~ » et 1 « env. »), il en reste 0. Aucun chiffre n'a changé : les suites de chiffres sont identiques avant et après.
- **Partie 5** : le comparatif de la page Comparer est refait :
  - en-tête A/B collant avec logos ;
  - bouton Inverser et interrupteur « Voir seulement les différences » ;
  - repère « Meilleur » sur les lignes chiffrées ;
  - vraie table au clavier ; blocs au téléphone.

  Sur les 90 paires possibles, les valeurs sont identiques à celles de l'ancienne version.
- **Règle 2** : aucun mot, chiffre, note, lien ni href n'a changé, en dehors du marqueur « environ » (≈). Les `href` des 16 pages sont identiques ; seuls les `?v=` des scripts changent.

## Règles et skills

- **Règle 1** : j'ai appliqué les quatre skills demandés.
  - **emil-design-eng** :
    - bouton enfoncé à 0,97 ;
    - survols réservés à la souris (`hover: hover` et `pointer: fine`) ;
    - fondus courts en opacité (150 à 180 ms, courbe ease-out) ;
    - pastille de l'interrupteur qui glisse en 180 ms ;
    - aucune animation des logos.
  - **fix-layout-shift** :
    - mesures en 4G lente, cache coupé, à 320, 390, 820 et 1440 px, avant et après ;
    - place réservée pendant le chargement (barres grises, hauteurs fixes des lignes) ;
    - largeur fixe des deux boutons.
  - **break-ui** :
    - les 90 paires ;
    - noms longs (« Trade Republic », « Crypto.com ») à 320 px ;
    - valeurs manquantes (Binance, SwissBorg) ;
    - égalités ;
    - affichage sans JavaScript.
  - **mobile-native** :
    - cibles de 44 px et plus (menus de 48 px) ;
    - pas de flash au toucher ;
    - menus en 16 px (pas de zoom sur iPhone) ;
    - aucun défilement horizontal.
- **Règle 5** : j'ai utilisé ui-ux-pro-max pour la grille de contrôle (contraste 4,5:1, cibles 44 px, mouvement réduit, pas de défilement horizontal, couleur jamais seule porteuse du sens : ▲ ▼ et le mot « Meilleur » accompagnent les couleurs). Ses recommandations ne sont pas passées avant tes consignes.
- **Règle 3** : seulement les couleurs et polices du design system ; aucune couleur nouvelle, pas de vert.
- **Règle 4** : Impeccable n'a pas été lancé, prototype et learn-taste non plus.
- **Rien d'ajouté** : aucun skill, aucune dépendance, aucune image externe, aucun CDN, aucune bibliothèque, aucune police.

## Écarts entre ta description et le code réel

1. **« Trading spot »** : la plupart des libellés disent « Frais spot », pas « Trading spot ».
   - « Trading spot » en toutes lettres : seulement dans l'encadré des frais de l'avis Kraken et dans le comparatif de la page Comparer (« Frais Trading Spot »).
   - Ailleurs, j'ai balisé le seul mot « spot », comme tu l'avais prévu.
2. **Composant d'infobulles** : il est déjà chargé dans les 16 pages, donc aucune page à lister. Les deux pages exceptées gardent `infobulles.js?v=2026-12-22`, puisqu'elles ne doivent pas être modifiées.
3. **Page de classement** : elle avait déjà 15 occurrences de « spot » balisées (lot 4). Je n'y ai rien changé pour la partie 1.
4. **« env. » et « approx. »** :
   - « env. » n'existait qu'à un endroit : l'unité de la ligne « Retrait vers Banque » du comparatif (`'€ env.'`, dans le script).
   - Aucun « Env. », « Env » ni « approx. » dans `refonte/`.
5. **Chaînes de retrait des données** : les 6 chaînes `table.withdraw` de `donnees-comparea.js` (« ~1€ », etc.) ne sont lues par aucun script ; je les ai quand même passées en « ≈ ».
6. **Infobulles de la méthodologie** : les 4 « ~ » sont dans des attributs `data-tip`, affichés par le CSS. Ils ne peuvent pas recevoir de balise `<span>` : le « ≈ » y est en texte brut.
7. **Taille des logos dans les cartes** : les seuls titres de carte avec un nom sont les encadrés « Kraken Standard » et « Kraken Pro » de l'avis Kraken. Ce sont des étiquettes en capitales de 13 px, pas des fiches : leur logo fait 22 px, pas 28 à 32. Dis-moi si tu le veux plus grand.
8. **Bybit et KuCoin** : ils n'ont pas de symbole dans l'accueil, donc pas de logo (frais d'achat, méthodologie). Listés dans l'annexe.
9. **Logos déjà là** : ceux de la page des frais d'achat (12) et des lignes du classement (10) existaient déjà. Je n'y ai pas touché.
10. **Textes ajoutés** : « Meilleur » s'affiche en capitales (« MEILLEUR ») par le CSS, comme l'étiquette « Meilleur choix » du calculateur ; le texte reste « Meilleur ». Une annonce pour lecteurs d'écran, invisible, dit « Kraken VS Coinbase » quand la paire change ; elle n'utilise que les noms et le « VS » existants.

## Partie 1 : infobulle « Trading spot »

- **Définition** (`refonte/infobulles.js`, clé `spot` gardée) : « Trading spot : acheter ou vendre une crypto tout de suite, au prix du moment, une fois ton compte de la plateforme approvisionné. » (22 mots).
- **Libellés balisés par cette commande** :

| Page | Élément | Balisage |
|---|---|---|
| comment-acheter-bitcoin-france | en-tête de colonne « Frais spot » | le seul mot « spot » |
| frais-achat-crypto | en-tête de colonne « Frais spot » | le seul mot « spot » |
| kraken-avis-2026 | ligne « Trading spot » de l'encadré des frais | « Trading spot » |
| comparer-2-plateformes-crypto | libellé « Frais Trading Spot » du comparatif | « Trading Spot » |

- **Non balisé** : 57 occurrences, toutes listées avec leur raison dans l'annexe. Ce sont des phrases, des liens, des titres, des options de menu déroulant, la FAQ, les pages exceptées ou la carte masquée du hero.
  - Deux cas limites dans l'avis Kraken : les valeurs « 0,10% spot » et « 350+ spot » (un chiffre suivi du mot). Ce ne sont pas des libellés, je ne les ai pas balisées ; dis-moi si tu les veux.
- **`infobulles.js?v=2026-12-26`** dans 14 pages :
  - a-propos, blog, calculateur-frais-crypto, comment-acheter-bitcoin-france, comparer-2-plateformes-crypto, fiscalite-crypto-france-2026 ;
  - frais-achat-crypto, glossaire, index, kraken-avis-2026, meilleure-plateforme-crypto-france-2026 ;
  - mentions-legales, methodologie, refonte-test.
- **`donnees-comparea.js?v=2026-12-26`** dans 6 pages : calculateur, comparer, frais-achat, index, meilleure-plateforme, refonte-test.
- **Vérifié sur les 4 pages, avec la bulle toujours entière dans l'écran** :
  - survol, clic, Entrée et Échap à 1440 px ;
  - toucher à 390 et 320 px (à 320 px, la bulle va de 8 à 312 px).

  Le texte est exact, avec `role="button"`, `tabindex="0"` et `aria-describedby`. Captures : `rapports/captures-grande-commande/` et l'aperçu de chaque page.

## Partie 2 : noms lisibles

| Plateforme | Couleur d'origine | Contraste sur navy | Couleur appliquée | Contraste final |
|---|---|---|---|---|
| Trade Republic | #FFFFFF | 18,38 | #FFFFFF | 18,38 |
| Binance | #F0B90B | 10,20 | #F0B90B | 10,20 |
| Bitpanda | #00D4AA | 9,63 | #00D4AA | 9,63 |
| SwissBorg | #01C38D | 8,05 | #01C38D | 8,05 |
| Coinhouse | #FF6B35 | 6,48 | #FF6B35 | 6,48 |
| Crypto.com | #1199FA | 6,09 | #1199FA | 6,09 |
| OKX | #6C63FF | 4,26 | #FFFFFF (données modifiées) | 18,38 |
| Coinbase | #0052FF | 3,20 | #FFFFFF | 18,38 |
| Bitvavo | #1A53F0 | 3,10 | #FFFFFF | 18,38 |
| Kraken | #5741D9 | 2,77 | #FFFFFF | 18,38 |

- **OKX** : `color:'#FFFFFF', bg:'rgba(255,255,255,0.08)'` dans `donnees-comparea.js` (avant : '#6C63FF' et 'rgba(108,99,255,0.12)'). Les champs `color` et `bg` servent :
  - au nom de l'en-tête du comparatif ;
  - à la pastille-lettre du panneau de vérification des frais (calculateur, Comparer, frais d'achat) ;
  - à la carte masquée du hero de l'accueil (index, refonte-test).
- **En-tête du comparatif** : 18 px, graisse 600 (16 px demandés au minimum).
- **Hors périmètre, signalé sans modification** :
  - binance-vs-coinbase (page exceptée) : « Coinbase » en #0052FF (3,2:1) et un en-tête en #6699FF (4,36:1) ;
  - frais-achat : « Binance » en rouge dans une phrase (3,53:1).

## Partie 3 : logos

- **Les 10 symboles de l'accueil**, avec leur commentaire de licences ; SVG décoratif (`aria-hidden="true"`, `focusable="false"`, sans `title`), 8 px avant le nom, aucune animation.
- **Taille** :
  - 22 px dans les tableaux et les étiquettes ;
  - 20 px dans les lignes de résultat du calculateur ;
  - 24 px dans l'en-tête du comparatif.
- **En blanc**, parce que leur couleur est sous 3:1 sur le fond réel : Kraken partout ; Coinbase et Bitvavo sur les fonds plus clairs (méthodologie, un en-tête de l'avis Kraken, cartes de résultat du calculateur) ; Coinhouse sur la carte gagnante du calculateur.

| Page | Noms isolés | Logo posé | Logo déjà là | Sans logo | Noms laissés dans une phrase |
|---|---|---|---|---|---|
| calculateur-frais-crypto | 10 | 10 | 0 | 0 | 0 |
| comment-acheter-bitcoin-france | 5 | 5 | 0 | 0 | 18 |
| comparer-2-plateformes-crypto | 2 | 2 | 0 | 0 | 0 |
| frais-achat-crypto | 15 | 0 | 12 | 3 (Bybit et KuCoin sans symbole, Binance en gras dans une phrase) | 8 |
| kraken-avis-2026 | 10 | 9 | 0 | 1 (« Kraken Pro » en gras dans une phrase) | 83 |
| meilleure-plateforme-crypto-france-2026 | 16 | 6 | 10 | 0 | 55 |
| methodologie | 33 | 30 | 0 | 3 (Bybit et KuCoin sans symbole, Binance dans une phrase) | 52 |
| a-propos, blog, mentions-legales | 0 | | | | 4, 5 et 12 |
| glossaire, fiscalite, index, refonte-test | 0 | | | | 0 |
| binance-vs-coinbase (exceptée, listée seulement) | 31 | 0 | 4 | 27 | 32 |
| frais-crypto-guide-2026 (exceptée, listée seulement) | 12 | 0 | 0 | 12 | 24 |

- **Accueil** : podium non touché ; aucun nom isolé hors du podium et de la carte masquée du hero.
- **Détail** : le sélecteur, le type et la raison de chaque nom sont dans l'annexe.

## Partie 4 : signe ≈

- **Décompte dans `refonte/`** : 30 avant (29 « ~ » et 1 « env. »), 0 après. Il reste 5 « ~ » dans un commentaire CSS identique (« moins de ~1100 px »), qui est du code.
- **Pages exceptées, title, méta et JSON-LD** : aucune occurrence.
- **Forme** :
  - `<span class="approx">≈</span>` suivi d'une espace insécable, en pile system-ui ;
  - même taille, graisse et couleur que le chiffre, mesurées dans le navigateur à chaque emplacement, à 1440 et 390 px ;
  - les infobulles CSS de la méthodologie font exception : texte brut (écart 6).
- **Aucun saut** : la hauteur de chaque élément est identique avec et sans le signe, et identique à l'ancienne version avec « ~ », à 1440, 390 et 320 px.
- **Captures** à 1440 et 390 px, en Bebas Neue (comparatif, coûts des profils de la méthodologie) et en Outfit (avis Kraken, glossaire) : `rapports/captures-grande-commande/approx-*.png`.
- **Scripts qui lisent le texte** :
  - glossaire : la recherche donne les mêmes résultats qu'avant (« staking », « capitalisation », « spot »), et l'exemple s'affiche bien (« = ≈ 1 380 milliards ») ;
  - comparatif : valeurs identiques sur les 90 paires.
- **Hors `refonte/`, non modifiés** : anciens aperçus et rapports (121 « ~ », 1 « env. »), et `index-original.html` (archive interdite : 6 « ~ » et 1 « env. »).

## Partie 5 : comparatif de la page Comparer

**Ce qui change**
- **Carte** : à plat, navy, bordure turquoise à 20 %, coins de 12 px ; Bebas Neue pour les chiffres, Outfit pour le texte.
- **En-tête A/B** :
  - logo et nom en Outfit 18 px 600, sous l'en-tête du site (107 px à 1440, 103 px en dessous de 1180 px) ;
  - collant : vérifié en faisant défiler ;
  - menus natifs de 48 px, coins de 12, anneau de focus turquoise de 2 px.
- **Inverser** : 44 px de haut, le focus reste sur le bouton. Choisir d'un côté la plateforme de l'autre échange les deux.
- **Repère « Meilleur »**, seulement sur les lignes chiffrées comparables : frais Trading Spot et frais d'achat carte (le plus bas gagne), note (la plus haute gagne).
  - Aucun repère en cas d'égalité, de valeur manquante, de valeur approximative (retrait) ou de oui/non.
  - Meilleure valeur : turquoise, ▲ et « Meilleur ».
  - Moins bonne valeur : texte blanc et ▼ rouge, car le texte rouge passe de 4,54:1 à 4,08:1 sur la ligne surlignée.
- **« Voir seulement les différences »** : interrupteur `aria-pressed`, désactivé au chargement ; fondu de sortie en 150 ms, d'entrée en 180 ms, en opacité. Les lignes masquées sont exactement les lignes identiques, y compris après Inverser.
- **Lignes** : 60 px ; libellé en 15 px muted ; valeurs en Bebas Neue 26 px ; surlignage turquoise à 6 % en 150 ms, à la souris et au clavier.
- **Changement de plateforme** : seules les valeurs qui changent sont réécrites, avec un fondu ; annonce `aria-live="polite"`.
- **Téléphone (600 px et moins)** : des blocs, deux valeurs par critère, aucun défilement horizontal.
- **Table** : vraie table avec `th scope`, et des rôles ARIA pour garder la structure au téléphone.

**Mouvement réduit** : aucun fondu, aucune transition ; les lignes se masquent aussitôt.

**Vérifications**
- **Valeurs** : 90 paires comparées à l'ancienne version, 0 écart et 0 repère incorrect. Repères vus sur les lignes spot, achat carte et note ; le dépôt est comparable, mais vaut 0 € partout.
- **Parcours** : à 1440, 820, 390 et 320 px, sur les 5 plateformes prioritaires (menus, échange automatique, Inverser, Différences).
  - 0 erreur dans la console, 0 défilement horizontal.
  - Hauteur de table constante sur toutes les paires : 604 px sur ordinateur et tablette, 996 px au téléphone.
- **Clavier** :
  - ordre A, B, Inverser, Différences, puis l'infobulle « Trading Spot » et MiCA ;
  - focus visible (2 px turquoise) et ligne surlignée au focus ;
  - flèches dans les menus : la valeur change, le focus reste et l'annonce suit ;
  - Inverser et Différences marchent avec Entrée et Espace.
- **Contrastes** : tous les textes du comparatif sont à 4,5:1 ou plus, y compris sur la ligne surlignée. Muted #a8bdd4 : 9,5:1 (8,6:1 surligné) ; turquoise : 11,4:1 (10,2:1) ; étiquette « Meilleur » : 9,0:1 (7,8:1) ; blanc : 16,5:1 surligné.
- **Performance** : aucune tâche longue, même avec le processeur ralenti 4 fois ; un changement de paire prend environ 1 ms.
- **Sans JavaScript** : pas pire qu'avant. Mêmes libellés et mêmes barres grises, sans valeurs ; les deux boutons sont masqués (`<noscript>`) ; 268 mots avant et après.

**Valeurs avant / après (ordinateur, avec JavaScript)**

**Bitvavo / Kraken**

| Critère | Avant : Bitvavo | Avant : Kraken | Après : Bitvavo | Après : Kraken |
|---|---|---|---|---|
| Frais Trading Spot | 0.25% | 0.8% | 0.25% ▲ Meilleur | 0.8% ▼ |
| Frais Achat Carte | 1.25% | 6.68% | 1.25% ▲ Meilleur | 6.68% ▼ |
| Retrait vers Banque | 0€ env. | 0.9€ env. | ≈ 0€ | ≈ 0.9€ |
| Dépôt Virement | 0€ | 0€ | 0€ | 0€ |
| Régulé France (MiCA) | ✓ Oui | ✓ Oui | ✓ Oui | ✓ Oui |
| Support en Français | ✓ Oui | ✓ Oui | ✓ Oui | ✓ Oui |
| Staking disponible | ✓ Oui | ✓ Oui | ✓ Oui | ✓ Oui |
| Adapté Débutants | ✓ Oui | ✗ Non | ✓ Oui | ✗ Non |
| NOTE COMPAREA | 8.71/10 | 7.45/10 | 8.71/10 ▲ Meilleur | 7.45/10 ▼ |

**Coinbase / OKX**

| Critère | Avant : Coinbase | Avant : OKX | Après : Coinbase | Après : OKX |
|---|---|---|---|---|
| Frais Trading Spot | 0.5% | 0.35% | 0.5% ▼ | 0.35% ▲ Meilleur |
| Frais Achat Carte | 4.86% | 1.99% | 4.86% ▼ | 1.99% ▲ Meilleur |
| Retrait vers Banque | 1.5€ env. | 1€ env. | ≈ 1.5€ | ≈ 1€ |
| Dépôt Virement | 0€ | 0€ | 0€ | 0€ |
| Régulé France (MiCA) | ✓ Oui | ✗ Non | ✓ Oui | ✗ Non |
| Support en Français | ✓ Oui | ✗ Non | ✓ Oui | ✗ Non |
| Staking disponible | ✓ Oui | ✓ Oui | ✓ Oui | ✓ Oui |
| Adapté Débutants | ✓ Oui | ✗ Non | ✓ Oui | ✗ Non |
| NOTE COMPAREA | 7.32/10 | 6.24/10 | 7.32/10 ▲ Meilleur | 6.24/10 ▼ |

**Trade Republic / Bitpanda**

| Critère | Avant : Trade Republic | Avant : Bitpanda | Après : Trade Republic | Après : Bitpanda |
|---|---|---|---|---|
| Frais Trading Spot | 0% | 0.15% | 0% ▲ Meilleur | 0.15% ▼ |
| Frais Achat Carte | 2.01% | 1.86% | 2.01% ▼ | 1.86% ▲ Meilleur |
| Retrait vers Banque | 0€ env. | 1.5€ env. | ≈ 0€ | ≈ 1.5€ |
| Dépôt Virement | 0€ | 0€ | 0€ | 0€ |
| Régulé France (MiCA) | ✓ Oui | ✓ Oui | ✓ Oui | ✓ Oui |
| Support en Français | ✓ Oui | ✓ Oui | ✓ Oui | ✓ Oui |
| Staking disponible | ✗ Non | ✓ Oui | ✗ Non | ✓ Oui |
| Adapté Débutants | ✓ Oui | ✓ Oui | ✓ Oui | ✓ Oui |
| NOTE COMPAREA | 8.29/10 | 8.41/10 | 8.29/10 ▼ | 8.41/10 ▲ Meilleur |

**Sauts au chargement (4G lente, cache coupé, processeur ralenti 4 fois au téléphone)**

| Largeur | Paire | Avant | Après | Part du comparatif (avant / après) |
|---|---|---|---|---|
| 320 px | Kraken / Coinbase, Crypto.com / OKX | 0,0029 | 0,0029 | 0 / 0 |
| 390 px | Kraken / Coinbase, SwissBorg / Trade Republic, Binance / Coinhouse | 0,0353 | 0,0353 | 0,0351 / 0,0351 |
| 820 px | Kraken / Coinbase (3 mesures) | 0,0064 | 0,0064 | 0 / 0 |
| 1440 px | Kraken / Coinbase (4 mesures) | 0,0049 à 0,0164 | 0,0186 | 0 / 0 |
| 1440 px | SwissBorg / Trade Republic | 0,0164 | 0,0133 | 0 / 0 |
| 1440 px | Bitvavo / Kraken | 0,0164 | 0,0186 | 0 / 0 |

- **Au téléphone (0,035)** : le saut vient du titre de la page, préexistant et identique avant et après. Il tient sur 2 lignes avec la police de secours et sur 3 avec Bebas Neue, et tout le bas de la page descend de 34 px.
- **À 1440 px** :
  - le comparatif ne bouge pas ;
  - le total passe de 0,0164 à 0,0186 sur la paire par défaut. L'écart vient du menu du site quand ses polices arrivent : mêmes éléments avant et après. La page, plus lourde de 8 Ko gzip, décale probablement le moment de ce saut ;
  - le premier essai des deux boutons faisait bouger Inverser de 1 px : corrigé par une largeur fixe ;
  - tout reste très loin du seuil de Google (0,1).

**Poids**

| Élément | Avant | Après |
|---|---|---|
| CSS du comparatif | 3 193 o (1 299 gzip) | 10 705 o (3 370 gzip) |
| JavaScript du comparatif | 3 544 o (1 243 gzip) | 8 202 o (3 297 gzip) |
| HTML du comparatif | 3 596 o (602 gzip) | 5 139 o (1 001 gzip) |
| Page entière | 240 909 o (111 206 gzip) | 264 940 o (119 354 gzip) |

L'écart total est de +24 031 o, dont 9 104 o pour les 10 symboles SVG des logos (3 757 gzip). Le reste vient des trois états à styler (meilleur, moins bon, masqué), de la mise en page du téléphone, de la place réservée au chargement et du mouvement réduit.

## Points à te signaler

**Choix faits, à valider**
1. **Libellés du comparatif en casse normale** (avant : en capitales, par le CSS). C'est le libellé en 15 px muted demandé ; aucun mot du code n'a changé.
2. **« ✓ Oui » et « ✗ Non » neutres** (avant : turquoise et gris), puisque les oui/non n'ont pas de repère.
3. **Égalité de note : plus aucun repère.** Avant, les deux côtés étaient marqués gagnants.
4. **Moins bonne valeur** : texte blanc et ▼ rouge (raison au point c de la partie 5).
5. **Retour au toucher sur les deux boutons** : ils gardent le petit grossissement commun au site, mais sans le halo turquoise, pour ne pas déborder sur la table.

**À toi de décider (rien n'est fait sans ton accord)**
6. **Intitulé accessible des deux menus** : ils n'en ont pas (ils n'en avaient pas avant). Je propose `aria-label="Plateforme A"` et `aria-label="Plateforme B"`, invisibles à l'écran.
7. **Saut du titre au téléphone** (0,035 sur Comparer, préexistant) : je propose de compléter les polices de secours sur tout le site (réglages ascent, descent, line-gap), ou de réserver la hauteur du titre.
8. **Logos des encadrés « Kraken Standard » et « Kraken Pro »** : 22 px ou 28 px ?
9. **« 0,10% spot » et « 350+ spot »** dans l'avis Kraken : à baliser ou non ?

**Problèmes préexistants, trouvés en lisant le code et non corrigés (règle 2)**
10. **Retraits SwissBorg et Coinhouse du comparatif** : ils affichent « ≈ 0.1€ » et « ≈ 0.29€ », alors que les données disent 0,10 % et « 0,29 % (min 1,49 €, max 150 €) ». Avant, c'était « 0.1€ env. » et « 0.29€ env. ».
11. **Frais d'achat carte** : le comparatif lit `fees.buy`, qui diffère de `table.buy` pour 4 plateformes. Comparatif contre tableau : Coinbase 4,86 contre 3,99 %, Bitpanda 1,86 contre 0,99 %, Crypto.com 5,31 contre 2,99 %, Coinhouse 2,63 contre 1,99 %. C'était déjà le cas avant.
12. **Calculateur** : en « Retrait vers banque » et « Dépôt virement SEPA », les frais en euros sont calculés comme des pourcentages du montant. À 1 000 €, le retrait Kraken (0,9 €) devient 9 €.
13. **Panneau de vérification des frais** : la fenêtre plein écran du script de mise à jour est toujours présente dans le calculateur, Comparer et les frais d'achat.
14. **Couleur `--dim` de la page Comparer** : #5a7499, soit 3,84:1. Elle sert hors du comparatif (textes d'aide, champs de la newsletter).
15. **Pages exceptées** : elles chargent encore `infobulles.js?v=2026-12-22`. Après la mise en ligne, elles peuvent garder l'ancienne définition de « spot » en cache quelques jours ; elles ne balisent pas « spot », donc rien de visible.

## Fichiers

- **À téléverser** (chemins du dépôt ; sur IONOS, à la racine du site comme d'habitude). D'abord les deux scripts, puis les pages : sinon, un visiteur pourrait garder l'ancien script en cache sous le nouveau numéro.
  1. `refonte/infobulles.js`, `refonte/donnees-comparea.js`
  2. `refonte/comparer-2-plateformes-crypto.html`, `refonte/calculateur-frais-crypto.html`, `refonte/frais-achat-crypto.html`, `refonte/meilleure-plateforme-crypto-france-2026.html`, `refonte/kraken-avis-2026.html`, `refonte/comment-acheter-bitcoin-france.html`, `refonte/methodologie.html`, `refonte/glossaire.html`, `refonte/index.html`
  3. Seul le `?v=` y change : `refonte/a-propos.html`, `refonte/blog.html`, `refonte/fiscalite-crypto-france-2026.html`, `refonte/mentions-legales.html`
  4. `refonte/refonte-test.html` est la page de test : seul le `?v=` y change.
- **Aperçus** (un seul fichier chacun, double-clic, noindex, sans Google Analytics, à ne pas téléverser) :
  - `rapports/apercu-<page>-v1.html` pour les 8 pages qui changent à l'écran ;
  - `rapports/apercu-accueil-podium-v15.html` : rien ne change à l'écran par rapport à la v14, seuls les `?v=` changent.
- **Captures** : `rapports/captures-grande-commande/` (comparatif à 1440, 820, 390 et 320 px, avec les états différences, autre paire, en-tête collant et survol, plus sans JavaScript avant et après ; signe ≈ ; infobulle spot ouverte au toucher à 320 et 390 px sur les 4 pages).
- **ZIP 1** : `grande-commande-livrable-1.zip`, envoyé dans l'appli mais pas enregistré dans le dépôt. Il garde les chemins du dépôt (`refonte/…` et `rapports/…`) et contient un LISEZ-MOI avec l'ordre de téléversement et l'empreinte SHA-256 de chaque fichier.

## Ce qui reste : livrable 2 (partie 6)

Les fiches `classement-<id>` de la page de classement, courtes et repliables, ne sont pas encore faites. Je les fais ensuite, avec leurs aperçus et le ZIP 2. Rien n'est encore modifié dans ces fiches.
