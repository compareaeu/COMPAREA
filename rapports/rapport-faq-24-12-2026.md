# FAQ de l'accueil : refonte complète (commande du 24/12/2026)

Branche `refonte-motion`. Rien n'a été téléversé. Fichiers modifiés : `refonte/index.html`, `refonte/infobulles.js`, `refonte/refonte-test.html` (copie noindex régénérée).
Aperçu : `rapports/apercu-accueil-podium-v7.html`. Captures : `rapports/captures-faq-v7/`.

## 1. Écarts entre la commande et le code réel

| Point | Ce que dit la commande | Ce que contient le code |
|---|---|---|
| Ancienne FAQ | Tableau JS FAQS, #faqList, onclick, FAQPage | Exact : 8 questions dans `FAQS`, `renderFAQ()` + `toggleFAQ()` (onclick sur `.faq-q`), FAQPage injecté en JS. Tout est retiré. |
| Composant d'infobulles | Peut-être dupliqué | **Non dupliqué** : un seul fichier `refonte/infobulles.js`, chargé par 16 pages (15 pages + refonte-test). L'ajout de spread et kyc est donc visible par toutes ces pages, mais seul index.html balise ces deux mots : aucune autre page ne change (vérifié avant/après). |
| Tableau des plateformes de l'accueil | « chaque plateforme du tableau de index.html » | **L'accueil n'a plus de tableau** (retiré lors des lots précédents). Le contrôle des coûts d'achat est fait sur `donnees-comparea.js` (voir § 7). |
| Bandeau « Mes guides » (demande ajoutée en cours) | À retirer sous « Comment acheter… » | **Déjà retiré de la refonte** le 23/12 (commit a0d9cfb, aperçu v5), avec ses 4 liens. Il reste en ligne sur comparea.eu tant que la refonte n'est pas téléversée. Rien d'autre à retirer. |

## 2. Zones modifiées (diff)

1. `index.html`, CSS : le bloc `/* ═══ FAQ ═══ */` est remplacé au même endroit. Les anciennes règles `.faq-q`, `.faq-icon`, `.faq-body-inner`, `.faq-item.open` et `max-height: 400px` sont supprimées : un grep confirme que rien d'autre dans index.html ne les utilisait. Les autres pages ont leur propre CSS et ne sont pas concernées.
2. `index.html`, HTML : la section `#faq` est réécrite.
3. `index.html`, JS : suppression du tableau `FAQS`, de `renderFAQ()` / `toggleFAQ()` / `renderFAQ();`, et de `ldFAQ` / `s2` (FAQPage).
4. `infobulles.js` : ajout des définitions `spread` et `kyc`, et mise à jour du commentaire d'en-tête. Rien d'autre.
5. `refonte-test.html` : copie régénérée.

Classes réutilisées : `section`, `section-alt`, `container`, `section-header center`, `sec-label`, `sec-title`, `faq-list`, `faq-item`, `faq-body`, `vh` (texte masqué), `infobulle`. Classes nouvelles : `faq-link`, `faq-chevron`.

## 3. Mesures (tailles et contrastes)

Fond de la section : #0f1d35 (var(--navy2)).

| Élément | 1440 px | 390 px | Contraste |
|---|---|---|---|
| Question (Outfit 700, blanc) | 20 px | 17 px | 16,8:1 |
| Réponse (Outfit 400, interligne 1,6) | 18 px | 16 px | 14,4:1 |
| Lien (turquoise, gras) | 18 px | 16 px | 10,4:1 |
| Terme à infobulle | 18 px | 16 px | 10,4:1 |
| Hauteur de la zone cliquable (question) | 56 px | 99 px (3 lignes) | — |
| Hauteur du lien | 44 px | 44 px | — |

- Anneau de focus : 2 px solid #00e5c4 sur les questions, les liens et les termes.
- Chevron : rotation de 180° en 200 ms. Il est immobile en mouvement réduit (durée 0 s).

**Hauteur de la section à 390 px** : 1 068 px au repos, 2 291 px tout ouvert. À 320 px : 1 151 et 2 593 px.

