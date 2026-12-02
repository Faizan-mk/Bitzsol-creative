/* <site-footer>: shared site footer
   Edit the markup below once and every page updates. Loaded in <head>, so the
   element is replaced as soon as the parser reaches it (no flash, no fetch, works from file://). */
(function () {
  var html = `
<footer class="ftr"><div class="container">
  <div class="ftr__grid">
    <div>
      <a class="ftr__logo" href="index.html"><img src="assets/images/bitzsol-logo.png" alt="Bitzsol home"></a>
      <p class="ftr__tag">Build brands that scale. Systems that work. AI-driven websites, automation, and growth infrastructure for creators and local businesses.</p>
      <a class="btn btn-neon" href="community.html">Start Free</a>
    </div>
    <div><h4>Solutions</h4><ul><li><a href="local-domination.html">Local Domination</a></li><li><a href="community.html#path-personal-brand">Personal Brand</a></li><li><a href="community.html#path-sports-coaches">Sports Coaches</a></li><li><a href="restaurants.html">Restaurants</a></li></ul></div>
    <div><h4>Explore</h4><ul><li><a href="community.html">Community</a></li><li><a href="free-course.html">Free Course</a></li><li><a href="spark-notes.html">Spark Notes</a></li><li><a href="case-studies.html">Case Studies</a></li></ul></div>
    <div><h4>Account</h4><ul><li><a href="https://app.bitzsoldigital.com/?logout=true" target="_blank" rel="noopener noreferrer">Portal Login</a></li><li><a href="contact.html">Get Support</a></li><li><a href="contact.html">Refer a Friend</a></li><li><a href="contact.html">Contact</a></li></ul></div>
  </div>
  <div class="ftr__bot"><span>© <span data-year>2026</span> Bitzsol. All rights reserved.</span><div><a href="privacy-policy.html">Privacy Policy</a><a href="terms-and-conditions.html">Terms &amp; Conditions</a></div></div>
</div></footer>
`;

  customElements.define('site-footer', class extends HTMLElement {
    connectedCallback() {
      var tpl = document.createElement('template');
      tpl.innerHTML = html;
      var page = document.body && document.body.getAttribute('data-page');
      tpl.content.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
      this.replaceWith(tpl.content);
    }
  });
})();
