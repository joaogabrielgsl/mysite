/* articles.js — the article index (articles.html) and the reader (article.html) */
(function () {
  'use strict';
  var S = window.SITE, App = window.App;
  var el = App.el, t = App.t, ui = App.ui;
  var page = document.body.getAttribute('data-page');
  var posts = App.posts.visible();

  function headIntro() {
    App.onIntro(function () {
      if (App.noMotion) return;
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .to('[data-intro][data-split] .split-word', { yPercent: 0, duration: 1.5, stagger: 0.06 }, 0.1)
        .to('[data-intro][data-reveal]', { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'power3.out' }, 0.6);
    });
  }

  /* ======================================================================== index */
  if (page === 'articles') {
    document.title = ui('articles_title');
    var list = document.getElementById('post-list');
    if (posts.length) posts.forEach(function (a) { var r = App.posts.row(a); r.setAttribute('data-reveal', ''); list.appendChild(r); });
    else list.appendChild(el('p', { class: 'post-empty', text: ui('articles_empty') }));
    headIntro();
    App.start();
    return;
  }

  /* ======================================================================= reader */
  var slug = new URLSearchParams(location.search).get('slug') || decodeURIComponent(location.hash.slice(1));   /* ?slug=… or #slug */
  var index = -1;
  posts.forEach(function (a, i) { if (a.slug === slug) index = i; });
  var article = posts[index];

  var titleEl = document.getElementById('article-title');
  var metaEl = document.getElementById('article-meta');
  var bodyEl = document.getElementById('article-body');
  document.getElementById('article-back').href = App.link('articles.html');

  function state(message, hint) {
    bodyEl.innerHTML = '';
    bodyEl.appendChild(el('p', { class: 'article-state', text: message }));
    if (hint) bodyEl.appendChild(el('p', { class: 'article-note', text: hint }));
  }

  if (!article) {
    document.title = ui('articles_title');
    titleEl.textContent = ui('not_found');
    metaEl.remove();
    bodyEl.innerHTML = '';
    headIntro();
    App.start();
    return;
  }

  /* which language file to read: the reader's language if it exists, else a fallback */
  var langs = article.langs && article.langs.length ? article.langs : [S.defaultLang];
  var order = [App.lang, S.defaultLang, 'en'].concat(langs);
  var fileLang = order.filter(function (c) { return langs.indexOf(c) > -1; })[0];

  document.title = t(article.title) + ' — ' + S.person.name;
  titleEl.textContent = t(article.title);
  titleEl.setAttribute('lang', document.documentElement.lang);

  var timeEl = el('time', { class: 'label', datetime: article.date, text: App.dateLabel(article.date) });
  var readEl = el('span', { class: 'label' });
  metaEl.appendChild(timeEl);
  metaEl.appendChild(readEl);
  (article.tags || []).forEach(function (tag) { metaEl.appendChild(el('span', { class: 'label', text: t(tag) })); });
  metaEl.appendChild(el('span', { class: 'label', text: ui('available_in') + ' ' + langs.map(function (c) { return c.toUpperCase(); }).join(' · ') }));
  if (article.sample) metaEl.appendChild(el('span', { class: 'badge', text: ui('sample') }));
  else if (article.draft) metaEl.appendChild(el('span', { class: 'badge', text: ui('draft_badge') }));

  if (fileLang !== App.lang) {
    metaEl.insertAdjacentElement('afterend', el('p', { class: 'article-note', text: App.fill(ui('fallback_note'), { lang: ui('lang_name_' + fileLang) }) }));
  }

  /* previous / next */
  var nextBox = document.getElementById('article-next');
  var older = posts[index + 1], newer = posts[index - 1];
  if (older || newer) {
    [[older, 'older'], [newer, 'newer']].forEach(function (pair) {
      if (!pair[0]) { nextBox.appendChild(el('span')); return; }
      nextBox.appendChild(el('a', { href: App.link('article.html', { slug: pair[0].slug }) + '#' + pair[0].slug }, [
        el('span', { class: 'label', text: ui(pair[1]) }), el('strong', { text: t(pair[0].title) })
      ]));
    });
  } else { nextBox.remove(); }

  /* reading progress */
  var bar = document.getElementById('progress');
  function progress() {
    var r = bodyEl.getBoundingClientRect();
    var total = r.height - window.innerHeight * 0.6;
    var p = total > 0 ? Math.max(0, Math.min(1, (-r.top + window.innerHeight * 0.4) / total)) : (r.top < 0 ? 1 : 0);
    bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
  }
  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);

  var base = 'content/articles/' + encodeURIComponent(article.slug) + '/';

  function render(markdown) {
    var prose = el('div', { class: 'prose', lang: { es: 'es', pt: 'pt-BR', en: 'en' }[fileLang] });
    prose.innerHTML = window.marked.parse(markdown.replace(/^﻿/, ''));

    var h1 = prose.querySelector('h1');                       /* the title already sits in the header */
    if (h1 && h1 === prose.firstElementChild) h1.remove();

    prose.querySelectorAll('img[src], a[href]').forEach(function (node) {
      var attr = node.tagName === 'IMG' ? 'src' : 'href';
      var value = node.getAttribute(attr);
      var external = /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(value);
      if (!external && value.charAt(0) !== '#' && value.charAt(0) !== '/') node.setAttribute(attr, base + value);   /* paths are relative to the article folder */
      if (node.tagName === 'IMG') { node.loading = 'lazy'; node.decoding = 'async'; }
      else if (external && /^https?:/i.test(value)) { node.target = '_blank'; node.rel = 'noopener'; }
    });
    prose.querySelectorAll('table').forEach(function (table) {
      var wrap = el('div', { class: 'table-wrap' });
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });

    var words = prose.textContent.trim().split(/\s+/).length;
    readEl.textContent = App.fill(ui('min_read'), { n: Math.max(1, Math.round(words / 220)) });

    bodyEl.innerHTML = '';
    bodyEl.appendChild(prose);
    progress();
    if (!App.noMotion) {
      gsap.from(prose.children, { autoAlpha: 0, y: 22, duration: 1, ease: 'power3.out', stagger: 0.05, delay: 0.15, clearProps: 'all' });
      ScrollTrigger.refresh();
    }
  }

  headIntro();
  App.start();

  fetch(base + fileLang + '.md', { cache: 'no-cache' })
    .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.text(); })
    .then(render)
    .catch(function () {
      readEl.remove();
      state(ui('load_error'), location.protocol === 'file:' ? ui('file_hint') : null);
    });
})();
