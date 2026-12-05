/* posts.js — article list helpers shared by the home page, the index and the reader */
(function () {
  'use strict';
  var S = window.SITE, App = window.App, el = App.el, t = App.t, ui = App.ui;

  function visible() {
    return (S.articles || [])
      .filter(function (a) { return App.draft || !a.draft; })
      .slice()
      .sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  }

  function row(a) {
    var meta = [];
    (a.tags || []).forEach(function (tag) { meta.push(el('span', { class: 'label', text: t(tag) })); });
    meta.push(el('span', { class: 'label', text: (a.langs || []).map(function (c) { return c.toUpperCase(); }).join(' · ') }));
    if (a.sample) meta.push(el('span', { class: 'badge', text: ui('sample') }));
    else if (a.draft) meta.push(el('span', { class: 'badge', text: ui('draft_badge') }));

    return el('a', { class: 'post-row', href: App.link('article.html', { slug: a.slug }) + '#' + a.slug }, [
      el('span', { class: 'post-row__date label', text: App.dateLabel(a.date) }),
      el('span', { class: 'post-row__main' }, [
        el('span', { class: 'post-row__title', text: t(a.title) }),
        el('span', { class: 'post-row__summary', text: t(a.summary) })
      ]),
      el('span', { class: 'post-row__meta' }, meta),
      el('span', { class: 'post-row__arrow', 'aria-hidden': 'true', text: '→' })
    ]);
  }

  App.posts = { visible: visible, row: row };
})();
