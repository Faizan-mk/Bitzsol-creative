/* Bitzsol site scripts: theme switch, menu, dropdown, pricing toggle, carousels, page router */
/* Bitzsol site scripts (shared by every page) */
(function () {
  var root = document.documentElement;

  // Light / dark toggle (remembers the visitor's choice)
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('bitzsol-theme', next); } catch (e) {}
    });
  }

  // Mobile menu
  var hdr = document.querySelector('.hdr');
  var toggle = document.querySelector('.hdr__toggle');
  if (hdr && toggle) {
    toggle.addEventListener('click', function () {
      var open = hdr.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Solutions dropdown (click for touch screens, hover works on desktop via CSS)
  document.querySelectorAll('.hdr__dd > button').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var dd = b.parentElement, open = dd.classList.toggle('is-open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.hdr__dd.is-open').forEach(function (d) { d.classList.remove('is-open'); });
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

  // Home hero: phase pills cycle
  var pills = document.querySelectorAll('.pills button');
  if (pills.length) {
    var i = 0;
    var setOn = function (ix) { pills.forEach(function (x) { x.classList.remove('on'); }); pills[ix].classList.add('on'); i = ix; };
    pills.forEach(function (p, ix) { p.addEventListener('click', function () { setOn(ix); }); });
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(function () { setOn((i + 1) % pills.length); }, 2600);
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

  // Forms: no backend yet, show a confirmation instead of navigating away
  document.querySelectorAll('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = f.querySelector('.form__msg');
      if (msg) { msg.hidden = false; }
      f.reset();
    });
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();


/* ---------- One-file router: shows the page that matches the #hash ---------- */
(function () {
  var routes = document.querySelectorAll('[data-route]');
  function show() {
    var h = decodeURIComponent(location.hash.slice(1)) || 'home';
    var page = document.querySelector('[data-route="' + h + '"]');
    var target = null;
    if (!page) {
      target = document.getElementById(h);
      page = target ? target.closest('[data-route]') : null;
    }
    if (!page) { page = document.querySelector('[data-route="home"]'); target = null; }
    routes.forEach(function (r) { r.hidden = r !== page; });
    document.title = page.getAttribute('data-title') || document.title;
    var name = page.getAttribute('data-route');
    document.querySelectorAll('.hdr__nav a').forEach(function (a) {
      a.classList.toggle('is-current', a.getAttribute('href') === '#' + name);
    });
    var hdr = document.querySelector('.hdr');
    if (hdr) { hdr.classList.remove('is-open'); }
    if (target) { setTimeout(function () { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); }
    else { window.scrollTo(0, 0); }
  }
  window.addEventListener('hashchange', show);
  show();
})();
