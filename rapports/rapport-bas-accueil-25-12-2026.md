# Bas de l'accueil : newsletter et pied de page (commande du 25/12/2026)

Branche `refonte-motion`, après la commande FAQ (commit 8ff0e4d, bien présent). Rien n'a été téléversé ni envoyé à Brevo.
Fichiers modifiés : `refonte/index.html` et `refonte/refonte-test.html` (copie noindex régénérée).
Aperçu : `rapports/apercu-accueil-podium-v8.html`. Captures : `rapports/captures-bas-v8/`.

## 1. Écarts entre la commande et le code réel

| Point | Commande | Code réel |
|---|---|---|
| Nombre de liens du pied de page | 19 | **18** : 17 dans les 4 colonnes (4 + 3 + 4 + 6) et « méthodologie » dans l'encadré « Avertissement risque ». Rien n'a été ajouté ni retiré : la liste est identique avant et après. |
| Paragraphe du podium | couleur var(--muted) | Le paragraphe du podium est **blanc #ffffff**, en 18 px sur ordinateur et 16 px sur téléphone. J'ai suivi la consigne explicite : var(--muted) #a8bdd4, avec les tailles du podium. |
| Bouton .btn-cta du hero | coins de 12 px et ombre identique | Valeurs mesurées : 1,05 rem (16,8 px), graisse 700, marge intérieure 14 px 18 px, coins de 12 px, bordure 2 px #00e5c4, **aucune ombre au repos**. Le bouton de la newsletter reprend ces valeurs, donc sans ombre, avec une hauteur minimale de 52 px (50 px dans le hero). |
| Champ e-mail | fond rgba(255,255,255,0.06) | Une règle générale du site (« RESET INPUTS », hors périmètre, non modifiée) impose à tous les champs, en `!important`, un fond navy3, une bordure grise et `outline: none`. Le champ de la newsletter la contredit par une règle ciblée `#newsletter .nl-input` ; sans elle, ni le fond demandé ni l'anneau de focus ne s'affichaient. |
| Vérification trimestrielle | à retirer | Retirée de index.html. **Le même système existe aussi dans 3 autres pages** : calculateur-frais-crypto.html, comparer-2-plateformes-crypto.html et frais-achat-crypto.html. Je n'y ai pas touché. |
| EXCHANGE_FEE_URLS | ne pas supprimer s'il sert ailleurs | Dans index.html, il ne servait qu'au panneau de vérification (openCheckPanel) : supprimé avec lui. `DONNEES`, `window.COMPAREA_DONNEES` et `maj` sont intacts. Les 3 pages ci-dessus ont leur propre copie. |
| Règles CSS du bandeau et du panneau | à retirer | Il n'y en avait pas : leur style était écrit directement dans le JavaScript, supprimé avec lui. |
| Ancre id="donnees-personnelles" | manquait au 23/12 | Elle **existe maintenant** dans mentions-legales.html (1 occurrence). |

## 2. Zones modifiées de index.html (diff)