**Débordement horizontal** : 0 px aux largeurs 320, 360, 375, 414, 480, 600, 700, 768, 1024, 1180, 1280 et 1440. Aucun texte coupé, aucun `overflow` caché ni `max-height` dans la section.

## 4. Nombre de mots et liens

| Q | id | Mots | Lien | URL | Type | Fichier | #etapes |
|---|---|---|---|---|---|---|---|
| 1 | faq-fiable | 30 | Voir la liste blanche de l'AMF → | https://www.amf-france.org/fr/espace-epargnants/proteger-son-epargne/listes-blanches | externe, nouvel onglet | — | — |
| 2 | faq-frais | 55 | Voir le détail de mes tests → | frais-achat-crypto.html | interne | présent | — |
| 3 | faq-timing | 40 | **aucun** (aucun élément .faq-link vide) | — | — | — | — |
| 4 | faq-kyc | 42 | Voir les 5 étapes pour acheter du Bitcoin → | comment-acheter-bitcoin-france.html#etapes | interne | présent | présent |
| 5 | faq-binance | 50 | Lire mon comparatif Binance et Coinbase → | binance-vs-coinbase.html | interne | présent | — |
| 6 | faq-impots | 56 | Lire mon guide de la fiscalité crypto → | fiscalite-crypto-france-2026.html | interne | présent | — |

Toutes les réponses font 60 mots au plus. Le lien vers #faq du pied de page n'a pas changé.

## 5. Infobulles

| Contrôle | 1440 px | 390 px | 320 px |
|---|---|---|---|
| AMF (Q1, Q5) et MiCA (Q5) balisés automatiquement dans les `<p>` | oui | oui | oui |
| Bulles dans les questions (summary) ou dans les liens | 0 | 0 | 0 |
| spread : survol, clic, clavier | oui | toucher et clavier : oui | oui |
| KYC : survol, clic, clavier | oui | toucher et clavier : oui | oui |
| Bulle ouverte dans un details qu'on vient d'ouvrir | oui | oui | oui |
| Bulle entièrement dans l'écran | oui | oui | oui (8 → 312 px) |

- Le « KYC » de la question 4 reste du texte simple.
- **Autre page inchangée** : sur comparer-2-plateformes-crypto.html et comment-acheter-bitcoin-france.html, mêmes termes balisés, même bulle, même police avant et après. Sur comparer, la capture est identique au pixel près. Sur comment-acheter, elle est identique à l'œil : le petit écart de pixels vient du rendu.

## 6. Autres vérifications

- **Clavier** : Tab passe question 1 → AMF → lien → questions 2 à 6. Entrée ouvre, Espace ferme puis rouvre. Le focus est visible partout.
- **Sans JavaScript** : les 6 questions et leurs textes sont présents. La question 4 s'ouvre au toucher. Aucune bulle : les mots restent du texte normal.
- **Arrivée par #faq** (clic sur le lien du pied de page) : à 1440 px, le titre est à 261 px, sous l'en-tête qui finit à 107 px. À 390 px, il est à 257 px, sous l'en-tête qui finit à 103 px. Le titre est visible dans les deux cas.
- **JSON-LD** : avant, `WebSite` et `FAQPage` ; après, `WebSite` seul. Le JSON-LD WebSite est intact.
- **Console** : aucune erreur, à part le blocage volontaire de Google Analytics pendant les tests.
- **`node --check`** : OK sur les 5 scripts en ligne, sur infobulles.js et sur donnees-comparea.js.
- **Aperçu v7** ouvert depuis le disque : noindex, sections hero → podium → acheter → faq → newsletter → pied de page, infobulles actives, aucune erreur.

## 7. Contrôles en lecture seule (rien n'a été corrigé)

**Coût d'achat par plateforme (`donnees-comparea.js`)**

