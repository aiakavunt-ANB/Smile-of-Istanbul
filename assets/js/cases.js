/* =========================================================
   Smile of Istanbul — Before / after rail
   Snap scrolling, arrows and dots. Position is read from
   geometry (never scrollLeft), so RTL works with no special
   casing and no browser-specific sign handling.
   ========================================================= */
(function () {
  'use strict';

  var rail = document.getElementById('caseRail');
  if (!rail) return;

  var cards = Array.prototype.slice.call(rail.querySelectorAll('.case-card'));
  var dotsBox = document.getElementById('caseDots');
  var nameEl = document.getElementById('caseNow');
  if (!cards.length) return;

  var idx = -1;
  var ticking = false;

  /* ---------- dots ---------- */
  var dots = [];
  if (dotsBox) {
    cards.forEach(function (card, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'case-dot';
      b.setAttribute('aria-label', String(i + 1));
      b.addEventListener('click', function () { go(i); });
      dotsBox.appendChild(b);
      dots.push(b);
    });
  }

  function go(i) {
    i = Math.max(0, Math.min(cards.length - 1, i));
    cards[i].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function syncName() {
    if (!nameEl) return;
    var card = cards[idx < 0 ? 0 : idx];
    var h = card && card.querySelector('h3');
    if (h) nameEl.textContent = h.textContent;
  }

  /* ---------- which card sits in the middle of the rail ---------- */
  function paint() {
    ticking = false;
    var r = rail.getBoundingClientRect();
    var mid = r.left + r.width / 2;
    var best = 0, bestD = Infinity;

    for (var i = 0; i < cards.length; i++) {
      var cr = cards[i].getBoundingClientRect();
      var d = Math.abs(cr.left + cr.width / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
    }
    if (best === idx) return;

    idx = best;
    for (var j = 0; j < cards.length; j++) {
      cards[j].classList.toggle('is-active', j === idx);
      if (dots[j]) {
        dots[j].classList.toggle('on', j === idx);
        dots[j].setAttribute('aria-current', j === idx ? 'true' : 'false');
      }
    }
    syncName();
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(paint);
  }

  rail.addEventListener('scroll', onScroll, { passive: true });

  Array.prototype.slice.call(document.querySelectorAll('.case-arrow')).forEach(function (b) {
    b.addEventListener('click', function () {
      go(idx + parseInt(b.getAttribute('data-dir'), 10));
    });
  });

  /* keyboard: arrows move the rail when it has focus */
  rail.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { go(idx + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(idx - 1); e.preventDefault(); }
  });

  var rzT;
  window.addEventListener('resize', function () {
    clearTimeout(rzT);
    rzT = setTimeout(function () { idx = -1; paint(); }, 150);
  });

  paint();
  window.addEventListener('load', paint);

  /* app.js calls this after a language switch so the pill shows the
     active card's translated title */
  window.SOI_CASES = syncName;
})();
