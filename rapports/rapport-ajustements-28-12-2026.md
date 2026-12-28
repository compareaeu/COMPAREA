# Ajustements du 28/12/2026 (base : aperçu v11)

Rien n'a été téléversé.

## Fait
1. Phrase « En décembre 2026, mon trio de tête est… » retirée sous l'introduction.
2. « Double vérification à la connexion (mot de passe + code) » : critères, FAQ, JSON-LD et avis Kraken. Infobulle mise à jour, nouvelle formule reconnue.
3. Cases du classement : bouton « Voir les N autres » et son code retirés. « Voir le détail » montre tous les avantages et inconvénients, puis les 7 notes et leur poids (aucune pour Binance). Les notes sont dans `donnees-comparea.js`. Les 10 scores recalculés sont identiques.
4. Infobulles : spread (définition actuelle), staking, produit dérivé, futures et levier (tes textes). Jamais dans les titres, les liens, le menu ou le pied de page. « Performances futures » (avis Kraken) reste sans infobulle : ce n'est pas le produit.
5. Les profils demandés sont changés dans `donnees-comparea.js`.

## Libellés qui semblent contredire la règle (non changés)
| Plateforme | Libellé | Profil actuel | Pourquoi |
|---|---|---|---|
| Bitvavo | Frais de trading de base : de 0,15 % à 0,25 % | Tous profils | La même ligne est « Trader » chez OKX, Bybit et Binance |
| Crypto.com | Carte Visa avec cashback en crypto | Tous profils | Carte = Débutant |
| Bybit | Carte Mastercard Bybit | Tous profils | Carte = Débutant |
| Trade Republic | 2,77 € perdus sur un aller-retour de 100 € par virement… | Débutant | Virement = Tous profils |

## À décider
- « 100 000 € » (Bitvavo) peut se couper entre « 100 » et « 000 » sur téléphone. C'était déjà le cas.
- Avis Kraken : « (mot de passe + code) (2 min) », deux parenthèses à la suite.
- FAQ « Par quoi remplacer Binance ? » : elle dit toujours « Mon trio de tête : … ».
- Arrivée directe sur la case Kraken, réseau lent, 390 px : décalage de 0,153 contre 0,131 en v11 (les mots en gras changent une ligne quand la police arrive). Le corriger touche au chargement des polices.

## Contrôles
- 14 pages à 320, 390 et 1280 px : aucun débordement, aucune erreur.
- Infobulles testées au toucher et au clavier.
- Texte navy sur or, argent et bronze : contraste d'au moins 4,79 (seuil d'accessibilité : 4,5).
- Décalage au chargement, page de classement : 0,028 à 390 px (v11 : 0,035), 0,008 à 1440 px (inchangé).
- Pas testé sur un vrai téléphone.

## Fichiers
- Aperçu : `apercu-meilleure-plateforme-crypto-france-2026-v12.html`.
- Captures : `captures-ajustements-28-12-2026/`.
- ZIP : envoyé dans la conversation, non enregistré dans le dépôt. L'ordre de téléversement est dans son LISEZ-MOI.
- Le guide des frais n'a pas changé (MiCA et AMF seulement, mesure en cours).

## Skills
fix-layout-shift, break-ui, emil-design-eng, mobile-native, ui-ux-pro-max. Impeccable : non.
