/* ═══════════════════════════════════════════════════════════════════════
   COMPAREA — données partagées des plateformes (frais, notes, statuts, liens)
   Source unique lue par toutes les pages : accueil, calculateur, Versus, classement.
   Après chaque modification : changer le numéro ?v=… dans les pages qui chargent ce fichier,
   pour que les navigateurs reprennent la nouvelle version.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {

// Date de la dernière vérification des frais (affichée en bas des pages)
var maj = 'décembre 2026 et janvier 2027';

// Liens partenaires (parrainage)
var liensPartenaires = {
  bitpanda: 'https://www.bitpanda.com/?ref=354824805571018004',
  coinbase: 'https://coinbase.com/join/99WQY8T?src=referral-link',
  crypto: 'https://crypto.com/app/nbz62e7ctg',
  bitvavo: 'https://bitvavo.com/invite?a=2EB3642D10',
  swissborg: 'https://swissborg.com/fr/r/ederliDL3PJGAZ',
  coinhouse: 'https://coinhouse.onelink.me/bCWk/tpvzeow2?deep_link_sub5=TRM84A',
  traderepublic: 'https://refnocode.trade.re/p1rwrs0z'
};

// Site officiel, sans parrainage (commande du 02/01/2027)
var liensOfficiels = { kraken: 'https://www.kraken.com/' };

// Grilles de frais officielles (vérification manuelle)
var grillesFrais = {
  binance:   'https://www.binance.com/fr/fee/schedule',
  coinbase:  'https://www.coinbase.com/fr-fr/legal/fees',
  kraken:    'https://www.kraken.com/fr-fr/features/fee-schedule',
  bitpanda:  'https://cdn.bitpanda.com/terms-and-conditions/cost-transparency-crypto-bitpanda-fr-latest.pdf',
  okx:       'https://www.okx.com/fr/fees',
  crypto:    'https://crypto.com/fr/fees',
  coinhouse: 'https://cms-www.coinhouse.com/wp-content/uploads/2026/12/CH_-GrilleTarifaire_Web_FR_DEC26.pdf',
  bybit:     'https://www.bybit.eu/en-EU/help-center/article/Trading-Fee-Structure'
};

// Notes sur 10 par critère : mêmes valeurs que le tableau de la méthodologie (methodologie.html, « Notes détaillées »).
// score = somme des (note × poids) / 100. Binance (non autorisée en France) n'a pas de notes affichées.
var criteresNotes = [
  { cle:'regulation',   nom:'Régulation',       poids:20 },
  { cle:'securite',     nom:'Sécurité',         poids:18 },
  { cle:'frais',        nom:'Frais',            poids:18 },
  { cle:'facilite',     nom:'Facilité',         poids:15 },
  { cle:'supportFR',    nom:'Support FR',       poids:10 },
  { cle:'offre',        nom:'Offre',            poids:10 },
  { cle:'depotRetrait', nom:'Dépôt et retrait', poids:9 }
];

// Les plateformes
// Calculateur, achat par carte : il lit table.buy (le frais annoncé, sans le coût caché). fees.buy n'y est lu que pour
// buyEchange (SwissBorg), buyMax (Crypto.com), buySurNet (Coinbase) et buyOrdre (Trade Republic).
var plateformes = [
  {
    id:'binance', ancre:'classement-binance', availableFR:false, name:'Binance', letter:'B', tagline:'Non agréée MiCA — PSAN radié (07/2026)',
    color:'#F0B90B', bg:'rgba(240,185,11,0.12)',
    score:5.88, tags:['pro','lowfee'],
    fees:{ spot:0.10, buy:null, withdraw:1.0, deposit:0, maker:0.075, taker:0.10 },
    buyNote:'Non dispo',
    best:'',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Trader', texte:'Le plus grand exchange (plateforme) mondial en volume' },
      { signe:'+', profil:'Trader', texte:'Frais spot de base\u00a0: 0,10\u00a0% (hors France)' },
      { signe:'−', profil:'Tous profils', texte:'Enregistrement PSAN radié le 02/07/2026 (fin du régime sans agrément MiCA)' },
      { signe:'−', profil:'Tous profils', texte:'Pas d\'agrément MiCA\u00a0: Binance France l\'a indiqué à ses clients' },
      { signe:'−', profil:'Tous profils', texte:'Comptes français\u00a0: clôture annoncée au 31/12/2026, délai de retrait passé (selon la presse)' }
    ],
    table:{ spot:'0,10%', buy:'1,8%', withdraw:'≈\u00a01€', kyc:true, france:false, supportFR:false, staking:true, futures:true, beginner:false, note:5.88 }
  },
  {
    id:'coinbase', ancre:'classement-coinbase', availableFR:true, name:'Coinbase', letter:'C', tagline:'Agréé MiCA au Luxembourg\u00a0; site et application en français',
    color:'#0052FF', bg:'rgba(0,82,255,0.12)',
    score:7.42, tags:['debutant','france'],
    notes:{ regulation:9, securite:9, frais:1, facilite:10, supportFR:8, offre:8, depotRetrait:8 },
    fees:{ spot:0.50, buy:3.99, buySurNet:true, buySpread:1, withdraw:0, deposit:0, maker:0.25, taker:0.50 },
    // Par carte, relevé dans l'application le 02/01/2027, sans abonnement : 3,99 % de la somme investie, donc
    // montant payé × 3,99 / 103,99 (100 € → 3,84 € ; 1 000 € → 38,37 €). Spread de 1 % en plus, non compris.
    buyNote:'3,84€ pour 100€',
    buyPartiel:'spread 1\u00a0% en plus',
    best:'Débuter, puis passer à la version avancée (Coinbase Advanced)',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre
    arguments:[
      { signe:'+', profil:'Débutant', texte:'Simple à prendre en main, site et application en français' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA au Luxembourg (20/06/2025)' },
      { signe:'+', profil:'Tous profils', texte:'Dépôt et retrait par virement gratuits' },
      { signe:'+', profil:'Trader', texte:'Plus de 200 cryptos' },
      { signe:'+', profil:'Tous profils', texte:'Société cotée en Bourse (Nasdaq)' },
      { signe:'+', profil:'Tous profils', texte:'Assurance contre le vol, pour une partie des cryptos' },
      { signe:'+', profil:'Trader', texte:'Version avancée (Coinbase Advanced)\u00a0: frais de base de 0,25\u00a0% à 0,50\u00a0%' },
      { signe:'−', profil:'Débutant', texte:'8,66\u00a0€ perdus sur un aller-retour de 100\u00a0€ par carte (septembre 2026)' },
      { signe:'−', profil:'Débutant', texte:'Un coût caché (spread) s\'ajoute aux frais' },
      { signe:'−', profil:'Tous profils', texte:'Mai 2025\u00a0: fuite de données de clients, sans accès à leurs fonds' }
    ],
    table:{ spot:'0,50%', buy:'3,84€ pour 100€', withdraw:'0€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:7.42 }
  },
  {
    id:'kraken', ancre:'classement-kraken', availableFR:true, name:'Kraken', letter:'K', tagline:'Agréé MiCA en Irlande, autorisé en France',
    color:'#5741D9', bg:'rgba(87,65,217,0.12)',
    score:7.37, tags:['pro','france'],
    notes:{ regulation:9, securite:9, frais:3, facilite:6, supportFR:8, offre:9, depotRetrait:9 },
    fees:{ spot:0.80, buy:6.68, withdraw:1, deposit:0, maker:0.40, taker:0.80 },
    buySimulation:true,   // calculateur : le 6,68 % par carte est une simulation, pas un achat réel : pas comparé
    raisons:{ buy:'Je n\u2019ai qu\u2019une simulation du 29/09, sans achat réel.' },
    best:'Utilisateurs avancés\u00a0: Kraken Pro et futures réglementés',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre
    arguments:[
      { signe:'+', profil:'Trader', texte:'Plus de 600 cryptos' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA en Irlande (25/06/2025)' },
      { signe:'+', profil:'Tous profils', texte:'Dépôt par virement gratuit' },
      { signe:'+', profil:'Trader', texte:'Produits avancés et risqués\u00a0: futures (MiFID II), levier jusqu\'à 10x' },
      { signe:'−', profil:'Débutant', texte:'Achat par carte, ma simulation du 29/09\u00a0: 6,68\u00a0€ pour 100\u00a0€. Mieux vaut déposer par virement.' },
      { signe:'−', profil:'Trader', texte:'Frais de trading de base élevés\u00a0: 0,40\u00a0% (maker) à 0,80\u00a0% (taker)' },
      { signe:'−', profil:'Tous profils', texte:'Juin 2024\u00a0: une faille a permis de retirer environ 3 M$ de la réserve de Kraken (corrigée\u00a0; aucun argent client touché selon Kraken)' },
      { signe:'−', profil:'Tous profils', texte:'Retrait par virement\u00a0: 1\u00a0€' }
    ],
    table:{ spot:'0,80%', buy:'affiché avant de valider', withdraw:'1€', kyc:true, france:true, supportFR:true, staking:true, futures:true, beginner:false, note:7.37 }
  },
  {
    id:'bitpanda', ancre:'classement-bitpanda', availableFR:true, name:'Bitpanda', letter:'P', tagline:'Plus de 650 cryptos et des achats automatiques',
    color:'#00D4AA', bg:'rgba(0,212,170,0.12)',
    score:8.70, tags:['debutant','france'],
    notes:{ regulation:9, securite:8, frais:7, facilite:10, supportFR:9, offre:9, depotRetrait:10 },
    fees:{ spot:0.25, buy:1.86, withdraw:0, deposit:0, maker:0.25, taker:0.25 },
    buyPrecision:'Bitcoin',   // calculateur : le 0,99 % (table.buy) est le tarif de l'achat simple de Bitcoin
    best:'Débuter, avec un plan d\'épargne automatique',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre
    arguments:[
      { signe:'+', profil:'Trader', texte:'Plus de 650 cryptos' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA en Autriche (09/04/2025)' },
      { signe:'+', profil:'Tous profils', texte:'Dépôt et retrait par virement gratuits' },
      { signe:'+', profil:'Débutant', texte:'3,48\u00a0€ perdus sur un aller-retour de 100\u00a0€ par carte\u00a0: le meilleur de mes 4 tests par carte (septembre 2026)' },
      { signe:'+', profil:'Investisseur régulier', texte:'Achats automatiques réguliers (DCA)' },
      { signe:'+', profil:'Débutant', texte:'Aide 24 h/24 avec des conseillers francophones (selon Bitpanda)' },
      { signe:'−', profil:'Débutant', texte:'Achat simple de Bitcoin à 0,99\u00a0%, contre 0,25\u00a0% en mode avancé (Bitpanda Fusion)' }
    ],
    table:{ spot:'0,25%', buy:'0,99%', withdraw:'0€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:8.70 }
  },
  {
    id:'okx', ancre:'classement-okx', availableFR:true, name:'OKX', letter:'O', tagline:'Agréé MiCA à Malte\u00a0; plus de 240 cryptos',
    color:'#FFFFFF', bg:'rgba(255,255,255,0.08)',
    score:6.89, tags:['pro'],
    notes:{ regulation:8, securite:7, frais:6, facilite:5, supportFR:4, offre:9, depotRetrait:10 },
 fees:{ spot:0.20, buy:1.99, withdraw:0, deposit:0, maker:0.10, taker:0.20 },
    best:'Utilisateurs avancés\u00a0: wallet pour la finance sans intermédiaire',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Dépôt et retrait par virement gratuits' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA à Malte (27/01/2025)' },
      { signe:'+', profil:'Trader', texte:'Plus de 240 cryptos' },
      { signe:'+', profil:'Trader', texte:'Wallet Web3\u00a0: tu gardes tes clés' },
      { signe:'+', profil:'Trader', texte:'Frais de trading de base\u00a0: de 0,10\u00a0% à 0,20\u00a0%' },
      { signe:'+', profil:'Trader', texte:'Produits dérivés risqués, avec un compte dédié (X-Perps)' },
      { signe:'−', profil:'Débutant', texte:'Selon moi, plus adaptée aux habitués qu\'aux débutants (note facilité 5/10)' },
      { signe:'−', profil:'Débutant', texte:'Aide par robot puis messages, pas de téléphone' }
    ],
    table:{ spot:'0,20%', buy:'1,99%', withdraw:'0€', kyc:true, france:true, supportFR:true, staking:true, futures:true, beginner:false, note:6.89 }
  },
  {
    id:'crypto', ancre:'classement-crypto-com', availableFR:true, name:'Crypto.com', letter:'C', tagline:'Carte Visa avec cashback en crypto',
    color:'#1199FA', bg:'rgba(17,153,250,0.12)',
    score:6.36, tags:['debutant','france'],
    notes:{ regulation:8, securite:7, frais:1, facilite:8, supportFR:5, offre:9, depotRetrait:8 },
    fees:{ spot:0.50, buy:4, buyMax:true,   // 4\u00a0% est un maximum : toujours précédé de « jusqu'à »
     withdraw:1, deposit:0, maker:0.25, taker:0.50 },
    buyNote:'jusqu\'à 4%',
    best:'Ceux qui veulent surtout la carte Visa à cashback',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre
    arguments:[
      { signe:'+', profil:'Trader', texte:'Plus de 400 cryptos' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA à Malte (27/01/2025)' },
      { signe:'+', profil:'Tous profils', texte:'Carte Visa avec cashback en crypto' },
      { signe:'+', profil:'Tous profils', texte:'Dépôt par virement gratuit' },
      { signe:'−', profil:'Débutant', texte:'8,83\u00a0€ perdus sur un aller-retour de 100\u00a0€ par carte (septembre 2026)' },
      { signe:'−', profil:'Tous profils', texte:'Janvier 2022\u00a0: retraits frauduleux sur 483 comptes\u00a0; clients remboursés selon Crypto.com' },
      { signe:'−', profil:'Tous profils', texte:'Retrait par virement\u00a0: 1\u00a0€' }
    ],
    table:{ spot:'0,50%', buy:'jusqu\'à 4%', withdraw:'1€', kyc:true, france:true, supportFR:false, staking:true, futures:false, beginner:true, note:6.36 }
  },
  {
    id:'bitvavo', ancre:'classement-bitvavo', availableFR:true, name:'Bitvavo', letter:'BV', tagline:'Agréé MiCA aux Pays-Bas\u00a0; frais de trading de base de 0,15\u00a0% à 0,25\u00a0%',
    color:'#1A53F0', bg:'rgba(26,83,240,0.12)',
    score:9.01, tags:['debutant','france','lowfee'],
    notes:{ regulation:10, securite:9, frais:8, facilite:9, supportFR:8, offre:9, depotRetrait:10 },
    fees:{ spot:0.25, buy:1.25, withdraw:0, deposit:0, maker:0.15, taker:0.25 },
    best:'Débuter avec un dépôt par virement gratuit',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Dépôt et retrait par virement gratuits' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA aux Pays-Bas (26/06/2025)' },
      { signe:'+', profil:'Trader', texte:'Plus de 400 cryptos' },
      { signe:'+', profil:'Tous profils', texte:'Frais de trading de base\u00a0: de 0,15\u00a0% à 0,25\u00a0%' },
      { signe:'+', profil:'Tous profils', texte:'Accès non autorisé à ton compte\u00a0: jusqu\'à 100 000\u00a0€ remboursés (garantie volontaire de Bitvavo\u00a0; plainte et demande sous 90 jours)' },
      { signe:'+', profil:'Investisseur régulier', texte:'Staking flexible ou à durée fixe' },
      { signe:'+', profil:'Débutant', texte:'Site et application en français\u00a0; aide par chat et e-mail' },
      { signe:'−', profil:'Débutant', texte:'Achat par carte\u00a0: 1,25\u00a0%, plus cher que par virement' }
    ],
    refLink:'https://bitvavo.com/invite?a=2EB3642D10',
    table:{ spot:'0,25%', buy:'1,25%', withdraw:'0€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:9.01 }
  },
  {
    id:'coinhouse', ancre:'classement-coinhouse', availableFR:true, name:'Coinhouse', letter:'CH', tagline:'Société française, agréée MiCA par l\'AMF',
    color:'#FFFFFF', bg:'rgba(255,255,255,0.08)',
    score:7.85, tags:['debutant','france'],
    notes:{ regulation:10, securite:9, frais:4, facilite:8, supportFR:10, offre:5, depotRetrait:9 },
    fees:{ spot:0.99, buy:2.63, withdraw:0, deposit:0, maker:0.99, taker:0.99 },
    best:'Débuter avec un service client en France, joignable par téléphone',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre
    arguments:[
      { signe:'+', profil:'Débutant', texte:'Service client en France, joignable par téléphone (lundi au vendredi, 9h30-18h)' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA par l\'AMF (07/05/2026)' },
      { signe:'+', profil:'Tous profils', texte:'Société française, basée à Paris' },
      { signe:'+', profil:'Tous profils', texte:'Retrait en euros gratuit' },
      { signe:'+', profil:'Tous profils', texte:'Premier acteur enregistré PSAN par l\'AMF (2020)' },
      { signe:'−', profil:'Tous profils', texte:'Frais élevés\u00a0: 0,99\u00a0% à l\'achat par virement, 1,99\u00a0% par carte, 1,29\u00a0% à la vente' },
      { signe:'−', profil:'Trader', texte:'Choix limité\u00a0: environ 60 cryptos' },
      { signe:'−', profil:'Tous profils', texte:'Envoyer tes cryptos ailleurs\u00a0: 0,29\u00a0% (de 1,49\u00a0€ à 150\u00a0€), plus les frais du réseau' }
    ],
    refLink:'https://coinhouse.onelink.me/bCWk/tpvzeow2?deep_link_sub5=TRM84A',
    table:{ spot:'0,99% achat / 1,29% vente', buy:'1,99%', withdraw:'0€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:7.85 }
  },
  {
    id:'traderepublic', ancre:'classement-trade-republic', availableFR:true, name:'Trade Republic', letter:'TR', tagline:'Banque surveillée par la BaFin\u00a0; 1\u00a0€ par ordre',
    color:'#FFFFFF', bg:'rgba(255,255,255,0.08)',
    score:8.39, tags:['debutant','france'],
    notes:{ regulation:10, securite:9, frais:7, facilite:10, supportFR:7, offre:5, depotRetrait:9 },
    fees:{ spot:null, buy:1, buyOrdre:1, withdraw:0, deposit:0, maker:null, taker:null },
    // Par carte, relevé dans l'application le 02/01/2027 : 1 % de recharge + 1 € par ordre (100 € → 2 € ; 1 000 € → 11 €),
    // coût caché (spread) en plus
    buyNote:'1% de recharge + 1€ par ordre',
    buyPartiel:'coût caché (spread) en plus',
    raisons:{ spot:'1\u00a0€ par achat, plus un coût caché (spread) dont je n\u2019ai pas le montant.' },
    best:'Acheter les grandes cryptos auprès d\'une banque',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Banque surveillée par la BaFin, l\'autorité allemande' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA (28/04/2025)' },
      { signe:'+', profil:'Tous profils', texte:'Cryptos gardées hors ligne (cold storage) par BitGo Europe' },
      { signe:'+', profil:'Tous profils', texte:'Retrait en euros gratuit' },
      { signe:'+', profil:'Tous profils', texte:'Envoi et réception d\'environ 50 cryptos avec un wallet externe' },
      { signe:'+', profil:'Investisseur régulier', texte:'Staking sur certaines cryptos (Solana, Ethereum…)' },
      { signe:'−', profil:'Trader', texte:'Choix limité\u00a0: environ 50 cryptos' },
      { signe:'−', profil:'Débutant', texte:'2,77\u00a0€ perdus sur un aller-retour de 100\u00a0€ par virement (test du 02/11/2026\u00a0: 1\u00a0€ à l\'achat, 1\u00a0€ à la vente)' }
    ],
    refLink:'https://refnocode.trade.re/p1rwrs0z',
    table:{ spot:'1€ fixe', buy:'1% de recharge + 1€ par ordre', withdraw:'0€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:8.39 }
  },
  {
    id:'swissborg', ancre:'classement-swissborg', availableFR:true, name:'SwissBorg', letter:'SB', tagline:'Agréé MiCA par l\'AMF\u00a0; achats récurrents automatiques (Auto-Invest)',
    color:'#01C38D', bg:'rgba(1,195,141,0.12)',
    score:6.24, tags:['debutant','france'],
    notes:{ regulation:8, securite:6, frais:1, facilite:9, supportFR:5, offre:9, depotRetrait:7 },
    fees:{ spot:0.99, buy:2.25, buyMin:5, buyEchange:0.99,   // par carte : dépôt 2,25 % (5 € minimum), puis échange 0,99 % du reste
     withdraw:0.10, withdrawPct:true, withdrawMin:1.5, deposit:0, maker:0.99, taker:0.99 },
    buyNote:'Coût caché non publié',
    best:'Investir régulièrement, sans y penser',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre
    arguments:[
      { signe:'+', profil:'Investisseur régulier', texte:'Achats automatiques réguliers (DCA)' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA par l\'AMF (05/03/2026)' },
      { signe:'+', profil:'Trader', texte:'Plus de 400 cryptos' },
      { signe:'+', profil:'Investisseur régulier', texte:'Cashback en BORG (le jeton de SwissBorg) si tu en bloques' },
      { signe:'−', profil:'Débutant', texte:'9,15\u00a0€ perdus sur un aller-retour de 100\u00a0€ par carte (septembre 2026)' },
      { signe:'−', profil:'Investisseur régulier', texte:'Septembre 2025\u00a0: son partenaire Kiln a été piraté (≈ 41 M$ volés)\u00a0; SwissBorg a annoncé aider les clients à en récupérer une bonne partie' },
      { signe:'−', profil:'Tous profils', texte:'Retrait par virement\u00a0: 0,10\u00a0% (minimum 1,50\u00a0€)' },
      { signe:'−', profil:'Tous profils', texte:'Déclaration 3916-bis\u00a0: à vérifier selon l\'entité qui détient ton compte' }
    ],
    refLink:'https://swissborg.com/fr/r/ederliDL3PJGAZ',
    table:{ spot:'0,99%', buy:'2,25% (min 5€) + 0,99%', withdraw:'0,10% (min 1,50€)', kyc:true, france:true, supportFR:false, staking:true, futures:false, beginner:true, note:6.24 }
  },
  {
    id:'bybit', ancre:'classement-bybit', availableFR:true, name:'Bybit', letter:'BY', tagline:'Agréé MiCA en Autriche\u00a0; plus de 115 cryptos',
    color:'#FFFFFF', bg:'rgba(255,255,255,0.08)',
    score:6.22, tags:['france','lowfee'],
    notes:{ regulation:7, securite:6, frais:7, facilite:5, supportFR:4, offre:7, depotRetrait:7 },
    fees:{ spot:0.25, buy:1.1, withdraw:null, deposit:0, maker:0.25, taker:0.25 },   // dépôt par virement : 0 € (validé le 02/01/2027)
    buyPartiel:'coût caché (spread) en plus',   // 1,10\u00a0%, coût caché (spread) en plus : jamais comparé aux coûts complets
    raisons:{ buy:'{tarif}, sans compter le coût caché (spread)\u00a0: le total est inconnu.',
      withdraw:'Le tarif s\u2019affiche seulement au moment de valider.' },
    inconnu:{ supportFR:true },        // support en français non confirmé : affiché « — »
    best:'Acheter par carte Visa ou Mastercard à 1,10\u00a0%, coût caché (spread) en plus',
    // Avantages (+) et inconvénients (−) : commande du 27/12/2026, dans cet ordre (grille : grillesFrais.bybit ; pas de lien de parrainage)
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA en Autriche (28/05/2025)' },
      { signe:'+', profil:'Trader', texte:'Frais de trading de base\u00a0: 0,25\u00a0%' },
      { signe:'+', profil:'Trader', texte:'Plus de 115 cryptos' },
      { signe:'+', profil:'Débutant', texte:'Achat par carte à 1,10\u00a0%, coût caché (spread) en plus (Visa, Mastercard)' },
      { signe:'+', profil:'Investisseur régulier', texte:'Staking via Bybit Earn' },
      { signe:'+', profil:'Tous profils', texte:'Carte Mastercard Bybit' },
      { signe:'−', profil:'Tous profils', texte:'Février 2025\u00a0: environ 1,5 Md$ volés\u00a0; réserves rétablies selon Bybit' },
      { signe:'−', profil:'Tous profils', texte:'Sur liste noire AMF de 2022 à février 2025' },
      { signe:'−', profil:'Débutant', texte:'Apple Pay et Google Pay\u00a0: 1,8\u00a0% + 0,24\u00a0€' }
    ],
    table:{ spot:'0,25%', buy:'1,10%', withdraw:'affiché avant de valider', kyc:true, france:true, supportFR:false, staking:true, futures:null, beginner:false, note:6.22 }
  }
];

// Date de mise à jour des notes : tant qu'elle vaut 'à confirmer', aucune date n'est affichée
var NOTES_MAJ_LE = 'à confirmer';

// Note à 2 décimales avec virgule : 8.71 → « 8,71 »
function noteTexte(n) { return Number(n).toFixed(2).replace('.', ','); }

// Classement calculé : note décroissante, égalité départagée par ordre alphabétique du nom.
// Les plateformes non disponibles en France (availableFR:false) passent en dernier.
function classement() {
  return plateformes.slice().sort(function (a, b) {
    if (a.availableFR !== b.availableFR) return a.availableFR ? -1 : 1;
    return (b.score - a.score) || a.name.localeCompare(b.name, 'fr');
  });
}

// Profils possibles d'un argument : 'Débutant', 'Investisseur régulier', 'Trader', 'Tous profils'

// Libellé « Frais de trading (spot) » : le texte de table.spot (Trade Republic : « 1€ fixe »)
function fraisSpot(p) { return p.table.spot; }

window.COMPAREA_DONNEES = { maj: maj, NOTES_MAJ_LE: NOTES_MAJ_LE, liensPartenaires: liensPartenaires, liensOfficiels: liensOfficiels, grillesFrais: grillesFrais, plateformes: plateformes, criteresNotes: criteresNotes,
  noteTexte: noteTexte, classement: classement, fraisSpot: fraisSpot };
})();
