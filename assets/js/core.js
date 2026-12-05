/* ==========================================================================
   core.js — language, shared header/footer, page transitions, motion helpers.
   Every page loads this after the content files and before its own script.
   ========================================================================== */
(function () {
  'use strict';

  var S = window.SITE;
  var root = document.documentElement;
  var LOCALES = { es: 'es-ES', pt: 'pt-BR', en: 'en-GB' };
  var HTML_LANG = { es: 'es', pt: 'pt-BR', en: 'en' };

  /* ---- storage that never throws ---------------------------------------- */
  function safeStore(area) {
    return {
      get: function (k) { try { return window[area].getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window[area].setItem(k, v); return true; } catch (e) { return false; } }
    };
  }
  var local = safeStore('localStorage');
  var session = safeStore('sessionStorage');

  /* ---- language ----------------------------------------------------------- */
  function pickLang() {
    var ok = function (c) { return S.langs.indexOf(c) > -1; };
    var q = new URLSearchParams(location.search).get('lang');
    if (q && ok(q)) return q;
    var saved = local.get('jg.lang');
    if (saved && ok(saved)) return saved;
    var prefs = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < prefs.length; i++) {
      var c = String(prefs[i]).slice(0, 2).toLowerCase();
      if (ok(c)) return c;
    }
    return S.defaultLang;
  }
  var lang = pickLang();
  var persisted = local.set('jg.lang', lang);
  root.lang = HTML_LANG[lang];

  function t(v) {
    if (v == null) return '';
    if (typeof v === 'string' || typeof v === 'number') return String(v);
    if (v[lang] != null) return v[lang];
    if (v[S.defaultLang] != null) return v[S.defaultLang];
    return v.en || '';
  }
  function ui(key) { return S.ui[key] ? t(S.ui[key]) : key; }
  function fill(str, vars) { return str.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; }); }

  /* internal links: keep ?lang= only when the choice could not be saved */
  function link(page, params) {
    var p = new URLSearchParams(params || {});
    if (!persisted) p.set('lang', lang);
    var qs = p.toString();
    return page + (qs ? '?' + qs : '');
  }
  function langHref(code) {
    var p = new URLSearchParams(location.search);
    p.set('lang', code);
    return (location.pathname.split('/').pop() || 'index.html') + '?' + p.toString();
  }

  /* ---- dates ---------------------------------------------------------------- */
  function parseYM(ym) {
    if (ym === 'today') { var n = new Date(); return n.getFullYear() + (n.getMonth() + n.getDate() / 31) / 12; }
    var parts = String(ym).split('-');
    return Number(parts[0]) + ((Number(parts[1] || 1) - 1) / 12);
  }
  function monthLabel(value) {
    var year, month;
    if (typeof value === 'number') { year = Math.floor(value + 1e-9); month = Math.min(11, Math.floor((value - year) * 12 + 1e-6)); }
    else { var parts = String(value).split('-'); year = Number(parts[0]); month = Number(parts[1] || 1) - 1; }
    var m = new Intl.DateTimeFormat(LOCALES[lang], { month: 'short' }).format(new Date(year, month, 1)).replace('.', '');
    return m + ' ' + year;
  }
  function dateLabel(iso) {
    var p = String(iso).split('-');
    return new Intl.DateTimeFormat(LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric' })
      .format(new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2] || 1)));
  }

  /* ---- tiny DOM helper ------------------------------------------------------- */
  function el(tag, props, kids) {
    var node = document.createElement(tag);
    if (props) Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'html') node.innerHTML = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (kid) {
      if (kid == null || kid === false) return;
      node.appendChild(typeof kid === 'string' ? document.createTextNode(kid) : kid);
    });
    return node;
  }

  /* ---- shared chrome ---------------------------------------------------------- */
  var page = document.body.getAttribute('data-page') || 'home';
  var NAV = [
    { id: 'home', href: 'index.html', key: 'nav_home' },
    { id: 'story', href: 'story.html', key: 'nav_story' },
    { id: 'articles', href: 'articles.html', key: 'nav_articles' }
  ];
  var navPage = page === 'article' ? 'articles' : page;

  function navLinks() {
    return NAV.map(function (n) {
      return el('a', { href: link(n.href), 'aria-current': n.id === navPage ? 'page' : null, text: ui(n.key) });
    });
  }
  function langLinks() {
    return el('div', { class: 'langs', role: 'group', 'aria-label': ui('lang_label') }, S.langs.map(function (code) {
      return el('a', { href: langHref(code), hreflang: HTML_LANG[code], lang: HTML_LANG[code], 'data-lang': code, 'aria-current': code === lang ? 'true' : null, text: code.toUpperCase() });
    }));
  }

  function renderChrome() {
    var header = document.getElementById('site-header');
    var footer = document.getElementById('site-footer');
    var P = S.person;

    var menuBtn = el('button', { class: 'menu-btn', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'menu', text: ui('menu') });
    header.className = 'site-header';
    header.appendChild(el('a', { class: 'brand', href: link('index.html'), 'aria-label': P.name, html: P.first + ' <em>' + P.last + '</em>' }));
    header.appendChild(el('div', { class: 'header-right' }, [
      el('nav', { class: 'nav', 'aria-label': ui('nav_label') }, navLinks()),
      langLinks(),
      menuBtn
    ]));

    var menu = el('div', { class: 'menu', id: 'menu', 'aria-hidden': 'true' }, [
      el('nav', { class: 'menu__links', 'aria-label': ui('nav_label') }, navLinks()),
      el('div', { class: 'menu__foot' }, [
        langLinks(),
        el('a', { class: 'link', href: P.linkedin, target: '_blank', rel: 'noopener', text: 'LinkedIn ↗' })
      ])
    ]);
    header.insertAdjacentElement('afterend', menu);

    function setMenu(open) {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.textContent = ui(open ? 'close' : 'menu');
      if (App.lenis) { open ? App.lenis.stop() : App.lenis.start(); }
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) header.classList.remove('is-hidden');
    }
    menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 820 && menu.classList.contains('is-open')) setMenu(false); });

    footer.className = 'site-footer';
    footer.appendChild(el('p', { text: '© ' + new Date().getFullYear() + ' ' + P.name + '. ' + ui('footer_rights') }));
    var fnav = el('nav', { 'aria-label': 'Footer' }, navLinks().concat([
      el('a', { href: P.linkedin, target: '_blank', rel: 'noopener', text: 'LinkedIn ↗' })
    ]));
    if (S.draft) {
      var tw = el('button', { type: 'button', class: 'label label--accent', text: 'Tweaks (T)' });
      tw.addEventListener('click', toggleTweaks);
      fnav.appendChild(tw);
    }
    footer.appendChild(fnav);

    document.body.appendChild(el('div', { class: 'grain', 'aria-hidden': 'true' }));

    /* header hides on the way down, returns on the way up */
    var lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (Math.abs(y - lastY) < 6) return;
      header.classList.toggle('is-hidden', y > lastY && y > 140 && !menu.classList.contains('is-open'));
      lastY = y;
    }, { passive: true });
  }

  /* fill every [data-t] with interface text */
  function applyText(scope) {
    (scope || document).querySelectorAll('[data-t]').forEach(function (n) { n.textContent = ui(n.getAttribute('data-t')); });
    (scope || document).querySelectorAll('[data-t-label]').forEach(function (n) { n.setAttribute('aria-label', ui(n.getAttribute('data-t-label'))); });
  }

  /* ---- Tweaks (draft only) -------------------------------------------------------- */
  var ACCENTS = {
    green: { label: { es: 'Verde CV', pt: 'Verde CV', en: 'CV green' }, value: '' },
    bone:  { label: { es: 'Hueso', pt: 'Osso', en: 'Bone' }, value: '#ece7dc' },
    brass: { label: { es: 'Latón', pt: 'Latão', en: 'Brass' }, value: 'oklch(0.80 0.085 85)' }
  };
  var GRAINS = { off: 0, soft: 0.075, film: 0.14 };
  var tweakState = { accent: 'green', grain: 'soft' };
  var tweaksPanel = null;

  function applyTweaks() {
    var a = ACCENTS[tweakState.accent] || ACCENTS.green;
    if (a.value) root.style.setProperty('--accent', a.value); else root.style.removeProperty('--accent');
    root.style.setProperty('--grain', String(GRAINS[tweakState.grain] != null ? GRAINS[tweakState.grain] : GRAINS.soft));
  }
  function buildTweaks() {
    var labels = { accent: { es: 'Color de acento', pt: 'Cor de destaque', en: 'Accent colour' }, grain: { es: 'Grano de película', pt: 'Grão de filme', en: 'Film grain' },
      off: { es: 'Sin', pt: 'Sem', en: 'Off' }, soft: { es: 'Suave', pt: 'Suave', en: 'Soft' }, film: { es: 'Cine', pt: 'Cinema', en: 'Film' },
      hint: { es: 'Solo visible en modo borrador. Se guarda en este navegador.', pt: 'Visível só no modo rascunho. Fica salvo neste navegador.', en: 'Only visible in draft mode. Saved in this browser.' } };
    function group(name, options, render) {
      var row = el('div', { class: 'tweaks__row' });
      Object.keys(options).forEach(function (key) {
        var b = el('button', { type: 'button', 'aria-pressed': tweakState[name] === key ? 'true' : 'false' }, render(key));
        b.addEventListener('click', function () {
          tweakState[name] = key; local.set('jg.tweaks', JSON.stringify(tweakState)); applyTweaks();
          row.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        });
        row.appendChild(b);
      });
      return el('fieldset', null, [el('legend', { text: t(labels[name]) }), row]);
    }
    var close = el('button', { type: 'button', text: ui('close') });
    close.addEventListener('click', toggleTweaks);
    tweaksPanel = el('aside', { class: 'tweaks', hidden: true, 'aria-label': 'Tweaks' }, [
      el('h2', null, ['Tweaks', close]),
      group('accent', ACCENTS, function (k) { return [el('i', { style: 'background:' + (ACCENTS[k].value || '#56bd98') }), t(ACCENTS[k].label)]; }),
      group('grain', GRAINS, function (k) { return [t(labels[k])]; }),
      el('p', { text: t(labels.hint) })
    ]);
    document.body.appendChild(tweaksPanel);
  }
  function toggleTweaks() { if (!tweaksPanel) buildTweaks(); tweaksPanel.hidden = !tweaksPanel.hidden; }
  function initTweaks() {
    if (!S.draft) return;
    try { var saved = JSON.parse(local.get('jg.tweaks') || 'null'); if (saved) { tweakState.accent = saved.accent || 'green'; tweakState.grain = saved.grain || 'soft'; } } catch (e) {}
    applyTweaks();
    document.addEventListener('keydown', function (e) {
      if (e.key.toLowerCase() !== 't' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (/input|textarea|select/i.test((e.target.tagName || ''))) return;
      toggleTweaks();
    });
  }

  /* ---- curtain ------------------------------------------------------------------------ */
  var curtain = document.querySelector('.curtain');
  var introFns = [];
  var leaving = false;

  function runIntro() { introFns.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } }); }

  function liftCurtain() {
    if (!curtain) { runIntro(); return; }
    curtain.style.animation = 'none';
    if (App.noMotion) { curtain.style.visibility = 'hidden'; runIntro(); return; }
    var first = !session.get('jg.seen');
    session.set('jg.seen', '1');
    var line = curtain.querySelector('.curtain__line');
    var tl = gsap.timeline({ onComplete: function () { curtain.style.visibility = 'hidden'; } });
    if (first && line) {
      tl.to(line, { scaleX: 1, duration: 0.75, ease: 'power2.inOut' })
        .to(line, { autoAlpha: 0, duration: 0.25 });
    }
    tl.to(curtain, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' });
    tl.add(runIntro, '-=0.6');
  }

  function leave(url) {
    if (leaving) return;
    if (App.noMotion || !curtain) { location.href = url; return; }
    leaving = true;
    curtain.style.visibility = 'visible';
    gsap.fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: 'power4.inOut', onComplete: function () { location.href = url; } });
    /* if the browser never navigates (blocked, cancelled), do not leave the screen black */
    setTimeout(function () {
      leaving = false;
      gsap.to(curtain, { yPercent: -100, duration: 0.7, ease: 'power4.inOut', onComplete: function () { curtain.style.visibility = 'hidden'; } });
    }, 3500);
  }

  window.addEventListener('pageshow', function (e) {
    if (!e.persisted || !curtain) return;      /* back/forward cache: never show a stuck curtain */
    leaving = false;
    curtain.style.visibility = 'hidden';
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var url = new URL(a.getAttribute('href'), location.href);
    if (url.protocol !== location.protocol || url.host !== location.host) return;
    if (a.dataset.lang) local.set('jg.lang', a.dataset.lang);
    if (url.pathname === location.pathname && url.search === location.search) {
      e.preventDefault();
      var target = url.hash ? document.getElementById(url.hash.slice(1)) : null;
      App.scrollTo(target ? target.getBoundingClientRect().top + window.scrollY : 0);
      return;
    }
    e.preventDefault();
    leave(url.href);
  });

  /* ---- motion --------------------------------------------------------------------------- */
  function splitText(node, by) {
    if (node.dataset.splitDone) return Array.prototype.slice.call(node.querySelectorAll('.split-word'));
    var text = node.textContent.replace(/\s+/g, ' ').trim();
    node.textContent = '';
    node.appendChild(el('span', { class: 'sr-only', text: text }));
    var holder = el('span', { 'aria-hidden': 'true' });
    var out = [];
    text.split(' ').forEach(function (word, i, all) {
      if (by === 'chars') {
        var w = el('span', { style: 'display:inline-block;white-space:nowrap' });
        Array.from(word).forEach(function (ch) {
          var inner = el('span', { class: 'split-word', text: ch });
          w.appendChild(el('span', { class: 'split-mask' }, [inner]));
          out.push(inner);
        });
        holder.appendChild(w);
      } else {
        var innerW = el('span', { class: 'split-word', text: word });
        holder.appendChild(el('span', { class: 'split-mask' }, [innerW]));
        out.push(innerW);
      }
      if (i < all.length - 1) holder.appendChild(document.createTextNode(' '));
    });
    node.appendChild(holder);
    node.dataset.splitDone = '1';
    return out;
  }

  function initMotion() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !window.gsap || !window.ScrollTrigger) {
      App.noMotion = true;
      root.classList.add('no-motion');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    if (window.Lenis) {
      var lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
      App.lenis = lenis;
    }

    /* masked word reveals */
    document.querySelectorAll('[data-split]').forEach(function (node) {
      var words = splitText(node, node.getAttribute('data-split') || 'words');
      gsap.set(words, { yPercent: 130 });
      if (node.hasAttribute('data-intro')) return;          /* the page's intro plays these */
      ScrollTrigger.create({ trigger: node, start: 'top 90%', once: true, onEnter: function () {
        gsap.to(words, { yPercent: 0, duration: 1.15, ease: 'power4.out', stagger: node.getAttribute('data-split') === 'chars' ? 0.03 : 0.05 });
      } });
    });

    /* fade-up reveals; data-reveal="0.2" adds a delay in seconds */
    document.querySelectorAll('[data-reveal]').forEach(function (node) {
      gsap.set(node, { autoAlpha: 0, y: 28 });
      if (node.hasAttribute('data-intro')) return;
      ScrollTrigger.create({ trigger: node, start: 'top 92%', once: true, onEnter: function () {
        gsap.to(node, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: Number(node.getAttribute('data-reveal')) || 0 });
      } });
    });

    /* hairlines that draw themselves */
    document.querySelectorAll('.rule[data-draw]').forEach(function (node) {
      gsap.set(node, { scaleX: 0 });
      ScrollTrigger.create({ trigger: node, start: 'top 94%', once: true, onEnter: function () {
        gsap.to(node, { scaleX: 1, duration: 1.5, ease: 'power3.inOut' });
      } });
    });

    var refresh = function () { ScrollTrigger.refresh(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
  }

  function scrollTo(y, opts) {
    opts = opts || {};
    if (App.lenis) App.lenis.scrollTo(y, { immediate: !!opts.immediate, duration: opts.duration, easing: opts.easing, force: true });
    else window.scrollTo({ top: y, behavior: (opts.immediate || App.noMotion) ? 'auto' : 'smooth' });
  }

  /* ---- public ----------------------------------------------------------------------------- */
  var App = window.App = {
    lang: lang, locale: LOCALES[lang], draft: !!S.draft, noMotion: false, lenis: null,
    t: t, ui: ui, fill: fill, el: el, link: link, splitText: splitText,
    parseYM: parseYM, monthLabel: monthLabel, dateLabel: dateLabel,
    scrollTo: scrollTo,
    onIntro: function (fn) { introFns.push(fn); },
    /* call once, after the page has rendered its content */
    start: function () {
      applyText();
      initMotion();
      liftCurtain();
    }
  };

  root.classList.toggle('is-draft', !!S.draft);
  renderChrome();
  initTweaks();
})();