1. **CSS du pied de page** : encadrés (nouveau conteneur `.footer-encadres`, modificateur `.disclaimer-risque`), `.footer-brand p` en 15 px, `.footer-domain` supprimée, `.footer-col h4` en 14 px avec hauteur réservée à partir de 1100 px, liens en 15 px avec anneau de focus, `.footer-bottom` centré, nouvelle classe `.footer-maj`.
2. **CSS de la newsletter** : les deux anciens blocs sont remplacés par un seul.
3. **Listes de sélecteurs** : `.newsletter-btn` retiré de 2 listes (`.btn-cta, .btn-ghost, .nav-btn, .nl-btn` et `.nl-btn:active`).
4. **HTML de la newsletter** (section #newsletter).
5. **HTML du pied de page** (footer).
6. **JavaScript** : bloc « SYSTÈME DE VÉRIFICATION TRIMESTRIELLE » supprimé en entier.

Rien d'autre n'a changé : hero, podium, 5 étapes, FAQ, menu, données, submitBrevo, bouton ↑.

## 3. Ce qui a été retiré

**Textes (validés)** : « chaque semaine » et le `<br>`, « Rejoins les investisseurs qui comparent avant d'acheter. », les 4 puces, « Rejoins les lecteurs de comparea.eu », le badge en pilule, la pastille « comparea.eu », « — Tous droits réservés », « Données indicatives — Mise à jour continue », et la ligne ajoutée par JavaScript « … · Prochain contrôle : … ».

**HTML (structure)** : les conteneurs `.nl-header`, `.nl-features` et `.nl-proof`. Le formulaire garde son HTML à l'identique : `nl-form`, `nl-input-row`, `nl-input-wrap`, `nl-input`, `nl-btn`, `nl-msg-wrap`, `nl-msg`.

**CSS (214 lignes de newsletter remplacées par 50, plus 10 lignes de `.footer-domain`)**
- 1er bloc NEWSLETTER (95 lignes) : `.newsletter-wrap`, `.newsletter-icon`, `.newsletter-title`, `.newsletter-sub`, `.newsletter-input-wrap`, `.newsletter-input` (avec `:focus` et `::placeholder`), `.newsletter-btn` (avec `:hover`), `.newsletter-note`, `.newsletter-features`, `.nl-feat`, `.newsletter-iframe-wrap` (avec `iframe`).
- 2e bloc NEWSLETTER (119 lignes) : `.newsletter-wrap` (doublon), `.newsletter-wrap::before` (halo), `.nl-header`, `.nl-badge`, `.newsletter-title` (doublon), `.newsletter-sub` (doublon), `.nl-form`, `.nl-input-icon`, `.nl-features`, `.nl-feat` (doublon), `.nl-check`, `.nl-proof`, et l'ancien style de `.nl-input-row`, `.nl-input-wrap`, `.nl-input`, `.nl-btn`, `.nl-msg` (réécrit).
- Il reste **une seule** définition de `.newsletter-wrap` (conteneur centré de 640 px) et de `.newsletter-sub` (paragraphe), car ces classes servent encore. `.newsletter-title` n'existe plus : le titre utilise `sec-title`.
- `.footer-domain` (10 lignes).
- **Autres pages** : ces classes existent encore dans calculateur-frais-crypto.html, comparer-2-plateformes-crypto.html, frais-achat-crypto.html et blog.html, chacune avec son propre CSS. Elles ne sont pas concernées.

**JavaScript (193 lignes)**
- Constantes : CHECK_INTERVAL_MONTHS, STORAGE_KEY, VERSION_KEY, CURRENT_VERSION, EXCHANGE_FEE_URLS.
- Fonctions : checkUpdateNeeded, getNextCheckDate, showUpdateBanner, dismissBanner, openCheckPanel, closeCheckPanel, markAsChecked, addUpdateBadge.
- Le gestionnaire DOMContentLoaded et le setTimeout de 3 s.

## 4. Newsletter : structure finale

`<section class="section" id="newsletter" aria-labelledby="titre-newsletter">`, fond var(--navy) écrit dans le CSS (`#newsletter { background: var(--navy); }`), marges de 96 px 32px comme la FAQ. Contenu :
- étiquette `sec-label` « Newsletter COMPAREA » ;
- H2 `sec-title` « Guides & alertes frais » ;
- paragraphe « 100% gratuit · Sans spam · Désabonnement en 1 clic. » ;
- le formulaire inchangé ;
- la zone de message (hauteur réservée : 1,5 em, et 3 em à 600 px ou moins).

**Fond échantillonné en 5 points** (4 coins et centre haut) : rgb(11,20,38) partout, à 1440, 820, 390 et 320 px. Il n'y a aucune couture.

**Hauteur de la section** au repos, avec le message de succès et avec le message d'erreur : identique (445 px à 1440, 429 px à 820, 538 px à 390, 572 px à 320). Aucun saut de mise en page.

## 5. Tailles et contrastes mesurés (avant → après)

| Élément | 1440 avant | 1440 après | 390 avant | 390 après | Contraste après |
|---|---|---|---|---|---|
| Étiquette | 11,5 px (pilule) | 11,5 px (sec-label, comme la FAQ) | 11,5 px | 11,5 px | 11,4:1 |
| Titre | 38,4 px | **48 px** | 27,2 px | **32 px** | 18,4:1 |
| Paragraphe | 14,1 px | **18 px** | 14,1 px | **16 px** | 9,5:1 |
| Champ (texte) | 14,4 px, h 46 | **18 px, h 52** | 16 px, h 48 | **16 px, h 52** | 15,9:1 |
| Texte d'exemple | 3,24:1 | **8,25:1** (var(--muted) sur le fond réel du champ, rgb(26,34,51)) | 3,24:1 | **8,25:1** | — |
| Bouton | 14,1 px, pilule en dégradé, h 46 | **16,8 px, coins 12 px, aplat, h 52** | h 44 | **h 52, pleine largeur** | 11,4:1 |
| Message de succès | 13,1 px | **16 px**, turquoise | 13,1 px | **16 px** | 11,4:1 |
| Message d'erreur | orange #ff7043 (6,7:1) | **rouge #FB1110, 16 px** | — | — | **4,54:1** (≥ 4,5 : rouge retenu) |
| Titres de colonnes | 11,5 px | **14 px** | 11,5 px | **14 px** | 8,7:1 |
| Liens des colonnes | 13,3 px | **15 px** | 13,3 px, h 44 | **15 px, h 44** | 6,8:1 |
| Texte de la marque | 13,3 px | **15 px** | 13,3 px | **15 px** | 6,8:1 |
| Encadrés | 12,5 px | **15 px** | 12,5 px | **15 px** | 6,8:1 (6,76:1 sur le fond rouge à 5 %) |
| Ligne © | 12,5 px | **14 px** | 12,5 px | **14 px** | 5,8:1 |
| Ligne de date | 12 px, var(--dim) 3,5:1 | **14 px, var(--muted)** | 12 px | **14 px** | 8,7:1 |

- **Encadrés** : « Liens partenaires » a une bordure turquoise à 20 % sur fond transparent. « Avertissement risque » a une bordure rouge #FB1110 à 45 % sur un fond rouge à 5 %. Les deux ont des coins de 12 px, 1 rem d'écart entre eux et 3 rem avant la grille. La teinte rose rgba(255,78,106) a disparu.
- **Bouton désactivé** : opacité 0,6, conservée. Au survol (souris seulement) : opacité 0,9 et légère montée, comme avant. À l'appui : `scale(0.97)`, comme les autres boutons. Aucune animation ajoutée.

## 6. Alignement des listes du pied de page (haut du premier lien, en px depuis le haut de la page)

| Largeur | Avant | Après |
|---|---|---|
| 1100 | 4364 / 4345 / 4345 / 4345 (écart 19 px) | 4095 / 4095 / 4095 / 4095 |
| 1280 | 4376 / 4357 / 4357 / 4357 | 4131 × 4 |
| 1440 | 4411 / 4392 / 4392 / 4392 | 4166 × 4 |
| 1920 | 4446 / 4428 / 4428 / 4428 | 4202 × 4 |

Correction : à partir de 1100 px, chaque titre de colonne a une hauteur réservée de deux lignes (`min-height: 2.8em`). Le texte des titres n'a pas changé. Les points de rupture à 900 et 600 px sont inchangés.

## 7. Texte écrit en dur (sans JavaScript)

Le texte extrait de index.html, scripts et styles retirés, contient tous les éléments demandés : étiquette, titre, paragraphe, texte d'exemple « ton@email.com », texte du bouton, les 4 titres de colonnes, les 18 libellés et leurs href, les deux encadrés, la phrase de la marque, la ligne « © 2026 COMPAREA (comparea.eu) » et la ligne « Données frais vérifiées en Octobre 2026 ».

**Mots visibles sur toute la page** (navigateur, 1440 px) :

| | Sans JavaScript | Avec JavaScript |
|---|---|---|
| Après | 513 | 529 |

Avant, il y avait 574 mots avec JavaScript ; la différence correspond aux textes retirés. Ton chiffre de 1 262 sur la v6 incluait l'ancienne FAQ construite en JavaScript, remplacée depuis par la FAQ en HTML (v7). La date est désormais dans le HTML ; le JavaScript n'ajoute plus que le podium et le bloc chiffré du hero.

**Mois de la date** : « Octobre 2026 », identique à `var maj = 'Octobre 2026';` dans donnees-comparea.js. Le commentaire « Mettre à jour à la main avec la valeur maj du fichier de données » est placé juste avant. **Il faut changer les deux ensemble.**

## 8. Visiteur neuf et visiteur de retour (attente de 5 s)

| Cas | Bandeau | Panneau | « Prochain contrôle » | localStorage après chargement |
|---|---|---|---|---|
| Profil vierge | non | non | non | vide |
| comparea_last_check fixé il y a 150 jours | non | non | non | seulement la clé posée pour le test, inchangée |

Avant la modification, un visiteur neuf recevait `comparea_last_check`. Aucun autre usage de localStorage n'existe dans index.html.

## 9. Formulaire (fetch simulé, aucune requête vers Brevo)

| Cas | Résultat |
|---|---|
| Adresse valide | Pendant l'envoi : bouton désactivé, texte « ... ». Ensuite, message « ✓ Merci ! Tu recevras mes prochains guides par email. » (classe success, turquoise), bouton « ✓ Inscrit ». gtag est appelé **une fois** avec `generate_lead`, `{method: 'newsletter_brevo', form_location: 'accueil'}`. |
| Échec du fetch | Message « Une erreur est survenue. Réessaie dans un instant. » (classe error, rouge), bouton réactivé « S'inscrire → ». gtag n'est pas appelé. |
| Adresse invalide | Le navigateur bloque l'envoi (validation native). Aucune requête, aucun message. |

**submitBrevo** : diff avant/après **vide**. Les classes `nl-msg`, `success` et `error` sont conservées.

## 10. Liens du pied de page (avant = après)

| # | Libellé | href | Fichier présent |
|---|---|---|---|
| 1 | méthodologie (encadré) | methodologie.html | oui |
| 2 | Meilleure plateforme crypto en France | meilleure-plateforme-crypto-france-2026.html | oui |
| 3 | Comparer 2 plateformes crypto | comparer-2-plateformes-crypto.html | oui |
| 4 | Binance vs Coinbase : le comparatif | binance-vs-coinbase.html | oui |
| 5 | Kraken avis | kraken-avis-2026.html | oui |
| 6 | Calculateur et comparatif des frais crypto | calculateur-frais-crypto.html | oui |
| 7 | Frais d'achat crypto par carte bancaire | frais-achat-crypto.html | oui |
| 8 | Frais crypto : le guide complet | frais-crypto-guide-2026.html | oui |
| 9 | Comment acheter du Bitcoin en France | comment-acheter-bitcoin-france.html | oui |
| 10 | Fiscalité crypto en France | fiscalite-crypto-france-2026.html | oui |
| 11 | Crypto sans KYC en France | #faq | ancre présente (section FAQ) |
| 12 | Décryptage crypto : définitions simples | glossaire.html | oui |
| 13 | Méthodologie | methodologie.html | oui |
| 14 | Blog | blog.html | oui |
| 15 | À propos | a-propos.html | oui |
| 16 | Contact | mailto:comparea.eu@gmail.com | (adresse e-mail) |
| 17 | Mentions légales | mentions-legales.html | oui |
| 18 | Confidentialité | mentions-legales.html#donnees-personnelles | oui, l'ancre existe maintenant |

Les listes avant et après sont identiques, comparées automatiquement à 1440 et 390 px.

## 11. Clavier, bouton ↑, console

- **Clavier** : Tab parcourt le champ, le bouton, puis les 18 liens du pied de page, et enfin le bouton ↑. L'anneau de focus (2 px turquoise) est visible partout ; avant, il était absent sur le champ et réduit à l'anneau par défaut du navigateur sur les liens.
- **Bouton ↑ (non modifié)**, à 320 et 390 px :
  - formulaire au milieu de l'écran : il ne recouvre rien ;
  - en bas de page : il ne recouvre aucun lien ;
  - **mais quand le formulaire arrive tout en bas de l'écran**, il recouvre le bord droit du bouton « S'inscrire gratuitement » (le bouton ↑ occupe les 44 × 44 px en bas à droite, à 24 px du bord). C'est seulement signalé ; le bouton ↑ n'est pas modifié, comme demandé. Captures `bouton-haut-*-formulaire_bas.png`.
- **`node --check`** : OK sur les 5 scripts en ligne. **Console** : aucune erreur, à part le blocage volontaire de Google Analytics.
- **Défilement horizontal** : 0 px à 1440, 820, 390 et 320.

## 12. Skills

- **RÈGLE 1** :
  - mobile-native : champ à 16 px minimum au téléphone, survol réservé à la souris, appui `:active`.
  - emil-design-eng : `scale(0.97)` à l'appui conservé, aucune nouvelle animation.
  - fix-layout-shift : place du message réservée, hauteur constante mesurée.
  - break-ui : 320 px avec le message d'erreur le plus long (2 lignes).
- **RÈGLE 5** : ui-ux-pro-max utilisé (recherche « form input placeholder label newsletter »). Il recommande une **étiquette visible au-dessus du champ** : non ajoutée, car la commande interdit tout nouveau texte. À décider de ton côté.
- Impeccable, prototype et learn-taste : non utilisés.
