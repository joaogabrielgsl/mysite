/* home.js — renders the CV page from content/cv.js, then adds its motion */
(function () {
  'use strict';
  var S = window.SITE, App = window.App, cv = S.cv, P = S.person;
  var el = App.el, t = App.t, ui = App.ui;
  var $ = function (id) { return document.getElementById(id); };
  var rule = function () { return el('span', { class: 'rule', 'data-draw': true }); };

  document.title = ui('home_title');

  /* ---- hero ---------------------------------------------------------------- */
  $('hero-city').textContent = t(P.city);
  var portrait = $('portrait');
  if (P.portrait) {
    portrait.appendChild(el('img', { src: P.portrait, alt: ui('portrait_alt'), width: 900, height: 1200, decoding: 'async' }));
  } else if (App.draft) {
    portrait.classList.add('slot');
    portrait.appendChild(el('span', { class: 'label label--accent', text: ui('photo_pending') }));
    portrait.appendChild(el('span', { class: 'slot__title', text: ui('portrait_slot') + ' · 3 : 4' }));
    portrait.appendChild(el('span', { class: 'slot__path', text: 'assets/img/portrait.jpg' }));
  } else {
    portrait.remove();
    portrait = null;
  }

  /* ---- profile --------------------------------------------------------------- */
  $('statement').textContent = t(cv.statement);
  [['profile_tools', cv.tools], ['profile_seeking', t(cv.seeking)], ['profile_avail', t(cv.availability)]].forEach(function (f, i) {
    $('facts').appendChild(el('div', { 'data-reveal': String(i * 0.08) }, [
      el('dt', { class: 'label', text: ui(f[0]) }), el('dd', { text: f[1] })
    ]));
  });

  /* ---- experience ------------------------------------------------------------- */
  cv.experience.forEach(function (job) {
    var grid = el('div', { class: 'job__grid' }, [
      el('div', { class: 'job__when' }, [
        el('p', { class: 'label', text: App.monthLabel(job.from) + ' — ' + App.monthLabel(job.to) }),
        el('p', { class: 'job__place', text: t(job.place) })
      ]),
      el('div', { class: 'job__main' }, [
        el('h3', { class: 'job__org', 'data-split': 'words', text: job.org }),
        el('p', { class: 'job__role', 'data-reveal': '0.15', text: t(job.role) }),
        el('ol', { class: 'job__points' }, job.points.map(function (p) {
          return el('li', { 'data-reveal': true }, [el('p', { text: t(p) })]);
        }))
      ])
    ]);
    if (job.figure) {
      grid.appendChild(el('aside', { class: 'job__figure', 'data-reveal': true }, [
        el('p', { class: 'figure__num', 'data-count': String(job.figure.value), 'data-suffix': job.figure.suffix || '',
                  text: new Intl.NumberFormat(App.locale).format(job.figure.value) + (job.figure.suffix || '') }),
        el('span', { class: 'label', text: t(job.figure.caption) })
      ]));
    }
    $('jobs').appendChild(el('article', { class: 'job' + (job.figure ? '' : ' job--wide') }, [rule(), grid]));
  });

  /* ---- projects ----------------------------------------------------------------- */
  cv.projects.forEach(function (p) {
    $('projects').appendChild(el('article', { class: 'project' }, [
      rule(),
      el('p', { class: 'label project__kind', 'data-reveal': true, text: t(p.kind) }),
      el('h3', { class: 'project__title', 'data-reveal': '0.06', text: t(p.title) }),
      el('p', { class: 'project__text', 'data-reveal': '0.12', text: t(p.text) })
    ]));
  });
  $('projects-more').href = P.linkedin;

  /* ---- education ------------------------------------------------------------------ */
  cv.education.forEach(function (e) {
    $('education').appendChild(el('article', { class: 'edu' }, [
      rule(),
      el('p', { class: 'label edu__years', 'data-reveal': true, text: e.years }),
      el('h3', { class: 'edu__title', 'data-reveal': '0.06', text: t(e.title) }),
      el('p', { class: 'edu__school', 'data-reveal': '0.12' }, [e.school, el('span', { text: t(e.place) })])
    ]));
  });

  /* ---- skills, set like end credits -------------------------------------------------- */
  function credit(role, names) {
    return el('div', { class: 'credit', 'data-reveal': true }, [
      el('p', { class: 'label credit__role', text: role }),
      el('ul', { class: 'credit__names' }, names)
    ]);
  }
  var credits = $('credits');
  cv.skills.forEach(function (g) {
    credits.appendChild(credit(t(g.group), g.items.map(function (i) { return el('li', { text: t(i) }); })));
  });
  credits.appendChild(el('div', { class: 'credits__gap' }));
  credits.appendChild(credit(ui('skills_soft'), cv.soft.map(function (s) { return el('li', { text: t(s) }); })));
  credits.appendChild(credit(ui('skills_langs'), cv.languages.map(function (l) {
    return el('li', null, [l.name, el('span', { text: t(l.level) })]);
  })));

  /* ---- story call-out + writing + contact ----------------------------------------------- */
  $('story-link').href = App.link('story.html');
  var posts = App.posts.visible().slice(0, 3);
  if (posts.length) {
    posts.forEach(function (a) { $('writing-list').appendChild(App.posts.row(a)); });
    $('writing-all').href = App.link('articles.html');
  } else {
    $('articulos').remove();
  }
  $('contact-cta').href = P.linkedin;
  $('contact-handle').textContent = P.linkedinLabel;

  /* number the sections that are actually on the page */
  document.querySelectorAll('.sec-num').forEach(function (n, i) { n.textContent = String(i + 1).padStart(2, '0'); });

  /* ---- motion ----------------------------------------------------------------------------- */
  App.onIntro(function () {
    if (App.noMotion) return;
    var name = document.querySelectorAll('.hero__name .split-word');
    var tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.to('.hero__bar', { scaleY: 0, duration: 1.35, ease: 'power3.inOut' }, 0)
      .to(name, { yPercent: 0, duration: 1.6, stagger: 0.16 }, 0.3)
      .to('.hero [data-intro][data-reveal]', { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'power3.out' }, 0.95);
    if (portrait) {
      tl.fromTo(portrait, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power3.inOut', clearProps: 'clipPath' }, 0.4);
      var img = portrait.querySelector('img');
      if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 2.2, ease: 'power3.out' }, 0.4);
    }
  });

  App.start();
  if (App.noMotion) return;

  /* hero drifts apart as you leave it */
  gsap.to('.hero__name', { yPercent: -16, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  if (portrait) gsap.to(portrait, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* a soft key light that follows the pointer (fine pointers only) */
  var hero = document.querySelector('.hero'), light = document.querySelector('.hero__light');
  if (window.matchMedia('(pointer: fine)').matches) {
    var pos = { x: 68, y: 34 };
    var setX = gsap.quickTo(pos, 'x', { duration: 1.4, ease: 'power3.out', onUpdate: paint });
    var setY = gsap.quickTo(pos, 'y', { duration: 1.4, ease: 'power3.out', onUpdate: paint });
    function paint() { light.style.setProperty('--mx', pos.x.toFixed(2) + '%'); light.style.setProperty('--my', pos.y.toFixed(2) + '%'); }
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      setX(((e.clientX - r.left) / r.width) * 100); setY(((e.clientY - r.top) / r.height) * 100);
    });
  }

  /* profile statement: words light up as you read down the page */
  var statement = $('statement');
  var text = statement.textContent;
  statement.textContent = '';
  statement.appendChild(el('span', { class: 'sr-only', text: text }));
  var holder = el('span', { 'aria-hidden': 'true' });
  var words = text.split(' ').map(function (w, i, all) {
    var s = el('span', { class: 'w', text: w });
    holder.appendChild(s);
    if (i < all.length - 1) holder.appendChild(document.createTextNode(' '));
    return s;
  });
  statement.appendChild(holder);
  gsap.fromTo(words, { opacity: 0.16 }, { opacity: 1, ease: 'none', stagger: 0.1,
    scrollTrigger: { trigger: statement, start: 'top 82%', end: 'bottom 52%', scrub: 0.6 } });

  /* the one big number counts up once */
  document.querySelectorAll('[data-count]').forEach(function (node) {
    var end = Number(node.getAttribute('data-count')), suffix = node.getAttribute('data-suffix') || '';
    var fmt = new Intl.NumberFormat(App.locale), state = { v: 0 };
    node.textContent = fmt.format(0) + suffix;
    ScrollTrigger.create({ trigger: node, start: 'top 88%', once: true, onEnter: function () {
      gsap.to(state, { v: end, duration: 2, ease: 'power2.out', onUpdate: function () { node.textContent = fmt.format(Math.round(state.v)) + suffix; } });
    } });
  });
})();
