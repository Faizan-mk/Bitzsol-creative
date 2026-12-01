/* Bitzsol site scripts: theme switch, menu, dropdown, pricing toggle, carousels, page router */
/* Bitzsol site scripts (shared by every page) */
/* Splash screen: animated intro, then reveal */
(function () {
  var splash = document.getElementById('splash');
  if (!splash) return;
  var start = Date.now();
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function removeSplash() {
    splash.classList.add('is-done');
    setTimeout(function () { if (splash && splash.parentNode) splash.remove(); }, 900);
  }

  function hide() {
    var wait = Math.max(0, 1700 - (Date.now() - start));
    setTimeout(function () {
      if (reduce || !window.gsap) { removeSplash(); return; }
      var gsap = window.gsap;
      var tl = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete: removeSplash });
      tl.to('.splash__bar', { opacity: 0, y: 10, duration: 0.25 }, 0)
        .to('.splash__logo', { y: -24, opacity: 0, duration: 0.45 }, 0.05)
        .to('.splash__bulb', { scale: 1.08, filter: 'drop-shadow(0 0 28px rgba(127,58,237,.95)) drop-shadow(0 0 70px rgba(213,255,39,.35))', duration: 0.35, yoyo: true, repeat: 1 }, 0.15)
        .to('.splash__bulb', { y: -30, opacity: 0, scale: 0.92, duration: 0.45 }, 0.55)
        .to('.splash__in', { scale: 0.96, opacity: 0, duration: 0.45 }, 0.55)
        .to('#splash', { yPercent: -100, duration: 0.85, ease: 'expo.inOut' }, 0.62);
    }, wait);
  }

  function intro() {
    if (reduce || !window.gsap) return;
    var gsap = window.gsap;
    var ring = splash.querySelector('.splash__ring');
    var len = 260;
    try { len = ring.getTotalLength(); } catch (e) {}
    gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set('.splash__logo', { y: 18, opacity: 0 });
    gsap.set('.splash__bar i', { width: '0%' });
    gsap.set('.splash__bulb', { opacity: 0, scale: 0.85 });

    var tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    tl.to('.splash__bulb', { opacity: 1, scale: 1, duration: 0.5 }, 0)
      .to(ring, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0.05)
      .to('.splash__logo', { y: 0, opacity: 1, duration: 0.55 }, 0.85)
      .to('.splash__bar i', { width: '100%', duration: 1.2, ease: 'power1.inOut' }, 0.2);
  }

  intro();
  if (document.readyState === 'complete') hide(); else window.addEventListener('load', hide);
})();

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

  // Header: shadow after scrolling, and keep --hdr-h in sync for the mobile menu position
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('is-scrolled', window.scrollY > 8); };
    var setH = function () { document.documentElement.style.setProperty('--hdr-h', hdr.getBoundingClientRect().bottom + 'px'); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', setH);
    onScroll(); setH();
    if (toggle) toggle.addEventListener('click', function () {
      setH();
      toggle.setAttribute('aria-label', hdr.classList.contains('is-open') ? 'Close menu' : 'Open menu');
    });
    // close the mobile menu when any link inside it is used
    hdr.querySelectorAll('.hdr__nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        hdr.classList.remove('is-open');
        if (toggle) { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu'); }
      });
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
  // close the dropdown on any click outside it, or when one of its links is chosen
  function closeDropdowns() {
    document.querySelectorAll('.hdr__dd.is-open').forEach(function (d) {
      d.classList.remove('is-open');
      var btn = d.querySelector('button'); if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.hdr__dd > button')) return;
    closeDropdowns();
  });
  document.querySelectorAll('.hdr__menu a').forEach(function (a) { a.addEventListener('click', closeDropdowns); });
  window.addEventListener('hashchange', closeDropdowns);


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

  // Clicking a link to the page you're already on scrolls back to the top
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-soon')) return;
    if (a.getAttribute('href') === location.hash || (a.getAttribute('href') === '#home' && !location.hash)) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (hdr) hdr.classList.remove('is-open');
    }
  });

  // Escape closes the mobile menu and dropdown
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (hdr) hdr.classList.remove('is-open');
    document.querySelectorAll('.hdr__dd.is-open').forEach(function (d) { d.classList.remove('is-open'); });
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Spark Notes: Load More / View All Publications
  var pubMore = document.getElementById('pubLoadMore');
  var pubAll = document.getElementById('pubViewAll');
  function showAllPubs() {
    document.querySelectorAll('[data-pub-extra]').forEach(function (el) { el.hidden = false; });
    if (pubMore) pubMore.hidden = true;
    if (pubAll) pubAll.textContent = 'Showing All Publications';
  }
  if (pubMore) pubMore.addEventListener('click', showAllPubs);
  if (pubAll) pubAll.addEventListener('click', showAllPubs);
})();


