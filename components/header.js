/* <site-header>: shared site header, navigation, theme switch and first-visit intro
   Edit the markup below once and every page updates. Loaded in <head>, so the
   element is replaced as soon as the parser reaches it (no flash, no fetch, works from file://). */
(function () {
  var html = `
<div class="bar4"><i></i><i></i></div>
<header class="hdr">
  <div class="hdr__in">
    <a class="hdr__logo" href="index.html"><img src="assets/images/bitzsol-logo.png" alt="Bitzsol home"></a>
    <nav class="hdr__nav" id="mainNav" aria-label="Main">
      <a href="community.html">Community</a>
      <div class="hdr__dd">
        <button type="button" aria-expanded="false" aria-haspopup="true">Solutions <svg class="hdr__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        <div class="hdr__menu">
          <p class="hdr__menu-label">Solutions</p>
          <a class="mi" href="local-domination.html"><span class="mi__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></span><span><b>Local Domination</b></span></a>
          <a class="mi" href="restaurants.html"><span class="mi__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg></span><span><b>Restaurants</b></span></a>
          <a class="mi" href="community.html#path-personal-brand"><span class="mi__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg></span><span><b>Personal Brand</b></span></a>
          <a class="mi" href="community.html#path-sports-coaches"><span class="mi__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg></span><span><b>Sports Coaches</b></span></a>
          <a class="hdr__menu-foot" href="case-studies.html">See case studies →</a>
        </div>
      </div>
      <a href="free-course.html">Free Course</a>
      <a href="spark-notes.html">Spark Notes</a>
      <a href="case-studies.html">Case Studies</a>
      <a href="contact.html">Contact</a>
      <div class="hdr__mcta"><a class="btn btn-primary" href="https://app.bitzsoldigital.com/?logout=true" target="_blank" rel="noopener noreferrer">Portal Login</a></div>
    </nav>
    <div class="hdr__right">
      <button class="theme-btn" type="button" id="themeBtn" aria-label="Switch light / dark mode" title="Light / Dark">
        <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <a class="btn btn-primary hdr__login-btn" href="https://app.bitzsoldigital.com/?logout=true" target="_blank" rel="noopener noreferrer">Portal Login</a>
      <button class="hdr__toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
`;
  var INTRO = `
<div id="bz-intro" aria-hidden="true">
  <svg viewBox="0 0 720 300">
    <defs><linearGradient id="bzg"><stop offset="0" stop-color="#7F3AED" stop-opacity=".35"/><stop offset="1" stop-color="#D5FF27"/></linearGradient></defs>
    <path class="l" style="animation-delay:.25s" d="M70 150H215"/>
    <path class="l" style="animation-delay:.45s" d="M215 150L360 80"/>
    <path class="l" style="animation-delay:.45s" d="M215 150L360 220"/>
    <path class="l" style="animation-delay:.65s" d="M360 80L505 150"/>
    <path class="l" style="animation-delay:.65s" d="M360 220L505 150"/>
    <path class="l" style="animation-delay:.85s" d="M505 150H650"/>
    <path class="g" d="M40 285C160 280 240 262 330 230S520 140 690 30"/>
    <g class="n"><circle cx="70" cy="150" r="14"/><text x="70" y="190">Leads</text></g>
    <g class="n"><circle cx="215" cy="150" r="14" style="animation-delay:.3s"/><text x="215" y="190" style="animation-delay:.3s">AI Agents</text></g>
    <g class="n"><circle cx="360" cy="80" r="14" style="animation-delay:.5s"/><text x="360" y="50" style="animation-delay:.5s">CRM</text></g>
    <g class="n"><circle cx="360" cy="220" r="14" style="animation-delay:.5s"/><text x="360" y="260" style="animation-delay:.5s">Booked Calls</text></g>
    <g class="n"><circle cx="505" cy="150" r="14" style="animation-delay:.7s"/><text x="505" y="190" style="animation-delay:.7s">Automation</text></g>
    <g class="n"><circle cx="650" cy="150" r="16" style="animation-delay:.9s;fill:#D5FF27;stroke:#D5FF27"/><text x="650" y="190" style="animation-delay:.9s">Revenue</text></g>
  </svg>
  <div class="wm"><img src="assets/images/bitzsol-logo.png" alt=""><small>Build · <b>Automate</b> · Scale</small></div>
  <button class="sk" type="button">Skip</button>
</div>
`;

  customElements.define('site-header', class extends HTMLElement {
    connectedCallback() {
      var tpl = document.createElement('template');
      tpl.innerHTML = html;
      var page = document.body && document.body.getAttribute('data-page');
      // intro: a lead-to-revenue flow draws itself, once per browser (first visit only)
      var seen = true;
      try { seen = localStorage.getItem('bitzsol-intro') === '1'; if (!seen) localStorage.setItem('bitzsol-intro', '1'); } catch (e) {}
      if (!seen && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var s = document.createElement('template');
        s.innerHTML = INTRO;
        var intro = s.content.firstElementChild;
        document.body.insertBefore(intro, document.body.firstChild);
        window.__introUntil = Date.now() + 2350;  // js/motion.js starts the hero as this clears
        var out = function () {
          if (intro.classList.contains('is-out')) return;
          intro.classList.add('is-out');
          window.__introUntil = Date.now();
          setTimeout(function () { intro.remove(); }, 450);
        };
        intro.addEventListener('click', out);
        setTimeout(function () { intro.classList.add('is-end'); }, 1550);
        setTimeout(out, 2350);
      }
      // highlight the current page in the nav
      var current = { 'article': 'spark-notes.html', 'case-study-karachi-grill-house': 'case-studies.html' }[page] || (page === 'home' ? 'index.html' : page + '.html');
      tpl.content.querySelectorAll('.hdr__nav a').forEach(function (a) {
        var on = a.getAttribute('href') === current;
        a.classList.toggle('is-current', on);
        if (on) a.setAttribute('aria-current', 'page');
      });
      this.replaceWith(tpl.content);
    }
  });
})();
