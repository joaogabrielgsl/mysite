/* ==========================================================================
   MY STORY — the timeline
   Each chapter is one scene. Order = order on the page.

   at     'YYYY-MM' → where the playhead sits for this scene ('today' = now)
   label  the dates shown next to the scene
   clip   optional bar on the timeline: { track: 'edu' | 'work' | 'work2', from, to, label }
   image  optional photo, e.g. 'assets/img/story/goias.jpg' (leave '' for none)
   note   draft note: only visible while draft: true in content/site.js

   The CV gives years, not months, for studies. Clips use the school-year
   convention (Sept → June); the labels show exactly what the CV says.
   ========================================================================== */
window.SITE.story = {

  range: { from: 2017, to: 2029 },   /* years shown on the ruler */

  tracks: [
    { id: 'edu',   label: { es: 'Formación', pt: 'Formação', en: 'Education' } },
    { id: 'work',  label: { es: 'Trabajo', pt: 'Trabalho', en: 'Work' } },
    { id: 'work2', label: { es: '', pt: '', en: '' } }
  ],

  chapters: [
    {
      id: 'goias',
      at: '2017-01',
      label: '2017 — 2021',
      place: { es: 'Goiás, Brasil', pt: 'Goiás, Brasil', en: 'Goiás, Brazil' },
      kicker: { es: 'CAE · Cambridge Certificate', pt: 'CAE · Cambridge Certificate', en: 'CAE · Cambridge Certificate' },
      title: { es: 'Cuatro años de inglés', pt: 'Quatro anos de inglês', en: 'Four years of English' },
      text: {
        es: 'En 2017 empecé a estudiar inglés en CNA, en Goiás. Cuatro años después cerré esa etapa con el CAE de Cambridge, el certificado de nivel C1 que sigue hoy en mi CV.',
        pt: 'Em 2017 comecei a estudar inglês no CNA, em Goiás. Quatro anos depois fechei essa etapa com o CAE de Cambridge, o certificado de nível C1 que continua até hoje no meu currículo.',
        en: 'In 2017 I started studying English at CNA, in Goiás. Four years later I closed that stage with the Cambridge CAE, the C1-level certificate that is still on my CV today.'
      },
      clip: { track: 'edu', from: '2017-01', to: '2021-12', label: 'CAE' },
      image: '',
      note: {
        es: 'Falta tu voz: ¿cómo era tu vida en Goiás? ¿Por qué el inglés y qué te enganchó de aprenderlo? Una foto de esa época encajaría aquí.',
        pt: 'Falta a sua voz: como era a sua vida em Goiás? Por que o inglês, e o que te prendeu no aprendizado? Uma foto dessa época caberia aqui.',
        en: 'Your voice is missing: what was life in Goiás like? Why English, and what hooked you about learning it? A photo from that time would fit here.'
      }
    },
    {
      id: 'crossing',
      at: '2022-01',
      label: '2021 — 2022',
      place: { es: 'Brasil → España', pt: 'Brasil → Espanha', en: 'Brazil → Spain' },
      kicker: { es: '', pt: '', en: '' },
      title: { es: 'El cruce', pt: 'A travessia', en: 'The crossing' },
      text: {
        es: 'Entre el final del CAE en Brasil y el comienzo del Bachillerato Internacional en Ávila hay un océano de por medio. Esta escena todavía está por escribir.',
        pt: 'Entre o fim do CAE no Brasil e o começo do Bacharelado Internacional em Ávila existe um oceano no meio. Esta cena ainda está por escrever.',
        en: 'Between the end of the CAE in Brazil and the start of the International Baccalaureate in Ávila there is an ocean. This scene is still to be written.'
      },
      image: '',
      note: {
        es: 'Esta escena es toda tuya y el CV no la cuenta: ¿cuándo te mudaste, con quién, por qué España y por qué Ávila? ¿Qué fue lo más difícil del cambio? Si prefieres no contarla, borra este bloque.',
        pt: 'Esta cena é toda sua e o currículo não a conta: quando você se mudou, com quem, por que a Espanha e por que Ávila? O que foi o mais difícil da mudança? Se preferir não contar, apague este bloco.',
        en: 'This scene is all yours and the CV does not tell it: when did you move, with whom, why Spain and why Ávila? What was hardest about the change? If you would rather not tell it, delete this block.'
      }
    },
    {
      id: 'avila',
      at: '2022-09',
      label: '2022 — 2024',
      place: { es: 'Ávila, España', pt: 'Ávila, Espanha', en: 'Ávila, Spain' },
      kicker: { es: 'IES Jorge Santayana', pt: 'IES Jorge Santayana', en: 'IES Jorge Santayana' },
      title: { es: 'Los años del IB', pt: 'Os anos do IB', en: 'The IB years' },
      text: {
        es: 'Cursé el IB Diploma Programme en el IES Jorge Santayana, en Ávila: dos años de programa internacional antes de dar el paso a la universidad.',
        pt: 'Cursei o IB Diploma Programme no IES Jorge Santayana, em Ávila: dois anos de programa internacional antes de dar o passo para a universidade.',
        en: 'I took the IB Diploma Programme at IES Jorge Santayana, in Ávila: two years of an international programme before the step up to university.'
      },
      clip: { track: 'edu', from: '2022-09', to: '2024-06', label: 'IB' },
      image: '',
      note: {
        es: '¿Qué asignaturas elegiste y cuál te marcó? ¿Fue aquí donde hiciste la exploración matemática sobre el suavizado gaussiano de imágenes en Python? Si es así, cuéntalo y enlaza el artículo.',
        pt: 'Quais matérias você escolheu e qual te marcou? Foi aqui que você fez a exploração matemática sobre a suavização gaussiana de imagens em Python? Se sim, conte e coloque o link do artigo.',
        en: 'Which subjects did you choose, and which one left a mark? Is this where you did the mathematical exploration on Gaussian image smoothing in Python? If so, tell it and link the article.'
      }
    },
    {
      id: 'madrid',
      at: '2024-09',
      label: '2024 — 2028',
      place: { es: 'Madrid, España', pt: 'Madri, Espanha', en: 'Madrid, Spain' },
      kicker: { es: 'UCS University', pt: 'UCS University', en: 'UCS University' },
      title: { es: 'Madrid y la ingeniería', pt: 'Madri e a engenharia', en: 'Madrid, and engineering' },
      text: {
        es: 'En 2024 empecé en Madrid el Grado en Ingeniería Informática e IA, en UCS University. Es la etapa en la que sigo: tercer año, con la graduación prevista para 2028.',
        pt: 'Em 2024 comecei em Madri a graduação em Engenharia Informática e IA, na UCS University. É a etapa em que continuo: terceiro ano, com a formatura prevista para 2028.',
        en: 'In 2024 I started the degree in Computer Engineering & AI at UCS University, in Madrid. It is the stage I am still in: third year, with graduation planned for 2028.'
      },
      clip: { track: 'edu', from: '2024-09', to: '2028-06', label: { es: 'Grado', pt: 'Graduação', en: 'Degree' } },
      image: '',
      note: {
        es: '¿Por qué informática e IA? ¿Dónde encaja tu caso de estudio sobre la distribución de gimnasios: fue un trabajo de la carrera?',
        pt: 'Por que informática e IA? Onde entra o seu estudo de caso sobre a distribuição de academias: foi um trabalho da faculdade?',
        en: 'Why computing and AI? Where does your case study on gym distribution fit: was it coursework for the degree?'
      }
    },

    {
      id: 'lamucca',
      at: '2025-11',
      label: { es: 'Oct 2024 — Nov 2025', pt: 'Out 2024 — Nov 2025', en: 'Oct 2024 — Nov 2025' },
      place: { es: 'Madrid, España', pt: 'Madri, Espanha', en: 'Madrid, Spain' },
      kicker: { es: 'Camarero', pt: 'Garçom', en: 'Waiter' },
      title: { es: 'Lamucca de Almagro', pt: 'Lamucca de Almagro', en: 'Lamucca de Almagro' },
      text: {
        es: 'En la sala de Lamucca de Almagro trabajé de cara al cliente: atención presencial, apoyo al equipo y coordinación en los picos de demanda, resolviendo incidencias para mantener la rotación de mesas y el estándar de servicio.',
        pt: 'No salão do Lamucca de Almagro trabalhei de frente para o cliente: atendimento presencial, apoio à equipe e coordenação nos picos de demanda, resolvendo incidentes para manter a rotação de mesas e o padrão de serviço.',
        en: 'On the floor at Lamucca de Almagro I worked face to face with customers: service, support for the team and coordination during peak demand, solving issues to keep table turnover and service standards on track.'
      },
      clip: { track: 'work2', from: '2024-10', to: '2025-11', label: 'Lamucca' },
      image: '',
      note: {
        es: 'En tu CV estas fechas son idénticas a las de Miele: confirma si compaginaste los dos trabajos. ¿Qué te llevaste de la hostelería que sigues usando?',
        pt: 'No seu currículo estas datas são idênticas às da Miele: confirme se você conciliou os dois trabalhos. O que você levou do restaurante que ainda usa?',
        en: 'On your CV these dates are identical to Miele’s: confirm whether you held both jobs at once. What did you take from hospitality that you still use?'
      }
    },

    {
      id: 'miele',
      at: '2024-10',
      label: { es: 'Dic 2025 — Dic 2026', pt: 'Dez 2025 — Dez 2026', en: 'Dec 2025 — Dec 2026' },
      place: { es: 'Madrid, España', pt: 'Madri, Espanha', en: 'Madrid, Spain' },
      kicker: { es: 'Data Analyst y Soporte IT (rol mixto)', pt: 'Data Analyst e Suporte de TI (função mista)', en: 'Data Analyst & IT Support (mixed role)' },
      title: { es: 'Miele Iberia', pt: 'Miele Iberia', en: 'Miele Iberia' },
      text: {
        es: 'En Miele Iberia tuve un rol mixto entre operaciones y soporte IT. Escribí aplicaciones y scripts en Python y automatizaciones en VBA, sustituí hojas de Excel por plantillas dinámicas en HTML, CSS, JS y JSON, y lideré la automatización de notificaciones para más de 1000 entidades. Para el análisis y el reporting, nacional e internacional, trabajé con SAP y Power BI.',
        pt: 'Na Miele Iberia tive uma função mista entre operações e suporte de TI. Escrevi aplicações e scripts em Python e automações em VBA, substituí planilhas de Excel por templates dinâmicos em HTML, CSS, JS e JSON, e liderei a automação de notificações para mais de 1000 entidades. Para a análise e os relatórios, nacionais e internacionais, trabalhei com SAP e Power BI.',
        en: 'At Miele Iberia I had a mixed role between operations and IT support. I wrote Python applications and scripts and VBA automations, replaced Excel sheets with dynamic templates in HTML, CSS, JS and JSON, and led the automation of notifications to more than 1,000 entities. For analysis and reporting, national and international, I worked with SAP and Power BI.'
      },
      clip: { track: 'work', from: '2025-11', to: '2026-12', label: 'Miele Iberia' },
      image: '',
      note: {
        es: '¿Cómo llegaste al puesto? ¿De qué proyecto estás más orgulloso y qué cambió gracias a él?',
        pt: 'Como você chegou à vaga? De qual projeto você mais se orgulha e o que mudou graças a ele?',
        en: 'How did you get the job? Which project are you proudest of, and what changed because of it?'
      }
    },
    
    {
      id: 'now',
      at: 'today',
      label: { es: 'Hoy', pt: 'Hoje', en: 'Today' },
      place: { es: 'Madrid, España', pt: 'Madri, Espanha', en: 'Madrid, Spain' },
      kicker: { es: '', pt: '', en: '' },
      title: { es: 'Lo que viene', pt: 'O que vem agora', en: 'What comes next' },
      text: {
        es: 'Tercer año de carrera, tres idiomas y experiencia real con datos. Busco posiciones orientadas a datos, Business Intelligence o análisis técnico.',
        pt: 'Terceiro ano de faculdade, três idiomas e experiência real com dados. Busco posições voltadas a dados, Business Intelligence ou análise técnica.',
        en: 'Third year of the degree, three languages and real experience with data. I am looking for roles in data, business intelligence or technical analysis.'
      },
      image: '',
      end: true,
      note: {
        es: '¿Qué quieres que pase entre hoy y 2028? Una frase basta.',
        pt: 'O que você quer que aconteça entre hoje e 2028? Uma frase basta.',
        en: 'What do you want to happen between today and 2028? One sentence is enough.'
      }
    }
  ]
};