/* ---------- Spark Notes publication articles ---------- */
var PUB_ARTICLES = {
  'pub-ai-workflows': {
    tag: 'AI Workflows',
    title: 'AI Workflows for Entrepreneurs: Technician to CEO',
    date: '11/30/2026',
    read: '5 min read',
    img: 'assets/images/photos/laptop-coding.jpg',
    lead: 'How founders move out of repetitive daily tasks by connecting forms, CRM pipelines, and AI follow-up into one automated workflow.',
    sections: [
      { h: 'Why Most Founders Stay Stuck as Technicians', p: 'When every inquiry, quote, invoice, and follow-up depends on you checking messages manually, your calendar hits a hard ceiling. Growth stalls not because demand is missing, but because your time is trapped in repetitive handoffs.' },
      { h: 'The Core 3-Step Automation Loop', p: 'Start by mapping the single journey every lead takes from first click to booked call:', list: ['Trigger: A visitor submits a form, misses a call, or sends a website chat message.', 'AI Triage: An AI assistant replies in under 60 seconds, qualifies their need, and shares your live booking calendar.', 'Sync & Follow-Up: The lead is logged in your CRM, confirmation SMS goes out, and reminders prevent no-shows.'] },
      { h: 'Measuring What Matters', p: 'Once your core workflows run reliably in Bitzsol Portals, track response speed, show-up rate, and cost per booked call weekly instead of spending evenings clearing your inbox.' }
    ]
  },
  'pub-business-listings': {
    tag: 'Local SEO',
    title: 'Business Listings Management: How to Get Found Everywhere Customers Search',
    date: '11/30/2026',
    read: '5 min read',
    img: 'assets/images/photos/phone-map.jpg',
    lead: 'Consistent name, address, phone, and category data across 300+ directories and AI assistants decides whether customers find you or your competitor.',
    sections: [
      { h: 'Search Now Goes Beyond Ten Blue Links', p: 'Customers no longer only type into Google. They ask Apple Maps, Siri, Alexa, ChatGPT, and Grok for recommendations nearby. When your hours, phone number, or service categories conflict across directories, those engines lose confidence and skip your listing.' },
      { h: 'What Clean Listings Look Like', p: 'Every local business needs three non-negotiables locked in across all platforms:', list: ['Exact NAP consistency (Name, Address, Phone) on Google, Apple, Bing, and industry directories.', 'Complete primary and secondary categories, updated holiday hours, and real photos.', 'Direct booking or ordering links so searchers convert immediately without calling around.'] },
      { h: 'Keep Listings Active Weekly', p: 'Publish fresh updates, offers, and photos on your Google Business Profile every week. Active profiles consistently outrank static pages in local map packs.' }
    ]
  },
  'pub-google-reviews': {
    tag: 'Reputation & Reviews',
    title: 'How to Respond to Google Reviews: A Simple System for Local Businesses',
    date: '11/26/2026',
    read: '4 min read',
    img: 'assets/images/photos/laptop-dashboard.jpg',
    lead: 'Fast, thoughtful review replies signal trust to future customers and boost local map rankings—without taking hours out of your week.',
    sections: [
      { h: 'Why Reply Speed Matters', p: 'Google watches how actively you engage with customers, and prospects read your replies before they ever read your website. Replying within 24 hours shows reliability before a buyer even calls.' },
      { h: 'The 3-Part Reply Formula', p: 'Whether a review is 5 stars or critical feedback, follow this clean structure:', list: ['Thank the customer by name and mention the specific service or visit.', 'Reinforce one key detail about your quality or location naturally.', 'Close with a warm invitation back—or a direct contact line if an issue needs offline resolution.'] },
      { h: 'Automate the Request, Personalize the Reply', p: 'Pair automated post-visit SMS review requests with AI-assisted draft replies in your brand voice so no review ever sits unanswered.' }
    ]
  },
  'pub-missed-call-text-back': {
    tag: 'Lead Capture',
    title: 'Missed Call Text Back: Stop Losing Leads to Voicemail',
    date: '11/20/2026',
    read: '4 min read',
    img: 'assets/images/photos/call-center.jpg',
    lead: 'Most callers hang up on voicemail and dial the next business on Google. Instant automated text-back keeps the conversation—and the booking—with you.',
    sections: [
      { h: 'The Hidden Cost of Voicemail', p: 'During busy rush hours or on-site client work, missed calls are unavoidable. Yet studies across local service businesses show over 70% of first-time callers will not leave a voicemail—they simply call the next result.' },
      { h: 'How Instant Text-Back Recovers Revenue', p: 'Within 5 seconds of a missed call, an automated SMS reaches the caller:', list: ['"Hi! Sorry we missed your call at Bitzsol—how can we help today?"', 'Includes a direct link to book an appointment or request a quote.', 'Hands off smoothly to your team or AI chat agent if they reply with questions.'] },
      { h: 'Zero Extra Staff Required', p: 'Turning missed calls into instant text conversations immediately increases booked appointments from the traffic and ad spend you already pay for.' }
    ]
  },
  'pub-ai-roi': {
    tag: 'AI Automation',
    title: 'Is AI Business Automation Worth It? An Honest ROI Breakdown',
    date: '11/16/2026',
    read: '6 min read',
    img: 'assets/images/photos/laptop-analytics.jpg',
    lead: 'Cut through AI buzzwords and evaluate automation using three simple numbers: hours saved, leads recovered, and cost per acquisition.',
    sections: [
      { h: 'Where AI Fails vs. Where It Pays', p: 'Buying disconnected AI tools without a business process just creates prettier noise. Real ROI happens when automation removes friction right where revenue leaks—slow lead replies, forgotten follow-ups, and fragmented reporting.' },
      { h: 'Three Metrics to Calculate Before You Automate', p: 'Benchmark these numbers over a 30-day window:', list: ['Lead Response Time: Moving from 4 hours to under 60 seconds often lifts close rates dramatically.', 'Admin Hours Reclaimed: Eliminating manual CRM entry and copy-paste reporting saves 8–15 hours per week.', 'Retention & Reactivation: Automated check-ins and review requests turn one-time buyers into repeat clients.'] },
      { h: 'Start Small, Compound Weekly', p: 'Automate your highest-leverage bottleneck first—usually intake and booking—before layering on reporting dashboards and multi-channel campaigns.' }
    ]
  },
  'pub-business-systems': {
    tag: 'Growth Systems',
    title: 'Build Business Systems That Outlast Motivation',
    date: '11/13/2026',
    read: '6 min read',
    img: 'assets/images/photos/office-team.jpg',
    lead: 'Motivation fluctuates every week. Repeatable systems for lead generation, delivery, and follow-up keep your business growing even on tough days.',
    sections: [
      { h: 'Goals Without Systems Plateau', p: 'Every entrepreneur starts with intense drive, but willpower cannot scale past a handful of clients. Without documented steps and automated tooling, consistency breaks the moment life gets busy.' },
      { h: 'Four Pillars of a Durable Growth System', p: 'Every resilient brand runs on four connected pillars:', list: ['Acquisition: A fast, conversion-focused website backed by local SEO or targeted ads.', 'Capture: 24/7 chat, missed-call text-back, and frictionless booking.', 'Nurture: Automated email/SMS follow-ups and clear onboarding.', 'Proof: Consistent review generation and live KPI visibility in one dashboard.'] },
      { h: 'Build Once, Improve Every Month', p: 'When your foundation lives in one connected portal, every improvement compounds month after month instead of resetting to zero.' }
    ]
  },
  'pub-personal-brand-web': {
    tag: 'Web Design',
    title: 'Personal Brand Website Design Tips That Attract More Clients',
    date: '11/08/2026',
    read: '5 min read',
    img: 'assets/images/photos/laptop-work.jpg',
    lead: 'Social media gets attention, but your website closes deals. Here is how to structure your personal brand site for clarity and bookings.',
    sections: [
      { h: 'Clarity Beats Clever Copy Every Time', p: 'Visitors decide in under 5 seconds whether you can solve their problem. Your hero section should immediately state who you help, the outcome you deliver, and the exact next step.' },
      { h: 'Must-Have Elements on Your Homepage', p: 'High-converting creator and consultant sites share the same backbone:', list: ['One clear primary CTA (Book a Demo or Start Free Challenge) repeated naturally.', 'Specific client outcomes and before/after metrics rather than vague praise.', 'A free entry point—like a 5-day challenge or guide—for visitors not ready to buy today.'] },
      { h: 'Connect Your Site to Your Calendar', p: 'Never send warm prospects to a dead contact form with no confirmation. Connect direct scheduling and automated reminders right inside your portal.' }
    ]
  },
  'pub-commission-free-ordering': {
    tag: 'Restaurants',
    title: 'Commission-Free Online Ordering for Restaurants: Keep Every Order',
    date: '11/04/2026',
    read: '5 min read',
    img: 'assets/images/photos/pizza-baking.jpg',
    lead: 'Third-party delivery apps take 15% to 30% of every ticket and keep your customer data. Owning your online ordering puts margins back in your kitchen.',
    sections: [
      { h: 'The Real Math Behind Delivery App Fees', p: 'On a $40 order, a 30% marketplace commission leaves only ~$28 before food and labor costs. Over hundreds of monthly orders, restaurants quietly hand over thousands in profit—and lose direct contact with repeat diners.' },
      { h: 'Moving Regulars to Your Own Site', p: 'Keep discovery on marketplaces if you want, but turn repeat guests into direct orders:', list: ['Launch a fast mobile menu directly on your own domain with 0% commission.', 'Include a QR flyer inside every takeout bag offering a bonus item on direct orders.', 'Automate SMS loyalty reminders and post-meal Google review requests.'] },
      { h: 'Direct Kitchen Integration', p: 'With Bitzsol Portals, online orders print straight to your kitchen POS and reservations sync to one live host board.' }
    ]
  },
  'pub-voice-search-seo': {
    tag: 'Local SEO',
    title: 'Voice Search Optimization for Local Businesses: Be the Answer They Hear',
    date: '10/29/2026',
    read: '4 min read',
    img: 'assets/images/photos/team-meeting.jpg',
    lead: 'When drivers and busy buyers ask Siri, Alexa, or AI assistants for the best spot nearby, only the top structured businesses get spoken aloud.',
    sections: [
      { h: 'How Voice & AI Search Differ From Typing', p: 'People type short fragments like "dentist Karachi" but speak full questions: "Who is the best dentist open near me right now?" Voice and AI assistants pull answers from trusted structured directories, recent reviews, and clear FAQ pages.' },
      { h: 'How to Become the Recommended Answer', p: 'Optimize your digital footprint with three straightforward steps:', list: ['Sync accurate business hours, services, and descriptions across 300+ directories.', 'Add natural Q&A blocks to your website answering common buyer questions directly.', 'Keep fresh 4.5★+ reviews coming in weekly with location and service keywords in your replies.'] },
      { h: 'Future-Proof Your Visibility', p: 'The businesses dominating AI and voice recommendations tomorrow are the ones structuring their data and reviews cleanly today.' }
    ]
  }
};

