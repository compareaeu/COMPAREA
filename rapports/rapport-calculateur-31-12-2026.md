# Calculateur de frais : nouvelle page (31/12/2026)

Rien n'est mis en ligne.

## Fait
- Page refaite depuis ton modèle : 2 questions numérotées, réponse, simulation, comparatif, « Impossible à comparer », frais de retrait, exemple de calcul.
- En-tête, pied de page, mention de parrainage et avertissement gardés. Mêmes liens qu'avant (31).
- Simulation : des pièces qui se détachent (achat), l'argent qui va de la banque à la plateforme ou l'inverse (dépôt, retrait). Aucune somme de crypto n'est annoncée.
- Montant de 1 € à 1 000 000 €, avec un message clair sinon.
- Barre du bas : le moins cher. Le bouton « remonter » est rangé dans la barre, et caché quand la réponse est déjà à l'écran. La barre disparaît si le texte du téléphone est très agrandi.
- Animations de 0,35 s au plus, rien en boucle, aucune avec « réduire les animations ». La page ne défile jamais seule.
- Référencement : title, meta description, ligne du menu (13 pages), H1 et H2 du modèle. Le résultat par défaut se lit sans JavaScript.
- Infobulles : partout, sauf titres, liens et boutons. KYC ajouté. `infobulles.js?v=2026-12-31` sur 13 pages. Le guide (gelé) n'a toujours que MiCA.

## Données modifiées (donnees-comparea.js)
| Plateforme | Avant | Après |
|---|---|---|
| Bitpanda, achat | 1,86 % | 0,99 % (précisé : achat de Bitcoin) |
| Coinhouse, achat | 2,63 % | 1,99 % |
| SwissBorg, achat | pas de minimum | minimum 5 € (joue jusqu'à 222 €) |

- Ajouté, lu seulement par le calculateur : Kraken à 6,68 € pour 100 € seulement (simulation du 29/09), et la raison de chaque « impossible à comparer ».
- Tes tests réels : inchangés.
- Le `?v=` du fichier de données ne change que sur le calculateur : les autres pages n'affichent pas ces valeurs.

### Endroits du site touchés
- Calculateur, achat par carte de 100 € : Bitpanda 1,86 € → 0,99 € ; Coinhouse 2,63 € → 1,99 € ; SwissBorg 2,25 € → 5 €.
- Accueil, Classement, Comparer : rien.
- Frais d'achat : affiche encore « 1,86 € perdus », « 2,63 € perdus » et « ≥ 2,25 € » (écrits à la main ; sa légende dit « coût caché inclus » pour la grille). Non modifié, voir « À décider ».

## Textes nouveaux (absents de ton modèle)
- Simulations : « Sur tes 100 €, 0,99 € part en frais chez Bitpanda. », « 1 pièce = 1 € », « Frais : 0,99 € », « Tes 500 € vont de ta banque à ta plateforme, sans frais. »
- Comparatif : « Plus la barre est longue, plus tu paies. Touche une plateforme pour voir ses frais en image. », « 0,26 € de plus », « C'est le moins cher. », « C'est 0,26 € de plus que Bitpanda. »
- Impossible à comparer : « Je ne mets jamais 0 € à la place d'un tarif que je ne connais pas. » et une raison par plateforme.
- Achat après virement : « D'abord tu déposes des euros, puis tu achètes sur la plateforme (trading spot). », boutons « Tout de suite » / « À mon prix », « Au prix du moment : tu paies le tarif immédiat (taker). », « Tu fixes ton prix et tu attends : tu paies le tarif à ton prix (maker). »
- Erreurs : « Entre un montant entre 1 € et 1 000 000 €. », « Entre un montant pour voir la réponse. »
- Repère « EXEMPLE » ; « à égalité » quand deux montants sont identiques.
- Tournures changées : « Je ne compare pas Binance », « écart de prix caché (spread) », « Ma simulation du 29/09, sans achat réel », « entre le moins cher et le plus cher ».
- Retirés du modèle : les signes ▼ ◆ ▲ et leur légende, remplacés par des mots.

## Sites étudiés
La plupart n'ont pas pu être ouverts directement (réseau limité) : j'ai travaillé sur des extraits de recherche.

| Source | Idée retenue |
|---|---|
| [GOV.UK, pages de question](https://design-system.service.gov.uk/patterns/question-pages/) (lu dans son dépôt GitHub) | Une chose à la fois, la question en titre, une aide courte |
| [Wise, comparatif](https://wise.com/us/compare/xe-vs-wise), [ses précisions](https://wise.com/us/compare/disclaimer) et [une analyse](https://925studios.co/blog/wise-design-breakdown-fintech-transparency) | Les frais sur leur propre ligne, la différence mise en avant, les inconnus écartés |
| [NN/g, 12 conseils pour les calculateurs](https://www.nngroup.com/articles/recommendations-calculator/) | Résultat immédiat, peu de champs, un seul réglage à changer, résultat expliqué à un débutant |
| Barres de résultat collées en bas ([dett-io](https://github.com/skramco/dett-io/pull/59), [wydolni](https://github.com/mrapp-pl/wydolni/pull/869)) | La barre du bas |
| [Calculateur de notes](https://gradescalculatortool.com/quiz-grade-calculator/) | Montrer le calcul : 100 € × 1,25 % = 1,25 € |

## Contrôles
- Téléphone (320 à 390 px), ordinateur, texte à 200 % : aucun débordement, aucun texte coupé.
- Décalages au chargement (4G lente) : 0,007 au plus (bon sous 0,1), aucun après les clics.
- Aperçu ouvert seul, hors ligne : fonctionne.
- Pas testé sur un vrai téléphone (simulation d'écran seulement).

## Compétences utilisées
- Emil : fix-layout-shift, break-ui, emil-design-eng, mobile-native, animate, choreograph.
- Aussi : dataviz. UI/UX Pro Max : oui. Impeccable : non.

## À décider
1. Appliquer les 53 phrases « mot simple (terme) » (`infobulles-31-12.md`, partie A) ?
2. Ajouter les 21 nouvelles bulles (partie B) ?
3. Frais d'achat contredit le calculateur : 1,86 € / 2,63 € (« coût caché inclus ») contre 0,99 € / 1,99 € de frais annoncés ; ≥ 2,25 € contre 5 € pour SwissBorg. Elle chiffre aussi OKX, Coinbase et Crypto.com, que le calculateur dit « impossible à comparer ». Quels chiffres sont les bons ?
4. Frais d'achat : un lien dans le texte reprend l'ancienne ligne du menu. L'aligner ?
5. Retirer le rappel « Prochain contrôle : Maintenant » (calculateur, comparer, frais d'achat) ?
