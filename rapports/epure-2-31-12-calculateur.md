# Calculateur : épure, 2e passe (31/12/2026)

Branche `refonte-motion`. Rien en ligne. Aperçu : `apercu-calculateur-frais-crypto-v11.html`. Captures 390×760 : `captures-calculateur-31-12-epure2/`.

## Fait

1. Plus de cadre « Le moins cher » : le classement suit les questions. L'annonce pour les lecteurs d'écran reste.
2. Titre du comparatif, date du haut et phrase « En décembre 2026… » retirés. Une petite ligne les remplace. Par carte : « Bitpanda (Bitcoin) ».
3. Déposer : un seul cadre (0 €, 9 logos, virement) et la phrase Bybit. Ni montant, ni classement.
4. Les trois blocs d'explications sont retirés. Les deux liens, Binance, partenaires et risques restent. La page n'avait pas de données structurées FAQ.
5. Logos aux couleurs officielles (tableau ci-dessous).
6. Titres : 0,03em, interligne 1,15.

## Hauteur de page à 390 px (avant → après)

| Vue | Avant | Après |
|---|---|---|
| Carte, 100 € | 2 885 | 2 399 |
| Virement, tout de suite | 3 421 | 2 926 |
| Virement, à mon prix | 3 430 | 2 934 |
| Déposer | 3 232 | 2 244 |
| Retirer | 3 209 | 2 704 |

À 390×760 sans défiler, la 2e plateforme finit à 692 px (carte), 752 px (virement) et 670 px (retrait).

## Logos

| Plateforme | Couleur | Source |
|---|---|---|
| Bitpanda | blanc (noir à l'origine) | fichier du logo, cdn.bitpanda.com |
| Bybit | blanc, « I » orange #FF9C2E | logo d'en-tête de bybit.com/en/press, version fond sombre |
| Bitvavo | bleu #0051FF | dépôt officiel Bitvavo (bitvavo.com refuse les requêtes automatiques) |
| Coinhouse | blanc, **non vérifié** | coinhouse.com refuse les requêtes automatiques |
| Trade Republic | blanc (noir à l'origine) | logo d'en-tête de traderepublic.com/fr-fr |
| Coinbase | bleu #0052FF | système de design Coinbase, cds.coinbase.com |
| Kraken | violet #7132F5 | logo d'en-tête de kraken.com |
| OKX | blanc | logo d'en-tête de okx.com/en-eu |
| Crypto.com | blanc | logo d'en-tête de crypto.com/en, version fond sombre |
| SwissBorg | vert #35B98A | logo d'en-tête de swissborg.com |

Kraken, Coinbase et Bitvavo sont les moins contrastés (2,8 à 2,9:1 sur le fond des lignes) : visibles, laissés en couleur.

## Logos encore en blanc sur les autres pages

« Devraient être en couleur » : ceux dont la couleur officielle n'est pas le blanc ou le noir.

| Page | Blancs à juste titre | Devraient être en couleur |
|---|---|---|
| Accueil, podium | Bitpanda, Trade Republic | aucun |
| Accueil, fiches ouvertes depuis la ronde | Bitpanda, Crypto.com, OKX, Trade Republic | Bybit (« I » orange) |
| Classement | Bitpanda, Crypto.com, OKX, Trade Republic | Bybit |
| Frais d'achat | Bitpanda, Crypto.com, OKX, Trade Republic | Bybit |
| Comparer 2 plateformes | Bitpanda, Crypto.com, OKX, Trade Republic | Bybit, Kraken |
| Méthodologie | Bitpanda, Crypto.com, OKX, Trade Republic | Bybit, Kraken, Coinbase, Bitvavo |
| Comment acheter | Bitpanda, Crypto.com | Kraken |
| Avis Kraken | aucun | Kraken, Bitvavo (une fois) |

Coinhouse est aussi en blanc sur l’accueil (fiches), le classement, les frais d’achat, Comparer et la méthodologie : à vérifier.

Là où Kraken et SwissBorg sont en couleur ailleurs, ce sont les anciennes teintes (#5741D9 et #01C38D).

## Ce que je n'ai pas pu tenir

- Coinhouse : couleur officielle non vérifiée, leur site bloque.
- Coinbase et Bitvavo : la couleur vient d'une source officielle de la marque, pas de leur site grand public.
- La petite ligne tient sur deux lignes à 390 px (texte de 16 px).

## Choix faits, à confirmer

- Retirer : la ligne dit seulement « Relevés en décembre 2026. » (le coût caché concerne les achats).
- Déposer : logos sans noms et aucune date visible.
- Après un virement : la phrase « d'abord tu déposes des euros… » et l'explication des deux choix passent sous le classement, pour voir deux plateformes.
- Le second lien est raccourci au texte que tu as écrit : « Combien coûte un achat de 100 € par carte ».
- Pictogramme Crypto.com : hexagone plein chez nous, hexagone en contour sur leur site.

## À décider

1. Aligner les logos des autres pages sur ceux du calculateur ?
2. Retirer la phrase « d'abord tu déposes des euros… » ?
3. La bulle « spread » dit « déjà compris dans le prix affiché » à côté de « Coût caché (spread) non compris ». Proposition : « Il se cache dans le prix de la crypto, pas dans la ligne des frais. »

## Réglage de ton environnement

16 adresses de marques ajoutées avec ton accord (deux cartes). Elles restent jusqu'à ce que tu demandes leur retrait.

## Contrôles

Aucune erreur de page, aucun débordement, aucun décalage après action. Testés : 1 €, 1 000 000 €, montant illisible ou vide, sans JavaScript, animations réduites, texte à 200 %, clavier. Vérifié dans Chromium, pas sur un vrai téléphone.
