/* =========================================================
   Smile of Istanbul — App logic
   ========================================================= */
(function () {
  'use strict';

  var STORE_KEY = 'soi_lang';
  var DEFAULT_LANG = 'ru';

  /* ---------- helpers ---------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) { /* private mode */ }
    return null;
  }

  /* =======================================================
     1. LANGUAGE
     ======================================================= */
  var currentLang = DEFAULT_LANG;

  function applyLang(lang) {
    if (!window.I18N[lang]) lang = DEFAULT_LANG;
    currentLang = lang;

    var dict = window.I18N[lang];
    var meta = window.LANG_META[lang];

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    document.title = meta.title;

    var flagUse = $('#currentFlagUse');
    var labelEl = $('#currentLangLabel');
    if (flagUse) {
      flagUse.setAttribute('href', meta.flag);
      flagUse.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', meta.flag);
    }
    if (labelEl) labelEl.textContent = meta.label;

    $$('#langDropdown button, .lang-opt').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });

    if (window.SOI_QUIZ) window.SOI_QUIZ(lang);
    if (window.SOI_CASES) window.SOI_CASES();

    store(STORE_KEY, lang);
  }

  /* ---------- language modal ---------- */
  var modal = $('#langModal');

  function openModal() {
    if (!modal) return;
    modal.classList.add('show');
    document.body.classList.add('locked');
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('show');
    document.body.classList.remove('locked');
  }

  $$('.lang-opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
      closeModal();
    });
  });

  /* ---------- header language switcher ---------- */
  var switcher = $('#langSwitch');
  var switcherBtn = $('#langCurrent');

  if (switcherBtn) {
    switcherBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = switcher.classList.toggle('open');
      switcherBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  $$('#langDropdown button').forEach(function (b) {
    b.addEventListener('click', function () {
      applyLang(b.getAttribute('data-lang'));
      switcher.classList.remove('open');
      switcherBtn.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', function () {
    if (switcher) switcher.classList.remove('open');
  });

  /* ---------- init language ----------
     The picker greets every visit, not only the first one: a saved choice
     just pre-selects a card, it no longer hides the window. */
  var saved = store(STORE_KEY);
  if (saved && window.I18N[saved]) {
    applyLang(saved);
  } else {
    var browser = (navigator.language || 'ru').slice(0, 2).toLowerCase();
    applyLang(window.I18N[browser] ? browser : DEFAULT_LANG);
  }
  setTimeout(openModal, 350);

  /* =======================================================
     2. HEADER / NAV
     ======================================================= */
  var header = $('#header');
  var nav = $('#nav');
  var burger = $('#burger');

  /* Section offsets are measured once (and again on resize / accordion
     changes) instead of on every scroll event — reading offsetTop while
     scrolling forces a layout on each frame and makes scrolling stutter. */
  var sections = $$('section[id]');
  var navLinks = $$('#nav a');
  var bounds = [];
  var lastId = null;
  var scrolled = null;
  var ticking = false;

  function measure() {
    bounds = sections.map(function (sec) {
      return { id: sec.id, top: sec.offsetTop, bottom: sec.offsetTop + sec.offsetHeight };
    });
  }

  function paintScroll() {
    ticking = false;
    var y = window.scrollY;

    var isScrolled = y > 24;
    if (isScrolled !== scrolled) {
      scrolled = isScrolled;
      if (header) header.classList.toggle('scrolled', isScrolled);
    }

    var probe = y + 140;
    var current = '';
    for (var i = 0; i < bounds.length; i++) {
      if (bounds[i].top <= probe && bounds[i].bottom > probe) current = bounds[i].id;
    }
    if (current !== lastId) {
      lastId = current;
      navLinks.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(paintScroll);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', measure);
  measure();
  paintScroll();

  if (burger) {
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      burger.classList.toggle('active');
      nav.classList.toggle('open');
    });
  }
  $$('#nav a').forEach(function (a) {
    a.addEventListener('click', function () {
      if (nav) nav.classList.remove('open');
      if (burger) burger.classList.remove('active');
    });
  });

  /* =======================================================
     3. ACCORDION
     ======================================================= */
  $$('.acc-item').forEach(function (item) {
    var head = $('.acc-head', item);
    var body = $('.acc-body', item);
    if (!head || !body) return;

    head.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');

      // close all others (one open at a time)
      $$('.acc-item').forEach(function (other) {
        if (other !== item) {
          other.classList.remove('open');
          $('.acc-body', other).style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        body.style.maxHeight = null;
      } else {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
      setTimeout(measure, 520);
    });
  });

  // keep open panel sized correctly on resize
  var rzT;
  window.addEventListener('resize', function () {
    clearTimeout(rzT);
    rzT = setTimeout(function () {
      $$('.acc-item.open').forEach(function (item) {
        var body = $('.acc-body', item);
        body.style.maxHeight = body.scrollHeight + 'px';
      });
      measure();
    }, 160);
  });

  /* =======================================================
     4. REVEAL ON SCROLL
     ======================================================= */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en, i) {
        if (en.isIntersecting) {
          var el = en.target;
          setTimeout(function () { el.classList.add('in'); }, Math.min(i * 90, 320));
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    $$('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* =======================================================
     5. MISC
     ======================================================= */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
