# Newsletter : phrase d'explication (commande du 25/12/2026)

Branche `refonte-motion`, après la commande BAS DE L'ACCUEIL (commit 6275fa9, aperçu v8 présent). Rien n'a été téléversé ni envoyé à Brevo.
Fichiers modifiés : `refonte/index.html` et `refonte/refonte-test.html` (copie noindex régénérée).
Aperçu : `rapports/apercu-accueil-podium-v9.html`. Captures : `rapports/captures-newsletter-v9/`.

## Écarts avec la commande

- Aucun dans le code lu : titre, ligne « 100% gratuit… » et formulaire sont tels que décrits.
- **Apostrophe** : la page n'utilise que l'apostrophe droite ' (187 occurrences, aucune apostrophe typographique ’). La phrase l'utilise aussi : « Je t'envoie… ».

## Diff de index.html (5 lignes ajoutées, rien de retiré)

1. **HTML de #newsletter** : `<p class="newsletter-intro">Je t'envoie mes guides pour débuter en crypto et je te préviens quand une plateforme change ses frais.</p>`, entre le H2 et la ligne « 100% gratuit… ».
2. **CSS** : nouvelle règle `.newsletter-intro`, placée juste sous `.newsletter-sub`, avec son commentaire : 16 px, puis 18 px dès 700 px ; var(--muted) ; interligne 1,55 ; largeur maximale 640 px ; 12 px sous le paragraphe. Le centrage vient de `.newsletter-wrap`.

Rien d'autre n'a changé : étiquette, titre, ligne « 100% gratuit… » (style inchangé), formulaire, submitBrevo.

## Mesures

| Largeur | Nouveau paragraphe | Ligne « 100% gratuit… » | Titre → paragraphe | Paragraphe → « 100% » | « 100% » → formulaire |
|---|---|---|---|---|---|
| 1440 | 18 px, 9,54:1, 2 lignes | 18 px, 9,54:1 | 13 px | **12 px** | 32 px (inchangé) |
| 820 | 18 px, 9,54:1, 2 lignes | 18 px, 9,54:1 | 13 px | 12 px | 32 px |
| 390 | 16 px, 9,54:1, 3 lignes | 16 px, 9,54:1 | 13 px | 12 px | 32 px |
| 320 | 16 px, 9,54:1, 3 lignes | 16 px, 9,54:1 | 13 px | 12 px | 32 px |

**Dernière ligne du paragraphe**, jamais un mot seul : « plateforme change ses frais. » à 1440 et 820 px, « change ses frais. » à 390 px, « une plateforme change ses frais. » à 320 px. `text-wrap: balance` n'était donc pas nécessaire : je ne l'ai pas ajouté.

**Hauteur de la section** : 513 px à 1440 (445 avant), 497 à 820 (429), 625 à 390 (538), 658 à 320 (572). Elle reste la même quand un message s'affiche sous le formulaire : aucun saut de mise en page.

**Défilement horizontal** : 0 px aux 4 largeurs. **Console** : aucune erreur.

## Texte écrit en dur

La phrase exacte se trouve dans le texte extrait de index.html sans exécuter le JavaScript (scripts et styles retirés).

**Mots visibles sur toute la page** (1440 px) :

| | Sans JavaScript | Avec JavaScript |
|---|---|---|
| Avant | 513 | 529 |
| Après | **531** | **547** |

L'écart de 18 mots correspond à la phrase ajoutée.

## Contrôles

- **submitBrevo** : diff avant/après vide.
- **`node --check`** : OK sur les 5 scripts en ligne.
- **Aperçu v9** ouvert depuis le disque : noindex ; hero, podium, 5 étapes, FAQ, newsletter (avec la phrase) et pied de page ; aucune erreur.

## Skills

- **RÈGLE 1** :
  - break-ui : contrôle des fins de ligne aux 4 largeurs, dont 320 px.
  - fix-layout-shift : texte statique, hauteur constante mesurée.
  - mobile-native : 16 px au téléphone.
  - emil-design-eng : aucune animation ajoutée.
- **RÈGLE 5** : ui-ux-pro-max utilisé (interligne de 1,5 à 1,75 respecté ; longueur de ligne d'environ 73 caractères à 640 px, dans la plage de 65 à 75 qu'il recommande).
- Impeccable, prototype et learn-taste : non utilisés.
