/* Jagruti Thakare — portfolio interactions (no dependencies).
   All content is already in the HTML; this file only enhances it. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Dark mode toggle ---------- */
  var root = document.documentElement;
  var themeBtn = document.querySelector('.theme-toggle');
  var syncThemeUI = function () {
    var dark = root.getAttribute('data-theme') === 'dark';
    if (themeBtn) themeBtn.setAttribute('aria-checked', String(dark));
  };
  var setTheme = function (theme, persist) {
    if (!reduceMotion) {
      root.classList.add('theme-switching');
      clearTimeout(setTheme.t);
      setTheme.t = setTimeout(function () { root.classList.remove('theme-switching'); }, 500);
    }
    root.setAttribute('data-theme', theme);
    if (persist) { try { localStorage.setItem('theme', theme); } catch (e) {} }
    syncThemeUI();
  };
  if (!root.getAttribute('data-theme')) root.setAttribute('data-theme', 'light');
  syncThemeUI();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }
  // follow the OS setting live, unless the visitor has picked a theme
  var schemeMQ = window.matchMedia('(prefers-color-scheme: dark)');
  var onScheme = function (e) {
    var saved = null; try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) setTheme(e.matches ? 'dark' : 'light', false);
  };
  if (schemeMQ.addEventListener) schemeMQ.addEventListener('change', onScheme);

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) { var first = nav.querySelector('a'); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 350); }
    };
    // close the sheet if the window grows past the mobile breakpoint
    window.matchMedia('(min-width: 768px)').addEventListener('change', function (e) { if (e.matches) setOpen(false); });
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  /* ---------- Live websites marquee: duplicate items for a seamless loop ---------- */
  document.querySelectorAll('.marquee__track').forEach(function (track) {
    var items = Array.prototype.slice.call(track.children);
    // repeat until the track is comfortably wider than the screen, then double it for the loop
    var copies = Math.max(1, Math.ceil((window.innerWidth * 1.2) / Math.max(track.scrollWidth, 1)));
    for (var c = 0; c < copies; c++) {
      items.forEach(function (li) { track.appendChild(clone(li)); });
    }
    var half = Array.prototype.slice.call(track.children);
    half.forEach(function (li) { track.appendChild(clone(li)); });
    track.style.animationName = 'none';
    // translate by exactly one half so the loop is seamless
    var keyName = 'mq' + Math.random().toString(36).slice(2, 7);
    var style = document.createElement('style');
    style.textContent = '@keyframes ' + keyName + '{from{transform:translateX(0)}to{transform:translateX(-50%)}}';
    document.head.appendChild(style);
    requestAnimationFrame(function () {
      track.style.animationName = keyName;
      track.style.animationDuration = Math.round(track.scrollWidth / 90) + 's';
    });
  });

  function clone(li) {
    var n = li.cloneNode(true);
    n.setAttribute('aria-hidden', 'true');
    n.querySelectorAll('a').forEach(function (a) { a.setAttribute('tabindex', '-1'); });
    return n;
  }

  /* ---------- Core competencies: vertical scrolling masonry columns ---------- */
  var band = document.querySelector('.comp-band');
  var list = band && band.querySelector('.comp-list');
  if (band && list && !reduceMotion) {
    var heights = [150, 104, 196, 124, 104, 172, 132];
    var built = 0;

    var build = function () {
      var w = window.innerWidth;
      var cols = w < 768 ? 2 : w < 1024 ? 3 : 4;
      if (cols === built) return;
      built = cols;

      var old = band.querySelector('.comp-cols');
      if (old) old.remove();

      var wrap = document.createElement('div');
      wrap.className = 'comp-cols';
      wrap.setAttribute('aria-hidden', 'true'); // the real list above stays readable for SEO / screen readers
      wrap.style.setProperty('--cols', cols);

      var items = Array.prototype.slice.call(list.children);
      for (var c = 0; c < cols; c++) {
        var col = document.createElement('div');
        col.className = 'comp-col';
        var track = document.createElement('div');
        track.className = 'comp-track';
        track.style.setProperty('--dur', (34 + c * 6) + 's');
        var own = items.filter(function (_, i) { return i % cols === c; });
        // two copies → seamless translateY(-50%) loop
        [0, 1].forEach(function () {
          own.forEach(function (li) {
            var i = items.indexOf(li);
            var tile = document.createElement('div');
            tile.className = 'comp-tile' + (li.classList.contains('is-hi') ? ' is-hi' : (i % 2 ? ' is-outline' : ''));
            tile.style.minHeight = Math.round(heights[(i + c) % heights.length] * (cols === 2 ? 0.8 : 1)) + 'px';
            tile.innerHTML = '<span class="comp-tile__i">' + String(i + 1).padStart(2, '0') + '</span><span>' + li.innerHTML + '</span>';
            track.appendChild(tile);
          });
        });
        col.appendChild(track);
        wrap.appendChild(col);
      }
      band.appendChild(wrap);
      band.classList.add('is-enhanced');
    };

    build();
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(build, 150); });
  }

  /* ---------- Scroll-reveal animations ---------- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    // groups whose children cascade in one after another
    var staggerGroups = ['.stats', '.bento', '.skill-grid', '.footer__row'];
    var singles = ['.hero__name', '.hero__foot', '.hero__ctas', '.about__statement', '.about__cols', '.more-work', '.section-label', '.summary__statement', '.summary__text', '.marquee', '.job', '.comp-band', '.footer__headline'];

    var targets = [];
    singles.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) { targets.push(el); });
    });
    staggerGroups.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (group) {
        Array.prototype.forEach.call(group.children, function (child, i) {
          child.style.setProperty('--reveal-delay', Math.min(i, 8) * 70 + 'ms');
          targets.push(child);
        });
      });
    });
    var heroFoot = document.querySelector('.hero__foot');
    if (heroFoot) heroFoot.style.setProperty('--reveal-delay', '180ms');

    targets.forEach(function (el) { el.setAttribute('data-reveal', ''); });
    document.documentElement.classList.add('reveal-on');

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          el.classList.add('is-in');
          io.unobserve(el);
          // once revealed, drop the reveal styles so hover transitions behave normally
          var delay = parseInt(el.style.getPropertyValue('--reveal-delay'), 10) || 0;
          setTimeout(function () { el.removeAttribute('data-reveal'); el.classList.remove('is-in'); }, 1150 + delay);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Summary stats: flip / odometer counter ---------- */
  var statsList = document.querySelector('.stats');
  if (statsList && !reduceMotion && 'IntersectionObserver' in window) {
    statsList.querySelectorAll('strong').forEach(function (num, si) {
      var value = num.textContent.trim();
      // keep the real number for SEO / screen readers, add a visual reel on top
      var sr = document.createElement('span');
      sr.className = 'visually-hidden';
      sr.textContent = value;
      var flip = document.createElement('span');
      flip.className = 'flip';
      flip.setAttribute('aria-hidden', 'true');

      value.split('').forEach(function (ch, ci) {
        var delay = si * 160 + ci * 110;
        if (/\d/.test(ch)) {
          var d = parseInt(ch, 10);
          var loops = 1 + ((si + ci) % 2);            // 1 or 2 full spins for a less mechanical feel
          var cell = document.createElement('span');
          cell.className = 'flip__d';
          var reel = document.createElement('span');
          reel.className = 'flip__reel';
          var steps = loops * 10 + d;
          for (var n = 0; n <= steps; n++) {
            var s = document.createElement('span');
            s.textContent = n % 10;
            reel.appendChild(s);
          }
          reel.style.setProperty('--steps', steps);
          reel.style.setProperty('--delay', delay + 'ms');
          cell.appendChild(reel);
          flip.appendChild(cell);
        } else {
          var sym = document.createElement('span');
          sym.className = 'flip__s';
          sym.textContent = ch;
          sym.style.setProperty('--delay', (delay + 900) + 'ms');
          flip.appendChild(sym);
        }
      });

      num.textContent = '';
      num.appendChild(sr);
      num.appendChild(flip);
    });

    var statsIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-flipped');
          statsIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    statsIO.observe(statsList);
  }

  /* ---------- Cursor-follow effects (mouse / trackpad only) ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    document.documentElement.classList.add('has-cursor-fx');

    // 1) spotlight + subtle 3D tilt that follows the pointer inside cards & skill tiles
    var MAX_TILT = 4; // degrees
    document.querySelectorAll('.card, .skill').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        el.style.setProperty('--mx', x + 'px');
        el.style.setProperty('--my', y + 'px');
        el.style.setProperty('--ry', ((x / r.width) - 0.5) * 2 * MAX_TILT + 'deg');
        el.style.setProperty('--rx', ((y / r.height) - 0.5) * -2 * MAX_TILT + 'deg');
        el.classList.add('is-tracking');
      });
      el.addEventListener('pointerleave', function () {
        el.classList.remove('is-tracking');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });

    // 2) "View ↗" badge that trails the cursor over work cards
    var badge = document.createElement('div');
    badge.className = 'cursor-badge';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = '<span>View <i>↗</i></span>';
    document.body.appendChild(badge);

    var tx = -200, ty = -200, bx = -200, by = -200, raf = null;
    var loop = function () {
      bx += (tx - bx) * 0.18;
      by += (ty - by) * 0.18;
      badge.style.transform = 'translate3d(' + bx + 'px,' + by + 'px,0)';
      raf = (Math.abs(tx - bx) > 0.1 || Math.abs(ty - by) > 0.1) ? requestAnimationFrame(loop) : null;
    };
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });

    document.querySelectorAll('.bento .card').forEach(function (card) {
      card.addEventListener('pointerenter', function (e) {
        // jump to the pointer on first entry so the badge doesn't fly in from far away
        if (!badge.classList.contains('is-active')) { bx = e.clientX; by = e.clientY; }
        // internal case-study cards read "Read →", external Figma cards "View ↗"
        badge.firstChild.innerHTML = card.target === '_blank' ? 'View <i>↗</i>' : 'Read <i>→</i>';
        badge.classList.add('is-active');
      });
      card.addEventListener('pointerleave', function () { badge.classList.remove('is-active'); });
    });
  }

  /* ---------- Footer year ---------- */
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
