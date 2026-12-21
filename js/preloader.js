(function () {
  var preloader = document.getElementById('kuPreloader');
  if (!preloader) return;

  if (document.documentElement.classList.contains('ku-skip-preloader')) {
    preloader.remove();
    return;
  }

  var bar = document.getElementById('kuPreloaderBar');
  var pct = document.getElementById('kuPreloaderPercent');
  var status = document.getElementById('kuPreloaderStatus');

  var MIN_WAIT_MS = 900;
  var MAX_WAIT_MS = 2600;
  var REVEAL_MS = 1050;
  var startTime = performance.now();
  var pageLoaded = document.readyState === 'complete';
  var revealStarted = false;

  if (!pageLoaded) {
    window.addEventListener('load', function () {
      pageLoaded = true;
    }, { once: true });
  }

  function finish() {
    if (revealStarted) return;
    revealStarted = true;

    try {
      sessionStorage.setItem('ku_preloader_seen', '1');
    } catch (_) { }

    if (bar) bar.style.width = '100%';
    if (pct) pct.textContent = '100%';
    if (status) status.textContent = 'Ready';

    setTimeout(function () {
      preloader.classList.add('is-revealing');
      setTimeout(function () {
        preloader.classList.add('is-done');
        setTimeout(function () {
          if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
        }, 500);
      }, Math.round(REVEAL_MS * 0.68));
    }, 120);
  }

  function tick(now) {
    if (revealStarted) return;
    var elapsed = now - startTime;
    var targetRatio = Math.min(1, elapsed / MIN_WAIT_MS);
    var eased = 1 - Math.pow(1 - targetRatio, 3);
    var display = pageLoaded
      ? Math.round(eased * 100)
      : Math.min(92, Math.round(eased * 92));

    if (bar) bar.style.width = display + '%';
    if (pct) pct.textContent = display + '%';

    if ((pageLoaded && elapsed >= MIN_WAIT_MS) || elapsed >= MAX_WAIT_MS) {
      finish();
      return;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