/* ---------- One-file router: shows the page that matches the #hash ---------- */
(function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var routes = document.querySelectorAll('[data-route]');
  function renderArticle(art) {
    var tag = document.getElementById('pubTag');
    var title = document.getElementById('pubTitle');
    var lead = document.getElementById('pubLead');
    var meta = document.getElementById('pubMeta');
    var img = document.getElementById('pubImg');
    var body = document.getElementById('pubBody');
    if (tag) tag.textContent = art.tag;
    if (title) { title.textContent = art.title; delete title.dataset.splitDone; }
    if (lead) lead.textContent = art.lead;
    if (meta) meta.textContent = 'Ghulam Ali · Bitzsol · ' + art.date + ' · ' + art.read;
    if (img) { img.src = art.img; img.alt = art.title; }
    if (body) {
      body.textContent = '';
      art.sections.forEach(function (sec) {
        var h2 = document.createElement('h2');
        h2.textContent = sec.h;
        body.appendChild(h2);
        var p = document.createElement('p');
        p.textContent = sec.p;
        body.appendChild(p);
        if (sec.list && sec.list.length) {
          var ul = document.createElement('ul');
          sec.list.forEach(function (item) {
            var li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
          });
          body.appendChild(ul);
        }
      });
    }
  }
  function scrollTopNow() {
    if (window.__lenis) { try { window.__lenis.scrollTo(0, { immediate: true, force: true }); } catch (e) {} }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }
  function show() {
    var h = decodeURIComponent(location.hash.slice(1)) || 'home';
    var art = PUB_ARTICLES[h];
    var page = art ? document.querySelector('[data-route="article"]') : document.querySelector('[data-route="' + h + '"]');
    var target = null;
    if (!page) {
      target = document.getElementById(h);
      page = target ? target.closest('[data-route]') : null;
    }
    if (!page) { page = document.querySelector('[data-route="home"]'); target = null; }
    if (art) renderArticle(art);
    routes.forEach(function (r) { r.hidden = r !== page; });
    document.title = art ? (art.title + ' | Bitzsol') : (page.getAttribute('data-title') || document.title);
    var name = art ? 'spark-notes' : page.getAttribute('data-route');
    document.querySelectorAll('.hdr__nav a').forEach(function (a) {
      a.classList.toggle('is-current', a.getAttribute('href') === '#' + name);
    });
    var hdr = document.querySelector('.hdr');
    if (hdr) { hdr.classList.remove('is-open'); }
    if (target) {
      var scrollTarget = function () {
        if (window.__lenis) { try { window.__lenis.scrollTo(target, { offset: -96, immediate: false }); return; } catch (e) {} }
        var y = target.getBoundingClientRect().top + window.pageYOffset - 96;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      };
      requestAnimationFrame(function () { requestAnimationFrame(scrollTarget); });
      setTimeout(scrollTarget, 120);
    } else {
      scrollTopNow();
      requestAnimationFrame(scrollTopNow);
      setTimeout(scrollTopNow, 60);
      setTimeout(scrollTopNow, 180);
    }
  }
  window.addEventListener('hashchange', show);
  show();
})();

