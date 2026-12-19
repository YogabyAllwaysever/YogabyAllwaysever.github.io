/* =========================================================
   1. THEME LISTENER
   Init utama tetap inline di <body> biar anti-FOUC.
   Di sini cuma nempel listener perubahan sistem.
   ========================================================= */
(function () {
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  function apply() {
    document.body.classList.toggle('dark', mq.matches);
  }
  apply();
  if (mq.addEventListener) mq.addEventListener('change', apply);
})();

/* =========================================================
   2. LOADER
   Opt-in: cuma jalan kalau #loader ada di DOM.
   ========================================================= */
(function () {
  var loader = document.getElementById('loader');
  if (!loader) {
    document.body.classList.remove('loading');
    return;
  }

  var MIN_SHOW = 1000;
  var started = performance.now();
  var finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    var wait = Math.max(0, MIN_SHOW - (performance.now() - started));
    setTimeout(function () {
      loader.classList.add('hide');
      document.body.classList.remove('loading');
      // Reveal dikelola modul 4, di sini cuma buka kunci loading
      window.dispatchEvent(new CustomEvent('app:ready'));
      setTimeout(function () { loader.remove(); }, 700);
    }, wait);
  }

  if (document.readyState === 'complete') finish();
  else window.addEventListener('load', finish);
  setTimeout(finish, 5000);
})();

/* =========================================================
   3. IKON PROYEK <i data-icon><img>
   ========================================================= */
(function () {
  document.querySelectorAll('i[data-icon] > img').forEach(function (img) {
    var icon = img.parentNode;
    function ok()  { icon.classList.add('has-img'); }
    function bad() { img.remove(); }
    if (img.complete) {
      (img.naturalWidth ? ok : bad)();
    } else {
      img.addEventListener('load', ok);
      img.addEventListener('error', bad);
    }
  });
})();

/* =========================================================
   4. REVEAL ANIMASI
   Auto untuk elemen umum; bisa skip pakai .no-reveal.
   Jalan setelah loader selesai (atau langsung kalau tanpa loader).
   ========================================================= */
(function () {
  var targets = document.querySelectorAll(
    'main > .divider, ' +
    'main > section > *:not(.grid):not(.no-reveal), ' +
    'main > section > .grid > *:not(.no-reveal), ' +
    'main > header > *:not(.no-reveal), ' +
    'header:not(.topbar) > *:not(.no-reveal), ' +
    'footer > *:not(.no-reveal)'
  );

  targets.forEach(function (el) {
    el.classList.add('reveal');
    if (el.classList.contains('divider')) el.classList.add('fade');
    var siblings = Array.prototype.filter.call(el.parentNode.children, function (c) {
      return c.classList.contains('reveal') || c === el;
    });
    var i = Math.min(siblings.indexOf(el), 5);
    el.style.setProperty('--d', (i * 0.09).toFixed(2) + 's');
  });

  function startReveal() {
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  if (document.getElementById('loader')) {
    window.addEventListener('app:ready', startReveal, { once: true });
  } else {
    startReveal();
  }
})();

/* =========================================================
   5. BACKGROUND PARALLAX / FADE
   Opt-in: cuma jalan kalau #bg-scene ada.
   ========================================================= */
(function () {
  var root = document.documentElement;
  var scene = document.getElementById('bg-scene');
  if (!scene) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ticking = false;

  function update() {
    ticking = false;
    var vh = window.innerHeight;
    var y = window.scrollY || window.pageYOffset || 0;

    var fadeStart = vh * 0.08;
    var fadeEnd   = vh * 0.92;

    var p = (y - fadeStart) / (fadeEnd - fadeStart);
    p = Math.max(0, Math.min(1, p));

    var fade = 1 - p;
    fade = fade * fade * (3 - 2 * fade);

    root.style.setProperty('--bg-scroll-fade', fade.toFixed(3));

    if (!reduced) {
      root.style.setProperty('--bg-scroll-y', (y * 0.10).toFixed(1));
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
})();

/* =========================================================
   6. TOPBAR + DRAWER
   Opt-in: cuma jalan kalau #topbar dan #menu-drawer ada.
   ========================================================= */
(function () {
  var topbar = document.getElementById('topbar');
  var menuBtn = document.getElementById('menu-btn');
  var menuClose = document.getElementById('menu-close');
  var drawer = document.getElementById('menu-drawer');
  if (!topbar || !drawer) return;

  function isDrawerOpen() {
    return drawer.open || drawer.classList.contains('active');
  }

  function syncMenuState() {
    var open = isDrawerOpen();
    document.body.classList.toggle('menu-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) topbar.classList.add('nav-hidden');
  }

  function openDrawer() {
    document.body.classList.add('menu-open');
    if (typeof ui === 'function') ui('#menu-drawer');
    else drawer.classList.add('active');
    syncMenuState();
  }

  function closeDrawer() {
    if (typeof ui === 'function') ui('#menu-drawer');
    else drawer.classList.remove('active');
    document.body.classList.remove('menu-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    syncMenuState();
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      if (isDrawerOpen()) closeDrawer();
      else openDrawer();
    });
  }
  if (menuClose) menuClose.addEventListener('click', closeDrawer);

  drawer.querySelectorAll('.menu-link').forEach(function (link) {
    link.addEventListener('click', function () { closeDrawer(); });
  });

  new MutationObserver(syncMenuState).observe(drawer, {
    attributes: true,
    attributeFilter: ['class', 'open']
  });

  var lastY = window.scrollY || 0;
  var ticking = false;

  function updateBar() {
    ticking = false;
    var y = window.scrollY || 0;

    topbar.classList.toggle('scrolled', y > 24);

    if (document.body.classList.contains('menu-open')) return;

    if (y > lastY && y > 160) topbar.classList.add('nav-hidden');
    else topbar.classList.remove('nav-hidden');

    lastY = y;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateBar);
    }
  }, { passive: true });

  updateBar();
})();