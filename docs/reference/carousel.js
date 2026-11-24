/*! Shena Works card carousel. Include on pages with a ".ins" section containing .ins-track and two .ins-arr buttons (previous, next). */
(function () {
  'use strict';
  function init(sec) {
    var t = sec.querySelector('.ins-track'), b = sec.querySelectorAll('.ins-arr button');
    if (!t || b.length < 2) return;
    var p = b[0], n = b[1], reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function step() { var c = t.querySelector('.icard'); return c.getBoundingClientRect().width + 32; }
    function upd() { p.disabled = t.scrollLeft <= 2; n.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2; }
    p.addEventListener('click', function () { t.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }); });
    n.addEventListener('click', function () { t.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }); });
    t.addEventListener('scroll', upd, { passive: true });
    t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { n.click(); e.preventDefault(); } if (e.key === 'ArrowLeft') { p.click(); e.preventDefault(); } });
    addEventListener('resize', upd); upd();
  }
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  ready(function () { [].forEach.call(document.querySelectorAll('.ins'), init); });
})();
