# Classement : fiches rangées par rubrique, avec un sommaire cliquable (25/12/2026)

Branche `refonte-motion`. **Ce n'est qu'une proposition.** La vraie page (`refonte/meilleure-plateforme-crypto-france-2026.html`) et les données (`refonte/donnees-comparea.js`) ne changent pas, parce que les faits et chiffres nouveaux du CSV attendent ton accord (règle 2). Rien n'a été téléversé.

- **Aperçu** : `rapports/apercu-classement-fiches-v1.html`. Il s'ouvre d'un double-clic, sans le site. La barre du bas propose deux vues : « Vue du site » et « Relecture (N° du CSV) ».
- **Captures** : `rapports/captures-fiches-v1/` (9 captures).
- **Prêt à intégrer après ton accord** : `rapports/proposition-fiches-v1/`, qui contient le fichier de données des fiches et le correctif de la page.
- **Mise à jour du 25/12/2026, après le retrait des émojis** : la proposition a été recalée sur la page sans émojis. Le correctif s'applique à la page actuelle et redonne exactement la copie de travail. 142 contrôles réussis, 0 échec. L'aperçu a été refait. Les 9 captures datent d'avant le retrait des émojis : seuls les émojis de la page les différencient.
- **Mise à jour du 25/12/2026, après le retrait des soulignements au clic** : la proposition a été recalée sur la page corrigée (soulignements retirés, espace insécable avant « ? »). Le correctif s'applique à la page actuelle et redonne exactement la copie de travail ; ses lignes ajoutées et retirées n'ont pas changé, seul le contexte autour a bougé. 142 contrôles réussis, 0 échec. Fiches ouvertes, aucun soulignement n'apparaît au survol, au clic ou au toucher (332 éléments testés, ordinateur et téléphone). Décalages au chargement inchangés : 0,029 au téléphone, 0,001 sur ordinateur. L'aperçu a été refait.
- **Mise à jour du 25/12/2026, après les 7 corrections** : la proposition a été recalée sur la page corrigée. Le correctif s'applique à la page actuelle et redonne exactement la copie de travail. Elle suit maintenant la règle des espaces insécables : 2 dans le correctif (« Profil : », et « Avantage : » lu par les lecteurs d'écran) et 19 dans `fiches-comparea.js`. La recherche des arguments traite l'espace insécable comme une espace normale : sinon, un visiteur ayant l'ancien fichier de données en cache aurait perdu 6 lignes de ses fiches. 142 contrôles réussis, 0 échec ; aucun signe de ponctuation en début de ligne dans les 10 fiches ouvertes, à 11 largeurs. L'aperçu a été refait. Détail : `rapports/rapport-7-corrections-25-12-2026.md`.

## Ce que voit le visiteur

- **Fiche fermée** : le même aperçu qu'aujourd'hui (3 avantages, 3 inconvénients, textes identiques). Le bouton « Tout voir (N autres) » devient « Voir la fiche complète ».
- **Fiche ouverte**, de haut en bas :
  1. le titre « Fiche complète de Bitvavo », qui remplace « Avantages et inconvénients de Bitvavo » ;
  2. une phrase en bref ;
  3. le **sommaire**, en 5 puces : Identité, Frais, Sécurité, Pratique, Pour qui ;
  4. les 5 rubriques : Carte d'identité, Frais : ce que tu paies vraiment, Sécurité, Côté pratique, Pour qui, pas pour qui.
- **Clic sur une puce** : la page défile en douceur jusqu'à la rubrique, qui s'arrête juste sous l'en-tête. Le bouton retour du navigateur ramène à la rubrique précédente.
- **Rangement par rubrique** : chaque avantage et chaque inconvénient existant va dans sa rubrique, avec son + ou son − et son profil. Les faits neutres (origine, garde des cryptos, moyens de paiement…) s'affichent sous la forme « Champ : valeur », sans signe. Si un argument n'entrait dans aucune rubrique, il irait dans « Autres points » : ce cas ne se présente pas aujourd'hui.
- **Binance** : 3 rubriques (Identité, Frais, Sécurité) et pas de phrase en bref.
- **Lien direct vers une rubrique** : `…#classement-kraken-securite` ouvre la fiche Kraken sur sa rubrique Sécurité. C'est pratique pour un lien depuis un guide ou un article.

