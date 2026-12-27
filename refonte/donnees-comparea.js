/* ═══════════════════════════════════════════════════════════════════════
   COMPAREA — données partagées des plateformes (frais, notes, statuts, liens)
   Source unique lue par toutes les pages : accueil, calculateur, Versus, classement.
   Après chaque modification : changer le numéro ?v=… dans les pages qui chargent ce fichier,
   pour que les navigateurs reprennent la nouvelle version.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {

// Date de la dernière vérification des frais (affichée en bas des pages)
var maj = 'Octobre 2026';

// Liens partenaires (parrainage)
var liensPartenaires = {
  bitpanda: 'https://www.bitpanda.com/?ref=354824805571018004',
  coinbase: 'https://coinbase.com/join/99WQY8T?src=referral-link',
  crypto: 'https://crypto.com/app/nbz62e7ctg',
  bitvavo: 'https://bitvavo.com/invite?a=2EB3642D10',
  swissborg: 'https://swissborg.com/fr/r/ederliDL3PJGAZ'
};

// Grilles de frais officielles (vérification manuelle)
var grillesFrais = {
  binance:   'https://www.binance.com/fr/fee/schedule',
  coinbase:  'https://www.coinbase.com/fr-fr/legal/fees',
  kraken:    'https://www.kraken.com/fr-fr/features/fee-schedule',
  bitpanda:  'https://cdn.bitpanda.com/terms-and-conditions/cost-transparency-crypto-bitpanda-fr-latest.pdf',
  okx:       'https://www.okx.com/fr/fees',
  crypto:    'https://crypto.com/fr/fees',
  coinhouse: 'https://cms-www.coinhouse.com/wp-content/uploads/2026/12/CH_-GrilleTarifaire_Web_FR_DEC26.pdf'
};

// Les plateformes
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
      { signe:'+', profil:'Tous profils', texte:'Frais spot de base\u00a0: 0,10\u00a0% (hors France)' },
      { signe:'−', profil:'Tous profils', texte:'Enregistrement PSAN radié le 02/07/2026 (fin du régime sans agrément MiCA)' },
      { signe:'−', profil:'Tous profils', texte:'Pas d\'agrément MiCA\u00a0: Binance France l\'a indiqué à ses clients' },
      { signe:'−', profil:'Tous profils', texte:'Comptes français clôturés le 31/12/2026 (annonce de Binance à ses clients, relayée par la presse\u00a0; pas de page officielle trouvée)' }
    ],
    table:{ spot:'0.10%', buy:'1.8%', withdraw:'≈\u00a01€', kyc:true, france:false, supportFR:false, staking:true, futures:true, beginner:false, note:5.88 }
  },
  {
    id:'coinbase', ancre:'classement-coinbase', availableFR:true, name:'Coinbase', letter:'C', tagline:'Agréé MiCA au Luxembourg\u00a0; site et application en français',
    color:'#0052FF', bg:'rgba(0,82,255,0.12)',
    score:7.32, tags:['debutant','france'],
    fees:{ spot:0.50, buy:4.86, withdraw:1.5, deposit:0, maker:0.25, taker:0.50 },
    best:'Débuter, puis passer à la version avancée (Coinbase Advanced)',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Société cotée au Nasdaq (COIN)' },
      { signe:'+', profil:'Tous profils', texte:'Assurance contre le vol qui couvre une partie des cryptos conservées (Coinbase précise que les pertes peuvent dépasser les remboursements)' },
      { signe:'+', profil:'Trader', texte:'Coinbase Advanced\u00a0: ordres avancés et frais dégressifs selon le volume' },
      { signe:'+', profil:'Tous profils', texte:'Site et application disponibles en français' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA (Coinbase Luxembourg S.A., CSSF, 20/06/2025)' },
      { signe:'−', profil:'Débutant', texte:'8,66\u00a0€ perdus sur un aller-retour de 100\u00a0€ payé par carte (mesuré en septembre 2026)' },
      { signe:'−', profil:'Tous profils', texte:'Frais variables selon la grille, auxquels s\'ajoute un écart de prix (spread)' },
      { signe:'−', profil:'Tous profils', texte:'Fuite de données clients annoncée en mai 2025 (moins de 1\u00a0% des utilisateurs actifs mensuels)\u00a0; ni clés privées ni accès direct aux fonds concernés' }
    ],
    table:{ spot:'0.50%', buy:'3.99%', withdraw:'≈\u00a01.5€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:7.32 }
  },
  {
    id:'kraken', ancre:'classement-kraken', availableFR:true, name:'Kraken', letter:'K', tagline:'Agréé MiCA en Irlande, autorisé en France',
    color:'#5741D9', bg:'rgba(87,65,217,0.12)',
    score:7.45, tags:['pro','france'],
    fees:{ spot:0.80, buy:6.68, withdraw:0.9, deposit:0, maker:0.40, taker:0.80 },
    best:'Utilisateurs avancés : Kraken Pro et futures réglementés',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA par la Banque centrale d\'Irlande (25/06/2025), autorisé en France en libre prestation de services' },
      { signe:'+', profil:'Débutant', texte:'Dépôt par virement SEPA gratuit' },
      { signe:'+', profil:'Trader', texte:'Futures perpétuels réglementés (MiFID II) accessibles en France via Kraken Pro, levier jusqu\'à 10x (entité chypriote distincte)' },
      { signe:'−', profil:'Trader', texte:'Frais Pro au palier d\'entrée\u00a0: 0,40\u00a0% (maker) / 0,80\u00a0% (taker)' },
      { signe:'−', profil:'Débutant', texte:'Achat par carte\u00a0: 6,68\u00a0€ de frais sur 100\u00a0€ (simulation d\'achat, sans test en argent réel)' },
      { signe:'−', profil:'Tous profils', texte:'Juin 2024\u00a0: une faille du système de dépôt a été exploitée, environ 3 M$ retirés de la trésorerie de Kraken (faille corrigée)' }
    ],
    table:{ spot:'0.80%', buy:'6.68%', withdraw:'≈\u00a00.9€', kyc:true, france:true, supportFR:true, staking:true, futures:true, beginner:false, note:7.45 }
  },
  {
    id:'bitpanda', ancre:'classement-bitpanda', availableFR:true, name:'Bitpanda', letter:'P', tagline:'Cryptos, actions, ETF et métaux dans une seule application',
    color:'#00D4AA', bg:'rgba(0,212,170,0.12)',
    score:8.41, tags:['debutant','france'],
    fees:{ spot:0.15, buy:1.86, withdraw:1.5, deposit:0, maker:0.10, taker:0.15 },
    best:'Débuter, avec un plan d\'épargne automatique',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Inscrit au registre MiCA de l\'ESMA\u00a0: Bitpanda GmbH (Autriche, FMA, 09/04/2025)' },
      { signe:'+', profil:'Investisseur régulier', texte:'Plans d\'épargne automatiques (DCA) en cryptos, actions, ETF et métaux' },
      { signe:'+', profil:'Tous profils', texte:'Cryptos, actions, ETF et métaux précieux dans la même application' },
      { signe:'+', profil:'Débutant', texte:'Support client 24 h/24, 7 j/7, avec des conseillers francophones (selon Bitpanda)' },
      { signe:'−', profil:'Débutant', texte:'Achat de Bitcoin à 0,99\u00a0% selon la grille\u00a0; 3,48\u00a0€ perdus sur un aller-retour de 100\u00a0€ par carte (mesuré en septembre 2026)' }
    ],
    table:{ spot:'0.15%', buy:'0.99%', withdraw:'≈\u00a01.5€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:8.41 }
  },
  {
    id:'okx', ancre:'classement-okx', availableFR:true, name:'OKX', letter:'O', tagline:'Agréé MiCA à Malte\u00a0; plus de 300 paires de trading',
    color:'#FFFFFF', bg:'rgba(255,255,255,0.08)',
    score:6.44, tags:['pro'],
 fees:{ spot:0.35, buy:1.99, withdraw:1.0, deposit:0, maker:0.20, taker:0.35 },
    best:'Utilisateurs avancés : wallet pour la finance sans intermédiaire',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Frais spot\u00a0: 0,20\u00a0% (maker) / 0,35\u00a0% (taker)\u00a0; 0,08\u00a0% / 0,10\u00a0% seulement avec un compte dérivés' },
      { signe:'+', profil:'Tous profils', texte:'Wallet Web3 en auto-conservation (tu détiens tes clés privées)' },
      { signe:'+', profil:'Trader', texte:'Plus de 300 paires de trading, dont plus de 60 en euros (OKX Europe, juin 2026)' },
      { signe:'+', profil:'Trader', texte:'Dérivés disponibles dans l\'EEE avec un compte dédié (X-Perps)' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA (OKX Europe Limited, Malte, MFSA, 27/01/2025)\u00a0; autorisé à servir la France en libre prestation de services' },
      { signe:'−', profil:'Tous profils', texte:'Support par assistant IA puis messages, pas de support téléphonique' }
    ],
    table:{ spot:'0.35%', buy:'1.99%', withdraw:'≈\u00a01€', kyc:true, france:true, supportFR:true, staking:true, futures:true, beginner:false, note:6.44 }
  },
  {
    id:'crypto', ancre:'classement-crypto-com', availableFR:true, name:'Crypto.com', letter:'C', tagline:'Carte Visa avec cashback en crypto',
    color:'#1199FA', bg:'rgba(17,153,250,0.12)',
    score:6.36, tags:['debutant','france'],
    fees:{ spot:0.50, buy:5.31, withdraw:1.5, deposit:0, maker:0.25, taker:0.50 },
    best:'Ceux qui veulent surtout la carte Visa à cashback',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Carte Visa avec cashback en crypto' },
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA à Malte (Foris DAX MT Limited, MFSA, 27/01/2025)' },
      { signe:'−', profil:'Débutant', texte:'8,83\u00a0€ perdus sur un aller-retour de 100\u00a0€ payé par carte (mesuré en septembre 2026)' }
    ],
    table:{ spot:'0.50%', buy:'2.99%', withdraw:'≈\u00a01.5€', kyc:true, france:true, supportFR:false, staking:true, futures:false, beginner:true, note:6.36 }
  },
  {
    id:'bitvavo', ancre:'classement-bitvavo', availableFR:true, name:'Bitvavo', letter:'BV', tagline:'Agréé MiCA par l\'AFM (Pays-Bas)\u00a0; frais de trading de 0,15\u00a0% à 0,25\u00a0% au palier d\'entrée',
    color:'#1A53F0', bg:'rgba(26,83,240,0.12)',
    score:8.71, tags:['debutant','france','lowfee'],
    fees:{ spot:0.25, buy:1.25, withdraw:0, deposit:0, maker:0.15, taker:0.25 },
    best:'Débuter avec un dépôt par virement SEPA gratuit',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA par l\'AFM (Pays-Bas) depuis le 26/06/2025' },
      { signe:'+', profil:'Tous profils', texte:'Frais de trading\u00a0: 0,15\u00a0% (maker) / 0,25\u00a0% (taker) au palier d\'entrée' },
      { signe:'+', profil:'Tous profils', texte:'Garantie de compte volontaire de Bitvavo\u00a0: jusqu\'à 100 000\u00a0€ remboursés en cas d\'accès non autorisé à ton compte (plainte et demande sous 90 jours)' },
      { signe:'+', profil:'Investisseur régulier', texte:'Staking flexible (sans blocage) et à durée fixe proposé sur plusieurs dizaines de cryptos' },
      { signe:'+', profil:'Débutant', texte:'Dépôt par virement SEPA gratuit' },
      { signe:'−', profil:'Débutant', texte:'Achat par carte\u00a0: 1,25\u00a0% (1\u00a0% de frais de dépôt par carte + 0,25\u00a0% de trading)' }
    ],
    refLink:'https://bitvavo.com/invite?a=2EB3642D10',
    table:{ spot:'0.25%', buy:'1.25%', withdraw:'0€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:8.71 }
  },
  {
    id:'coinhouse', ancre:'classement-coinhouse', availableFR:true, name:'Coinhouse', letter:'CH', tagline:'Société française, agréée MiCA par l\'AMF',
    color:'#FF6B35', bg:'rgba(255,107,53,0.12)',
    score:7.85, tags:['debutant','france'],
    fees:{ spot:0.99, buy:2.63, withdraw:0.29, deposit:0, maker:0.99, taker:0.99 },
    best:'Débuter avec un service client en France, joignable par téléphone',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA par l\'AMF (n° A2026-013, 07/05/2026)' },
      { signe:'+', profil:'Tous profils', texte:'Société française, basée à Paris' },
      { signe:'+', profil:'Tous profils', texte:'Service client basé en France, joignable par téléphone du lundi au vendredi (9h30-18h)' },
      { signe:'+', profil:'Tous profils', texte:'Premier acteur enregistré PSAN par l\'AMF (n° E2020-001, 17/03/2020)' },
      { signe:'−', profil:'Débutant', texte:'Frais de trading\u00a0: 0,99\u00a0% à l\'achat (compte euro ou virement SEPA), 1,99\u00a0% par carte, 1,29\u00a0% à la vente (grille officielle du 6 décembre 2026)' },
      { signe:'−', profil:'Tous profils', texte:'Une sélection d\'environ 60 cryptos (62 selon la page d\'aide de Coinhouse)' }
    ],
    refLink:'https://coinhouse.com',
    table:{ spot:'0.99% achat / 1.29% vente', buy:'1.99%', withdraw:'0,29% (min 1,49€, max 150€)', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:7.85 }
  },
  {
    id:'traderepublic', ancre:'classement-trade-republic', availableFR:true, name:'Trade Republic', letter:'TR', tagline:'Banque supervisée par la BaFin\u00a0; actions, ETF et cryptos dans une seule application',
    color:'#FFFFFF', bg:'rgba(255,255,255,0.08)',
    score:8.29, tags:['debutant','france'],
    fees:{ spot:0, buy:2.01, withdraw:0, deposit:0, maker:0, taker:0 },
    best:'Ajouter des cryptos à tes actions et ETF',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Actions, ETF et cryptos dans une seule application' },
      { signe:'+', profil:'Tous profils', texte:'Banque (Trade Republic Bank GmbH) supervisée par la BaFin, inscrite au registre MiCA de l\'ESMA (28/04/2025)' },
      { signe:'+', profil:'Tous profils', texte:'Envoi et réception d\'environ 50 cryptos vers et depuis des wallets externes (depuis novembre 2025)' },
      { signe:'+', profil:'Tous profils', texte:'Cryptos conservées en cold wallets par BitGo Europe GmbH' },
      { signe:'−', profil:'Débutant', texte:'2,77\u00a0€ perdus sur un aller-retour de 100\u00a0€ par virement (test réel du 02/11/2026\u00a0; frais d\'ordre\u00a0: 1\u00a0€ à l\'achat et 1\u00a0€ à la vente)' }
    ],
    refLink:'https://refnocode.trade.re/p1rwrs0z',
    table:{ spot:'1€ fixe', buy:'2.01%', withdraw:'N/A', kyc:true, france:true, supportFR:true, staking:false, futures:false, beginner:true, note:8.29 }
  },
  {
    id:'swissborg', ancre:'classement-swissborg', availableFR:true, name:'SwissBorg', letter:'SB', tagline:'Agréé MiCA par l\'AMF\u00a0; achats récurrents automatiques (Auto-Invest)',
    color:'#01C38D', bg:'rgba(1,195,141,0.12)',
    score:6.04, tags:['debutant','france'],
    fees:{ spot:null, buy:2.25, withdraw:0.10, deposit:0, maker:null, taker:null },
    buyNote:'Coût caché non publié',
    best:'Investir régulièrement, sans y penser',
    // Avantages (+) et inconvénients (−) : classement-arguments-sources.csv du 22/12/2026, ordre du fichier
    arguments:[
      { signe:'+', profil:'Tous profils', texte:'Agréé MiCA par l\'AMF (BlockNodes SAS, n° A2026-011, 05/03/2026)' },
      { signe:'+', profil:'Investisseur régulier', texte:'Auto-Invest\u00a0: achats récurrents automatiques (DCA), de toutes les 30 minutes à une fois par mois' },
      { signe:'+', profil:'Tous profils', texte:'Cashback en BORG sur les frais de trading si tu verrouilles des BORG (selon ton rang)' },
      { signe:'−', profil:'Débutant', texte:'Achat par carte\u00a0: 2,25\u00a0% en offre Standard (Pricing Policy du 08/10/2026)\u00a0; 9,15\u00a0€ perdus sur un aller-retour de 100\u00a0€ (mesuré en septembre 2026)' },
      { signe:'−', profil:'Tous profils', texte:'Septembre 2025\u00a0: faille chez son partenaire de staking Kiln, environ 193 000 SOL (≈ 41 M$) dérobés du programme SOL Earn\u00a0; SwissBorg a annoncé utiliser sa trésorerie en SOL pour aider les utilisateurs à récupérer une part importante de leur solde' },
      { signe:'−', profil:'Tous profils', texte:'Déclaration 3916-bis\u00a0: dépend de l\'entité qui détient ton compte — à vérifier avant de déclarer' }
    ],
    refLink:'https://swissborg.com/fr/r/ederliDL3PJGAZ',
    table:{ spot:'spread (coût caché)', buy:'2,25%', withdraw:'0,10%', kyc:true, france:true, supportFR:false, staking:true, futures:false, beginner:true, note:6.04 }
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

window.COMPAREA_DONNEES = { maj: maj, NOTES_MAJ_LE: NOTES_MAJ_LE, liensPartenaires: liensPartenaires, grillesFrais: grillesFrais, plateformes: plateformes,
  noteTexte: noteTexte, classement: classement, fraisSpot: fraisSpot };
})();
