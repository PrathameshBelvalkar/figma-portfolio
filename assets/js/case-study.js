/* Case study page: renders one project from data/case-studies.json.
   URL: case-study.html?p=<slug>  (e.g. ?p=ebusso). No slug → first project.
   To add screenshots, set "src" on any shot in the JSON; empty src shows a labelled slot. */
(function () {
  'use strict';

  var DATA_URL = 'data/case-studies.json';
  var SITE = 'https://jagruti-thakare.pages.dev/';
  var main = document.getElementById('main');

  var esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  var pad = function (n) { return String(n).padStart(2, '0'); };

  /* ---------- building blocks ---------- */
  var shot = function (s, mod) {
    var cls = 'shot' + (mod ? ' shot--' + mod : '');
    if (s.src) {
      if (s.fit === 'contain') cls += ' shot--contain';
      return '<figure class="' + cls + ' shot--img">' +
        '<a class="shot__frame" href="' + esc(s.src) + '" target="_blank" rel="noopener" aria-label="Open full-size image: ' + esc(s.caption) + '">' +
          '<img src="' + esc(s.src) + '" alt="' + esc(s.alt || s.caption) + '"' + (mod === 'hero' ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"></a>' +
        '<figcaption class="shot__cap">' + esc(s.caption) + '</figcaption></figure>';
    }
    return '<figure class="' + cls + ' shot--empty" role="img" aria-label="' + esc(s.alt || s.caption) + '">' +
      '<figcaption>' + esc(s.caption) + '</figcaption></figure>';
  };

  /* wide row images (fit: contain) go full width; the rest pair up two by two */
  var gallery = function (shots) {
    var rows = shots.filter(function (x) { return x.fit === 'contain'; });
    var pairs = shots.filter(function (x) { return x.fit !== 'contain'; });
    return (rows.length ? '<div class="shot-grid shot-grid--1">' + rows.map(function (x) { return shot(x); }).join('') + '</div>' : '') +
      (pairs.length ? '<div class="shot-grid shot-grid--2">' + pairs.map(function (x) { return shot(x); }).join('') + '</div>' : '');
  };

  var palette = function (list) {
    if (!list || !list.length) return '';
    return '<ul class="case-palette" aria-label="Colour palette">' + list.map(function (c) {
      return '<li><span class="case-palette__chip" style="background:' + esc(c.hex) + '" aria-hidden="true"></span>' +
        '<strong>' + esc(c.name) + '</strong><code>' + esc(c.hex) + '</code><span>' + esc(c.use) + '</span></li>';
    }).join('') + '</ul>';
  };

  var section = function (n, title, intro, body, id) {
    return '<section class="case-sec" id="' + id + '" aria-labelledby="' + id + '-t">' +
      '<div class="container">' +
        '<div class="case-sec__head">' +
          '<h2 class="case-sec__title" id="' + id + '-t"><span>' + pad(n) + '</span>' + esc(title) + '</h2>' +
          (intro ? '<p class="case-sec__intro">' + esc(intro) + '</p>' : '') +
        '</div>' +
        (body || '') +
      '</div></section>';
  };

  var render = function (p, all) {
    var i = all.indexOf(p);
    var prev = all[(i - 1 + all.length) % all.length];
    var next = all[(i + 1) % all.length];
    var n = 0;
    var html = '';

    /* hero */
    var links = (p.links || []);
    html += '<section class="case-hero" aria-labelledby="case-title"><div class="container">' +
      '<div class="case-hero__top"><a class="case-back" href="index.html#work"><span aria-hidden="true">←</span> All work</a>' +
      '<p class="case-hero__label">Case study ' + esc(p.index) + ' · ' + esc(p.type) + '</p></div>' +
      '<h1 class="case-title" id="case-title">' + esc(p.title) + '</h1>' +
      '<p class="case-lead">' + esc(p.lead) + '</p>' +
      '<div class="case-meta"><dl>' +
        p.meta.map(function (m) { return '<div><dt>' + esc(m.label) + '</dt><dd>' + esc(m.value) + '</dd></div>'; }).join('') +
      '</dl>' +
      (links[0] ? '<a class="btn btn--outline" href="' + esc(links[0].url) + '" target="_blank" rel="noopener">' + esc(links[0].label) + ' <span aria-hidden="true">↗</span></a>' : '') +
      '</div>' +
      shot(p.hero, 'hero') +
      '</div></section>';

    /* 01 overview */
    var o = p.overview;
    html += section(++n, 'Overview', o.text,
      '<ul class="case-stats">' + o.stats.map(function (s) {
        return '<li><strong>' + esc(s.value) + '</strong><span>' + esc(s.label) + '</span></li>';
      }).join('') + '</ul>' +
      '<ul class="case-chips">' + o.chips.map(function (c, k) {
        return '<li><span>' + pad(k + 1) + '</span>' + esc(c) + '</li>';
      }).join('') + '</ul>', 'overview');

    /* 02 problem */
    html += section(++n, 'Problem', p.problem.text,
      '<ul class="case-cards">' + p.problem.cards.map(function (c) {
        return '<li class="case-card"><span class="case-card__who">' + esc(c.who) + '</span>' +
          '<h3 class="case-card__need">' + esc(c.need) + '</h3><p class="case-card__pain">' + esc(c.pain) + '</p></li>';
      }).join('') + '</ul>', 'problem');

    /* 03 goals */
    html += section(++n, 'Goals', p.goals.text,
      '<ol class="case-goals">' + p.goals.items.map(function (g, k) {
        return '<li><strong>' + pad(k + 1) + '</strong><span>' + esc(g) + '</span></li>';
      }).join('') + '</ol>', 'goals');

    /* 04 role */
    html += section(++n, 'Role & responsibilities', p.role.text,
      '<ul class="case-deliverables">' + p.role.items.map(function (r) {
        return '<li><span>' + esc(r.tag) + '</span><strong>' + esc(r.title) + '</strong></li>';
      }).join('') + '</ul>', 'role');

    /* 05 process */
    html += section(++n, 'Process', p.process.text,
      '<ol class="case-timeline">' + p.process.steps.map(function (s) {
        return '<li><strong>' + esc(s.title) + '</strong><span>' + esc(s.detail) + '</span></li>';
      }).join('') + '</ol>', 'process');

    /* 06 user flow */
    html += section(++n, 'User flow', p.flow.text,
      '<ol class="case-flow">' + p.flow.steps.map(function (s, k) {
        return '<li><span>' + pad(k + 1) + '</span>' + esc(s) + '</li>';
      }).join('') + '</ol>', 'flow');

    /* 07 screens (title from data: wireframes, app screens, directions…) */
    var wf = p.wireframes;
    html += section(++n, wf.title || 'Wireframes', wf.text, gallery(wf.shots), 'screens');

    /* 08 final UI: first shot large, the rest in a grid */
    var fu = p.finalUi, fs = fu.shots;
    html += section(++n, fu.title || 'Final UI', fu.text,
      shot(fs[0], 'wide') + (fs.length > 1 ? gallery(fs.slice(1)) : ''), 'final-ui');

    /* 09 design system: palette + component shots */
    var ds = p.designSystem;
    html += section(++n, ds.title || 'Design system', ds.text,
      palette(ds.palette) +
      (ds.shots && ds.shots.length ? '<div class="shot-grid shot-grid--3 ds-shots">' + ds.shots.map(function (x) { return shot(x, 'small'); }).join('') + '</div>' : ''), 'design-system');

    /* 10 outcome */
    html += section(++n, 'Outcome', p.outcome.text,
      links.length > 1 ? '<ul class="case-links">' + links.slice(1).map(function (l) {
        return '<li><a class="btn btn--outline" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' <span aria-hidden="true">↗</span></a></li>';
      }).join('') + '</ul>' : '', 'outcome');

    /* prev / next */
    html += '<nav class="case-nav container" aria-label="More case studies">' +
      '<a class="case-nav__link" href="case-study.html?p=' + esc(prev.slug) + '"><span>Previous</span>← ' + esc(prev.title) + '</a>' +
      '<a class="case-nav__link case-nav__link--next" href="case-study.html?p=' + esc(next.slug) + '"><span>Next</span>' + esc(next.title) + ' →</a>' +
      '</nav>';

    main.innerHTML = html;
    setMeta(p);
  };

  var setMeta = function (p) {
    var title = p.title + ' — UI/UX case study by Jagruti Thakare';
    var url = SITE + 'case-study.html?p=' + p.slug;
    document.title = title;
    var set = function (sel, attr, val) { var el = document.querySelector(sel); if (el) el.setAttribute(attr, val); };
    set('meta[name="description"]', 'content', p.lead);
    set('link[rel="canonical"]', 'href', url);
    set('meta[property="og:title"]', 'content', title);
    set('meta[property="og:description"]', 'content', p.lead);
    set('meta[property="og:url"]', 'content', url);
  };

  var fail = function (msg) {
    main.innerHTML = '<div class="container case-status"><p class="section-label">Case study</p>' +
      '<p class="case-lead">' + esc(msg) + ' <a class="u-link" href="index.html#work">Back to all work</a></p></div>';
  };

  fetch(DATA_URL)
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var all = data.projects || [];
      var slug = new URLSearchParams(location.search).get('p');
      var p = slug ? all.filter(function (x) { return x.slug === slug; })[0] : all[0];
      if (!p) return fail('That case study doesn’t exist.');
      render(p, all);
      if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    })
    .catch(function () { fail('The case study couldn’t be loaded.'); });
})();
