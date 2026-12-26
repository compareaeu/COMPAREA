/* ═══════════════════════════════════════════════════════════════════════
   COMPAREA — infobulles (MiCA, AMF, spot, spread, KYC) : un seul composant pour tout le site
   - Les définitions sont écrites une seule fois, ici.
   - MiCA et AMF : chaque occurrence du mot (casse exacte, mot entier) dans le texte visible
     est balisée au chargement, y compris le texte ajouté ensuite par les scripts des pages.
     Exclus : titres h1 à h6, liens, boutons, summary, option, code, en-tête et pied de page,
     cellules qui ont déjà une infobulle (data-tip), et tout ce qui n'est pas du texte visible.
   - spot, spread, KYC : seulement là où la page les balise elle-même (<span class="infobulle" data-terme="spot">,
     data-terme="spread", data-terme="kyc").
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
    kyc: "KYC (Know Your Customer)\u00a0: vérification de ton identité par la plateforme, demandée avant ton premier achat. Il faut une pièce d'identité, parfois un selfie."
  };
  var TERMES_AUTO = { 'MiCA': 'mica', 'AMF': 'amf' };
  var MOTIF = /(^|[^\p{L}\p{N}_])(MiCA|AMF)(?![\p{L}\p{N}_])/u;
  var EXCLUS = 'h1,h2,h3,h4,h5,h6,a,button,summary,option,select,textarea,code,pre,kbd,samp,script,style,noscript,template,svg,title,'
             + '#entete,header,footer,[data-tip],.infobulle,.infobulle-bulle';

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

  /* ── Balisage automatique de MiCA et AMF dans le texte visible ── */
  function exclu(noeud) {
    var p = noeud.parentElement;
    return !p || !!p.closest(EXCLUS);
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
      var texte = n.nodeValue, frag = document.createDocumentFragment(), reste = texte, m;
      while ((m = MOTIF.exec(reste))) {
        var debut = m.index + m[1].length;
        if (debut > 0) frag.appendChild(document.createTextNode(reste.slice(0, debut)));
        var s = document.createElement('span');
        s.className = 'infobulle';
        s.setAttribute('data-terme', TERMES_AUTO[m[2]]);
        s.textContent = m[2];
        preparer(s);
        frag.appendChild(s);
        reste = reste.slice(debut + m[2].length);
      }
      if (reste) frag.appendChild(document.createTextNode(reste));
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
    // Termes balisés directement dans la page (spot)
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
