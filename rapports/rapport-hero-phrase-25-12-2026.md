# Hero : nouvelle phrase de description (25/12/2026)

Branche `refonte-motion`. Rien de téléversé. Aperçu : `rapports/apercu-accueil-podium-v11.html`. Captures : `rapports/captures-hero-v11/`.

## Changement

- **Avant** : « COMPAREA compare les frais, la sécurité et les fonctionnalités de Bitvavo, Bitpanda, Trade Republic, Coinhouse, Kraken, Coinbase, SwissBorg et plus. Gratuit, indépendant, mis à jour en continu. »
- **Après** (validée par Eder) : « Les plateformes crypto ne te disent pas tout. Avec COMPAREA, tu sais ce que tu paies vraiment et tu choisis une plateforme fiable en France. »
- **Espace insécable dans « en France »**, pour qu'à 320 px le mot « France. » ne reste pas seul sur la dernière ligne.
- **Rien d'autre ne change** : aucun chiffre, aucun lien, aucune règle CSS. Le pied de page sans logo ni phrase date de la v10 (commit 54c7a87).

## Mesures

| Largeur | Lignes avant | Lignes après | Dernière ligne | Chiffres clés (remontée) |
|---|---|---|---|---|
| 1440 | 4 | 3 | « une plateforme fiable en France. » | 30 px plus haut |
| 1100 | 4 | 3 | idem | 29 px |
| 820 | 4 | 3 | idem | 29 px |
| 390 | 5 | 4 | « en France. » | 30 px |
| 320 | 6 | 5 | « en France. » | 29 px |

- **Taille du texte** : 18 px, inchangée.
- **Défilement horizontal** : 0. **Console** : aucune erreur.
- **Texte sans JavaScript** : la phrase y est.
- **Mots visibles** : 512 sans JavaScript et 528 avec (531 et 547 avant).

## À noter

- **Noms des plateformes** : sans JavaScript, Bitvavo, SwissBorg, Trade Republic et Coinhouse n'apparaissent plus dans le texte visible de l'accueil, car le podium est construit en JavaScript. Ils restent dans la balise description et dans les données Google (JSON-LD).
- **« Mis à jour en continu »**, qui était inexact, disparaît.

## Skills

- **RÈGLE 1** :
  - break-ui : 5 largeurs testées, mot seul sur la dernière ligne corrigé à 320 px.
  - fix-layout-shift : hero plus court, pas de saut.
  - mobile-native : 18 px au téléphone.
  - emil-design-eng : animation d'entrée du hero inchangée.
- **RÈGLE 5** : ui-ux-pro-max (longueur de ligne et interligne inchangés).

## Mise à jour (v12) : « sur leurs frais et leur sécurité »

- **Phrase finale** : « Les plateformes crypto ne te disent pas tout sur leurs frais et leur sécurité. Avec COMPAREA, tu sais ce que tu paies vraiment et tu choisis une plateforme fiable en France. »
- **Lignes** : 3 de 820 à 1440 px, 4 à 390 px, 6 à 320 px (5 avant). La dernière ligne n'est jamais un mot seul. Défilement horizontal : 0. Aucune erreur.
- **Ce qui justifie « sécurité »** : des exemples déjà présents dans le fichier de données. Les incidents de Coinbase (mai 2025), Kraken (juin 2024) et SwissBorg (septembre 2025). Les limites de l'assurance de Coinbase. L'entité et le pays de l'agrément MiCA. La radiation de Binance comme PSAN.
- **Aperçu** : `rapports/apercu-accueil-podium-v12.html`. Captures : `rapports/captures-hero-v12/`.
