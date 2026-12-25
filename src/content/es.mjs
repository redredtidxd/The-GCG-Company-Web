export default {
  code: 'es',
  htmlLang: 'es',
  ogLocale: 'es_ES',
  otherOgLocale: 'en_US',
  switchAria: 'Ver esta página en inglés',

  ui: {
    skip: 'Saltar al contenido',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    primaryNav: 'Navegación principal',
    footerNav: 'Navegación del pie de página',
    language: 'Idioma',
    onThisPage: 'En esta página',
    atGlance: 'El grupo en breve',
    backToTop: 'Volver arriba',
    nextAria: 'Seguir explorando',
    homeAria: 'The GCG Company — inicio',
    opensPage: 'Abrir página',
    themeToDark: 'Cambiar a modo oscuro',
    themeToLight: 'Cambiar a modo claro',
    redaiWeb: 'RedAI-Web',
    externalSite: 'se abre en una pestaña nueva'
  },

  statusLabels: {
    active: 'Activo',
    alpha: 'Alpha',
    development: 'En desarrollo',
    planned: 'Planificado',
    archived: 'Archivado',
    existing: 'Ya existe',
    creation: 'En creación',
    listed: 'Listado'
  },

  nav: {
    about: 'Sobre nosotros',
    studios: 'Estudios',
    outnodeAi: 'Outnode AI',
    projects: 'Proyectos',
    contact: 'Contacto'
  },

  brand: {
    name: 'The GCG Company',
    descriptor: 'Grupo independiente de tecnología y creatividad'
  },

  meta: {
    home: {
      title: 'The GCG Company — Grupo independiente de tecnología y creatividad',
      description: 'The GCG Company es una compañía matriz independiente para estudios y proyectos de tecnología y creatividad, como RedAI-HQ, su web pública en alpha RedAI-Web y Outnode AI.',
      ogLines: ['La empresa detrás', 'de los estudios.']
    },
    about: {
      title: 'Sobre nosotros — The GCG Company',
      description: 'Qué es The GCG Company, cómo se organizan RedAI-HQ y su subestudio Outnode AI, y cómo crece el grupo paso a paso.',
      ogLines: ['Un grupo hecho', 'para el largo plazo.']
    },
    studios: {
      title: 'Estructura de estudios — The GCG Company',
      description: 'La estructura de estudios de The GCG Company: RedAI-HQ, su web pública en alpha RedAI-Web, el subestudio Outnode AI, Outnode Chat y campos de interés a largo plazo.',
      ogLines: ['Un grupo.', 'Construido paso a paso.']
    },
    outnodeAi: {
      title: 'Outnode AI · Familias de modelos Nexus — The GCG Company',
      description: 'Outnode AI es un subestudio dentro de RedAI-HQ. Explora Nexus: las familias N-Series, U-Series y D-Series, los 14 modelos N-Series y Nexus v0.1.',
      ogLines: ['Tres series.', 'Una familia Nexus.']
    },
    projects: {
      title: 'Proyectos — The GCG Company',
      description: 'Directorio de estudios, subestudios y proyectos de modelos de The GCG Company, con estados claros: Activo, Alpha, En desarrollo, Planificado o Archivado.',
      ogLines: ['Lo que existe hoy.', 'Lo que viene después.']
    },
    contact: {
      title: 'Contacto — The GCG Company',
      description: 'Los canales de contacto oficiales de The GCG Company aún no se han anunciado. Esta web no publica dirección de correo, teléfono ni formulario de contacto.',
      ogLines: ['Contacto.']
    }
  },

  statusKey: {
    label: 'Clave de estados',
    title: 'Cinco etiquetas, <span class="em">definidas con claridad.</span>',
    note: 'Cada estudio, subestudio y proyecto de este sitio lleva una de estas etiquetas. La etiqueta describe únicamente su etapa pública.',
    items: [
      { key: 'active', desc: 'Operativo hoy dentro del grupo.' },
      { key: 'alpha', desc: 'Versión pública temprana, disponible ahora. Las funciones pueden cambiar.' },
      { key: 'development', desc: 'En construcción. Sin disponibilidad pública anunciada.' },
      { key: 'planned', desc: 'Iniciativa futura. Aún no operativa.' },
      { key: 'archived', desc: 'Ya no está activo ni se mantiene.' }
    ]
  },

  home: {
    hero: {
      eyebrow: 'The GCG Company — Grupo independiente',
      lines: ['La empresa', 'detrás de', 'los estudios'],
      lede: 'The GCG Company es una organización matriz independiente. Desarrolla y coordina estudios y proyectos de tecnología, inteligencia artificial y trabajo creativo.',
      primary: { label: 'Explorar los estudios', page: 'studios' },
      secondary: { label: 'Sobre el grupo', page: 'about' },
      artAlt: 'Dibujo del monograma GCG: tres letras geométricas unidas en un solo símbolo, con la C central en bronce.',
      artCaption: 'Monograma GCG — Grupo, conexión, crecimiento',
      index: [
        { num: '01', name: 'RedAI-HQ', desc: 'Estudio de tecnología e IA', status: 'active' },
        { num: '02', name: 'Outnode AI', desc: 'Subestudio de IA · Nexus y Chat', status: 'development' }
      ]
    },
    intro: {
      label: 'El grupo',
      statement: 'Una compañía pensada para albergar varios estudios.',
      p1: 'The GCG Company es una organización matriz independiente de tecnología y creatividad. Desarrolla, coordina y hace crecer un conjunto de estudios especializados, productos digitales y proyectos creativos.',
      p2: 'Cada unidad conserva su propio nombre, ámbito e identidad. El grupo aporta la dirección compartida y la sede corporativa que cada una necesita.',
      link: { label: 'Sobre la compañía', page: 'about' }
    },
    studios: {
      label: 'Estudio y subestudio',
      title: 'El estudio y <span class="em">su subestudio.</span>',
      note: 'El trabajo del grupo se organiza en unidades. Cada una aparece con su etapa actual.',
      link: { label: 'Estructura de estudios', page: 'studios' },
      rows: [
        {
          num: '01', mark: 'redai', name: 'RedAI-HQ', kind: 'Estudio',
          desc: 'El estudio de tecnología e inteligencia artificial del grupo. Sede de RedAI-Web, pública en alpha, y del subestudio Outnode AI y de su web Outnode Chat.',
          status: 'active', page: 'studios', hash: 'redai-hq'
        },
        {
          num: '02', mark: 'outnodeAi', name: 'Outnode AI', kind: 'Subestudio',
          desc: 'Subestudio de IA dentro de RedAI-HQ. Desarrolla las familias de modelos Nexus y la web Outnode Chat.',
          status: 'development', page: 'outnodeAi'
        }
      ]
    },
    projects: {
      label: 'Proyectos destacados',
      title: 'Trabajo actual, <span class="em">listado por etapa.</span>',
      copy: 'Tres entradas del directorio de proyectos: una activa y dos en desarrollo.',
      link: { label: 'Ver el directorio de proyectos', page: 'projects' },
      items: [
        {
          num: '01', name: 'RedAI-HQ', status: 'active',
          desc: 'El estudio de tecnología e inteligencia artificial del grupo y la sede de RedAI-Web y del subestudio Outnode AI.',
          page: 'studios', hash: 'redai-hq', linkLabel: 'Ver estudio'
        },
        {
          num: '02', name: 'Outnode AI', status: 'development',
          desc: 'Subestudio de IA que desarrolla las familias de modelos Nexus y la web Outnode Chat.',
          page: 'outnodeAi', linkLabel: 'Ver Outnode AI'
        },
        {
          num: '03', name: 'Familias de modelos Nexus', status: 'development',
          desc: 'N-Series, U-Series y D-Series: una cartera estructurada de modelos con 14 modelos N-Series listados y trabajo en curso en Nexus v0.1.',
          page: 'outnodeAi', hash: 'series', linkLabel: 'Ver Nexus'
        }
      ]
    },
    vision: {
      label: 'Cómo trabajamos',
      title: 'Tres principios <span class="em">de trabajo.</span>',
      lede: 'El grupo está pensado para sostener muchos tipos de trabajo a lo largo del tiempo: inteligencia artificial, chatbots, juegos, series, películas y libros. Cada uno avanza a su propio ritmo.',
      principles: [
        { num: '01', title: 'Independencia', text: 'Marcamos nuestra propia dirección, prioridades y ritmo.' },
        { num: '02', title: 'Organización', text: 'Una estructura clara permite que cada estudio y subestudio se centre en su propio ámbito.' },
        { num: '03', title: 'Paciencia', text: 'Los proyectos avanzan despacio. Su estado público indica en cuál están.' }
      ]
    }
  },

  about: {
    head: {
      eyebrow: 'Sobre nosotros / The GCG Company',
      title: 'Un grupo hecho para el <span class="em">largo plazo.</span>',
      lede: 'The GCG Company existe para desarrollar, coordinar y hacer crecer estudios especializados, productos digitales e iniciativas creativas bajo una identidad corporativa independiente, con un ritmo pausado.'
    },
    what: {
      label: 'Qué somos',
      heading: 'Una sede corporativa para trabajo especializado.',
      p1: 'The GCG Company es una compañía matriz independiente. Reúne estudios, productos digitales, iniciativas de inteligencia artificial y proyectos creativos, y les da una identidad corporativa compartida y una dirección común.',
      p2: 'No es un único producto ni un único estudio. Es la organización que está por encima de ellos: el lugar donde se marca la dirección, se coordina el trabajo y se desarrollan nuevas iniciativas.',
      factsTitle: 'En resumen',
      facts: [
        { k: 'Naturaleza', v: 'Compañía matriz independiente' },
        { k: 'Enfoque', v: 'Tecnología, inteligencia artificial, software y desarrollo creativo' },
        { k: 'Estudio activo', v: 'RedAI-HQ' },
        { k: 'Subestudio', v: 'Outnode AI (en desarrollo)' },
        { k: 'Alpha pública', v: 'RedAI-Web' },
        { k: 'Idiomas del sitio', v: 'Inglés · Español' }
      ]
    },
    why: {
      label: 'Por qué existimos',
      statement: 'Las iniciativas nuevas rara vez encajan en un molde existente. El grupo existe para darles una estructura que sí encaje.',
      p1: 'Los estudios y proyectos de inteligencia artificial, software y ámbitos creativos necesitan ritmos, nombres y formas de trabajar diferentes. Una única empresa indiferenciada difuminaría esas diferencias. The GCG Company les ofrece una estructura permanente a su alrededor.',
      p2: 'Esa estructura mantiene clara la identidad matriz y permite que cada unidad construya la suya. También hace más fácil declarar con honestidad el estado de cada proyecto: activo, alpha, en desarrollo, planificado o archivado. El crecimiento es gradual, en campos como la inteligencia artificial, los chatbots, los juegos, las series, las películas y los libros.'
    },
    operating: {
      label: 'Cómo funciona el grupo',
      title: 'Dirección común.<br><span class="em">Identidades propias.</span>',
      p1: 'La compañía matriz sostiene la identidad corporativa, marca una dirección común y coordina a los estudios. Cada estudio y subestudio conserva su nombre, su ámbito y su cultura de trabajo.',
      p2: 'RedAI-HQ ya opera como el estudio de tecnología e inteligencia artificial del grupo. Su web RedAI-Web es pública en alpha: un sitio de roleplay, chatbots y conversación con IA, y más en el futuro. Outnode AI es un subestudio dentro de RedAI-HQ, con una propiedad compartida al 50% entre RedAI-HQ y el CEO de Outnode AI. Outnode Chat es la web del subestudio Outnode AI. Otras divisiones podrán incorporarse más adelante, paso a paso.',
      org: {
        aria: 'Estructura del grupo: The GCG Company es la organización matriz. RedAI-HQ es un estudio activo. RedAI-Web es la web pública en alpha de RedAI-HQ. Outnode AI es un subestudio dentro de RedAI-HQ, propiedad al 50% de RedAI-HQ y al 50% del CEO de Outnode AI. Outnode Chat es la web de Outnode AI.',
        parentTag: 'Organización matriz',
        parentName: 'The GCG Company',
        parentRole: 'Dirección · Identidad · Coordinación',
        activeTag: 'Estudio · Activo',
        activeName: 'RedAI-HQ',
        activeRole: 'Tecnología e inteligencia artificial',
        children: [
          { tag: 'Web', name: 'RedAI-Web', status: 'alpha' },
          { tag: 'Subestudio', name: 'Outnode AI', status: 'development' },
          { tag: 'Web', name: 'Outnode Chat', status: 'development' }
        ],
        ownershipNote: 'Outnode AI es un subestudio compartido: el 50% pertenece a RedAI-HQ y el 50% al CEO de Outnode AI. Outnode Chat es la web del subestudio, no una iniciativa separada.'
      }
    },
    approach: {
      label: 'Enfoque de desarrollo',
      title: 'Cómo avanzan <span class="em">los proyectos.</span>',
      items: [
        { num: '01', title: 'La etapa antes que el anuncio', text: 'Un concepto sigue etiquetado como concepto. Un producto solo se describe como disponible cuando lo está.' },
        { num: '02', title: 'Desarrollo de producto a lo largo del tiempo', text: 'Las iniciativas se construyen con experimentación continua, revisión y atención a cómo funciona realmente el producto.' },
        { num: '03', title: 'Espacio para ámbitos distintos', text: 'Los modelos de IA, las webs de chat, los juegos, las series, las películas y los libros no comparten una plantilla. Cada uno se desarrolla según su propio campo.' },
        { num: '04', title: 'Un horizonte largo', text: 'Los proyectos avanzan despacio y con intención, sin plazos falsos ni lanzamientos prematuros.' }
      ]
    },
    next: [
      { kicker: 'Estructura de estudios', title: 'Mira cómo se organiza el grupo', page: 'studios' },
      { kicker: 'Directorio de proyectos', title: 'Mira qué está activo, en alpha y en desarrollo', page: 'projects' }
    ]
  },

  studios: {
    head: {
      eyebrow: 'Estructura de estudios / The GCG Company',
      title: 'La estructura de estudios, <span class="em">tal como está.</span>',
      lede: 'The GCG Company empieza con un estudio activo, RedAI-HQ, y un subestudio, Outnode AI. RedAI-Web, la web del estudio, es pública en alpha. Outnode Chat es la web del subestudio. Otros campos de interés podrán convertirse en futuras divisiones; ninguna se anuncia como estudio operativo.'
    },
    anchors: {
      label: 'En esta página',
      items: [
        { href: '#redai-hq', label: 'RedAI-HQ' },
        { href: '#future-divisions', label: 'Futuras divisiones' },
        { href: '#status-key', label: 'Clave de estados' }
      ]
    },
    redai: {
      index: 'Estudio',
      name: 'RedAI-HQ',
      tagline: 'Tecnología e inteligencia artificial, organizadas como estudio.',
      p1: 'RedAI-HQ es el estudio activo de tecnología e inteligencia artificial del grupo. Reúne iniciativas y servicios tecnológicos y actúa como sede del trabajo de producto de IA del grupo. Su web RedAI-Web es pública en alpha.',
      p2: 'Dentro de RedAI-HQ, Outnode AI opera como subestudio. Su propiedad es compartida: el 50% pertenece a RedAI-HQ y el 50% al CEO de Outnode AI. Outnode Chat es la web del subestudio Outnode AI, no una iniciativa ni un proyecto separado.',
      meta: [
        { k: 'Estado', status: 'active' },
        { k: 'Ámbito', v: 'Tecnología e inteligencia artificial' },
        { k: 'Posición', v: 'Estudio dentro de The GCG Company' }
      ],
      initiativesTitle: 'En el ecosistema RedAI-HQ',
      initiatives: [
        {
          num: '01', mark: 'redai', name: 'RedAI-Web', kind: 'Web',
          desc: 'Pública en alpha. Una web de RedAI-HQ para roleplay, chatbots y conversación con IA, y más en el futuro.',
          status: 'alpha', external: true
        },
        {
          num: '02', mark: 'outnodeAi', name: 'Outnode AI', kind: 'Subestudio',
          desc: 'Subestudio de IA que desarrolla las familias de modelos Nexus y la web Outnode Chat.',
          status: 'development', page: 'outnodeAi'
        }
      ]
    },
    future: {
      label: 'Futuras divisiones',
      title: 'Lo que podría <span class="em">llegar después.</span>',
      p1: 'El enfoque del grupo empieza en la inteligencia artificial, los chatbots, los juegos, las series, las películas y los libros. Con el tiempo podrán crearse nuevas divisiones, pero hoy ninguna se anuncia como estudio o proyecto operativo.',
      areasTitle: 'Campos de interés',
      areas: ['Inteligencia artificial', 'Chatbots', 'Juegos', 'Series', 'Películas', 'Libros'],
      note: 'El crecimiento es gradual. Esta página listará futuras divisiones solo cuando existan y tengan una etapa declarada.'
    },
    next: [
      { kicker: 'Outnode AI', title: 'Explora las familias Nexus', page: 'outnodeAi' },
      { kicker: 'Directorio de proyectos', title: 'Mira cada entrada por estado', page: 'projects' }
    ]
  },

  outnodeAi: {
    head: {
      eyebrow: 'Outnode AI / Subestudio de RedAI-HQ',
      title: 'Las familias <span class="em">Nexus.</span>',
      lede: 'Outnode AI es un subestudio dentro de RedAI-HQ. Su trabajo se organiza en torno a Nexus: tres series de modelos con bases distintas, desarrolladas paso a paso.',
      plateCode: 'R-HQ / OUTNODE AI',
      plateFoot: ['Outnode AI', 'Subestudio · Familias Nexus']
    },
    metaStrip: [
      { k: 'Parte de', v: 'RedAI-HQ' },
      { k: 'Propiedad', v: '50% RedAI-HQ · 50% CEO de Outnode AI' },
      { k: 'Tipo', v: 'Subestudio de IA' },
      { k: 'Estado', status: 'development' }
    ],
    disclosure: {
      label: 'Nota de alcance',
      text: 'Esta página describe la estructura de Nexus tal como la declara Outnode AI: sus series, la lista actual de N-Series y el trabajo en curso sobre Nexus v0.1. No afirma capacidades, rendimiento, benchmarks ni fechas de lanzamiento.'
    },
    overview: {
      label: 'Estructura de Nexus',
      title: 'Nexus en <span class="em">tres series.</span>',
      p1: 'Nexus se organiza en tres series. N-Series reúne supermodelos: cada uno incluye cinco o más modelos de otras empresas. U-Series se crea desde cero en Outnode AI. D-Series toma modelos de otras empresas y los modifica en profundidad para adaptarlos a Outnode AI.',
      p2: 'Cada serie tiene una base distinta. Las etapas de esta página reflejan lo que se declara actualmente; los modelos sin una etapa anunciada aparecen como listados.'
    },
    series: [
      {
        num: '01', name: 'N-Series', role: 'Supermodelos',
        desc: 'Cada modelo N-Series incluye cinco o más modelos de otras empresas. La lista actual de N-Series contiene 14 modelos.',
        href: '#n-series', linkLabel: 'Ver la lista N-Series', note: '14 modelos listados'
      },
      {
        num: '02', name: 'U-Series', role: 'Creados desde cero',
        desc: 'Modelos creados desde cero en Outnode AI. Se está trabajando en Nexus v0.1, el primer modelo de la U-Series.',
        status: 'creation', note: 'Nexus v0.1 · En curso'
      },
      {
        num: '03', name: 'D-Series', role: 'Serie derivada',
        desc: 'Modelos de otras empresas modificados en profundidad para adaptarlos a Outnode AI. Aún no hay modelos D-Series listados en esta página.',
        note: 'Modelos derivados'
      }
    ],
    nseries: {
      label: 'Lista N-Series',
      title: 'La <span class="em">N-Series actual.</span>',
      note: '{total} modelos listados · {existing} ya existen · {creation} en creación · {listed} listados',
      lead: 'Cada modelo N-Series incluye cinco o más modelos de otras empresas. La etapa solo se muestra cuando está declarada.',
      footnote: '«Listado» significa que el modelo aparece en la lista actual de N-Series sin una etapa adicional anunciada. «Ya existe» y «En creación» reflejan la etapa declarada para esos modelos.',
      models: [
        { name: 'Nexus-Default', stage: 'existing' },
        { name: 'Nexus-Fast', stage: 'creation' },
        { name: 'Nexus-Normal', stage: 'existing' },
        { name: 'Nexus-Uncensored', stage: 'listed' },
        { name: 'Nexus-Roleplay', stage: 'listed' },
        { name: 'Nexus-Intelligence', stage: 'listed' },
        { name: 'Nexus-Vision', stage: 'listed' },
        { name: 'Nexus-System', stage: 'listed' },
        { name: 'Nexus-Deep', stage: 'listed' },
        { name: 'Nexus-Kittles', stage: 'listed' },
        { name: 'Nexus-Sentient', stage: 'listed' },
        { name: 'Nexus-OMG', stage: 'listed' },
        { name: 'Nexus-Auto', stage: 'listed' },
        { name: 'Nexus-Overlay', stage: 'listed' }
      ]
    },
    chat: {
      label: 'Outnode Chat',
      kicker: 'Outnode AI · Web',
      title: 'Outnode Chat, <span class="em">la web del subestudio.</span>',
      p1: 'Outnode Chat es la web del subestudio Outnode AI. No es una iniciativa ni un proyecto separado: es el producto web que pertenece a Outnode AI.',
      p2: 'La web está en desarrollo. Aquí no se anuncian funciones, integraciones ni fechas de lanzamiento.',
      factsTitle: 'Outnode Chat en breve',
      facts: [
        { k: 'Pertenece a', v: 'Outnode AI' },
        { k: 'Tipo', v: 'Web' },
        { k: 'Estado', status: 'development' }
      ]
    },
    status: {
      label: 'Estado',
      title: 'Lo que se afirma. <span class="em">Lo que no.</span>',
      confirmedTitle: 'Lo que se afirma en esta página',
      confirmed: [
        'Outnode AI es un subestudio dentro de RedAI-HQ, con una propiedad compartida al 50% entre RedAI-HQ y el CEO de Outnode AI.',
        'Nexus se organiza en N-Series, U-Series y D-Series.',
        'Nexus-Default y Nexus-Normal ya existen. Nexus-Fast está en creación. Se está trabajando en Nexus v0.1 de la U-Series.',
        'Outnode Chat es la web del subestudio Outnode AI y está en desarrollo.'
      ],
      pendingTitle: 'Sin anunciar',
      pending: [
        'Capacidades, rendimiento o resultados de benchmarks',
        'Fechas de lanzamiento, precios o disponibilidad pública',
        'Etapas de los modelos N-Series marcados como listados'
      ],
      closing: 'Cuando se confirmen detalles, esta página los recogerá.'
    },
    next: [
      { kicker: 'Estructura de estudios', title: 'Mira cómo se organiza el grupo', page: 'studios' },
      { kicker: 'Directorio de proyectos', title: 'Ver todas las entradas por estado', page: 'projects' }
    ]
  },

  projects: {
    head: {
      eyebrow: 'Directorio de proyectos / The GCG Company',
      title: 'Cada proyecto, <span class="em">según su etapa.</span>',
      lede: 'Todos los estudios, subestudios y proyectos del grupo, con un estado claro. Selecciona un estado para filtrar el directorio.'
    },
    directory: {
      label: 'Directorio',
      filterAria: 'Filtrar entradas por estado',
      allLabel: 'Todos',
      resultTemplate: 'Mostrando {shown} de {total} resultados',
      noneText: 'Aún no hay entradas listadas con este estado.',
      listHead: ['N.º', 'Entrada', 'Ámbito', 'Estado'],
      archiveNote: 'No hay entradas archivadas en este momento.',
      rows: [
        {
          num: '01', name: 'RedAI-HQ', type: 'Estudio', field: 'Tecnología e inteligencia artificial',
          status: 'active',
          desc: 'El estudio activo de tecnología e inteligencia artificial del grupo y la sede del subestudio Outnode AI.',
          page: 'studios', hash: 'redai-hq', linkLabel: 'Ver estudio'
        },
        {
          num: '02', name: 'RedAI-Web', type: 'Web', field: 'Roleplay, chatbots y conversación con IA',
          status: 'alpha', external: true,
          desc: 'Parte de RedAI-HQ, RedAI-Web es pública en alpha: una web de roleplay, chatbots y conversación con IA, y más en el futuro.',
          linkLabel: 'Abrir RedAI-Web'
        },
        {
          num: '03', name: 'Outnode AI', type: 'Subestudio', field: 'Subestudio de inteligencia artificial',
          status: 'development',
          desc: 'Subestudio de IA dentro de RedAI-HQ. Desarrolla las familias de modelos Nexus y la web Outnode Chat.',
          page: 'outnodeAi', linkLabel: 'Ver Outnode AI'
        },
        {
          num: '04', name: 'Familias de modelos Nexus', type: 'Cartera de modelos', field: 'Modelos de inteligencia artificial',
          status: 'development',
          desc: 'N-Series, U-Series y D-Series. La lista N-Series contiene 14 modelos y se trabaja en Nexus v0.1.',
          page: 'outnodeAi', hash: 'series', linkLabel: 'Ver Nexus'
        }
      ]
    },
    next: [
      { kicker: 'Estructura de estudios', title: 'Mira cómo se organiza el grupo', page: 'studios' },
      { kicker: 'Contacto', title: 'Lee el aviso de contacto', page: 'contact' }
    ]
  },

  contact: {
    head: {
      eyebrow: 'Contacto / The GCG Company',
      title: 'Contacto<span class="accent-dot">.</span>',
      lede: 'Los canales de contacto oficiales aún no se han anunciado. Cuando existan, aparecerán en esta página.'
    },
    channels: {
      label: 'Canales oficiales',
      title: 'Aún sin anunciar.',
      intro: 'The GCG Company no ha anunciado canales de contacto oficiales. Esta web no ofrece dirección de correo, teléfono, formulario de contacto ni cuenta de redes sociales, y no recopila mensajes. Los canales oficiales aparecerán en esta página cuando existan.'
    },
    aside: {
      title: 'Un límite claro',
      points: [
        'Esta web no incluye ningún formulario de contacto.',
        'No se muestra ni se sugiere ninguna dirección de correo, teléfono, dirección física ni cuenta de redes sociales.',
        'Esta web no recopila mensajes.'
      ],
      closed: 'Esta página cambiará cuando se anuncien canales oficiales.'
    },
    next: [
      { kicker: 'Sobre nosotros', title: 'Conoce al grupo', page: 'about' },
      { kicker: 'Directorio de proyectos', title: 'Mira las etapas actuales', page: 'projects' }
    ]
  },

  footer: {
    groupTitle: 'Grupo',
    initiativesTitle: 'Ecosistema',
    groupLinks: [
      { label: 'Sobre nosotros', page: 'about' },
      { label: 'Estudios', page: 'studios' },
      { label: 'Proyectos', page: 'projects' },
      { label: 'Contacto', page: 'contact' }
    ],
    initiativeLinks: [
      { label: 'Outnode AI', page: 'outnodeAi' },
      { label: 'Familias de modelos Nexus', page: 'outnodeAi', hash: 'series' },
      { label: 'RedAI-Web', external: true }
    ],
    copyright: 'The GCG Company'
  }
};
