/*! Shena Works cookie consent banner (SITE-PLAN.md 4.8, F13)
 *  Self-contained: injects its own CSS and markup. Include on every page:
 *    <script src="cookie-banner.js" defer></script>
 *  Any element with [data-cookie-settings] reopens the banner (footer "Cookie settings" link).
 *  Writes first-party cookie sw_consent=analytics|essential for 12 months and updates Google Consent Mode.
 *  Analytics (GA4) is never loaded before "Accept analytics". Set window.SW_GA_ID = 'G-XXXXXXX' to enable it.
 */
(function () {
  'use strict';
  var COOKIE = 'sw_consent', MAX_AGE = 31536000; // 12 months

  // Google Consent Mode: everything denied until the visitor chooses.
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  if (!window.gtag) window.gtag = gtag;
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });

  function readChoice() {
    var m = document.cookie.match(/(?:^|;\s*)sw_consent=(analytics|essential)/);
    return m ? m[1] : null;
  }
  function writeChoice(v) {
    document.cookie = COOKIE + '=' + v + '; max-age=' + MAX_AGE + '; path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
  }
  function clearAnalyticsCookies() {
    var host = location.hostname, parts = host.split('.'), domains = ['', host];
    for (var i = 1; i < parts.length - 1; i++) domains.push('.' + parts.slice(i).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        domains.forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }
  var gaLoaded = false;
  function loadAnalytics() {
    if (gaLoaded || !window.SW_GA_ID) return;
    gaLoaded = true;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(window.SW_GA_ID);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', window.SW_GA_ID, { anonymize_ip: true });
  }
  function apply(choice) {
    var on = choice === 'analytics';
    gtag('consent', 'update', { analytics_storage: on ? 'granted' : 'denied' });
    if (on) loadAnalytics(); else clearAnalyticsCookies();
    try { document.dispatchEvent(new CustomEvent('sw:consent', { detail: { choice: choice } })); } catch (e) {}
  }

  var css = '' +
    '#sw-cookie{position:fixed;z-index:60;left:12px;right:12px;bottom:calc(var(--bar,56px) + env(safe-area-inset-bottom,0px) + 12px);' +
    'background:#fff;color:var(--ink-900,#2e2a25);box-shadow:0 4px 24px rgba(62,57,53,.22),0 1px 3px rgba(62,57,53,.18);' +
    'padding:20px 20px 20px 20px;font:400 15px/22px var(--body,Roboto,Helvetica,Arial,sans-serif);opacity:1;transition:opacity .2s linear}' +
    '#sw-cookie[hidden]{display:none!important}' +
    '#sw-cookie.swc-out{opacity:0}' +
    '#sw-cookie .swc-t{font-weight:700;font-size:16px;line-height:22px;margin:0 0 6px}' +
    '#sw-cookie p{margin:0 0 8px}' +
    '#sw-cookie a.swc-l{display:inline-block;margin-bottom:16px;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px;color:inherit}' +
    '#sw-cookie a.swc-l:hover{text-decoration-color:var(--accent,#022460);text-decoration-thickness:2px}' +
    '#sw-cookie .swc-b{display:flex;flex-direction:column;gap:8px}' +
    '#sw-cookie button{min-height:48px;padding:0 24px;font:700 15px/19px var(--head,"Roboto Condensed",Helvetica,Arial,sans-serif);letter-spacing:.4px;text-transform:uppercase;cursor:pointer;border:2px solid var(--ink-900,#2e2a25);transition:background .2s,color .2s}' +
    '#sw-cookie .swc-s{background:var(--ink-900,#2e2a25);color:#fff}' +
    '#sw-cookie .swc-s:hover{background:var(--ink-950,#221f1b)}' +
    '#sw-cookie .swc-o{background:transparent;color:var(--ink-900,#2e2a25)}' +
    '#sw-cookie .swc-o:hover{background:var(--ink-900,#2e2a25);color:#fff}' +
    '#sw-cookie :focus-visible{outline:3px solid var(--accent,#022460);outline-offset:3px}' +
    '@media(min-width:600px){#sw-cookie .swc-b{flex-direction:row}#sw-cookie button{flex:0 0 auto}}' +
    '@media(min-width:1024px){#sw-cookie{left:24px;right:auto;bottom:24px;max-width:560px;padding:24px}}' +
    '@media(prefers-reduced-motion:reduce){#sw-cookie{transition:none}}';

  var box, lastTrigger = null;

  function build() {
    var st = document.createElement('style'); st.id = 'sw-cookie-css'; st.textContent = css; document.head.appendChild(st);
    box = document.createElement('div');
    box.id = 'sw-cookie'; box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'sw-cookie-t'); box.setAttribute('aria-describedby', 'sw-cookie-d');
    box.innerHTML =
      '<p class="swc-t" id="sw-cookie-t">Cookies on this site</p>' +
      '<p id="sw-cookie-d">We use essential cookies to make this site work. With your permission we\u2019d also like to use analytics cookies (Google Analytics) to understand which pages help visitors. You can change your choice at any time from \u201cCookie settings\u201d in the footer.</p>' +
      '<a class="swc-l" href="/cookies">Read our cookie notice</a>' +
      '<div class="swc-b"><button type="button" class="swc-s" data-c="analytics">Accept analytics</button><button type="button" class="swc-o" data-c="essential">Essential only</button></div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]'); if (!b) return;
      choose(b.getAttribute('data-c'));
    });
    box.addEventListener('keydown', function (e) {
      // Non-modal: Escape closes it only when a choice already exists (reopened from the footer).
      if (e.key === 'Escape' && readChoice()) close();
    });
  }

  function open(fromTrigger) {
    if (!box) return;
    box.classList.remove('swc-out'); box.hidden = false;
    if (fromTrigger) {
      lastTrigger = fromTrigger;
      var cur = readChoice();
      var btn = box.querySelector('button[data-c="' + (cur || 'analytics') + '"]');
      (btn || box.querySelector('button')).focus();
    }
  }
  function close() {
    if (!box || box.hidden) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function done() { box.hidden = true; box.classList.remove('swc-out'); if (lastTrigger) { try { lastTrigger.focus(); } catch (e) {} lastTrigger = null; } }
    if (reduce) { done(); return; }
    box.classList.add('swc-out');
    setTimeout(done, 200);
  }
  function choose(v) { writeChoice(v); apply(v); close(); }

  function init() {
    build();
    var saved = readChoice();
    if (saved) apply(saved); else open(null);
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-cookie-settings]');
      if (!t) return;
      e.preventDefault(); open(t);
    });
    window.swConsent = { get: readChoice, open: function () { open(document.activeElement); } };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
