/* ═══════════════════════════════════════════════════════════════════════
   COMPAREA — infobulles des mots techniques : un seul composant pour tout le site
   - Les définitions sont écrites une seule fois, ici.
   - Chaque occurrence d'un terme (mot entier) dans le texte visible est balisée au chargement,
     y compris le texte ajouté ensuite par les scripts des pages.
     Exclus : titres (h1 à h6, titres de cartes et d'étapes, questions de FAQ), liens, boutons, summary,
     option, code, menu (#entete) et pied de page, champs de formulaire, cellules qui ont déjà une infobulle
     (data-tip), et tout ce qui n'est pas du texte visible.
   - KYC : seulement là où la page le balise elle-même (<span class="infobulle" data-terme="kyc">).
   - Guide des frais (frais-crypto-guide-2026) : mesure Search Console en cours, seuls MiCA et AMF y
     sont balisés automatiquement, comme avant.
   - Sans script, le mot reste du texte normal : le style n'existe que lorsque ce fichier s'exécute.
   Skills : emil-design-eng (fondu 180 ms ease-out, ouverture instantanée si une autre bulle vient
   de se fermer, rien si mouvement réduit), mobile-native (survol réservé à la souris, toucher = clic,
   pas de surlignage au toucher), break-ui (bulle recalée dans l'écran dès 320 px),
   fix-layout-shift (la bulle flotte au-dessus du texte : rien ne bouge), ui-ux-pro-max (clavier complet,
   focus visible, role="tooltip" et aria-describedby).
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (!document.querySelector || !window.addEventListener) return;

  var DEFINITIONS = {
    mica: "MiCA (Markets in Crypto-Assets)\u00a0: règlement européen visant à protéger les investisseurs crypto. Une plateforme doit avoir son agrément pour proposer ses services en Europe.",
    amf: "AMF (Autorité des marchés financiers)\u00a0: autorité publique qui veille à protéger les investisseurs. Elle publie sur son site la liste des plateformes crypto autorisées en France.",
    spot: "Trading spot\u00a0: acheter ou vendre une crypto tout de suite, au prix du moment, une fois ton compte de la plateforme approvisionné.",
    spread: "Spread\u00a0: écart entre le prix auquel tu achètes une crypto et le prix auquel tu pourrais la revendre au même moment. Il est déjà compris dans le prix affiché\u00a0: tu le verras rarement dans la ligne des frais.",
    kyc: "KYC (Know Your Customer)\u00a0: vérification de ton identité par la plateforme, demandée avant ton premier achat. Il faut une pièce d'identité, parfois un selfie.",
    psan: "PSAN (prestataire de services sur actifs numériques)\u00a0: ancien enregistrement français des plateformes crypto auprès de l'AMF, remplacé en 2026 par l'agrément européen MiCA.",
    '2fa': "Code de sécurité (2FA)\u00a0: après ton mot de passe, la plateforme demande un second code, reçu ou créé sur ton téléphone. On parle aussi de double authentification.",
    staking: "Staking\u00a0: tu mets certaines cryptos de côté pour aider leur réseau à fonctionner. En échange, tu en reçois un peu plus. Le gain n'est pas garanti, leur prix peut baisser et elles peuvent rester bloquées un temps.",
    derive: "Produit dérivé\u00a0: un contrat qui mise sur le prix d'une crypto sans que tu la possèdes. Très risqué\u00a0: tu peux perdre tout l'argent misé.",
    futures: "Futures (contrats à terme)\u00a0: un produit dérivé qui mise sur le prix futur d'une crypto. Très risqué.",
    levier: "Levier\u00a0: tu mises plus d'argent que tu n'en as, avec de l'argent prêté. Les gains et les pertes sont multipliés.",
    cold: "Cold storage (stockage hors ligne)\u00a0: les clés des cryptos sont gardées sur des appareils non reliés à Internet, donc plus difficiles à pirater.",
    dca: "DCA (achat régulier)\u00a0: tu investis une petite somme fixe à intervalle régulier, par exemple chaque mois, quel que soit le prix.",
    maker: "Maker\u00a0: tu fixes ton prix et tu attends qu'un autre utilisateur l'accepte. Les frais sont souvent plus bas.",
    taker: "Taker\u00a0: tu achètes ou vends tout de suite, à un prix déjà proposé. Les frais sont souvent plus élevés.",
    bafin: "BaFin\u00a0: autorité allemande qui surveille les banques et les marchés financiers.",
    esma: "ESMA\u00a0: autorité européenne des marchés financiers. Elle publie le registre des plateformes crypto agréées MiCA.",
    mifid: "MiFID II\u00a0: règles européennes qui encadrent les placements financiers, dont les futures, pour protéger les investisseurs.",
    wallet: "Wallet (portefeuille)\u00a0: l'outil qui garde les clés de tes cryptos et permet de les envoyer ou de les recevoir.",
    web3: "Web3\u00a0: des services qui fonctionnent directement sur la blockchain, sans passer par une plateforme centrale.",
    cashback: "Cashback\u00a0: une petite partie de ce que tu paies t'est rendue, ici en crypto.",
    borg: "BORG\u00a0: la crypto créée par SwissBorg. En bloquer peut te donner du cashback sur les frais.",
    f3916: "3916-bis\u00a0: formulaire joint à ta déclaration de revenus pour signaler un compte crypto ouvert à l'étranger."
  };
  // Formes écrites reconnues ; les plus longues d'abord (« code de sécurité en plus du mot de passe » en une seule bulle).
  // « performances futures » (futur, pas le produit) est reconnu pour être laissé tel quel.
  var GUIDE = /frais-crypto-guide/.test(window.location.pathname);
  var FORMES = GUIDE ? ['MiCA', 'AMF'] : [
    '[Pp]erformances\\s+futures',
    '[Cc]ode\\s+de\\s+sécurité\\s+en\\s+plus\\s+du\\s+mot\\s+de\\s+passe',
    '[Ss]preads?', '[Ss]taking', '[Ss]také(?:e|es|s)?', '[Pp]roduits?\\s+dérivés?', '[Dd]érivés', '[Ff]utures', '[Ll]eviers?',
    'MiCA', 'AMF', 'PSAN', 'BaFin', 'ESMA', 'MiFID(?: II)?', '[Ss]pot', '[Mm]akers?', '[Tt]akers?', 'DCA',
    '[Dd]ouble authentification \\(2FA\\)', '2FA \\(double authentification\\)', '[Aa]uthentification à deux facteurs',
    '[Aa]uthentification 2FA', '[Dd]ouble authentification', '2FA', '[Cc]old [Ss]torage', '[Ww]allets?', 'Web3',
    '[Cc]ashback', 'BORG', '3916[-\u2011]bis'
  ];
  var MOTIF = new RegExp('(^|[^\\p{L}\\p{N}_])(' + FORMES.join('|') + ')(?![\\p{L}\\p{N}_])', 'u');
  function terme(forme) {
    var f = forme.toLowerCase();
    if (/^performances/.test(f)) return null;
    if (/2fa|authentification|code\s+de\s+sécurité/.test(f)) return '2fa';
    if (/^stak/.test(f)) return 'staking';
    if (/dérivé/.test(f)) return 'derive';
    if (/^cold/.test(f)) return 'cold';
    if (/^mifid/.test(f)) return 'mifid';
    if (/^3916/.test(f)) return 'f3916';
    return f.replace(/^(maker|taker|wallet|spread|levier)s$/, '$1');
  }
  var EXCLUS = 'h1,h2,h3,h4,h5,h6,a,button,summary,option,select,textarea,code,pre,kbd,samp,script,style,noscript,template,svg,title,'
             + '#entete,footer,nav,[role="button"],[role="tab"],[data-tip],.infobulle,.infobulle-bulle,'
             // titres qui ne sont pas des balises h1 à h6 : cartes, étapes, glossaire, questions de FAQ
             + '.faq-q,.step-title,.criteria-title,.anchor-box-title,.term-name,.hcard-header,.fee-card-title,.section-title,.sub-title';

  var racine = document.documentElement;
  racine.classList.add('ib-actif');

  var style = document.createElement('style');
  style.id = 'infobulles-css';
  style.textContent =
    'html.ib-actif .infobulle{font-weight:700;color:#00e5c4;cursor:pointer;text-decoration:none;-webkit-tap-highlight-color:transparent;' +
      'border-radius:3px;outline:none}' +
    'html.ib-actif .infobulle:focus-visible{outline:2px solid #00e5c4;outline-offset:2px}' +
    '.infobulle-bulle{position:absolute;top:0;left:0;z-index:400;box-sizing:border-box;max-width:min(320px,calc(100vw - 16px));' +
      'margin:0;padding:10px 12px;background:#0b1426;color:#ffffff;border:1px solid #00e5c4;border-radius:10px;' +
      "font:400 14px/1.5 'Outfit','Outfit Fallback',sans-serif;letter-spacing:normal;text-align:left;text-transform:none;" +
      'white-space:normal;overflow-wrap:break-word;box-shadow:0 8px 24px rgba(0,0,0,0.35);pointer-events:none;' +
      'opacity:0;transition:opacity 180ms cubic-bezier(0.23,1,0.32,1)}' +
    '.infobulle-bulle[hidden]{display:none}' +
    '.infobulle-bulle.est-visible{opacity:1}' +
    '.infobulle-bulle.sans-fondu{transition:none}' +
    '@media (prefers-reduced-motion:reduce){.infobulle-bulle{transition:none}}';
  (document.head || racine).appendChild(style);

  /* ── Une bulle par terme, créée une fois ; elle sert aussi de description (aria-describedby) ── */
  var bulles = {};
  function bulle(terme) {
    if (bulles[terme]) return bulles[terme];
    var b = document.createElement('span');
    b.id = 'infobulle-' + terme;
    b.className = 'infobulle-bulle';
    b.setAttribute('role', 'tooltip');
    b.hidden = true;
    b.textContent = DEFINITIONS[terme];
    document.body.appendChild(b);
    bulles[terme] = b;
    return b;
  }

  function preparer(el) {
    var terme = el.getAttribute('data-terme');
    if (!DEFINITIONS[terme] || el.hasAttribute('data-ib-pret')) return;
    el.setAttribute('data-ib-pret', '');
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('aria-expanded', 'false');
    el.setAttribute('aria-describedby', bulle(terme).id);
  }

  /* ── Balisage automatique des termes dans le texte visible ── */
  function exclu(noeud) {
    var p = noeud.parentElement;
    if (!p || p.closest(EXCLUS)) return true;
    var champ = p.closest('label');   // toucher le libellé d'une case ou d'un champ doit agir sur le champ
    return !!champ && (champ.hasAttribute('for') || !!champ.querySelector('input, select, textarea'));
  }
  function baliser(racineScan) {
    if (!racineScan || !document.body) return;
    var marcheur = document.createTreeWalker(racineScan, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        return MOTIF.test(n.nodeValue) && !exclu(n) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var liste = [];
    while (marcheur.nextNode()) liste.push(marcheur.currentNode);
    liste.forEach(function (n) {
      var texte = n.nodeValue, frag = document.createDocumentFragment(), reste = texte, m, balises = 0, avant = '';
      while ((m = MOTIF.exec(reste))) {
        var debut = m.index + m[1].length, cle = terme(m[2]);
        if (cle === null) {   // expression laissée telle quelle
          avant += reste.slice(0, debut + m[2].length);
          reste = reste.slice(debut + m[2].length);
          continue;
        }
        avant += reste.slice(0, debut);
        if (avant) { frag.appendChild(document.createTextNode(avant)); avant = ''; }
        var s = document.createElement('span');
        s.className = 'infobulle';
        s.setAttribute('data-terme', cle);
        s.textContent = m[2];
        preparer(s);
        frag.appendChild(s);
        balises++;
        reste = reste.slice(debut + m[2].length);
      }
      if (!balises) return;   // rien à baliser : le texte n'est pas touché (l'observateur ne reboucle pas)
      if (avant + reste) frag.appendChild(document.createTextNode(avant + reste));
      // Dans une boîte flex ou grid, chaque morceau deviendrait un bloc à part : on garde la phrase d'un seul tenant
      var d = getComputedStyle(n.parentNode).display;
      if (/flex|grid/.test(d)) {
        var tenant = document.createElement('span');
        tenant.className = 'infobulle-phrase';
        tenant.appendChild(frag);
        frag = tenant;
      }
      n.parentNode.replaceChild(frag, n);
    });
    // Termes balisés directement dans la page (spot, spread, KYC)
    var dejaLa = racineScan.querySelectorAll ? racineScan.querySelectorAll('.infobulle[data-terme]') : [];
    for (var i = 0; i < dejaLa.length; i++) preparer(dejaLa[i]);
  }

  /* ── Ouverture, position, fermeture ── */
  var ouvert = null, epingle = false, fermeAt = 0, minuterie = 0;

  function placer(el, b) {
    var r = el.getBoundingClientRect(), vw = document.documentElement.clientWidth, marge = 8;
    b.style.left = '0px'; b.style.top = '0px';
    var w = b.offsetWidth, h = b.offsetHeight;
    var x = r.left + r.width / 2 - w / 2;
    x = Math.max(marge, Math.min(x, vw - w - marge));
    var y = r.bottom + 8;
    if (y + h > window.innerHeight - marge && r.top - 8 - h >= marge) y = r.top - 8 - h;
    b.style.left = Math.round(x + window.pageXOffset) + 'px';
    b.style.top = Math.round(y + window.pageYOffset) + 'px';
  }
  function ouvrir(el, parClic) {
    clearTimeout(minuterie);
    if (ouvert && ouvert !== el) fermer(true);
    var b = bulle(el.getAttribute('data-terme'));
    var instantane = Date.now() - fermeAt < 300;   // une autre bulle vient de se fermer : pas de fondu
    b.classList.toggle('sans-fondu', instantane);
    b.classList.remove('est-visible');
    b.hidden = false;
    placer(el, b);
    if (instantane) b.classList.add('est-visible');
    else requestAnimationFrame(function () { requestAnimationFrame(function () { b.classList.add('est-visible'); }); });
    el.setAttribute('aria-expanded', 'true');
    ouvert = el; epingle = !!parClic;
  }
  function fermer(pourEnchainer) {
    clearTimeout(minuterie);
    if (!ouvert) return;
    var b = bulle(ouvert.getAttribute('data-terme'));
    b.classList.remove('est-visible');
    b.hidden = true;
    ouvert.setAttribute('aria-expanded', 'false');
    ouvert = null; epingle = false;
    fermeAt = Date.now();
  }
  function declencheur(cible) {
    return cible && cible.closest ? cible.closest('.infobulle[data-ib-pret]') : null;
  }

  // Souris : survol (le toucher passe par le clic)
  document.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    var el = declencheur(e.target);
    if (el && ouvert !== el) ouvrir(el, false);
    else if (el) clearTimeout(minuterie);
  });
  document.addEventListener('pointerout', function (e) {
    if (e.pointerType !== 'mouse' || !ouvert || epingle) return;
    var el = declencheur(e.target);
    if (el !== ouvert || ouvert.contains(e.relatedTarget)) return;
    minuterie = setTimeout(function () { if (!epingle) fermer(); }, 120);
  });
  // Clic ou toucher : ouvre (et épingle), second clic referme ; ailleurs : referme. Ne mène à aucune page.
  document.addEventListener('click', function (e) {
    var el = declencheur(e.target);
    if (el) {
      e.preventDefault();
      e.stopPropagation();   // une ligne cliquable autour du mot ne s'ouvre pas
      if (ouvert === el && epingle) fermer(); else ouvrir(el, true);
      return;
    }
    if (ouvert) fermer();
  }, true);
  // Clavier : Entrée ou Espace ouvre ou referme ; Échap referme
  document.addEventListener('keydown', function (e) {
    var el = declencheur(e.target);
    if (el && (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar')) {
      e.preventDefault();
      e.stopPropagation();
      if (ouvert === el) fermer(); else ouvrir(el, true);
      return;
    }
    if ((e.key === 'Escape' || e.key === 'Esc') && ouvert) {
      var retour = ouvert; fermer();
      if (document.activeElement === retour || retour.contains(document.activeElement)) retour.focus({ preventScroll: true });
    }
  }, true);
  // Le focus quitte le mot : la bulle se referme
  document.addEventListener('focusout', function (e) {
    if (ouvert && e.target === ouvert && epingle && e.relatedTarget && e.relatedTarget !== ouvert) fermer();
  });
  window.addEventListener('resize', function () { if (ouvert) placer(ouvert, bulle(ouvert.getAttribute('data-terme'))); });

  /* ── Démarrage, puis texte ajouté plus tard par les scripts des pages ── */
  function demarrer() {
    baliser(document.body);
    if (!window.MutationObserver) return;
    var attente = [], prevu = false;
    new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        for (var i = 0; i < m.addedNodes.length; i++) {
          var n = m.addedNodes[i];
          if (n.nodeType === 1 && !n.closest('.infobulle,.infobulle-bulle')) attente.push(n);
          else if (n.nodeType === 3 && n.parentElement && !n.parentElement.closest('.infobulle,.infobulle-bulle')) attente.push(n.parentElement);
        }
      });
      if (attente.length && !prevu) {
        prevu = true;
        requestAnimationFrame(function () {
          prevu = false;
          var lot = attente; attente = [];
          lot.forEach(function (n) { if (n.isConnected) baliser(n); });
        });
      }
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