/* ---------- Motion stack: Lenis + GSAP + ScrollTrigger + SplitType + VanillaTilt ---------- */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var gsap = window.gsap;
  if (!gsap) return;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  function q(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function visible() { return q('[data-route]:not([hidden])')[0] || document; }

  // Smooth scroll (Lenis)
  var lenis;
  if (window.Lenis) {
    lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.95 });
    window.__lenis = lenis;
    lenis.on('scroll', function () { if (window.ScrollTrigger) window.ScrollTrigger.update(); });
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  // Cursor glow
  var glow = document.querySelector('.glow');
  if (!glow) { glow = document.createElement('div'); glow.className = 'glow'; document.body.appendChild(glow); }
  window.addEventListener('pointermove', function (e) {
    gsap.to(glow, { x: e.clientX, y: e.clientY, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
  }, { passive: true });

  function splitHeadings(page) {
    if (!window.SplitType) return;
    q('h1, h2', page).forEach(function (h) {
      if (h.dataset.splitDone) return;
      h.dataset.splitDone = '1';
      try {
        var split = new window.SplitType(h, { types: 'lines,words' });
        gsap.from(split.words, { yPercent: 110, opacity: 0, duration: 0.7, stagger: 0.02, ease: 'power3.out', clearProps: 'transform,opacity' });
      } catch (e) {}
    });
  }

  function heroAnim(page) {
    var hero = page.querySelector('.hero, .phero, .split-hero');
    if (!hero) return;
    var bits = q('.pill, .eyebrow, .hero__sub, .hero__fine, .lead, .hero__cta, .cta-row, .hero__q, .stage, .phero__in > *', hero)
      .filter(function (el, i, arr) { return arr.indexOf(el) === i && !el.matches('h1,h2'); });
    if (bits.length) gsap.from(bits, { y: 34, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.07, clearProps: 'transform,opacity' });
    var img = hero.querySelector('.stage, .hero__img, img');
    if (img) gsap.from(img, { scale: 0.96, opacity: 0, duration: 1, ease: 'power2.out', delay: 0.15, clearProps: 'transform,opacity' });
  }

  function sectionAnim(page) {
    q('.section, .proof, .trust, .cta-band', page).forEach(function (sec) {
      if (sec.dataset.gsapDone) return;
      sec.dataset.gsapDone = '1';
      var targets = q('.eyebrow, .pill, .sec__head, .sec-row, .lead, .muted', sec).slice(0, 6).filter(function (el) { return !el.matches('h1,h2'); });
      if (targets.length) gsap.set(targets, { y: 24, opacity: 0 });
      var groups = [
        '.svc__card', '.cs__card', '.wcard', '.tcard', '.plan', '.post', '.step', '.feat', '.glass',
        '.proof__stats > div', '.trust__row > *', '.facts > div', '.stat', '.node', '.ftr__grid > div', 'form', '.bigquote'
      ];
      groups.forEach(function (sel) { var els = q(sel, sec); if (els.length) gsap.set(els, { y: 32, opacity: 0 }); });
      var tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
      if (targets.length) tl.to(targets, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, clearProps: 'transform,opacity' });
      groups.forEach(function (sel) {
        var els = q(sel, sec);
        if (els.length) tl.to(els, { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, clearProps: 'transform,opacity' }, targets.length ? '-=0.35' : 0);
      });
      if (window.ScrollTrigger) ScrollTrigger.create({ trigger: sec, start: 'top 85%', once: true, onEnter: function () { tl.play(); } });
      else tl.play();
    });
  }

  function tilt(page) {
    if (!window.VanillaTilt) return;
    var cards = q('.svc__card, .plan, .cs__card, .wcard, .post, .tcard', page).filter(function (el) { return !el.vanillaTilt; });
    if (cards.length) window.VanillaTilt.init(cards, { max: 5, speed: 500, glare: true, 'max-glare': 0.08, scale: 1.01 });
  }

  function counters(page) {
    q('.proof__stats b, .stat b, .st .v', page).forEach(function (el) {
      if (el.dataset.countDone) return;
      var m = (el.textContent || '').match(/([0-9][0-9,.]*)/);
      if (!m) return;
      el.dataset.countDone = '1';
      var target = parseFloat(m[1].replace(/,/g, ''));
      if (!isFinite(target)) return;
      var pre = el.textContent.slice(0, m.index);
      var suf = el.textContent.slice(m.index + m[1].length);
      var obj = { v: 0 };
      var decimals = m[1].indexOf('.') > -1 ? 1 : 0;
      var fmt = function (n) { var s = decimals ? n.toFixed(1) : Math.round(n).toString(); return pre + s + suf; };
      var runCount = function () { obj.v = 0; el.textContent = fmt(0); gsap.to(obj, { v: target, duration: 1.4, ease: 'power1.out', onUpdate: function () { el.textContent = fmt(obj.v); } }); };
      if (window.ScrollTrigger) ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: runCount }); else runCount();
    });
  }

  function parallax(page) {
    if (!window.ScrollTrigger) return;
    q('.hero__glow, .phero .hero__glow', page).forEach(function (el) {
      gsap.to(el, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
    });
  }

  function timelineAnim(page) {
    q('.tl', page).forEach(function (tl) {
      var line = tl.querySelector('.tl__line');
      var nodes = q('.tl__n', tl);
      if (!nodes.length) return;
      gsap.set(nodes, { opacity: 0, y: 28 });
      if (line) { gsap.set(line, { scaleX: 0, transformOrigin: 'left center' }); }
      var play = function () {
        var t = gsap.timeline({ defaults: { ease: 'power2.out' } });
        if (line && getComputedStyle(line).display !== 'none') {
          t.to(line, { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, 0);
          nodes.forEach(function (n, i) {
            t.to(n, { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' }, 0.15 + i * 0.18);
            var dot = n.querySelector('.tl__dot');
            if (dot) t.fromTo(dot, { scale: 0.5 }, { scale: 1, duration: 0.35, ease: 'back.out(2)', clearProps: 'transform' }, 0.15 + i * 0.18);
          });
        } else {
          t.to(nodes, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, clearProps: 'transform,opacity' }, 0);
        }
      };
      if (window.ScrollTrigger) ScrollTrigger.create({ trigger: tl, start: 'top 80%', once: true, onEnter: play });
      else play();
    });
  }

  function run() {
    var page = visible();
    if (window.ScrollTrigger) window.ScrollTrigger.getAll().forEach(function (t) { t.kill(); });
    q('[data-gsap-done],[data-split-done],[data-count-done]').forEach(function (el) { delete el.dataset.gsapDone; delete el.dataset.splitDone; delete el.dataset.countDone; });
    splitHeadings(page);
    heroAnim(page);
    sectionAnim(page);
    timelineAnim(page);
    tilt(page);
    counters(page);
    parallax(page);
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  window.addEventListener('load', function () { run(); });
  window.addEventListener('hashchange', function () {
    setTimeout(function () {
      var h = decodeURIComponent(location.hash.slice(1)) || 'home';
      var isRoute = !!document.querySelector('[data-route="' + h + '"]') || !!PUB_ARTICLES[h];
      if (!h || isRoute) {
        if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
      }
      run();
    }, 50);
  });
})();
