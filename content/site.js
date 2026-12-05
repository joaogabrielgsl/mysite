/* ==========================================================================
   SITE SETTINGS + INTERFACE TEXT
   Every text on the site is written as { es: '…', pt: '…', en: '…' }.
   Edit the words, keep the keys.
   ========================================================================== */
window.SITE = {

  /* DRAFT MODE
     true  → shows photo placeholders, draft notes on "My story", sample
             articles and the Tweaks panel (press T).
     false → hides all of that. Set to false before you publish.            */
  draft: false,

  langs: ['es', 'pt', 'en'],
  defaultLang: 'es',

  person: {
    name: 'João Gabriel',
    first: 'João',
    last: 'Gabriel',
    linkedin: 'https://www.linkedin.com/in/joaogabrielgsl',
    linkedinLabel: 'linkedin.com/in/joaogabrielgsl',
    /* Put your photo in assets/img/ and write its path here,
       e.g. 'assets/img/portrait.jpg' (3:4 portrait, ~1200×1600px). */
    portrait: 'assets/img/portrait.png',
    city: { es: 'Madrid, España', pt: 'Madri, Espanha', en: 'Madrid, Spain' }
  },

  ui: {
    /* ---- shared ---- */
    skip:          { es: 'Saltar al contenido', pt: 'Pular para o conteúdo', en: 'Skip to content' },
    nav_label:     { es: 'Principal', pt: 'Principal', en: 'Main' },
    nav_home:      { es: 'Perfil', pt: 'Perfil', en: 'Profile' },
    nav_story:     { es: 'Mi historia', pt: 'Minha história', en: 'My story' },
    nav_articles:  { es: 'Artículos', pt: 'Artigos', en: 'Articles' },
    lang_label:    { es: 'Idioma', pt: 'Idioma', en: 'Language' },
    menu:          { es: 'Menú', pt: 'Menu', en: 'Menu' },
    close:         { es: 'Cerrar', pt: 'Fechar', en: 'Close' },
    footer_rights: { es: 'Todos los derechos reservados.', pt: 'Todos os direitos reservados.', en: 'All rights reserved.' },
    back_top:      { es: 'Volver arriba', pt: 'Voltar ao topo', en: 'Back to top' },
    draft_badge:   { es: 'Borrador', pt: 'Rascunho', en: 'Draft' },
    photo_pending: { es: 'Foto pendiente', pt: 'Foto pendente', en: 'Photo pending' },
    noscript:      { es: 'Este sitio necesita JavaScript para mostrar su contenido.', pt: 'Este site precisa de JavaScript para mostrar o conteúdo.', en: 'This site needs JavaScript to show its content.' },

    /* ---- home ---- */
    home_title:    { es: 'João Gabriel — Datos, automatización y Business Intelligence', pt: 'João Gabriel — Dados, automação e Business Intelligence', en: 'João Gabriel — Data, automation and business intelligence' },
    hero_eyebrow:  { es: 'Estudiante de Ingeniería Informática e IA', pt: 'Estudante de Engenharia Informática e IA', en: 'Computer Engineering & AI student' },
    hero_tagline:  { es: 'Datos, automatización y Business Intelligence.', pt: 'Dados, automação e Business Intelligence.', en: 'Data, automation and business intelligence.' },
    hero_langs:    { es: 'Español · Português · English', pt: 'Português · Español · English', en: 'English · Español · Português' },
    hero_base:     { es: 'Ubicación', pt: 'Localização', en: 'Based in' },
    hero_scroll:   { es: 'Desliza', pt: 'Role', en: 'Scroll' },
    portrait_alt:  { es: 'Retrato de João Gabriel', pt: 'Retrato de João Gabriel', en: 'Portrait of João Gabriel' },
    portrait_slot: { es: 'Retrato', pt: 'Retrato', en: 'Portrait' },

    sec_profile:    { es: 'Perfil', pt: 'Perfil', en: 'Profile' },
    sec_experience: { es: 'Experiencia', pt: 'Experiência', en: 'Experience' },
    sec_projects:   { es: 'Proyectos', pt: 'Projetos', en: 'Projects' },
    sec_education:  { es: 'Formación', pt: 'Formação', en: 'Education' },
    sec_skills:     { es: 'Competencias', pt: 'Competências', en: 'Skills' },
    sec_writing:    { es: 'Artículos', pt: 'Artigos', en: 'Articles' },
    sec_contact:    { es: 'Contacto', pt: 'Contato', en: 'Contact' },

    profile_tools:  { es: 'Herramientas', pt: 'Ferramentas', en: 'Tools' },
    profile_seeking:{ es: 'Busco', pt: 'Busco', en: 'Looking for' },
    profile_avail:  { es: 'Disponibilidad', pt: 'Disponibilidade', en: 'Availability' },
    projects_more:  { es: 'Detalles ampliados en LinkedIn', pt: 'Mais detalhes no LinkedIn', en: 'More detail on LinkedIn' },
    skills_soft:    { es: 'Forma de trabajar', pt: 'Forma de trabalhar', en: 'How I work' },
    skills_langs:   { es: 'Idiomas', pt: 'Idiomas', en: 'Languages' },

    story_cta_label:{ es: 'Mi historia', pt: 'Minha história', en: 'My story' },
    story_cta_line: { es: 'De Goiás a Madrid.', pt: 'De Goiás a Madri.', en: 'From Goiás to Madrid.' },
    story_cta_go:   { es: 'Ver la línea de tiempo', pt: 'Ver a linha do tempo', en: 'Open the timeline' },

    writing_all:    { es: 'Todos los artículos', pt: 'Todos os artigos', en: 'All articles' },
    contact_big:    { es: 'Hablemos.', pt: 'Vamos conversar.', en: 'Let’s talk.' },
    contact_line:   { es: 'La forma más rápida de escribirme es LinkedIn.', pt: 'O jeito mais rápido de falar comigo é o LinkedIn.', en: 'The quickest way to reach me is LinkedIn.' },
    contact_cta:    { es: 'Abrir LinkedIn', pt: 'Abrir o LinkedIn', en: 'Open LinkedIn' },

    /* ---- story ---- */
    story_title:    { es: 'Mi historia — João Gabriel', pt: 'Minha história — João Gabriel', en: 'My story — João Gabriel' },
    story_h1_a:     { es: 'Mi', pt: 'Minha', en: 'My' },
    story_h1_b:     { es: 'historia', pt: 'história', en: 'story' },
    story_intro:    { es: 'De Goiás a Madrid, en {n} escenas.', pt: 'De Goiás a Madri, em {n} cenas.', en: 'From Goiás to Madrid, in {n} scenes.' },
    story_hint:     { es: 'Desliza, arrastra la línea de tiempo o usa las flechas ← →.', pt: 'Role, arraste a linha do tempo ou use as setas ← →.', en: 'Scroll, drag the timeline, or use the ← → keys.' },
    story_draft:    { es: 'Borrador creado a partir del CV. Las notas marcadas indican dónde falta tu voz; desaparecen al poner draft: false en content/site.js.', pt: 'Rascunho criado a partir do CV. As notas marcadas indicam onde falta a sua voz; elas somem ao colocar draft: false em content/site.js.', en: 'Draft built from the CV. The marked notes show where your own voice is needed; they disappear when you set draft: false in content/site.js.' },
    scene:          { es: 'Escena', pt: 'Cena', en: 'Scene' },
    play:           { es: 'Reproducir', pt: 'Reproduzir', en: 'Play' },
    pause:          { es: 'Pausar', pt: 'Pausar', en: 'Pause' },
    prev:           { es: 'Escena anterior', pt: 'Cena anterior', en: 'Previous scene' },
    next:           { es: 'Escena siguiente', pt: 'Próxima cena', en: 'Next scene' },
    timeline:       { es: 'Línea de tiempo', pt: 'Linha do tempo', en: 'Timeline' },
    playhead:       { es: 'Posición en la línea de tiempo', pt: 'Posição na linha do tempo', en: 'Position on the timeline' },
    today:          { es: 'Hoy', pt: 'Hoje', en: 'Today' },
    note_label:     { es: 'Nota de borrador', pt: 'Nota de rascunho', en: 'Draft note' },
    story_end_cv:   { es: 'Ver el perfil completo', pt: 'Ver o perfil completo', en: 'See the full profile' },

    /* ---- articles ---- */
    articles_title: { es: 'Artículos — João Gabriel', pt: 'Artigos — João Gabriel', en: 'Articles — João Gabriel' },
    articles_h1:    { es: 'Artículos', pt: 'Artigos', en: 'Articles' },
    articles_intro: { es: 'Proyectos, notas y cosas que voy aprendiendo.', pt: 'Projetos, notas e coisas que vou aprendendo.', en: 'Projects, notes and things I am learning.' },
    articles_empty: { es: 'Todavía no hay artículos publicados.', pt: 'Ainda não há artigos publicados.', en: 'No articles published yet.' },
    articles_back:  { es: 'Artículos', pt: 'Artigos', en: 'Articles' },
    read:           { es: 'Leer', pt: 'Ler', en: 'Read' },
    min_read:       { es: '{n} min de lectura', pt: '{n} min de leitura', en: '{n} min read' },
    sample:         { es: 'Ejemplo', pt: 'Exemplo', en: 'Sample' },
    available_in:   { es: 'Disponible en', pt: 'Disponível em', en: 'Available in' },
    fallback_note:  { es: 'Este artículo aún no está traducido al español. Se muestra en {lang}.', pt: 'Este artigo ainda não foi traduzido para o português. Ele aparece em {lang}.', en: 'This article has not been translated into English yet. Showing it in {lang}.' },
    lang_name_es:   { es: 'español', pt: 'espanhol', en: 'Spanish' },
    lang_name_pt:   { es: 'portugués', pt: 'português', en: 'Portuguese' },
    lang_name_en:   { es: 'inglés', pt: 'inglês', en: 'English' },
    not_found:      { es: 'No encuentro ese artículo.', pt: 'Não encontrei esse artigo.', en: 'That article could not be found.' },
    load_error:     { es: 'No se pudo cargar el texto del artículo.', pt: 'Não foi possível carregar o texto do artigo.', en: 'The article text could not be loaded.' },
    file_hint:      { es: 'Estás abriendo el sitio como archivo local. Para leer artículos en tu ordenador, haz doble clic en preview.bat (o ejecuta "python -m http.server" en esta carpeta) y abre http://localhost:8080.', pt: 'Você está abrindo o site como arquivo local. Para ler artigos no seu computador, dê dois cliques em preview.bat (ou rode "python -m http.server" nesta pasta) e abra http://localhost:8080.', en: 'You are opening the site as a local file. To read articles on your computer, double-click preview.bat (or run "python -m http.server" in this folder) and open http://localhost:8080.' },
    older:          { es: 'Anterior', pt: 'Anterior', en: 'Previous' },
    newer:          { es: 'Siguiente', pt: 'Próximo', en: 'Next' }
  }
};
