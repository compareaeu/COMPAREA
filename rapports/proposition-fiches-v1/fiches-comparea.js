/* ════════════════════════════════════════════════════════════════
   COMPAREA — fiches des plateformes (page de classement, fiche ouverte)
   Chaque fiche range les arguments de donnees-comparea.js dans 5 rubriques et ajoute des faits sourcés.
   { a: 'Début du texte' }            l'argument de donnees-comparea.js qui commence par ce texte, avec son signe
   { champ: 'Origine', texte: '…' }   un fait neutre, affiché « Origine : … »
   { signe: '−', texte: '…' }         un fait ajouté avec son signe (+ avantage, − inconvénient)
   remplace: 'Début du texte'         ce fait prend la place de cet argument dans la fiche ouverte
   Sources et N° de chaque ligne : rapports/fiches-plateformes-brouillon-25-12-2026.csv
   Après chaque modification : changer le numéro ?v=… dans la page de classement.
   ════════════════════════════════════════════════════════════════ */
(function () {
window.COMPAREA_FICHES = {
  bitvavo: {
    bref: 'Plateforme simple pour débuter, avec des frais parmi les plus bas du classement.',
    identite: [
      { champ: 'Origine', texte: 'Néerlandaise (Amsterdam), créée en 2018' },
      { a: 'Agréé MiCA par' }
    ],
    frais: [
      { a: 'Frais de trading' },
      { a: 'Dépôt par virement' },
      { a: 'Achat par carte' }
    ],
    securite: [
      { champ: 'Garde des cryptos', texte: 'La plupart des cryptos hors ligne, chez des dépositaires externes' },
      { a: 'Garantie de compte' },
      { champ: 'Incidents', texte: 'Aucun piratage connu de la plateforme' }
    ],
    pratique: [
      { champ: 'Paiement', texte: 'Virement SEPA, carte, Apple Pay, Google Pay, PayPal' },
      { champ: 'Cryptos', texte: 'Plus de 400' },
      { champ: 'En français', texte: 'Oui' },
      { a: 'Staking flexible (sans blocage)' }
    ],
    pourqui: [
      { champ: 'Pour qui', texte: 'Débutant qui veut des frais bas' },
      { champ: 'Pas pour qui', texte: 'Trader qui veut des futures' }
    ]
  },
  bitpanda: {
    bref: 'Plateforme européenne pour débuter et investir chaque mois, avec des frais bas.',
    identite: [
      { champ: 'Origine', texte: 'Autrichienne (Vienne), créée en 2014' },
      { a: 'Inscrit au registre' }
    ],
    frais: [
      { a: 'Achat de Bitcoin' }
    ],
    securite: [
      { champ: 'Garde des cryptos', texte: 'Cryptos des clients séparées des fonds de Bitpanda, la plupart hors ligne' },
      { signe: '−', texte: '12/12/2026\u00a0: Kaspa (KAS) déplacés via une faille Ledger\u00a0; soldes des clients intacts' }
    ],
    pratique: [
      { champ: 'Dépôt minimum', texte: '10 €\u00a0; achat dès 1 €' },
      { champ: 'Paiement', texte: 'Virement SEPA, carte, PayPal' },
      { champ: 'Cryptos', texte: 'Plus de 650' },
      { a: 'Support client 24' },
      { a: 'Cryptos, actions, ETF' },
      { a: 'Plans d\'épargne automatiques' },
      { champ: 'Staking', texte: 'Oui' }
    ],
    pourqui: [
      { champ: 'Pour qui', texte: 'Débutant ou épargnant qui veut aussi des actions et des ETF' },
      { champ: 'Pas pour qui', texte: 'Trader qui veut des futures' }
    ]
  },
  traderepublic: {
    bref: 'Banque en ligne pour investir en actions et ETF, avec une cinquantaine de cryptos.',
    identite: [
      { champ: 'Origine', texte: 'Allemande (Berlin), créée en 2015' },
      { a: 'Banque (Trade Republic Bank GmbH)' }
    ],
    frais: [
      { a: '2,77 € perdus' }
    ],
    securite: [
      { a: 'Cryptos conservées en', texte: 'Cryptos gardées par Trade Republic, la plupart hors ligne chez BitGo Europe' },
      { champ: 'Incidents', texte: 'Aucun piratage connu sur les cryptos' }
    ],
    pratique: [
      { champ: 'Dépôt minimum', texte: 'Plan d\'épargne crypto dès 1 €' },
      { champ: 'Paiement', texte: 'Virement depuis un compte à ton nom, carte, Apple Pay, Google Pay' },
      { a: 'Envoi et réception' },
      { a: 'Actions, ETF et' },
      { champ: 'En français', texte: 'Oui' },
      { champ: 'Staking', texte: 'Non' }
    ],
    pourqui: [
      { champ: 'Pour qui', texte: 'Qui investit déjà en actions ou en ETF' },
      { champ: 'Pas pour qui', texte: 'Qui veut un grand choix de cryptos' }
    ]
  },
  coinhouse: {
    bref: 'La plateforme française historique, pour acheter simplement et être aidé.',
    identite: [
      { champ: 'Origine', texte: 'Française (Paris), née en 2014 sous le nom La Maison du Bitcoin', remplace: 'Société française, basée' },
      { a: 'Agréé MiCA par' },
      { a: 'Premier acteur enregistré' }
    ],
    frais: [
      { a: 'Frais de trading' }
    ],
    securite: [
      { champ: 'Garde des cryptos', texte: 'Plus de 70 % des cryptos hors ligne, avec une solution Ledger' },
      { champ: 'Incidents', texte: 'Aucun piratage connu de la plateforme' }
    ],
    pratique: [
      { champ: 'Dépôt minimum', texte: '5 € par achat' },
      { champ: 'Paiement', texte: 'Carte bancaire, virement SEPA, Compte Euro' },
      { a: 'Une sélection d\'environ' },
      { a: 'Service client basé' },
      { champ: 'Staking', texte: 'Oui' }
    ],
    pourqui: [
      { champ: 'Pour qui', texte: 'Qui veut un acteur français et de l\'aide au téléphone' },
      { champ: 'Pas pour qui', texte: 'Qui veut un grand choix de cryptos ou des frais bas' }
    ]
  },
  kraken: {
    bref: 'Plateforme complète\u00a0: achat simple, trading avancé et futures réglementés.',
    identite: [
      { champ: 'Origine', texte: 'Américaine (San Francisco), créée en 2011' },
      { a: 'Agréé MiCA par' }
    ],
    frais: [
      { a: 'Dépôt par virement' },
      { a: 'Achat par carte' },
      { a: 'Frais Pro au' }
    ],
    securite: [
      { champ: 'Garde des cryptos', texte: 'La grande majorité des cryptos hors ligne\u00a0; preuve de réserves publiée' },
      { a: 'Juin 2024\u00a0: une' }
    ],
    pratique: [
      { champ: 'Dépôt minimum', texte: '1 € par virement\u00a0; 10 € par Apple Pay ou Google Pay' },
      { champ: 'Paiement', texte: 'Virement SEPA, carte Visa ou Mastercard, Apple Pay, Google Pay' },
      { champ: 'Cryptos', texte: 'Plus de 600 (chiffre mondial)' },
      { champ: 'En français', texte: 'Oui' },
      { champ: 'Staking', texte: 'Oui' },
      { a: 'Futures perpétuels réglementés' }
    ],
    pourqui: [
      { champ: 'Pour qui', texte: 'Trader qui veut des futures réglementés' },
      { champ: 'Pas pour qui', texte: 'Débutant qui paie par carte' }
    ]
  },
  coinbase: {
    bref: 'Une appli simple pour acheter, vendre et garder tes cryptos, avec un mode avancé.',
    identite: [
      { champ: 'Origine', texte: 'Américaine, créée en 2012' },
      { a: 'Agréé MiCA (Coinbase Luxembourg S.A., CSSF, 20/06/2025)' },
      { a: 'Société cotée au' }
    ],
    frais: [
      { a: '8,66 € perdus' },
      { a: 'Frais variables selon' }
    ],
    securite: [
      { champ: 'Garde des cryptos', texte: 'Plus de 99 % des cryptos des clients hors ligne (selon Coinbase)' },
      { a: 'Assurance contre le' },
      { a: 'Fuite de données' }
    ],
    pratique: [
      { champ: 'Paiement', texte: 'Virement SEPA, carte\u00a0; Apple Pay et Google Pay selon le pays' },
      { a: 'Site et application' },
      { a: 'Coinbase Advanced\u00a0: ordres' },
      { champ: 'Staking', texte: 'Oui, sur 7 cryptos' }
    ],
    pourqui: [
      { champ: 'Pour qui', texte: 'Débutant qui veut une appli simple' },
      { champ: 'Pas pour qui', texte: 'Petit budget qui paie par carte' }
    ]
  },
  crypto: {
    bref: 'Appli crypto avec une carte Visa qui te reverse du cashback en crypto.',
    identite: [
      { champ: 'Origine', texte: 'Créée en 2016, basée à Singapour' },
      { a: 'Agréé MiCA à' }
    ],
    frais: [
      { a: '8,83 € perdus' }
    ],
    securite: [
      { signe: '−', texte: 'Janvier 2022\u00a0: 483 comptes piratés, tous remboursés par Crypto.com' }
    ],
    pratique: [
      { champ: 'Dépôt minimum', texte: '10 € par carte' },
      { champ: 'Paiement', texte: 'Virement SEPA, carte, Apple Pay, Google Pay' },
      { champ: 'Cryptos', texte: 'Plus de 400' },
      { champ: 'En français', texte: 'Non' },
      { a: 'Carte Visa avec' },
      { champ: 'Staking', texte: 'Oui' }
    ],
    pourqui: [
      { champ: 'Pour qui', texte: 'Qui paie souvent par carte et veut du cashback' },
      { champ: 'Pas pour qui', texte: 'Petit budget qui achète ses cryptos par carte' }
    ]
  },
  okx: {
    bref: 'Plateforme de trading très complète, pensée pour les traders avancés.',
    identite: [
      { champ: 'Origine', texte: 'Créée en 2017, siège aux Seychelles' },
      { a: 'Agréé MiCA (OKX Europe Limited, Malte, MFSA, 27/01/2025)' }
    ],
    frais: [
      { a: 'Frais spot\u00a0: 0,20' }
    ],
    securite: [
      { champ: 'Garde des cryptos', texte: 'Preuve de réserves publiée chaque mois' },
      { signe: '−', texte: 'Février 2025\u00a0: plus de 504 M$ de pénalités aux États-Unis (anti-blanchiment)' }
    ],
    pratique: [
      { champ: 'Dépôt minimum', texte: '1 € par virement SEPA\u00a0; achat dès 10 €' },
      { champ: 'Paiement', texte: 'Virement SEPA gratuit, carte Visa ou Mastercard' },
      { a: 'Plus de 300' },
      { champ: 'En français', texte: 'Non' },
      { a: 'Support par assistant' },
      { a: 'Wallet Web3 en' },
      { a: 'Dérivés disponibles dans' },
      { champ: 'Staking', texte: 'Oui' }
    ],
    pourqui: [
      { champ: 'Pour qui', texte: 'Trader avancé\u00a0: dérivés, nombreuses paires, Web3' },
      { champ: 'Pas pour qui', texte: 'Débutant qui veut parler à un conseiller' }
    ]
  },
  swissborg: {
    bref: 'Appli d\'investissement crypto avec achats automatiques et cashback en BORG.',
    identite: [
      { champ: 'Origine', texte: 'Suisse (Lausanne), créée en 2017' },
      { a: 'Agréé MiCA par' }
    ],
    frais: [
      { a: 'Achat par carte' },
      { a: 'Cashback en BORG' }
    ],
    securite: [
      { champ: 'Garde des cryptos', texte: 'Fonds des clients séparés\u00a0; clés gérées avec Fireblocks' },
      { a: 'Septembre 2025\u00a0: faille' }
    ],
    pratique: [
      { champ: 'Dépôt minimum', texte: '10 € (virement ou carte)' },
      { champ: 'Paiement', texte: 'Virement SEPA Instant, carte, Apple Pay, Google Pay' },
      { champ: 'En français', texte: 'Non' },
      { a: 'Auto-Invest\u00a0: achats' },
      { a: 'Déclaration 3916-bis\u00a0: dépend' },
      { champ: 'Staking', texte: 'Oui' }
    ],
    pourqui: [
      { champ: 'Pour qui', texte: 'Investisseur long terme qui automatise ses achats' },
      { champ: 'Pas pour qui', texte: 'Petit budget qui paie par carte' }
    ]
  },
  binance: {
    identite: [
      { champ: 'Origine', texte: 'Lancée le 14/07/2017' },
      { a: 'Enregistrement PSAN radié' },
      { a: 'Pas d\'agrément MiCA' },
      { a: 'Comptes français clôturés' }
    ],
    frais: [
      { a: 'Frais spot de' }
    ],
    securite: [
      { signe: '−', texte: '29/10/2026\u00a0: piratage d\'environ 6,3 Md$, pertes couvertes par Binance' }
    ]
  }
};
})();
