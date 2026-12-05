/* ==========================================================================
   CV CONTENT (home page)
   Source: CV Base Att.pdf. Text fields are { es, pt, en }.
   ========================================================================== */
window.SITE.cv = {

  statement: {
    es: 'Estudio tercer año de Ingeniería Informática e IA y trabajo con datos: análisis, automatización y soporte IT. Soy trilingüe, me adapto rápido y busco lo mismo en cada proyecto: convertir datos en decisiones de negocio.',
    pt: 'Estou no terceiro ano de Engenharia Informática e IA e trabalho com dados: análise, automação e suporte de TI. Sou trilíngue, me adapto rápido e busco o mesmo em cada projeto: transformar dados em decisões de negócio.',
    en: 'I am a third-year Computer Engineering & AI student working with data: analysis, automation and IT support. I am trilingual, I adapt quickly, and I look for the same thing in every project: turning data into business decisions.'
  },

  tools: 'Python · SQL · Power BI · Office 365 · SAP',

  seeking: {
    es: 'Posiciones orientadas a datos, Business Intelligence o análisis técnico.',
    pt: 'Posições voltadas a dados, Business Intelligence ou análise técnica.',
    en: 'Roles in data, business intelligence or technical analysis.'
  },

  availability: {
    es: 'Turnos de mañana o tarde; jornada continua o híbrida.',
    pt: 'Turnos de manhã ou tarde; jornada contínua ou híbrida.',
    en: 'Morning or afternoon shifts; continuous or hybrid schedule.'
  },

  /* Months are written 'YYYY-MM' and formatted per language automatically. */
  experience: [
    {
      org: 'Miele Iberia',
      role: { es: 'Data Analyst y Soporte IT (rol mixto)', pt: 'Data Analyst e Suporte de TI (função mista)', en: 'Data Analyst & IT Support (mixed role)' },
      place: { es: 'Madrid', pt: 'Madri', en: 'Madrid' },
      from: '2025-11', to: '2026-12',
      points: [
        { es: 'Rol mixto: análisis de datos, automatización de procesos y soporte técnico avanzado.',
          pt: 'Função mista: análise de dados, automação de processos e suporte técnico avançado.',
          en: 'A mixed role covering data analysis, process automation and advanced technical support.' },
        { es: 'Aplicaciones y scripts en Python (Pandas) y automatizaciones en VBA para agilizar flujos de trabajo en Excel; en varios casos los sustituí por plantillas dinámicas en HTML, CSS, JS y JSON.',
          pt: 'Aplicações e scripts em Python (Pandas) e automações em VBA para agilizar fluxos de trabalho em Excel; em vários casos, substituí as planilhas por templates dinâmicos em HTML, CSS, JS e JSON.',
          en: 'Python (Pandas) applications and scripts, plus VBA automations, to speed up Excel workflows; in several cases I replaced them with dynamic templates in HTML, CSS, JS and JSON.' },
        { es: 'Lideré proyectos de automatización de procesos administrativos y de notificaciones automáticas dirigidas a más de 1000 entidades.',
          pt: 'Liderei projetos de automação de processos administrativos e de notificações automáticas enviadas a mais de 1000 entidades.',
          en: 'Led projects automating administrative processes and automatic notifications sent to more than 1,000 entities.' },
        { es: 'SAP (BW, AFO y HANA) y Power BI para el análisis de datos corporativos y la elaboración de reportings nacionales e internacionales.',
          pt: 'SAP (BW, AFO e HANA) e Power BI para a análise de dados corporativos e a elaboração de relatórios nacionais e internacionais.',
          en: 'SAP (BW, AFO and HANA) and Power BI for corporate data analysis and national and international reporting.' }
      ],
      /* A single real number from the CV, shown large. Delete this block to hide it. */
      figure: {
        value: 1000, suffix: '+',
        caption: { es: 'entidades alcanzadas por notificaciones automáticas', pt: 'entidades alcançadas por notificações automáticas', en: 'entities reached by automatic notifications' }
      }
    },
    {
      org: 'Lamucca de Almagro',
      role: { es: 'Camarero', pt: 'Garçom', en: 'Waiter' },
      place: { es: 'Madrid', pt: 'Madri', en: 'Madrid' },
      from: '2024-10', to: '2025-11',
      points: [
        { es: 'Atención presencial al cliente, soporte al equipo de sala y coordinación en picos de demanda.',
          pt: 'Atendimento presencial ao cliente, apoio à equipe de salão e coordenação nos picos de demanda.',
          en: 'Face-to-face customer service, support for the floor team and coordination during peak demand.' },
        { es: 'Resolución de incidencias y apoyo operativo para asegurar la rotación de mesas y el estándar de servicio.',
          pt: 'Resolução de incidentes e apoio operacional para garantir a rotação de mesas e o padrão de serviço.',
          en: 'Issue resolution and operational support to keep table turnover and service standards on track.' }
      ]
    }
  ],

  projects: [
    {
      kind: { es: 'Caso de estudio académico', pt: 'Estudo de caso acadêmico', en: 'Academic case study' },
      title: { es: 'IA y diagramas matemáticos para optimizar la distribución de gimnasios', pt: 'IA e diagramas matemáticos para otimizar a distribuição de academias', en: 'AI and mathematical diagrams to optimise gym distribution' },
      text: { es: 'Impacto de la IA y los diagramas matemáticos en la optimización de la distribución de gimnasios. Sin vínculo oficial con Basic Fit.',
              pt: 'Impacto da IA e dos diagramas matemáticos na otimização da distribuição de academias. Sem vínculo oficial com a Basic Fit.',
              en: 'The impact of AI and mathematical diagrams on optimising how gyms are distributed. No official link with Basic Fit.' }
    },
    {
      kind: { es: 'Exploración matemática', pt: 'Exploração matemática', en: 'Mathematical exploration' },
      title: { es: 'Suavizado gaussiano de imágenes en Python', pt: 'Suavização gaussiana de imagens em Python', en: 'Gaussian image smoothing in Python' },
      text: { es: 'El método gaussiano de suavización de imágenes, explorado matemáticamente e implementado en Python.',
              pt: 'O método gaussiano de suavização de imagens, explorado matematicamente e implementado em Python.',
              en: 'The Gaussian method for smoothing images, explored mathematically and implemented in Python.' }
    }
  ],

  education: [
    { years: '2024 — 2027',
      title: { es: 'Grado en Ingeniería Informática e IA', pt: 'Graduação em Engenharia Informática e IA', en: 'Degree in Computer Engineering & AI' },
      school: 'UCS University & Canterbury Christ Church University',
      place: { es: 'Madrid', pt: 'Madri', en: 'Madrid' } },
    { years: '2022 — 2024',
      title: { es: 'IB Diploma Programme', pt: 'IB Diploma Programme', en: 'IB Diploma Programme' },
      school: 'IES Jorge Santayana',
      place: { es: 'Ávila', pt: 'Ávila', en: 'Ávila' } },
    { years: '2017 — 2021',
      title: { es: 'CAE (Cambridge Certificate)', pt: 'CAE (Cambridge Certificate)', en: 'CAE (Cambridge Certificate)' },
      school: 'CNA Goiás',
      place: { es: 'Brasil', pt: 'Brasil', en: 'Brazil' } }
  ],

  skills: [
    { group: { es: 'Datos', pt: 'Dados', en: 'Data' },
      items: ['Python (Pandas)', 'SQL', { es: 'Bases de datos', pt: 'Bancos de dados', en: 'Databases' }] },
    { group: { es: 'BI y ERP', pt: 'BI e ERP', en: 'BI & ERP' },
      items: ['Power BI', 'SAP BW', 'SAP AFO', 'SAP HANA'] },
    { group: { es: 'Automatización', pt: 'Automação', en: 'Automation' },
      items: ['VBA', 'Office 365'] },
    { group: { es: 'Web', pt: 'Web', en: 'Web' },
      items: ['HTML / CSS / JS', 'JSON'] },
    { group: { es: 'IA', pt: 'IA', en: 'AI' },
      items: [{ es: 'Inteligencia Artificial', pt: 'Inteligência Artificial', en: 'Artificial Intelligence' }] }
  ],

  soft: [
    { es: 'Enfoque analítico orientado a resultados', pt: 'Abordagem analítica orientada a resultados', en: 'Analytical, results-driven approach' },
    { es: 'Resolución de incidencias', pt: 'Resolução de incidentes', en: 'Issue resolution' },
    { es: 'Comunicación efectiva', pt: 'Comunicação eficaz', en: 'Clear communication' },
    { es: 'Trabajo en equipo', pt: 'Trabalho em equipe', en: 'Teamwork' }
  ],

  languages: [
    { name: 'Português', level: { es: 'Nativo', pt: 'Nativo', en: 'Native' } },
    { name: 'Español',   level: { es: 'Nativo', pt: 'Nativo', en: 'Native' } },
    { name: 'English',   level: { es: 'C1', pt: 'C1', en: 'C1' } }
  ]
};
