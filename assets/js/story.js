/* story.js — renders the scenes from content/story.js and drives the timeline HUD.
   The playhead position is a pure function of scroll, so scrolling, dragging,
   the arrow keys and Play all go through the same mapping. */
(function () {
  'use strict';
  var S = window.SITE, App = window.App, story = S.story, P = S.person;
  var el = App.el, t = App.t, ui = App.ui;
  var chapters = story.chapters;
  var N = chapters.length;
  var FROM = story.range.from, TO = story.range.to, SPAN = TO - FROM;
  var TODAY = App.parseYM('today');
  var pct = function (year) { return ((year - FROM) / SPAN) * 100; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  document.title = ui('story_title');

  /* ---- page head -------------------------------------------------------------- */
  document.getElementById('story-intro').textContent = App.fill(ui('story_intro'), { n: N });
  document.getElementById('story-hint').textContent = ui('story_hint');
  var draftBox = document.getElementById('story-draft');
  if (App.draft) {
    draftBox.appendChild(el('span', { class: 'label', text: ui('draft_badge') }));
    draftBox.appendChild(document.createTextNode(ui('story_draft')));
  } else { draftBox.remove(); }

  /* ---- scenes -------------------------------------------------------------------- */
  var main = document.getElementById('chapters');
  var sections = chapters.map(function (c, i) {
    var body = [];
    if (t(c.kicker)) body.push(el('p', { class: 'chapter__kicker', 'data-reveal': true, text: t(c.kicker) }));
    body.push(el('h2', { class: 'chapter__title', id: 'ch-title-' + c.id, 'data-split': 'words', text: t(c.title) }));
    body.push(el('p', { class: 'chapter__text', 'data-reveal': '0.15', text: t(c.text) }));
    if (c.end) {
      body.push(el('div', { class: 'chapter__actions', 'data-reveal': '0.25' }, [
        el('a', { class: 'btn btn--accent', href: P.linkedin, target: '_blank', rel: 'noopener' }, [el('span', { text: 'LinkedIn' }), el('span', { class: 'arrow', 'aria-hidden': 'true', text: '↗' })]),
        el('a', { class: 'btn', href: App.link('index.html') }, [el('span', { text: ui('story_end_cv') }), el('span', { class: 'arrow', 'aria-hidden': 'true', text: '→' })])
      ]));
    }
    if (App.draft && t(c.note)) {
      body.push(el('aside', { class: 'draft-note', 'data-reveal': '0.25' }, [el('span', { class: 'label', text: ui('note_label') }), el('p', { text: t(c.note) })]));
    }

    var media = null;
    if (c.image) {
      media = el('figure', { class: 'chapter__media', 'data-reveal': '0.1' }, [el('img', { src: c.image, alt: '', loading: 'lazy', decoding: 'async' })]);
    } else if (App.draft && !c.end) {
      media = el('figure', { class: 'chapter__media slot', 'data-reveal': '0.1' }, [
        el('span', { class: 'label label--accent', text: ui('photo_pending') }),
        el('span', { class: 'slot__path', text: 'assets/img/story/' + c.id + '.jpg' })
      ]);
    }

    var section = el('section', { class: 'chapter wrap' + (c.end ? ' chapter--end' : ''), id: 'ch-' + c.id, 'aria-labelledby': 'ch-title-' + c.id }, [
      el('span', { class: 'rule', 'data-draw': true }),
      el('div', { class: 'chapter__inner' }, [
        el('div', { class: 'chapter__meta' }, [
          el('p', { class: 'label label--accent', text: ui('scene') + ' ' + String(i + 1).padStart(2, '0') }),
          el('p', { class: 'chapter__dates', text: t(c.label) }),
          el('p', { class: 'label', text: t(c.place) })
        ]),
        el('div', { class: 'chapter__body' }, body),
        media
      ])
    ]);
    main.appendChild(section);
    return section;
  });

  /* ---- HUD ---------------------------------------------------------------------------- */
  var yearEl = document.getElementById('story-year');
  var hud = document.getElementById('hud');
  var playBtn = el('button', { class: 'hud__play', type: 'button', 'aria-pressed': 'false' }, [el('i', { 'aria-hidden': 'true' }), el('span', { text: ui('play') })]);
  var dateEl = el('span', { class: 'hud__date label' });
  var titleEl = el('span', { class: 'hud__title' });
  var countEl = el('span', { class: 'hud__count label' });
  var prevBtn = el('button', { class: 'hud__step', type: 'button', 'aria-label': ui('prev'), text: '←' });
  var nextBtn = el('button', { class: 'hud__step', type: 'button', 'aria-label': ui('next'), text: '→' });
  hud.appendChild(el('div', { class: 'hud__bar' }, [
    playBtn,
    el('div', { class: 'hud__now', 'aria-live': 'off' }, [dateEl, titleEl]),
    el('div', { class: 'hud__steps' }, [prevBtn, countEl, nextBtn])
  ]));

  var timeline = el('div', { class: 'hud__timeline' });
  var tracksEl = el('div', { class: 'hud__tracks', role: 'list', 'aria-label': ui('timeline') });
  var clips = [];
  story.tracks.forEach(function (track, row) {
    tracksEl.appendChild(el('div', { class: 'hud__track', style: 'top:' + (row * 20) + 'px', 'aria-hidden': 'true' }));
  });
  chapters.forEach(function (c, i) {
    if (!c.clip) return;
    var row = story.tracks.map(function (x) { return x.id; }).indexOf(c.clip.track);
    var a = App.parseYM(c.clip.from), b = App.parseYM(c.clip.to) + 1 / 12;
    var done = clamp((TODAY - a) / (b - a), 0, 1) * 100;
    var btn = el('button', { class: 'clip', type: 'button', role: 'listitem',
      style: 'left:' + pct(a) + '%;width:' + (pct(b) - pct(a)) + '%;top:' + (Math.max(0, row) * 20) + 'px;--done:' + done + '%',
      'aria-label': t(c.title) + ', ' + t(c.label) }, [el('span', { class: 'clip__label', text: t(c.clip.label) })]);
    btn.addEventListener('click', function () { go(i); });
    tracksEl.appendChild(btn);
    clips.push({ node: btn, index: i });
  });
  var ruler = el('div', { class: 'hud__ruler', style: '--subticks:' + (SPAN * 4), 'aria-hidden': 'true' });
  var ticks = [];
  for (var yr = FROM; yr < TO; yr++) {
    var tick = el('i', { class: 'tick', style: 'left:' + pct(yr) + '%' }, [el('span', { text: String(yr) })]);
    ruler.appendChild(tick); ticks.push(tick);
  }
  var todayEl = el('div', { class: 'hud__today', style: 'left:' + pct(TODAY) + '%', 'aria-hidden': 'true' }, [el('span', { text: ui('today') })]);
  var playhead = el('div', { class: 'hud__playhead', role: 'slider', tabindex: '0', 'aria-label': ui('playhead'), 'aria-valuemin': '1', 'aria-valuemax': String(N), 'aria-valuenow': '1' });
  timeline.appendChild(tracksEl); timeline.appendChild(ruler); timeline.appendChild(todayEl); timeline.appendChild(playhead);
  hud.appendChild(timeline);

  /* ---- scroll ↔ date mapping ------------------------------------------------------------ */
  var dates = chapters.map(function (c) { return App.parseYM(c.at); });
  var anchors = [], tlWidth = 1, footerTop = Infinity, headEnd = 0;

  function measure() {
    var vh = window.innerHeight, max = document.documentElement.scrollHeight - vh;
    anchors = sections.map(function (s) {
      var top = s.getBoundingClientRect().top + window.scrollY;
      return clamp(top + (s.offsetHeight - vh) / 2, 0, Math.max(0, max));
    });
    for (var i = 1; i < anchors.length; i++) if (anchors[i] <= anchors[i - 1]) anchors[i] = anchors[i - 1] + 1;
    tlWidth = timeline.clientWidth || 1;
    var footer = document.getElementById('site-footer');
    footerTop = footer.getBoundingClientRect().top + window.scrollY;
    headEnd = sections[0].getBoundingClientRect().top + window.scrollY;
    clips.forEach(function (c) {
      var label = c.node.firstChild;
      c.node.classList.remove('is-tight');
      c.node.classList.toggle('is-tight', label.offsetWidth + 12 > c.node.clientWidth);
    });
  }
  function dateAt(y) {
    if (y <= anchors[0]) return dates[0];
    for (var i = 0; i < N - 1; i++) {
      if (y <= anchors[i + 1]) return dates[i] + ((y - anchors[i]) / (anchors[i + 1] - anchors[i])) * (dates[i + 1] - dates[i]);
    }
    return dates[N - 1];
  }
  function yAt(d) {
    if (d <= dates[0]) return anchors[0];
    for (var i = 0; i < N - 1; i++) {
      if (d <= dates[i + 1]) {
        var span = dates[i + 1] - dates[i];
        return span <= 0 ? anchors[i + 1] : anchors[i] + ((d - dates[i]) / span) * (anchors[i + 1] - anchors[i]);
      }
    }
    return anchors[N - 1];
  }
  function nearest(y) {
    var best = 0, dist = Infinity;
    for (var i = 0; i < N; i++) { var d = Math.abs(anchors[i] - y); if (d < dist) { dist = d; best = i; } }
    return best;
  }

  /* ---- render state ------------------------------------------------------------------------ */
  var active = -1, lastYear = null, lastLabel = '', ticking = false;

  function update() {
    ticking = false;
    var y = window.scrollY, d = dateAt(y), idx = nearest(y);
    playhead.style.transform = 'translate3d(' + (((d - FROM) / SPAN) * tlWidth).toFixed(1) + 'px,0,0)';

    var label = (idx === N - 1 && chapters[idx].at === 'today' && y >= anchors[idx] - 2) ? ui('today') + ' · ' + App.monthLabel(d) : App.monthLabel(d);
    if (label !== lastLabel) { dateEl.textContent = label; lastLabel = label; }

    var year = Math.floor(d + 1e-6);
    if (year !== lastYear) {
      yearEl.textContent = String(year);
      ticks.forEach(function (tk, i) { tk.classList.toggle('is-now', FROM + i === year); });
      lastYear = year;
    }
    yearEl.classList.toggle('is-on', y > headEnd - window.innerHeight * 0.55 && y + window.innerHeight < footerTop + 60);
    hud.classList.toggle('is-off', y < headEnd - window.innerHeight * 0.8 || y + window.innerHeight > footerTop + 40);

    if (idx !== active) {
      active = idx;
      sections.forEach(function (s, i) { s.classList.toggle('is-active', i === idx); });
      clips.forEach(function (c) { if (c.index === idx) c.node.setAttribute('aria-current', 'true'); else c.node.removeAttribute('aria-current'); });
      titleEl.textContent = t(chapters[idx].title);
      countEl.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(N).padStart(2, '0');
      prevBtn.disabled = idx === 0; nextBtn.disabled = idx === N - 1;
      playhead.setAttribute('aria-valuenow', String(idx + 1));
      playhead.setAttribute('aria-valuetext', t(chapters[idx].title) + ', ' + t(chapters[idx].label));
    }
  }
  function requestUpdate() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }

  /* ---- navigation ---------------------------------------------------------------------------- */
  function go(i, immediate) {
    stop();
    i = clamp(i, 0, N - 1);
    App.scrollTo(anchors[i], immediate ? { immediate: true } : { duration: 1.5 });
  }
  prevBtn.addEventListener('click', function () { go(active - 1); });
  function next() { go(window.scrollY < anchors[0] - 40 ? 0 : active + 1); }   /* from the page head, 'next' means scene 1 */
  nextBtn.addEventListener('click', next);

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName || '')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    else if (e.target === playhead && e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.target === playhead && e.key === 'End') { e.preventDefault(); go(N - 1); }
  });

  /* drag anywhere on the timeline to scrub */
  var dragging = false;
  function scrub(e) {
    var r = timeline.getBoundingClientRect();
    var d = FROM + clamp((e.clientX - r.left) / r.width, 0, 1) * SPAN;
    App.scrollTo(yAt(d), { immediate: true });
  }
  timeline.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || (e.target.closest && e.target.closest('.clip'))) return;
    stop(); dragging = true;
    try { timeline.setPointerCapture(e.pointerId); } catch (err) {}
    scrub(e);
  });
  timeline.addEventListener('pointermove', function (e) { if (dragging) scrub(e); });
  ['pointerup', 'pointercancel'].forEach(function (name) {
    timeline.addEventListener(name, function () { dragging = false; });
  });

  /* Play: a slow, constant travel through the scenes */
  var playing = false, raf = 0, lastT = 0, playY = 0;
  function setPlaying(on) {
    playing = on;
    playBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    playBtn.lastChild.textContent = ui(on ? 'pause' : 'play');
  }
  function stop() { if (!playing) return; cancelAnimationFrame(raf); setPlaying(false); }
  function frame(now) {
    if (!playing) return;
    var dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    playY += dt * (window.innerHeight / 6.5);
    var end = anchors[N - 1];
    if (playY >= end) { App.scrollTo(end, { immediate: true }); stop(); return; }
    App.scrollTo(playY, { immediate: true });
    raf = requestAnimationFrame(frame);
  }
  function play() {
    if (App.noMotion) { go(active + 1 > N - 1 ? 0 : active + 1, true); return; }   /* reduced motion: step, never glide */
    playY = window.scrollY >= anchors[N - 1] - 4 ? anchors[0] : Math.max(window.scrollY, anchors[0] - window.innerHeight * 0.5);
    if (playY !== window.scrollY) App.scrollTo(playY, { immediate: true });
    setPlaying(true); lastT = performance.now(); raf = requestAnimationFrame(frame);
  }
  playBtn.addEventListener('click', function () { playing ? stop() : play(); });
  ['wheel', 'touchstart'].forEach(function (name) { window.addEventListener(name, stop, { passive: true }); });
  window.addEventListener('keydown', function (e) { if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Escape'].indexOf(e.key) > -1 && e.target !== playBtn) stop(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });

  var headPlay = document.getElementById('story-play');
  headPlay.addEventListener('click', function () { playing ? stop() : play(); });

  /* ---- intro + start ---------------------------------------------------------------------------- */
  App.onIntro(function () {
    if (App.noMotion) return;
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .to('.page-head__title .split-word', { yPercent: 0, duration: 1.6, stagger: 0.16 }, 0.1)
      .to('.page-head [data-intro][data-reveal]', { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'power3.out' }, 0.7);
  });

  App.start();

  measure(); update();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', function () { measure(); update(); });
  window.addEventListener('load', function () { measure(); update(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); update(); });
  if (window.ResizeObserver) new ResizeObserver(function () { measure(); requestUpdate(); }).observe(main);

  /* deep link: story.html#ch-miele opens on that scene */
  if (location.hash) {
    var target = sections.map(function (s) { return '#' + s.id; }).indexOf(location.hash);
    if (target > -1) setTimeout(function () { measure(); go(target, true); }, 60);
  }
})();
