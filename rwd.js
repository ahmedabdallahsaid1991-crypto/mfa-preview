/* نسخة المعاينة: تشغيل الشاشات ببيانات تجريبية — من غير أي تغيير في الشكل */
(function () {
  function ready(fn) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }
  function showApp() {
    var a = document.getElementById('authScreen');
    if (a) a.style.display = 'none';
    document.body.classList.add('mfa-ready', 'demo-mode');
  }
  function paint() {
    showApp();
    try { if (typeof window.render === 'function') window.render(); } catch (e) {}
    var cs = document.getElementById('cloudStatus');
    if (cs) { cs.textContent = 'نسخة معاينة'; }
    var x = document.getElementById('demoBarX'), bar = document.getElementById('demoBar');
    if (x && bar) x.onclick = function () { bar.style.display = 'none'; };
    window.refreshRates = function () {};
    var h = (location.hash || '').replace(/^#\/?/, '');
    if (h && typeof window.goPage === 'function') { try { window.goPage(h); } catch (e) {} }
  }
  ready(function () { paint(); window.addEventListener('load', showApp); setTimeout(showApp, 400); });
})();
