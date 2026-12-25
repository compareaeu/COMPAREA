# Pied de page : retrait du logo et de la phrase (25/12/2026)

Branche `refonte-motion`. Rien de téléversé. Fichiers : `refonte/index.html`, `refonte/refonte-test.html` (copie noindex régénérée).
Aperçu : `rapports/apercu-accueil-podium-v10.html`. Captures : `rapports/captures-pied-v10/`.

## Ce qui a changé

- **Retiré** : le bloc marque du pied de page, c'est-à-dire le logo COMPAREA (image intégrée, environ 75 Ko) et la phrase « Le comparateur de plateformes crypto indépendant en France. J'aide les investisseurs à faire des choix éclairés. ». La phrase du hero décrit désormais COMPAREA, donc elle faisait doublon.
- **Le logo de l'en-tête est toujours là.**
- **CSS** : `.footer-brand p` supprimée. La grille passe à 4 colonnes égales, avec un espace de 3,5rem entre elles, 1rem au-dessus et 3,5rem au-dessous (2,5rem, 0 et 3rem avant). Les titres réservent 2 lignes dès 901 px (1100 px avant), pour que les listes démarrent toutes à la même hauteur.
- **Inchangés** : les encadrés (liens partenaires, avertissement risque), les 4 colonnes de liens, le copyright et la date des données. Les 18 liens sont identiques avant et après.
- **La phrase du hero n'a pas été modifiée** : elle attend le choix entre les versions A, B et C.

## Mesures

| Largeur | Disposition | Largeur des colonnes | Listes alignées | Défilement horizontal |
|---|---|---|---|---|
| 1920 / 1440 | 4 colonnes | 243 px | oui | 0 |
| 1100 | 4 colonnes | 217 px | oui | 0 |
| 960 / 901 | 4 colonnes | 182 / 167 px | oui | 0 |
| 820 | 2 × 2 | 350 px | oui, par rangée | 0 |
| 600 / 390 / 320 | 1 colonne | pleine largeur | – | 0 |

- **Hauteur du pied de page à 390 px** : 1 767 px, contre 1 957 px avant.
- **Espaces** : 48 px entre les encadrés et les liens, et 56 px entre les liens et le copyright, à toutes les largeurs.
- **Console** : aucune erreur.
- **Captures** : sur celle de 390 px, la bande sombre sous la date vient de l'outil de capture. La page se termine bien 32 px sous la date.

## Skills

- **RÈGLE 1** :
  - break-ui : 9 largeurs testées, dont 901 et 320 px.
  - fix-layout-shift : aucun contenu chargé après coup, hauteur fixe.
  - mobile-native : une colonne lisible au téléphone.
  - emil-design-eng : aucune animation ajoutée.
- **RÈGLE 5** : ui-ux-pro-max utilisé (ordre de tabulation identique à l'ordre visuel, inchangé).
- Impeccable : non utilisé.
