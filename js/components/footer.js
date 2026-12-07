/* footer.js  (M7)
 * Shared footer. Usage in ANY page:
 *   <div id="footer"></div>
 *   <script src="../js/components/footer.js"></script>   (from /pages)  or  js/components/footer.js (from root)
 * It injects its own CSS + HTML, so no fetch() -> works even when opened via file://
 */
(function () {
  // 1) Find the project root from this script's own URL, so links work from / and from /pages/
  var me = document.currentScript;
  var ROOT = me.src.replace(/js\/components\/footer\.js.*$/, '');

  // 2) Load footer.css only if the page did not already link it (index.html does)
  if (!document.querySelector('link[href*="footer.css"]')) {
    var link = document.createElement('link');
    link.id = 'footer-css';
    link.rel = 'stylesheet';
    link.href = ROOT + 'css/sections/footer.css';
    document.head.appendChild(link);
  }

  // 3) Data (change text only here). Real wording can be updated later.
  var BRAND = 'TechNest';
  var COL_SHOP = [
    ['Home', 'index.html'], ['Products', 'pages/products.html'],
    ['Cart', 'pages/cart.html'], ['Checkout', 'pages/checkout.html']
  ];
  var COL_COMPANY = [
    ['About Us', 'pages/about.html'], ['Contact', 'pages/about.html#contact'],
    ['Login', 'pages/login.html'], ['Register', 'pages/register.html']
  ];
  var CONTACT = [
    ['pin',  'Alexandria, Egypt'],
    ['mail', 'support@technest.com'],
    ['mail', 'sales@technest.com'],
    ['mail', 'info@technest.com']
  ];
  var SOCIAL = [['Facebook', 'f'], ['Instagram', 'i'], ['X', 'x']];

  // 4) Small inline SVG icons (currentColor = follows the theme)
  var ICON = {
    pin:  '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    f: '<path d="M14 8h2V5h-2.5A3.5 3.5 0 0 0 10 8.5V11H8v3h2v6h3v-6h2.2l.5-3H13V8.8c0-.5.3-.8 1-.8z"/>',
    i: '<rect x="5" y="5" width="14" height="14" rx="4"/><circle cx="12" cy="12" r="3.2"/><circle cx="16.3" cy="7.7" r=".6"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  function svg(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
           'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + '</svg>';
  }
  function list(items) {
    return items.map(function (x) {
      return '<li><a href="' + ROOT + x[1] + '">' + x[0] + '</a></li>';
    }).join('');
  }

  // 5) Build HTML (BEM, prefix footer-)
  var html =
    '<footer class="footer" aria-label="Site footer">' +
      '<div class="footer__top"><div class="footer__inner">' +
        '<div class="footer__brand"><a class="footer__logo" href="' + ROOT + 'index.html">' + BRAND + '</a></div>' +
        '<nav class="footer__col" aria-label="Shop"><h3 class="footer__heading">Shop</h3><ul>' + list(COL_SHOP) + '</ul></nav>' +
        '<nav class="footer__col" aria-label="Company"><h3 class="footer__heading">Company</h3><ul>' + list(COL_COMPANY) + '</ul></nav>' +
        '<div class="footer__col footer__contact"><h3 class="footer__heading">Contact Info</h3><ul>' +
          CONTACT.map(function (c) { return '<li>' + svg(c[0]) + '<span>' + c[1] + '</span></li>'; }).join('') +
        '</ul></div>' +
      '</div></div>' +
      '<div class="footer__bar"><div class="footer__inner">' +
        '<p class="footer__copy">&copy; 2026 ' + BRAND + '. All rights reserved.</p>' +
        '<div class="footer__social">' +
          SOCIAL.map(function (s) { return '<a class="footer__social-link" href="#" aria-label="' + s[0] + '">' + svg(s[1]) + '</a>'; }).join('') +
        '</div>' +
      '</div></div>' +
    '</footer>';

  var host = document.getElementById('footer');
  if (host) host.innerHTML = html;
})();
