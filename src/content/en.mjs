export default {
  code: 'en',
  htmlLang: 'en',
  ogLocale: 'en_US',
  otherOgLocale: 'es_ES',
  switchAria: 'View this page in Spanish',

  ui: {
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    primaryNav: 'Primary navigation',
    footerNav: 'Footer navigation',
    language: 'Language',
    onThisPage: 'On this page',
    atGlance: 'The group at a glance',
    backToTop: 'Back to top',
    nextAria: 'Continue exploring',
    homeAria: 'The GCG Company — home',
    opensPage: 'Open page',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    redaiWeb: 'RedAI-Web',
    externalSite: 'opens in a new tab'
  },

  statusLabels: {
    active: 'Active',
    alpha: 'Alpha',
    development: 'In development',
    planned: 'Planned',
    archived: 'Archived',
    existing: 'Existing',
    creation: 'In creation',
    listed: 'Listed'
  },

  nav: {
    about: 'About',
    studios: 'Studios',
    outnodeAi: 'Outnode AI',
    projects: 'Projects',
    contact: 'Contact'
  },

  brand: {
    name: 'The GCG Company',
    descriptor: 'Independent technology & creative group'
  },

  meta: {
    home: {
      title: 'The GCG Company — Independent technology & creative group',
      description: 'The GCG Company is an independent parent company for technology and creative studios and projects, including RedAI-HQ, its public alpha site RedAI-Web and Outnode AI.',
      ogLines: ['The company behind', 'the studios.']
    },
    about: {
      title: 'About — The GCG Company',
      description: 'What The GCG Company is, how RedAI-HQ and its Outnode AI substudio are organized, and how the group grows step by step.',
      ogLines: ['A group built', 'for the long term.']
    },
    studios: {
      title: 'Studio structure — The GCG Company',
      description: 'The studio structure of The GCG Company: RedAI-HQ, its public alpha site RedAI-Web, the Outnode AI substudio, Outnode Chat and long-term fields of interest.',
      ogLines: ['One group.', 'Built step by step.']
    },
    outnodeAi: {
      title: 'Outnode AI · Nexus model families — The GCG Company',
      description: 'Outnode AI is a substudio within RedAI-HQ. Explore Nexus: the N-Series, U-Series and D-Series families, the 14 N-Series models and Nexus v0.1.',
      ogLines: ['Three series.', 'One Nexus family.']
    },
    projects: {
      title: 'Projects — The GCG Company',
      description: 'A directory of The GCG Company’s studio, substudio and model projects, labelled Active, Alpha, In development, Planned or Archived.',
      ogLines: ['What exists today.', 'What comes next.']
    },
    contact: {
      title: 'Contact — The GCG Company',
      description: 'Official contact channels for The GCG Company have not been announced yet. This site does not publish an email address, phone number or contact form.',
      ogLines: ['Contact.']
    }
  },

  statusKey: {
    label: 'Status key',
    title: 'Five labels, <span class="em">plainly defined.</span>',
    note: 'Every studio, substudio and project on this site carries one of these labels. A label describes public stage only.',
    items: [
      { key: 'active', desc: 'Operating today within the group.' },
      { key: 'alpha', desc: 'Public early version, available now. Features may change.' },
      { key: 'development', desc: 'Being built. Not announced as publicly available.' },
      { key: 'planned', desc: 'A future initiative. Not yet operational.' },
      { key: 'archived', desc: 'No longer active or maintained.' }
    ]
  },

  home: {
    hero: {
      eyebrow: 'The GCG Company — Independent group',
      lines: ['The company', 'behind the', 'studios'],
      lede: 'The GCG Company is an independent parent organization. It develops and coordinates studios and projects in technology, artificial intelligence and creative work.',
      primary: { label: 'Explore the studios', page: 'studios' },
      secondary: { label: 'About the group', page: 'about' },
      artAlt: 'Drawing of the GCG Monogram: three geometric letters joined as one symbol, with the central C in bronze.',
      artCaption: 'GCG Monogram — Group, connection, growth',
      index: [
        { num: '01', name: 'RedAI-HQ', desc: 'Technology & AI studio', status: 'active' },
        { num: '02', name: 'Outnode AI', desc: 'AI substudio · Nexus & Chat', status: 'development' }
      ]
    },
    intro: {
      label: 'The group',
      statement: 'A company built to hold several studios.',
      p1: 'The GCG Company is an independent parent organization for technology and creative work. It develops, coordinates and grows a set of specialized studios, digital products and creative projects.',
      p2: 'Each unit keeps its own name, field and identity. The group provides the shared direction and the corporate home each one needs.',
      link: { label: 'About the company', page: 'about' }
    },
    studios: {
      label: 'Studio & substudio',
      title: 'The studio and <span class="em">its substudio.</span>',
      note: 'The group’s work is organized into units. Each one is listed with its current stage.',
      link: { label: 'Studio structure', page: 'studios' },
      rows: [
        {
          num: '01', mark: 'redai', name: 'RedAI-HQ', kind: 'Studio',
          desc: 'The group’s technology and artificial intelligence studio. Home of RedAI-Web, public in alpha, and of the Outnode AI substudio and its Outnode Chat website.',
          status: 'active', page: 'studios', hash: 'redai-hq'
        },
        {
          num: '02', mark: 'outnodeAi', name: 'Outnode AI', kind: 'Substudio',
          desc: 'AI substudio within RedAI-HQ. It develops the Nexus model families and the Outnode Chat website.',
          status: 'development', page: 'outnodeAi'
        }
      ]
    },
    projects: {
      label: 'Selected projects',
      title: 'Current work, <span class="em">listed by stage.</span>',
      copy: 'Three entries from the project directory: one active, two in development.',
      link: { label: 'View the project directory', page: 'projects' },
      items: [
        {
          num: '01', name: 'RedAI-HQ', status: 'active',
          desc: 'The group’s technology and artificial intelligence studio, and the home of RedAI-Web and the Outnode AI substudio.',
          page: 'studios', hash: 'redai-hq', linkLabel: 'View studio'
        },
        {
          num: '02', name: 'Outnode AI', status: 'development',
          desc: 'AI substudio developing the Nexus model families and the Outnode Chat website.',
          page: 'outnodeAi', linkLabel: 'View Outnode AI'
        },
        {
          num: '03', name: 'Nexus model families', status: 'development',
          desc: 'N-Series, U-Series and D-Series: a structured model portfolio with 14 N-Series models listed and work underway on Nexus v0.1.',
          page: 'outnodeAi', hash: 'series', linkLabel: 'View Nexus'
        }
      ]
    },
    vision: {
      label: 'How we work',
      title: 'Three working <span class="em">principles.</span>',
      lede: 'The group is built to hold many kinds of work over time: artificial intelligence, chatbots, games, series, films and books. Each one moves at its own pace.',
      principles: [
        { num: '01', title: 'Independence', text: 'We set our own direction, priorities and pace.' },
        { num: '02', title: 'Organization', text: 'Clear structure lets each studio and substudio focus on its own field.' },
        { num: '03', title: 'Patience', text: 'Projects advance slowly. Their public status shows where they stand.' }
      ]
    }
  },

  about: {
    head: {
      eyebrow: 'About / The GCG Company',
      title: 'A group built for the <span class="em">long term.</span>',
      lede: 'The GCG Company exists to develop, coordinate and grow specialized studios, digital products and creative ventures under one independent corporate identity, at a deliberate pace.'
    },
    what: {
      label: 'What we are',
      heading: 'A corporate home for specialized work.',
      p1: 'The GCG Company is an independent parent company. It brings together studios, digital products, artificial intelligence initiatives and creative projects, giving them a shared corporate identity and a common direction.',
      p2: 'It is not a single product and not a single studio. It is the organization above them: the place where direction is set, work is coordinated and new ventures are developed.',
      factsTitle: 'At a glance',
      facts: [
        { k: 'Nature', v: 'Independent parent company' },
        { k: 'Focus', v: 'Technology, artificial intelligence, software and creative development' },
        { k: 'Active studio', v: 'RedAI-HQ' },
        { k: 'Substudio', v: 'Outnode AI (in development)' },
        { k: 'Public alpha', v: 'RedAI-Web' },
        { k: 'Site languages', v: 'English · Español' }
      ]
    },
    why: {
      label: 'Why we exist',
      statement: 'New ventures rarely fit an existing box. The group exists to give them a structure that does.',
      p1: 'Studios and projects in artificial intelligence, software and creative fields need different rhythms, names and ways of working. A single undifferentiated company would blur those differences. The GCG Company provides a permanent structure around them instead.',
      p2: 'That structure keeps the parent identity clear while letting each unit build its own. It also makes the status of every project easy to state honestly: active, alpha, in development, planned or archived. Growth is gradual, across fields such as artificial intelligence, chatbots, games, series, films and books.'
    },
    operating: {
      label: 'How the group operates',
      title: 'Common direction.<br><span class="em">Separate identities.</span>',
      p1: 'The parent company holds the corporate identity, sets a common direction and coordinates the studios. Each studio and substudio keeps its own name, field and working culture.',
      p2: 'RedAI-HQ already operates as the group’s technology and AI studio. Its website RedAI-Web is public in alpha: a site for roleplay, chatbots and conversation with AI, with more in the future. Outnode AI is a substudio within RedAI-HQ, with ownership shared 50/50 between RedAI-HQ and the CEO of Outnode AI. Outnode Chat is the website of the Outnode AI substudio. Other divisions may join later, step by step.',
      org: {
        aria: 'Group structure: The GCG Company is the parent organization. RedAI-HQ is an active studio. RedAI-Web is the public alpha website of RedAI-HQ. Outnode AI is a substudio within RedAI-HQ, owned 50% by RedAI-HQ and 50% by the CEO of Outnode AI. Outnode Chat is the website of Outnode AI.',
        parentTag: 'Parent organization',
        parentName: 'The GCG Company',
        parentRole: 'Direction · Identity · Coordination',
        activeTag: 'Studio · Active',
        activeName: 'RedAI-HQ',
        activeRole: 'Technology & artificial intelligence',
        children: [
          { tag: 'Website', name: 'RedAI-Web', status: 'alpha' },
          { tag: 'Substudio', name: 'Outnode AI', status: 'development' },
          { tag: 'Website', name: 'Outnode Chat', status: 'development' }
        ],
        ownershipNote: 'Outnode AI is a shared substudio: 50% belongs to RedAI-HQ and 50% to the CEO of Outnode AI. Outnode Chat is the substudio’s website, not a separate initiative.'
      }
    },
    approach: {
      label: 'Development approach',
      title: 'How projects <span class="em">move forward.</span>',
      items: [
        { num: '01', title: 'Stage before announcement', text: 'Concepts stay labelled as concepts. A product is described as available only when it is.' },
        { num: '02', title: 'Product development over time', text: 'Initiatives are built through continued experimentation, revision and attention to how a product actually works.' },
        { num: '03', title: 'Room for different fields', text: 'AI models, chat websites, games, series, films and books do not share one template. Each develops according to its own field.' },
        { num: '04', title: 'A long horizon', text: 'Projects move slowly and deliberately, without false deadlines or premature launches.' }
      ]
    },
    next: [
      { kicker: 'Studio structure', title: 'See how the group is organized', page: 'studios' },
      { kicker: 'Project directory', title: 'See what is active, in alpha and in development', page: 'projects' }
    ]
  },

  studios: {
    head: {
      eyebrow: 'Studio structure / The GCG Company',
      title: 'The studio structure, <span class="em">as it stands.</span>',
      lede: 'The GCG Company starts with one active studio, RedAI-HQ, and one substudio, Outnode AI. RedAI-Web, the studio’s website, is public in alpha. Outnode Chat is the substudio’s website. Other fields of interest may become future divisions; none is announced as an operating studio.'
    },
    anchors: {
      label: 'On this page',
      items: [
        { href: '#redai-hq', label: 'RedAI-HQ' },
        { href: '#future-divisions', label: 'Future divisions' },
        { href: '#status-key', label: 'Status key' }
      ]
    },
    redai: {
      index: 'Studio',
      name: 'RedAI-HQ',
      tagline: 'Technology and artificial intelligence, organized as a studio.',
      p1: 'RedAI-HQ is the group’s active technology and artificial intelligence studio. It brings together technology initiatives and services, and acts as the home of the group’s AI product work. Its website RedAI-Web is public in alpha.',
      p2: 'Within RedAI-HQ, Outnode AI operates as a substudio. Its ownership is shared: 50% belongs to RedAI-HQ and 50% to the CEO of Outnode AI. Outnode Chat is the website of the Outnode AI substudio, not a separate initiative or project.',
      meta: [
        { k: 'Status', status: 'active' },
        { k: 'Area', v: 'Technology & artificial intelligence' },
        { k: 'Position', v: 'Studio within The GCG Company' }
      ],
      initiativesTitle: 'In the RedAI-HQ ecosystem',
      initiatives: [
        {
          num: '01', mark: 'redai', name: 'RedAI-Web', kind: 'Website',
          desc: 'Public in alpha. A RedAI-HQ website for roleplay, chatbots and conversation with AI, with more in the future.',
          status: 'alpha', external: true
        },
        {
          num: '02', mark: 'outnodeAi', name: 'Outnode AI', kind: 'Substudio',
          desc: 'AI substudio developing the Nexus model families and the Outnode Chat website.',
          status: 'development', page: 'outnodeAi'
        }
      ]
    },
    future: {
      label: 'Future divisions',
      title: 'What may <span class="em">come later.</span>',
      p1: 'The group’s focus starts with artificial intelligence, chatbots, games, series, films and books. Additional divisions may be created over time, but none is announced as an operating studio or project today.',
      areasTitle: 'Fields of interest',
      areas: ['Artificial intelligence', 'Chatbots', 'Games', 'Series', 'Films', 'Books'],
      note: 'Growth is gradual. This page will list future divisions only when they exist and have a stated stage.'
    },
    next: [
      { kicker: 'Outnode AI', title: 'Explore the Nexus families', page: 'outnodeAi' },
      { kicker: 'Project directory', title: 'See every entry by status', page: 'projects' }
    ]
  },

  outnodeAi: {
    head: {
      eyebrow: 'Outnode AI / RedAI-HQ substudio',
      title: 'The Nexus <span class="em">model families.</span>',
      lede: 'Outnode AI is a substudio within RedAI-HQ. Its work is organized around Nexus: three model series with different foundations, developed step by step.',
      plateCode: 'R-HQ / OUTNODE AI',
      plateFoot: ['Outnode AI', 'Substudio · Nexus families']
    },
    metaStrip: [
      { k: 'Part of', v: 'RedAI-HQ' },
      { k: 'Ownership', v: '50% RedAI-HQ · 50% CEO of Outnode AI' },
      { k: 'Type', v: 'AI substudio' },
      { k: 'Status', status: 'development' }
    ],
    disclosure: {
      label: 'Scope note',
      text: 'This page describes the structure of Nexus as stated by Outnode AI: its series, the current N-Series list and the work underway on Nexus v0.1. It does not claim capabilities, performance, benchmarks or release dates.'
    },
    overview: {
      label: 'Nexus structure',
      title: 'Nexus in <span class="em">three series.</span>',
      p1: 'Nexus is organized into three series. N-Series brings together supermodels: each includes five or more models from other companies. U-Series is created from scratch at Outnode AI. D-Series takes models from other companies and modifies them heavily to adapt them to Outnode AI.',
      p2: 'Each series has a different foundation. The stages shown on this page reflect what is currently stated; models without an announced stage are marked as listed.'
    },
    series: [
      {
        num: '01', name: 'N-Series', role: 'Supermodels',
        desc: 'Each N-Series model includes five or more models from other companies. The current N-Series list contains 14 models.',
        href: '#n-series', linkLabel: 'See the N-Series list', note: '14 models listed'
      },
      {
        num: '02', name: 'U-Series', role: 'Created from scratch',
        desc: 'Models created from scratch at Outnode AI. Work is underway on Nexus v0.1, the first U-Series model.',
        status: 'creation', note: 'Nexus v0.1 · Work underway'
      },
      {
        num: '03', name: 'D-Series', role: 'Derived Series',
        desc: 'Models from other companies, heavily modified to adapt them to Outnode AI. No D-Series models are listed here yet.',
        note: 'Derived models'
      }
    ],
    nseries: {
      label: 'N-Series list',
      title: 'The current <span class="em">N-Series.</span>',
      note: '{total} models listed · {existing} existing · {creation} in creation · {listed} listed',
      lead: 'Each N-Series model includes five or more models from other companies. A stage is shown only where one is stated.',
      footnote: '“Listed” means the model appears in the current N-Series list with no further stage announced. “Existing” and “In creation” reflect the status stated for those models.',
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
      kicker: 'Outnode AI · Website',
      title: 'Outnode Chat, <span class="em">the substudio’s website.</span>',
      p1: 'Outnode Chat is the website of the Outnode AI substudio. It is not a separate initiative or project: it is the web product that belongs to Outnode AI.',
      p2: 'The website is in development. No features, integrations or release dates are announced here.',
      factsTitle: 'Outnode Chat at a glance',
      facts: [
        { k: 'Belongs to', v: 'Outnode AI' },
        { k: 'Type', v: 'Website' },
        { k: 'Status', status: 'development' }
      ]
    },
    status: {
      label: 'Status',
      title: 'What is stated. <span class="em">What is not.</span>',
      confirmedTitle: 'Stated on this page',
      confirmed: [
        'Outnode AI is a substudio within RedAI-HQ, with ownership shared 50/50 between RedAI-HQ and the CEO of Outnode AI.',
        'Nexus is organized into N-Series, U-Series and D-Series.',
        'Nexus-Default and Nexus-Normal already exist. Nexus-Fast is in creation. Work is underway on Nexus v0.1 of the U-Series.',
        'Outnode Chat is the website of the Outnode AI substudio and is in development.'
      ],
      pendingTitle: 'Not announced',
      pending: [
        'Capabilities, performance or benchmark results',
        'Release dates, pricing or public availability',
        'Stages for the N-Series models marked as listed'
      ],
      closing: 'When details are confirmed, this page will record them.'
    },
    next: [
      { kicker: 'Studio structure', title: 'See how the group is organized', page: 'studios' },
      { kicker: 'Project directory', title: 'View all entries by status', page: 'projects' }
    ]
  },

  projects: {
    head: {
      eyebrow: 'Project directory / The GCG Company',
      title: 'Every project, <span class="em">by its stage.</span>',
      lede: 'Every studio, substudio and project in the group, listed with a clear status. Select a status to filter the directory.'
    },
    directory: {
      label: 'Directory',
      filterAria: 'Filter entries by status',
      allLabel: 'All',
      resultTemplate: 'Showing {shown} of {total} entries',
      noneText: 'No entries are listed with this status yet.',
      listHead: ['No.', 'Entry', 'Field', 'Status'],
      archiveNote: 'No archived entries are currently listed.',
      rows: [
        {
          num: '01', name: 'RedAI-HQ', type: 'Studio', field: 'Technology & artificial intelligence',
          status: 'active',
          desc: 'The group’s active technology and artificial intelligence studio, and the home of the Outnode AI substudio.',
          page: 'studios', hash: 'redai-hq', linkLabel: 'View studio'
        },
        {
          num: '02', name: 'RedAI-Web', type: 'Website', field: 'Roleplay, chatbots & AI conversation',
          status: 'alpha', external: true,
          desc: 'Part of RedAI-HQ, RedAI-Web is public in alpha: a website for roleplay, chatbots and conversation with AI, with more in the future.',
          linkLabel: 'Open RedAI-Web'
        },
        {
          num: '03', name: 'Outnode AI', type: 'Substudio', field: 'Artificial intelligence substudio',
          status: 'development',
          desc: 'AI substudio within RedAI-HQ. It develops the Nexus model families and the Outnode Chat website.',
          page: 'outnodeAi', linkLabel: 'View Outnode AI'
        },
        {
          num: '04', name: 'Nexus model families', type: 'Model portfolio', field: 'Artificial intelligence models',
          status: 'development',
          desc: 'N-Series, U-Series and D-Series. The N-Series list contains 14 models, and work is underway on Nexus v0.1.',
          page: 'outnodeAi', hash: 'series', linkLabel: 'View Nexus'
        }
      ]
    },
    next: [
      { kicker: 'Studio structure', title: 'See how the group is organized', page: 'studios' },
      { kicker: 'Contact', title: 'Read the contact notice', page: 'contact' }
    ]
  },

  contact: {
    head: {
      eyebrow: 'Contact / The GCG Company',
      title: 'Contact<span class="accent-dot">.</span>',
      lede: 'Official contact channels have not been announced yet. When they exist, they will be listed on this page.'
    },
    channels: {
      label: 'Official channels',
      title: 'Not announced yet.',
      intro: 'The GCG Company has not announced official contact channels. This site provides no email address, phone number, contact form or social media account, and it collects no messages. Official channels will appear on this page when they exist.'
    },
    aside: {
      title: 'A clear boundary',
      points: [
        'No contact form is provided on this website.',
        'No email address, phone number, office address or social media account is shown or implied.',
        'No messages are collected through this site.'
      ],
      closed: 'This page will change when official channels are announced.'
    },
    next: [
      { kicker: 'About', title: 'Learn about the group', page: 'about' },
      { kicker: 'Project directory', title: 'See current stages', page: 'projects' }
    ]
  },

  footer: {
    groupTitle: 'Group',
    initiativesTitle: 'Ecosystem',
    groupLinks: [
      { label: 'About', page: 'about' },
      { label: 'Studios', page: 'studios' },
      { label: 'Projects', page: 'projects' },
      { label: 'Contact', page: 'contact' }
    ],
    initiativeLinks: [
      { label: 'Outnode AI', page: 'outnodeAi' },
      { label: 'Nexus model families', page: 'outnodeAi', hash: 'series' },
      { label: 'RedAI-Web', external: true }
    ],
    copyright: 'The GCG Company'
  }
};
