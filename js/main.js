/* Bitzsol site scripts (shared by every page): theme switch, menu, dropdown,
   pricing toggle, carousels, toasts, Spark Notes list and article rendering.
   Motion lives in js/motion.js; the header and footer live in components/. */
(function () {
  var root = document.documentElement;
  var hdr = document.querySelector('.hdr');
  var toggle = document.querySelector('.hdr__toggle');

  // Light / dark toggle (remembers the visitor's choice)
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      var apply = function () {
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('bitzsol-theme', next); } catch (e) {}
      };
      // New theme spreads out in a circle from the toggle where View Transitions exist
      if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(); return; }
      var r = themeBtn.getBoundingClientRect();
      var x = r.left + r.width / 2, y = r.top + r.height / 2;
      var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.classList.add('theme-vt');
      var vt = document.startViewTransition(apply);
      vt.ready.then(function () {
        root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(function () {});
      vt.finished.finally(function () { root.classList.remove('theme-vt'); });
    });
  }

  // Mobile menu
  function setMenu(open) {
    if (!hdr) return;
    hdr.classList.toggle('is-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (window.__lenis) { open ? window.__lenis.stop() : window.__lenis.start(); }
  }
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('is-scrolled', window.scrollY > 8); };
    var setH = function () { root.style.setProperty('--hdr-h', hdr.getBoundingClientRect().bottom + 'px'); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', setH);
    onScroll(); setH();
    if (toggle) toggle.addEventListener('click', function () { setH(); setMenu(!hdr.classList.contains('is-open')); });
    hdr.querySelectorAll('.hdr__nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }

  // Solutions dropdown (click for touch screens, hover works on desktop via CSS)
  function closeDropdowns() {
    document.querySelectorAll('.hdr__dd.is-open').forEach(function (d) {
      d.classList.remove('is-open');
      var btn = d.querySelector('button'); if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }
  document.querySelectorAll('.hdr__dd > button').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = b.parentElement.classList.toggle('is-open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.hdr__dd > button')) return;
    closeDropdowns();
  });

  // Escape closes the mobile menu and dropdown
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    setMenu(false);
    closeDropdowns();
  });

  // Pricing: monthly / annual toggle
  document.querySelectorAll('.billing').forEach(function (wrap) {
    var scope = wrap.closest('section') || document;
    wrap.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        wrap.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        var annual = b.dataset.mode === 'annual';
        scope.querySelectorAll('.price b[data-a]').forEach(function (p) { p.textContent = annual ? p.dataset.a : p.dataset.m; });
        scope.querySelectorAll('.note').forEach(function (n) { n.textContent = annual ? 'Billed annually' : 'Billed monthly'; });
      });
    });
  });

  // Home hero: live process cycler. Each phase pill swaps the dashboard, canvas and phone data.
  var stage = document.querySelector('.hero .stage');
  var pills = document.querySelectorAll('.pills button');
  if (stage && pills.length) {
    var PHASES = [
      { phase: 'Discovery', live: 'Live', t1: 'brand / audit', r1: 'Brand audit complete', r2: 'Goals & gaps identified', t2: 'Goals & targets', badge: 'Live', r3: '90-day win defined',
        rev: '$48K', roas: '1.8x', cpl: '0%', pipe: '41%', wk: '+$6K', bk: '8', bars: [18, 26, 22, 30, 24, 32, 28] },
      { phase: 'Mapping', live: 'Live', t1: 'systems / blueprint', r1: 'Funnel + stack mapped', r2: 'Architecture ready', t2: 'Brand × automation', badge: 'Check', r3: 'Build plan locked',
        rev: '$120K', roas: '2.4x', cpl: '-12%', pipe: '58%', wk: '+$18K', bk: '15', bars: [28, 38, 32, 44, 36, 46, 40] },
      { phase: 'Production', live: 'Building', t1: 'build / systems', r1: 'No guesswork builds', r2: 'Portal systems live', t2: 'Bitzsol Portals', badge: 'New', r3: 'Integrations wired',
        rev: '$420K', roas: '3.1x', cpl: '-24%', pipe: '72%', wk: '+$54K', bk: '24', bars: [40, 52, 46, 60, 50, 64, 56] },
      { phase: 'Launch', live: 'Live', t1: 'launch / QA', r1: 'Pixels + events verified', r2: 'Launch checklist complete', t2: 'Go-live check', badge: 'Check', r3: 'Campaigns armed',
        rev: '$980K', roas: '3.6x', cpl: '-34%', pipe: '84%', wk: '+$110K', bk: '33', bars: [52, 66, 58, 76, 64, 80, 70] },
      { phase: 'Scaling', live: 'Live', t1: 'scale / ops', r1: 'Automation running', r2: 'Revenue dashboard live', t2: 'Revenue engine', badge: 'Live', r3: 'Growth loop compounding',
        rev: '$2.4M', roas: '3.7x', cpl: '-41%', pipe: '94%', wk: '+$182K', bk: '67', bars: [38, 62, 48, 78, 55, 88, 68] }
    ];
    var q1 = function (sel) { return stage.querySelector(sel); };
    var put = function (el, v) { if (el) el.textContent = v; };
    var stats = stage.querySelectorAll('.stats3 .st .v');
    var bars = stage.querySelectorAll('.chart i');
    var cells = stage.querySelectorAll('.phone .cell .v');
    var cards = stage.querySelectorAll('.ccard');
    var active = 0, picked = false;
    var render = function (ix) {
      var p = PHASES[ix % PHASES.length];
      stage.classList.add('is-swapping');
      setTimeout(function () {
        var head = q1('.canvas__head > span:first-child');
        if (head) head.innerHTML = '<b>Your-Brand</b> / ' + p.phase;
        put(q1('.canvas__head .live'), p.live);
        if (cards[0]) { put(cards[0].querySelector('.ccard__t'), p.t1); var ps = cards[0].querySelectorAll('p'); put(ps[0], p.r1); put(ps[1], p.r2); }
        if (cards[1]) {
          var t = cards[1].querySelector('.ccard__t');
          if (t) { t.textContent = p.t2 + ' '; var b = document.createElement('span'); b.textContent = p.badge; t.appendChild(b); }
          put(cards[1].querySelector('p'), p.r3);
        }
        put(stats[0], p.rev); put(stats[1], p.roas); put(stats[2], p.cpl);
        put(q1('.chip .v'), p.pipe); put(cells[0], p.wk); put(cells[1], p.bk);
        bars.forEach(function (b, k) { if (p.bars[k] != null) b.style.height = p.bars[k] + '%'; });
        stage.classList.remove('is-swapping');
      }, 200);
      pills.forEach(function (x, k) { x.classList.toggle('on', k === ix); });
      active = ix;
    };
    pills.forEach(function (p, ix) { p.addEventListener('click', function () { picked = true; render(ix); }); });
    render(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(function () { if (!picked && !document.hidden) render((active + 1) % PHASES.length); }, 4200);
    }
  }

  // Simple carousel arrows (testimonials, timelines)
  document.querySelectorAll('[data-carousel]').forEach(function (c) {
    var track = c.querySelector('.car__track');
    c.querySelectorAll('[data-dir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        track.scrollBy({ left: (btn.dataset.dir === 'next' ? 1 : -1) * track.clientWidth * 0.8, behavior: 'smooth' });
      });
    });
  });

  // "Coming soon" links: show a short message instead of leaving the page
  var toast;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-soon]');
    if (!a) return;
    e.preventDefault();
    if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast); }
    toast.textContent = a.getAttribute('data-soon');
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  });

  // Same-page links: "#section" scrolls smoothly; a link to the page you're on scrolls to the top
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.hasAttribute('data-soon') || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var url;
    try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
    var target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
    if (url.hash && !target) return;
    e.preventDefault();
    setMenu(false);
    if (window.__scrollTo) window.__scrollTo(target || 0);
    else if (target) target.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    if (url.hash) history.replaceState(null, '', url.hash);
  });

  // Spark Notes: Load More / View All Publications
  var pubMore = document.getElementById('pubLoadMore');
  var pubAll = document.getElementById('pubViewAll');
  function showAllPubs() {
    document.querySelectorAll('[data-pub-extra]').forEach(function (el) { el.hidden = false; });
    if (pubMore) pubMore.hidden = true;
    if (pubAll) pubAll.textContent = 'Showing All Publications';
    document.dispatchEvent(new CustomEvent('content:added'));
  }
  if (pubMore) pubMore.addEventListener('click', showAllPubs);
  if (pubAll) pubAll.addEventListener('click', showAllPubs);

  // Article page: article.html?p=<publication id>
  if (document.body.getAttribute('data-page') === 'article' && window.PUB_ARTICLES) {
    var id = new URLSearchParams(location.search).get('p');
    var art = window.PUB_ARTICLES[id];
    if (!art) { location.replace('spark-notes.html'); return; }
    var $ = function (x) { return document.getElementById(x); };
    $('pubTag').textContent = art.tag;
    $('pubTitle').textContent = art.title;
    $('pubLead').textContent = art.lead;
    $('pubMeta').textContent = 'Ghulam Ali · Bitzsol · ' + art.date + ' · ' + art.read;
    $('pubImg').src = art.img;
    $('pubImg').alt = art.title;
    document.title = art.title + ' | Bitzsol';
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', art.lead);
    var body = $('pubBody');
    body.textContent = '';
    art.sections.forEach(function (sec) {
      var h2 = document.createElement('h2'); h2.textContent = sec.h; body.appendChild(h2);
      var p = document.createElement('p'); p.textContent = sec.p; body.appendChild(p);
      if (sec.list && sec.list.length) {
        var ul = document.createElement('ul');
        sec.list.forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
        body.appendChild(ul);
      }
    });
  }
})();
