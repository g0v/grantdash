/* Static-archive nav fixes: add 2019 to the 歷屆提案 dropdown, and replace the
   login button with an "archived, cannot log in" notice. Idempotent and
   re-entrancy-guarded so it never feedback-loops with the SPA's own re-renders. */
(function () {
  var mo = null, busy = false;

  function addRound() {
    var a2018 = document.querySelector('a[href*="/dashboards/2018a?sort=showcase"]');
    if (!a2018) return;
    var ul = a2018.closest('ul'); if (!ul) return;
    if (ul.querySelector('a[href*="/dashboards/2019a"]')) return;
    var li = document.createElement('li');
    li.innerHTML = '<a href="/dashboards/2019a?sort=showcase"> 2019 </a>';
    var pli = a2018.closest('li');
    if (pli && pli.parentNode) pli.parentNode.insertBefore(li, pli.nextSibling);
  }

  function fixLogin() {
    document.querySelectorAll('.navbar a.login, header a.login, nav a.login').forEach(function (a) {
      var li = a.closest('li'); if (!li || li.dataset.archived) return;
      li.dataset.archived = '1';
      li.innerHTML = '<span class="archived-login-note">本網站已靜態封存，無法登入</span>';
    });
  }

  function run() {
    if (busy) return;              // never re-enter (observer fires on our own writes)
    busy = true;
    try { addRound(); fixLogin(); } catch (e) {}
    busy = false;
  }

  function done() {
    return document.querySelector('a[href*="/dashboards/2019a"]') &&
           document.querySelector('[data-archived]');
  }

  function start() {
    run();
    if (mo) { mo.disconnect(); mo = null; }
    try {
      mo = new MutationObserver(function () {
        run();
        if (done() && mo) { mo.disconnect(); mo = null; }  // stop once both applied
      });
      mo.observe(document.body || document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
    // safety: never observe forever
    setTimeout(function () { if (mo) { mo.disconnect(); mo = null; } }, 8000);
  }

  document.addEventListener('DOMContentLoaded', start);
  setTimeout(start, 600);
  setTimeout(start, 2000);
  window.addEventListener('popstate', function () { setTimeout(start, 300); });
})();