## Choix de mise en page

- **Puces plutôt qu'une liste** : le sommaire tient sur 1 rangée sur ordinateur et sur tablette, et sur 2 rangées (3 + 2) au téléphone, même à 320 px. Il prend donc très peu de place.
- **Cibles faciles à toucher** : 40 px de haut à la souris, 44 px au doigt, au moins 8 px entre deux puces.
- **Design system respecté (règle 3)** : turquoise, navy, blanc et le gris déjà présent sur la page. Titres de rubrique en Bebas Neue, texte en Outfit. Aucune couleur ni police nouvelle.
- **Ordinateur** : le titre de la rubrique est à gauche et le contenu à droite, pour trouver la rubrique d'un coup d'œil. **Téléphone** : le titre est au-dessus du contenu.
- **Au toucher** : la puce s'enfonce légèrement (160 ms), sans flash gris. Le survol (fond plus clair) n'existe qu'à la souris, pour qu'aucune puce ne reste « allumée » au téléphone.
- **Réglage « moins d'animations » de l'appareil** : la page saute directement à la rubrique au lieu de défiler. Ce réglage s'applique aussi à la table des matières déjà présente sur la page.
- **Typographie, à l'affichage seulement** : « 100 000 € », « 0,25 % » ou « n° A2026-013 » ne sont jamais coupés en fin de ligne, aucune ligne ne commence par « : » ou « ; », et aucun mot ne reste seul sur la dernière ligne. Les textes et les chiffres eux-mêmes ne changent pas.
- **Lecteurs d'écran et clavier** :
  - le sommaire est annoncé « Sommaire de la fiche Bitvavo » ;
  - chaque rubrique est une section avec un titre ;
  - les signes sont lus « Avantage : » et « Inconvénient : » ;
  - à l'ouverture, le focus va sur le titre de la fiche, et le contour de focus reste visible.
- **Recherche dans la page (Ctrl+F)** : elle trouve aussi le texte des fiches fermées et ouvre la bonne fiche. Ce mécanisme existait déjà sur la page et il est conservé.
- **Filet de sécurité** : si le nouveau fichier de données manque, la page affiche l'ancienne liste « Avantages et inconvénients ». Rien ne casse.

## Contrôles

Résultat : 142 contrôles réussis, 0 échec, aucune erreur JavaScript. Tests faits à 1440, 820 (tablette tactile), 390 et 320 px, et avec un zoom à 200 %.

| Test | Résultat |
|---|---|
| Fiches et boutons | 10 fiches et 10 boutons « Voir la fiche complète ». Aucun défilement horizontal, que les fiches soient fermées ou toutes ouvertes. Aucun identifiant en double. |
| Clic sur le sommaire (1440 et 390) | Chaque puce mène à sa rubrique, qui s'arrête 16 px sous l'en-tête et reste visible. Le retour arrière ramène à la rubrique précédente. |
| Liens directs | `#classement-trade-republic`, `#classement-kraken-securite`, `#classement-okx-frais` : la fiche s'ouvre et la cible arrive sous l'en-tête. Avec une rubrique absente (`#classement-binance-pratique`), rien ne s'ouvre. |
| Clavier | Entrée sur le bouton : le focus va sur « Fiche complète de Bitvavo ». Tab : « Identité », avec un contour visible, puis « Frais ». Entrée : la rubrique Frais arrive sous l'en-tête. |
| Moins d'animations | Saut direct, sans fondu ni enfoncement. |
| Aperçu fermé | Textes identiques à ceux de la page actuelle, pour les 10 fiches. |
| Survol | La puce garde sa taille : seul le fond change, sans soulignement. |
| Ctrl+F (lien `#:~:text=Plus de 400`) | La fiche Bitvavo s'ouvre. |
| Sans le fichier des fiches | L'ancienne liste revient. |
| Typographie | À toutes les largeurs : 0 nombre coupé, 0 mot seul, 0 ligne qui commence par une ponctuation. Les seules coupures sont des coupures normales au tiret, à 320 px : « aller-retour » et « (anti-blanchiment) ». |
| Décalages au chargement (connexion lente, cache vidé, processeur ralenti au téléphone) | Mêmes valeurs avant et après : 0,029 au téléphone, 0,001 sur ordinateur (le seuil de Google est 0,1), mesurées sur la page sans émojis. Avant le retrait des émojis, c'était 0,045 et 0,008, là aussi identiques avant et après. Ces petits décalages existent déjà sur la page actuelle, à l'arrivée de la police. La proposition n'en ajoute aucun. Clic sur le sommaire et survol : 0 décalage. |
| Aperçu ouvert comme fichier local | Le sommaire et la vue relecture fonctionnent (10 fiches ouvertes, 139 lignes numérotées). |

