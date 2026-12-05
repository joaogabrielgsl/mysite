/* ==========================================================================
   ARTICLE INDEX
   To publish an article:
     1. Create a folder   content/articles/<slug>/
     2. Write the text in content/articles/<slug>/es.md  (and/or pt.md, en.md)
     3. Add one entry below. Newest first is not required: they are sorted by date.

   langs   which language files exist. Missing languages fall back automatically.
   draft   true → only visible while draft: true in content/site.js
   ========================================================================== */
window.SITE.articles = [
  {
    slug: 'como-publicar',
    date: '2026-11-11',
    langs: ['es', 'pt', 'en'],
    draft: true,
    sample: true,
    tags: [{ es: 'Guía', pt: 'Guia', en: 'Guide' }],
    title: {
      es: 'Cómo publicar un artículo en este sitio',
      pt: 'Como publicar um artigo neste site',
      en: 'How to publish an article on this site'
    },
    summary: {
      es: 'Un archivo Markdown, una entrada en el índice y listo. Este artículo de ejemplo muestra el formato disponible.',
      pt: 'Um arquivo Markdown, uma entrada no índice e pronto. Este artigo de exemplo mostra o formato disponível.',
      en: 'One Markdown file, one entry in the index, done. This sample article shows the formatting available.'
    }
  }
];