| Plateforme | fees.buy | table.buy | Remarque |
|---|---|---|---|
| Binance | **null** | 1.8% | buyNote « Non dispo », france : false |
| Coinbase | 4.86 | 3.99% | |
| Kraken | 6.68 | 6.68% | |
| Bitpanda | 1.86 | 0.99% | |
| OKX | 1.99 | 1.99% | france : « à confirmer » |
| Crypto.com | 5.31 | 2.99% | |
| Bitvavo | 1.25 | 1.25% | |
| Coinhouse | 2.63 | 1.99% | |
| Trade Republic | 2.01 | 2.01% | |
| SwissBorg | 2.25 | **2,25%** | buyNote « Coût caché non publié ». Seule valeur écrite avec une virgule. |

- Aucune valeur vide ni égale à 0. Seule valeur nulle : Binance (`fees.buy` null).
- Pour info : `fees.buy` et `table.buy` diffèrent chez Coinbase, Bitpanda, Crypto.com et Coinhouse.

**Phrases « exonéré si gains < 305 € »**
- `comment-acheter-bitcoin-france.html`, ligne 994 : « Flat tax sur les gains lors d'une cession (vente, échange). **Exonéré si gains < 305€/an.** » Le seuil porte en réalité sur le total des ventes, pas sur les gains : c'est en contradiction avec la Q6 et avec la page fiscalité.
- `comment-acheter-bitcoin-france.html`, ligne 1034 : « … (flat tax 31,4%, **exonéré sous 305€/an**) ». La phrase est ambiguë (ventes ou gains ?).
- `fiscalite-crypto-france-2026.html` : rien à signaler. Elle parle bien du « total des cessions » et met même en garde contre cette confusion.

**« Tout savoir sur les exchanges » et anciennes questions encore présentes dans le dépôt**
- `index-original.html` (titre et 3 anciennes questions) : à ne pas toucher.
- Les aperçus `rapports/apercu-accueil-podium.html` et v2 à v6 : archives.
- `refonte/meilleure-plateforme-crypto-france-2026.html`, ligne 947 : « Quelle est la meilleure plateforme crypto pour débuter en France ? ». Cette question appartient à la FAQ propre à cette page.

## 8. Skills

- **RÈGLE 1** :
  - mobile-native : `(hover: hover) and (pointer: fine)` pour le survol, `:active` pour le toucher, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`.
  - emil-design-eng : transition limitée à `transform`, 200 ms, courbe ease-out `cubic-bezier(0.23,1,0.32,1)`, aucune autre animation.
  - fix-layout-shift : un accordéon qui s'ouvre au clic n'est pas un décalage ; le texte est statique, donc rien ne bouge au chargement.
  - break-ui : test de 320 à 1440 px avec les textes réels, les plus longs étant Q6 et le titre.
- **RÈGLE 5** : ui-ux-pro-max utilisé (recherches « accordion faq accessibility » et « touch target focus ring » : contraste ≥ 4,5:1, cibles ≥ 44 px, focus visible). Ses recommandations ne passent pas avant les règles 2 et 3 : aucune couleur ni police nouvelle.
- Impeccable, prototype et learn-taste : non utilisés.

## 9. Suite : phrases sur les 305 € corrigées (accord d'Eder du 24/12/2026)

Fichier `refonte/comment-acheter-bitcoin-france.html` :

- **Ligne 993 (encadré « Plus-values »)**
  - Avant : « Flat tax sur les gains lors d'une cession (vente, échange). Exonéré si gains < 305€/an. »
  - Après : « Flat tax sur tes gains quand tu vends tes cryptos contre des euros. Rien à payer si le total de tes ventes ne dépasse pas 305 € sur l'année. »
- **Ligne 1034 (FAQ de la page)**
  - Avant : « … (2) déclarer les plus-values lors de ventes (flat tax 31,4%, exonéré sous 305€/an). »
  - Après : « … (2) déclarer tes ventes de cryptos contre des euros (flat tax 31,4% sur le gain ; rien à payer si le total de tes ventes ne dépasse pas 305 € sur l'année). »

Chiffres inchangés (31,4% et 305 €). Aucune autre mention de 305 € sur la page, données structurées comprises. Affichage vérifié à 1440 et 390 px : rien ne déborde, aucune erreur.