## Limites

- Les tests ont été faits dans Chromium (le moteur de Chrome), avec un téléphone simulé. Il faudra confirmer sur un vrai iPhone et un vrai Android avant la mise en ligne, surtout le toucher des puces et l'arrivée des rubriques sous l'en-tête.
- Les navigateurs qui ne gèrent pas encore `hidden="until-found"` ne trouvent pas, avec Ctrl+F, le texte d'une fiche fermée. C'est déjà le cas sur la page actuelle. Le bouton, le sommaire et les liens directs fonctionnent partout.

## À valider avant toute intégration

1. **Le principe** : les rubriques, le sommaire et les libellés « Voir la fiche complète » et « Fiche complète de X ».
2. **Les lignes du CSV** (`rapports/fiches-plateformes-brouillon-25-12-2026.csv`), qui contiennent les faits et chiffres nouveaux (règle 2). Points encore ouverts :
   - TR-12, CR-05 et TR-05 ;
   - le support en français d'OKX, Crypto.com et SwissBorg ;
   - l'achat par carte à 1,99 % chez OKX ;
   - les lignes « Aucun piratage connu ».

   Pour les lignes en écart, l'aperçu affiche la valeur actuelle du site, et la vue relecture montre la proposition.
3. **Le nouveau fichier** `refonte/fiches-comparea.js`, chargé uniquement par la page de classement, avec le numéro de version `?v=2026-12-25`.

Pour répondre, les numéros du CSV suffisent, par exemple « TR-12 : d'accord » ou « TR-05 : garder le texte actuel ».

**Lignes absentes de l'aperçu** :
- CR-05 : en attente de ton accord, et le site n'a pas de valeur actuelle pour cette ligne ;
- CR-06, OK-05, SB-10 et BN-01 : marquées « Ne pas afficher » dans le brouillon.

La vue relecture les liste sous chaque fiche.

## Le jour de l'intégration, après ton accord

- **Pas de double saisie** : le nouveau fichier ne recopie pas les avantages et inconvénients. La fiche les reprend dans `donnees-comparea.js` à partir du début de leur texte. Un chiffre corrigé dans `donnees-comparea.js` est donc aussi corrigé dans la fiche. Deux exceptions :
  - TR-05, dont le texte est reformulé (à valider) ;
  - CH-02, qui remplace l'argument « Société française, basée à Paris ».
- **Correctif** : `proposition-fiches-v1/meilleure-plateforme-crypto-france-2026.patch` part de la page du commit 96eee75. Appliqué à cette page, il redonne exactement la version testée (vérifié).
- **Téléversement** : d'abord `fiches-comparea.js`, puis la page. L'ordre inverse ne casse rien non plus : en attendant, la page afficherait l'ancienne liste.

## Skills

- **RÈGLE 1** :
  - fix-layout-shift : décalages mesurés avant et après, en connexion lente, au téléphone et sur ordinateur, au chargement et après les clics.
  - break-ui : fiche réduite (Binance), textes les plus longs, 320 px, zoom à 200 %, tablette tactile.
  - emil-design-eng : enfoncement à 0,97 au toucher (160 ms, courbe de sortie rapide), survol réservé à la souris, aucun mouvement avec le réglage « moins d'animations ».
  - mobile-native : cibles de 44 px au doigt, pas de flash au toucher, pas de sélection du texte d'une puce à l'appui long, réaction immédiate au toucher.
- **RÈGLE 5** : ui-ux-pro-max. Ses recommandations suivies : défilement doux, rubrique jamais cachée par l'en-tête fixe (WCAG 2.2 « Focus Not Obscured »), cibles tactiles de 44 px et 8 px d'écart.
- Impeccable, prototype et learn-taste n'ont pas été utilisés.
