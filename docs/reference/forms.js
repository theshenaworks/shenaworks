/*! Shena Works shared form behaviour. Include on any page with a <form class="f">:
 *    <script src="forms.js" defer></script>
 *  - textareas grow with their content
 *  - empty <select>s read as placeholders (.is-empty)
 *  - file picker (#fp, #files, #fl, #fstat): add, remove, drag and drop, 3 files max, 10 MB each, PDF/JPG/PNG/WEBP
 *  Validation and submit handling stay in each page's own script.
 */
(function () {
  'use strict';
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  ready(function () {
    /* textareas grow; empty selects look like placeholders */
    [].forEach.call(document.querySelectorAll('form.f textarea'), function (ta) {
      function grow() { ta.style.height = 'auto'; ta.style.height = Math.max(104, ta.scrollHeight) + 'px'; }
      ta.addEventListener('input', grow); grow();
    });
    [].forEach.call(document.querySelectorAll('form.f select'), function (sel) {
      function e() { sel.classList.toggle('is-empty', !sel.value); }
      sel.addEventListener('change', e); e();
    });

    /* file picker */
    var fi = document.getElementById('files'), fL = document.getElementById('fl'), fP = document.getElementById('fp'), fS = document.getElementById('fstat');
    if (!fi || !fL || !fP) return;
    var picked = [], OKX = /\.(pdf|jpe?g|png|webp)$/i, MAXB = 10485760, MAXN = 3;
    var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>';
    var XICON = '<svg class="ic" viewBox="0 0 14 14" aria-hidden="true"><use href="#close-sm"/></svg>';
    function sz(n) { return n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB'; }
    function say(t) { if (fS) fS.textContent = t; }
    function fmsg(m) {
      var o = document.getElementById('files-e'); if (o) o.remove();
      if (m) { var e = document.createElement('span'); e.className = 'err'; e.id = 'files-e'; e.textContent = 'Error: ' + m; fP.appendChild(e); }
    }
    function sync() { var dt = new DataTransfer(); picked.forEach(function (x) { dt.items.add(x); }); fi.files = dt.files; }
    function draw() {
      fL.innerHTML = '';
      picked.forEach(function (x, i) {
        var li = document.createElement('li');
        li.innerHTML = ICON + '<span class="fn"></span><span class="fs"></span><button type="button" class="fx">' + XICON + '</button>';
        li.querySelector('.fn').textContent = x.name; li.querySelector('.fs').textContent = sz(x.size);
        var b = li.querySelector('.fx'); b.setAttribute('aria-label', 'Remove ' + x.name);
        b.addEventListener('click', function () {
          picked.splice(i, 1); sync(); fmsg(''); draw();
          say('Removed ' + x.name + '. ' + picked.length + (picked.length === 1 ? ' file' : ' files') + ' attached.');
          (fL.querySelector('.fx') || fi.nextElementSibling).focus();
        });
        fL.appendChild(li);
      });
    }
    function addFiles(list) {
      var arr = [].slice.call(list), msgs = [];
      arr.forEach(function (x) {
        if (picked.some(function (p) { return p.name === x.name && p.size === x.size; })) return;
        if (!OKX.test(x.name)) { msgs.push(x.name + ' must be a PDF, JPG, PNG or WEBP'); return; }
        if (x.size > MAXB) { msgs.push(x.name + ' is larger than 10 MB'); return; }
        if (picked.length >= MAXN) { msgs.push('You can attach up to 3 files'); return; }
        picked.push(x);
      });
      sync(); fmsg(msgs[0] || ''); draw();
      say(picked.length + (picked.length === 1 ? ' file' : ' files') + ' attached.');
    }
    fi.addEventListener('change', function () { addFiles(fi.files); });
    ['dragenter', 'dragover'].forEach(function (n) { fP.addEventListener(n, function (e) { e.preventDefault(); fP.classList.add('drag'); }); });
    ['dragleave', 'drop'].forEach(function (n) { fP.addEventListener(n, function (e) { e.preventDefault(); fP.classList.remove('drag'); }); });
    fP.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files); });
  });
})();
