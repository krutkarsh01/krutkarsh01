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
  var flyLogo = document.getElementById('kuPreloaderFlyLogo');

  var isInternalNav = false;
  try {
    isInternalNav = Boolean(document.referrer) && new URL(document.referrer).origin === window.location.origin;
  } catch (_) { }

  // Snappier beat for internal page switches; full beat on first landing
  var MIN_WAIT_MS = isInternalNav ? 420 : 900;
  var MAX_WAIT_MS = isInternalNav ? 1800 : 2600;
  var REVEAL_MS = isInternalNav ? 820 : 1050;
  var DOCK_MS = isInternalNav ? 720 : 900;
  var startTime = performance.now();
  var pageLoaded = document.readyState === 'complete';
  var revealStarted = false;

  if (!pageLoaded) {
    window.addEventListener('load', function () {
      pageLoaded = true;
    }, { once: true });
  }

  function startLogoDock() {
    var navLogo = document.querySelector('.nl-monogram-img');
    if (!flyLogo || !navLogo) return false;

    var targetRect = navLogo.getBoundingClientRect();
    if (!targetRect.width || !targetRect.height) return false;

    var startWidth = flyLogo.getBoundingClientRect().width || 180;
    var startCenterX = window.innerWidth / 2;
    var startCenterY = window.innerHeight / 2;
    var targetCenterX = targetRect.left + targetRect.width / 2;
    var targetCenterY = targetRect.top + targetRect.height / 2;

    var dx = targetCenterX - startCenterX;
    var dy = targetCenterY - startCenterY;
    var scale = targetRect.width / startWidth;

    document.documentElement.classList.add('ku-logo-in-flight');
    flyLogo.classList.add('is-visible');

    void flyLogo.offsetWidth;

    requestAnimationFrame(function () {
      flyLogo.classList.add('is-docking');
      flyLogo.style.transform =
        'translate(-50%, -50%) translate3d(' +
        dx.toFixed(2) + 'px, ' +
        dy.toFixed(2) + 'px, 0) scale(' +
        scale.toFixed(4) + ')';
    });

    return true;
  }

  function finish() {
    if (revealStarted) return;
    revealStarted = true;

    if (bar) bar.style.width = '100%';
    if (pct) pct.textContent = '100%';
    if (status) status.textContent = 'Ready';

    setTimeout(function () {
      preloader.classList.add('is-revealing');
      var docked = startLogoDock();

      setTimeout(function () {
        if (docked) {
          document.documentElement.classList.remove('ku-logo-in-flight');
        }
        preloader.classList.add('is-done');
        setTimeout(function () {
          document.documentElement.classList.remove('ku-logo-in-flight');
          if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
        }, 480);
      }, Math.max(Math.round(REVEAL_MS * 0.7), DOCK_MS));
    }, 90);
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
