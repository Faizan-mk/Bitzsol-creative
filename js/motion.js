/* Bitzsol motion (modelled on trucreatives.com): smooth scroll, scroll progress,
   stacked sticky scenes, reveal tagging + observer, counters, offscreen pausing.
   Styles live in css/motion.css; the hero cycler lives in js/main.js. */
(function () {
  var root = document.documentElement;
  var main = document.querySelector('main');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function release() { root.classList.remove('motion-pending'); }

  if (!main || RM || !('IntersectionObserver' in window)) { release(); return; }

  /* ---------- Smooth scroll (Lenis) ---------- */
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ duration: 1.1, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    window.__lenis = lenis;
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
  }
  window.__scrollTo = function (target) {
    var hdr = document.querySelector('.hdr');
    var off = target ? -((hdr ? hdr.offsetHeight : 72) + 24) : 0;
    if (lenis) lenis.scrollTo(target || 0, { offset: off, duration: 1.3 });
    else if (target) target.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* ---------- Scroll progress bar ---------- */
  var bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'scroll-progress' }));
  bar.setAttribute('aria-hidden', 'true');

  /* ---------- Stacked scenes ----------
     Top-level blocks become full-width sticky scenes. Small blocks (<200px) join the scene
     before them, as do the proof/partner strips. Each scene sticks at its bottom edge, so tall sections scroll fully before
     the next one slides over it, while a shade darkens the one underneath. */
  var scenes = [];
  (function build() {
    var cur = null;
    $$(':scope > *', main).forEach(function (el) {
      if (!cur || (el.offsetHeight > 200 && !el.matches('.proof, .partners'))) {
        cur = document.createElement('div');
        cur.className = 'st-scene';
        main.insertBefore(cur, el);
        scenes.push(cur);
      }
      cur.appendChild(el);
    });
  })();
  var stack = scenes.length > 1 ? scenes.map(function (s, i) {
    s.style.zIndex = i + 1;
    var sh = s.appendChild(Object.assign(document.createElement('i'), { className: 'st-shade' }));
    sh.setAttribute('aria-hidden', 'true');
    return { el: s, sh: sh, last: -1 };
  }) : [];
  if (stack.length) root.classList.add('st-on');

  var vh = innerHeight;
  function measure() {
    vh = innerHeight;
    stack.forEach(function (it) {
      it.el.style.top = '';
      it.el.style.top = Math.min(0, vh - it.el.offsetHeight) + 'px';
      it.last = -1;
    });
    tick();
  }
  function tick() {
    var max = root.getAttribute('data-theme') === 'light' ? 0.3 : 0.85;
    for (var i = 0; i < stack.length - 1; i++) {
      var p = 1 - stack[i + 1].el.getBoundingClientRect().top / vh;
      p = Math.round(Math.max(0, Math.min(1, p)) * 200) / 200;
      if (p === stack[i].last) continue;
      stack[i].last = p;
      stack[i].sh.style.opacity = (p * max).toFixed(3);
    }
    var h = root.scrollHeight - root.clientHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? window.scrollY / h : 0) + ')';
  }
  var queued = false;
  window.addEventListener('scroll', function () { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; tick(); }); } }, { passive: true });
  var rt;
  function remeasure() { clearTimeout(rt); rt = setTimeout(measure, 150); }
  window.addEventListener('resize', remeasure);
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(remeasure); stack.forEach(function (it) { ro.observe(it.el); }); }

  /* ---------- Reveal tagging ---------- */
  var CARDS = '[data-carousel],.svc__card,.cs__card,.wcard,.tcard,.fcard,.fc-day,.pathcard,.post,.pub-row,.plan,.step,.feat,.stat,.node,.tl__n,.faq details,.sys__list li,.glass,.proof__stats>div';
  var FX = ['up', 'scale', 'up', 'wipe'];           // card effect alternates section by section
  function hidden(el) { return el.offsetParent === null && getComputedStyle(el).position !== 'fixed'; }
  function inLoop(el) { return el.closest('.tmarq, .marquee, .car__track'); }
  function rv(el, fx, d) {
    el.classList.add('rv');
    if (fx) el.setAttribute('data-fx', fx);
    if (d) el.style.setProperty('--d', d + 's');
  }

  var heroScene = scenes[0] && scenes[0].querySelector('.hero, .phero, .sp-hero') ? scenes[0] : null;

  var heroBlock = heroScene && heroScene.querySelector('.hero, .phero, .sp-hero');
  scenes.forEach(function (sec, si) {
    // the hero has its own entrance below; anything else in its scene is tagged as usual
    function skip(e) { return heroBlock && heroBlock.contains(e); }
    $$('h1, h2', sec).forEach(function (h) { if (!inLoop(h) && !skip(h)) h.classList.add('rv-h'); });
    // eyebrows, paragraphs and buttons that are not part of a card
    $$('p, .btn, .eyebrow, .kicker, .pill, .rating, .cert', sec).forEach(function (e) {
      if (skip(e) || e.closest(CARDS) || e.closest('h1, h2') || inLoop(e) || hidden(e)) return;
      rv(e);
    });
    // cards: staggered within their group
    var groups = new Map();
    $$(CARDS + ', img', sec).forEach(function (c) {
      if (skip(c) || (c.parentElement && c.parentElement.closest('.rv-card, ' + CARDS)) || inLoop(c) || hidden(c) || c.closest('.rv')) return;
      c.classList.add('rv-card');
      var g = groups.get(c.parentElement) || 0;
      rv(c, c.tagName === 'IMG' ? 'scale' : (c.classList.contains('plan') ? 'fade' : FX[si % FX.length]), Math.min(g * 0.09, 0.6));
      groups.set(c.parentElement, g + 1);
    });
    // two-column blocks slide in from the sides
    $$('[class*="grid"] > *:not(.rv-card), [class*="split"] > *:not(.rv-card)', sec).slice(0, 6).forEach(function (c, k) {
      if (skip(c) || c.querySelector('.rv-card') || c.classList.contains('rv') || hidden(c)) return;
      rv(c, k % 2 ? 'right' : 'left');
    });
    // bar charts grow
    $$('.chart i, .fbars i', sec).forEach(function (b, k) { if (!skip(b)) { b.classList.add('rv-bar'); b.style.setProperty('--d', (k % 8) * 0.07 + 's'); } });
  });

  // Hero entrance: copy column staggered, then the visuals arrive from different directions
  var heroItems = [];
  if (heroScene) {
    var col = heroScene.querySelector('.hero__grid > div:first-child, .contact-grid > div:first-child, .phero__in, .sp-hero__in') ||
      heroScene.querySelector('.phero > .container, .hero > .container');
    if (col) $$(':scope > *', col).forEach(function (e, k) {
      if (e.matches('h1, h2')) { e.classList.add('rv-h'); e.style.setProperty('--d', k * 0.08 + 's'); }
      else rv(e, null, k * 0.08);
    });
    [['.mon', 'scale', 0.25], ['.canvas', 'left', 0.45], ['.chip', 'up', 0.6], ['.phone', 'right', 0.7], ['.pillbar', 'up', 0.85],
     ['.contact-grid > div:nth-child(2)', 'right', 0.35], ['.phero img', 'scale', 0.35]].forEach(function (a) {
      var e = heroScene.querySelector(a[0]);
      if (e && !e.classList.contains('rv')) rv(e, a[1], a[2]);
    });
    $$('.chart i', heroScene).forEach(function (b, k) { b.classList.add('rv-bar'); b.style.setProperty('--d', (0.5 + k * 0.06) + 's'); });
    heroItems = $$('.rv, .rv-h, .rv-bar', heroBlock);
  }
  root.classList.add('mo-js');

  /* ---------- Observe + reveal ---------- */
  function settle(t) {
    // hand control back to the component's own CSS (hover etc.) once the reveal has played
    var d = parseFloat(t.style.getPropertyValue('--d')) || 0;
    setTimeout(function () {
      t.classList.remove('rv', 'rv-h', 'rv-bar', 'rv-card', 'is-in');
      t.removeAttribute('data-fx');
      t.style.removeProperty('--d');
    }, 1300 + d * 1000);
  }
  function show(t) {
    if (t.classList.contains('is-in')) return;
    t.classList.add('is-in');
    if (!t.classList.contains('st-scene')) settle(t);
  }
  var list = $$('.rv, .rv-h, .rv-bar', main).filter(function (e) { return heroItems.indexOf(e) < 0; }).concat(stack.map(function (s) { return s.el; }));
  // masked elements (heading wipes, card wipes, bars at scale 0) have no visible area yet,
  // so the observer watches their parent and reveals them through it
  var watch = new Map();
  function proxy(e) { return e.matches('.rv-h, .rv-bar, [data-fx="wipe"]') ? e.parentElement : e; }
  list.forEach(function (e) { var p = proxy(e); (watch.get(p) || watch.set(p, []).get(p)).push(e); });
  var hi = 0;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting && e.boundingClientRect.bottom >= 0) return;
      io.unobserve(e.target);
      (watch.get(e.target) || []).forEach(function (t) { revealAt(t); });
    });
  }, { rootMargin: '0px 3000px -8% 3000px', threshold: 0.01 });
  function revealAt(t) {
    var k = list.indexOf(t);
    show(t);
    // fast scroll: also reveal anything earlier that is already on screen
    if (k > hi) { for (var q = hi; q < k; q++) if (list[q].getBoundingClientRect().top < innerHeight) show(list[q]); hi = k; }
  }

  /* ---------- Counters ---------- */
  function countUp(el) {
    var m = (el.textContent || '').match(/([0-9][0-9,.]*)/);
    if (!m) return;
    var n = parseFloat(m[1].replace(/,/g, '')), dec = m[1].indexOf('.') > -1 ? 1 : 0;
    var pre = el.textContent.slice(0, m.index), suf = el.textContent.slice(m.index + m[1].length), final = el.textContent, t0 = null;
    el.textContent = pre + (dec ? '0.0' : '0') + suf;
    (function f(t) {
      t0 = t0 || t;
      var k = Math.min(1, (t - t0) / 1400), v = n * (1 - Math.pow(1 - k, 3));
      el.textContent = k < 1 ? pre + (dec ? v.toFixed(1) : Math.round(v)) + suf : final;
      if (k < 1) requestAnimationFrame(f);
    })(performance.now());
  }
  var cio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { cio.unobserve(e.target); countUp(e.target); } });
  }, { threshold: 0.3 });

  /* ---------- Pause ambient loops off screen ---------- */
  var pio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('is-off', !e.isIntersecting); });
  }, { rootMargin: '200px 0px' });

  /* ---------- Boot ---------- */
  release();
  measure();
  watch.forEach(function (_, p) { io.observe(p); });
  $$('.proof__stats b, .stat b', main).forEach(function (el) { cio.observe(el); });
  scenes.forEach(function (s) { pio.observe(s); });

  // hero plays once the intro (first visit only) is clearing
  var wait = Math.max(0, (window.__introUntil || 0) - Date.now() - 250);
  setTimeout(function () {
    requestAnimationFrame(function () {
      heroItems.forEach(function (e) { e.classList.add('is-in'); settle(e); });
      if (heroScene) heroScene.classList.add('is-in');
    });
  }, wait);

  // safety: anything on screen still hidden after 8s gets revealed
  setTimeout(function () {
    $$('.rv:not(.is-in), .rv-h:not(.is-in), .rv-bar:not(.is-in)').forEach(function (e) {
      var r = e.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) { e.classList.add('is-in'); settle(e); }
    });
  }, 8000 + wait);

  if (location.hash) {
    var t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) setTimeout(function () { window.__scrollTo(t); }, 80);
  }
})();
