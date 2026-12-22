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
    best:'Traders & gros volumes (hors cadre PSAN France)',
    pros:['Frais parmi les plus bas du marché (0.10%)', 'Plus de 350 cryptomonnaies', 'Staking, Earn, NFT.Avancé, Futures', 'Liquidité maximale mondiale', 'App mobile top qualité', 'BNB permet de réduire les frais'],
    cons:['PSAN France radié le 02/07/2026', 'Aucun agrément MiCA vérifiable', 'Interface complexe pour débutants', 'SAV lent / difficile', 'Vérification KYC parfois longue'],
    table:{ spot:'0.10%', buy:'1.8%', withdraw:'~1€', kyc:true, france:false, supportFR:false, staking:true, futures:true, beginner:false, note:5.88 }
  },
  {
    id:'coinbase', ancre:'classement-coinbase', availableFR:true, name:'Coinbase', letter:'C', tagline:'L\'exchange le plus simple',
    color:'#0052FF', bg:'rgba(0,82,255,0.12)',
    score:7.32, tags:['debutant','france'],
    fees:{ spot:0.50, buy:4.86, withdraw:1.5, deposit:0, maker:0.25, taker:0.50 },
    best:'Débutants & sécurité max',
    pros:['Interface la plus intuitive', 'Coté en Bourse (NASDAQ)', 'Support client réactif', 'Assurance sur les fonds', 'Coinbase Advanced pour pros', 'Disponible en français'],
    cons:['Frais parmi les plus élevés : 8,66 € perdus sur un aller-retour de 100 € payé par carte (mesuré, septembre 2026)', 'Spread caché dans les prix', 'Moins de cryptos disponibles', 'Retrait parfois lent'],
    table:{ spot:'0.50%', buy:'3.99%', withdraw:'~1.5€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:7.32 }
  },
  {
    id:'kraken', ancre:'classement-kraken', availableFR:true, name:'Kraken', letter:'K', tagline:'La référence sécurité absolue',
    color:'#5741D9', bg:'rgba(87,65,217,0.12)',
    score:7.45, tags:['pro','france'],
    fees:{ spot:0.80, buy:6.68, withdraw:0.9, deposit:0, maker:0.40, taker:0.80 },
    best:'Sécurité & investisseurs sérieux',
    pros:['Jamais hacké depuis 2011', 'Virement SEPA gratuit', 'Futures et margin disponibles', 'Réputation irréprochable', 'Bon support client'],
    cons:['Frais Pro tier de base en hausse (0,40%/0,80% au 28/09/2026)', 'Achat carte élevé : 6,68€ sur 100€ investis (simulation d\'achat)', 'Interface moins moderne', 'KYC parfois lent', 'App mobile perfectible'],
    table:{ spot:'0.80%', buy:'6.68%', withdraw:'~0.9€', kyc:true, france:true, supportFR:true, staking:true, futures:true, beginner:false, note:7.45 }
  },
  {
    id:'bitpanda', ancre:'classement-bitpanda', availableFR:true, name:'Bitpanda', letter:'P', tagline:'Le meilleur exchange européen',
    color:'#00D4AA', bg:'rgba(0,212,170,0.12)',
    score:8.41, tags:['debutant','france'],
    fees:{ spot:0.15, buy:1.86, withdraw:1.5, deposit:0, maker:0.10, taker:0.15 },
    best:'Débutants & investisseurs EU',
    pros:['Interface la plus simple & claire', 'Réglementé MiCA (Autriche)', 'Achat automatique DCA', 'Stocks, ETF et métaux aussi', 'Support en français', 'Vérification rapide'],
    cons:['Moins de cryptos disponibles', 'Pas de futures / dérivés', 'Achat de Bitcoin à 0,99 % selon la grille (3,48 € perdus sur un aller-retour de 100 € mesuré en septembre 2026)', 'Pas de trading avancé'],
    table:{ spot:'0.15%', buy:'0.99%', withdraw:'~1.5€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:8.41 }
  },
  {
    id:'okx', ancre:'classement-okx', availableFR:true, name:'OKX', letter:'O', tagline:'L\'alternative puissante & DeFi.Avancé',
    color:'#6C63FF', bg:'rgba(108,99,255,0.12)',
    score:6.24, tags:['pro'],
 fees:{ spot:0.35, buy:1.99, withdraw:1.0, deposit:0, maker:0.20, taker:0.35 },
    best:'Traders avancés & DeFi',
    pros:['Frais spot de 0,20 % / 0,35 % (maker / taker) ; 0,08 % / 0,10 % seulement avec un compte dérivés', 'Wallet Web3 intégré natif', 'Très large choix de cryptos', 'Dérivés & DeFi avancés', 'Copy trading disponible'],
    cons:['Peu connu en France', 'Support FR inexistant', 'Pas de PSAN France (OKX France a cessé son activité) ; agrément MiCA via l\'entité maltaise', 'KYC parfois complexe'],
    table:{ spot:'0.35%', buy:'1.99%', withdraw:'~1€', kyc:true, france:'à confirmer', supportFR:false, staking:true, futures:true, beginner:false, note:6.24 }
  },
  {
    id:'crypto', ancre:'classement-crypto-com', availableFR:true, name:'Crypto.com', letter:'C', tagline:'Les cartes crypto & cashback',
    color:'#1199FA', bg:'rgba(17,153,250,0.12)',
    score:6.36, tags:['debutant','france'],
    fees:{ spot:0.50, buy:5.31, withdraw:1.5, deposit:0, maker:0.25, taker:0.50 },
    best:'Carte crypto & cashback',
    pros:['Carte Visa avec cashback crypto', 'Application mobile soignée', 'Staking attractif', 'Disponible partout en Europe'],
    cons:['Frais trading élevés', 'Support client lent', 'Trop de produits = confusion', 'Frais cachés parfois'],
    table:{ spot:'0.50%', buy:'2.99%', withdraw:'~1.5€', kyc:true, france:true, supportFR:false, staking:true, futures:false, beginner:true, note:6.36 }
  },
  {
    id:'bitvavo', ancre:'classement-bitvavo', availableFR:true, name:'Bitvavo', letter:'BV', tagline:'Licence MiCA européenne, frais bas',
    color:'#1A53F0', bg:'rgba(26,83,240,0.12)',
    score:8.71, tags:['debutant','france','lowfee'],
    fees:{ spot:0.25, buy:1.25, withdraw:0, deposit:0, maker:0.15, taker:0.25 },
    best:'Rapport qualité/prix/sécurité',
    pros:['Licence MiCA européenne (liste blanche AMF)', 'Frais bas : 0,25% max', 'Garantie de compte jusqu\'à 100 000€', 'Staking flexible', 'Interface claire et simple', 'Dépôt SEPA gratuit'],
    cons:['Moins de cryptos que Binance', 'Pas de carte crypto', 'Support parfois lent'],
    refLink:'https://bitvavo.com/invite?a=2EB3642D10',
    table:{ spot:'0.25%', buy:'1.25%', withdraw:'0€', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:8.71 }
  },
  {
    id:'coinhouse', ancre:'classement-coinhouse', availableFR:true, name:'Coinhouse', letter:'CH', tagline:'Pionnier français (1er PSAN, 2020) — 100% français',
    color:'#FF6B35', bg:'rgba(255,107,53,0.12)',
    score:7.85, tags:['debutant','france'],
    fees:{ spot:0.99, buy:2.63, withdraw:0.29, deposit:0, maker:0.99, taker:0.99 },
    best:'Sécurité & accompagnement',
    pros:['1er statut PSAN AMF France (2020)', 'Siège à Paris — pas de formulaire 3916-bis', 'IFU fiscal intégré — déclaration simplifiée', 'Support téléphonique + conseiller dédié', 'Cold storage Ledger Vault', 'Note Trustpilot 4,6/5'],
    cons:['Frais plus élevés que Bitvavo ou Bitpanda', 'Moins de cryptos disponibles (70+)', 'Interface moins moderne'],
    refLink:'https://coinhouse.com',
    table:{ spot:'0.99% achat / 1.29% vente', buy:'1.99%', withdraw:'0,29% (min 1,49€, max 150€)', kyc:true, france:true, supportFR:true, staking:true, futures:false, beginner:true, note:7.85 }
  },
  {
    id:'traderepublic', ancre:'classement-trade-republic', availableFR:true, name:'Trade Republic', letter:'TR', tagline:'La néo-banque qui démocratise l\'investissement',
    color:'#FFFFFF', bg:'rgba(255,255,255,0.08)',
    score:8.29, tags:['debutant','france'],
    fees:{ spot:0, buy:2.01, withdraw:0, deposit:0, maker:0, taker:0 },
    best:'Débutants & investisseurs long terme',
    pros:['DCA crypto automatisé = 0 frais de transaction', 'Actions + ETF + cryptos dans une seule app', 'Licence bancaire (BCE) + ancien PSAN France + MiCA ✓', 'Interface mobile ultra simple', '2% de rémunération sur liquidités'],
    cons:['Achat carte : 2,01 € de frais sur 100 € investis (1 € de frais d\'ordre + 1 % de frais carte)', 'Impossible de retirer les cryptos vers un wallet externe', 'Service client critiqué (temps de réponse)', 'Moins de cryptos (50+)'],
    refLink:'https://refnocode.trade.re/p1rwrs0z',
    table:{ spot:'1€ fixe', buy:'2.01%', withdraw:'N/A', kyc:true, france:true, supportFR:true, staking:false, futures:false, beginner:true, note:8.29 }
  },
  {
    id:'swissborg', ancre:'classement-swissborg', availableFR:true, name:'SwissBorg', letter:'SB', tagline:'Gestion de patrimoine crypto intelligente',
    color:'#01C38D', bg:'rgba(1,195,141,0.12)',
    score:6.04, tags:['debutant','france'],
    fees:{ spot:null, buy:2.25, withdraw:0.10, deposit:0, maker:null, taker:null },
    buyNote:'Coût caché non publié',
    best:'Investisseurs long terme & staking',
    pros:['Agrément MiCA AMF France — mars 2026 (BlockNodes SAS, n° A2026-011)', 'Smart yields automatisés — jusqu\'à 10%', 'Interface app très soignée', 'DCA Auto-Invest intégré', 'Cashback en BORG sur les frais', '120+ cryptomonnaies disponibles'],
    cons:['Frais d\'achat par carte élevés : 2,25 % en offre Standard (SwissBorg Pricing Policy, 8 oct. 2026) ; 9,15 € perdus sur un aller-retour de 100 € mesuré en septembre 2026', 'Incident sécurité partenaire en sept. 2025', 'Déclaration 3916-bis : dépend de l\'entité qui détient ton compte (ex-entité estonienne, ou BlockNodes SAS en France après migration) — à vérifier avant de déclarer'],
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

// Libellé « Frais de trading (spot) » : le texte de table.spot (Trade Republic : « 1€ fixe »)
function fraisSpot(p) { return p.table.spot; }

window.COMPAREA_DONNEES = { maj: maj, NOTES_MAJ_LE: NOTES_MAJ_LE, liensPartenaires: liensPartenaires, grillesFrais: grillesFrais, plateformes: plateformes,
  noteTexte: noteTexte, classement: classement, fraisSpot: fraisSpot };
})();
