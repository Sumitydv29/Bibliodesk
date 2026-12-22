export type AppRoute =
  | { view: 'home' }
  | { view: 'guides'; slug: string }
  | { view: 'books'; slug: string }
  | { view: 'faq' }
  | { view: 'about' }
  | { view: 'search'; query: string };

export type TopicFilter =
  | 'All Topics'
  | 'Software Engineering'
  | 'Architecture'
  | 'Design'
  | 'Sci-Fi'
  | 'Business'
  | 'History';

export interface ExternalReference {
  label: string;
  url: string;
  source: string;
  description: string;
}

export interface GuideAuthor {
  name: string;
  role: string;
  credentials: string;
  avatarUrl?: string;
  initials: string;
}

export interface ComparisonRow {
  title: string;
  bestFor: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  keyFocus: string;
  linkLabel: string;
  target: AppRoute;
}

export interface GuideSection {
  id: string;
  tocLabel: string;
  heading: string;
  body: string[];
  calloutLink?: {
    prefix: string;
    label: string;
    suffix: string;
    target: AppRoute;
  };
}

export interface ReadingGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  topics: TopicFilter[];
  readTime: string;
  updatedAt: string;
  summary: string;
  homeCtaLabel: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  author: GuideAuthor;
  tldrHeading: string;
  tldr: string;
  tldrSteps: { label: string; detail: string }[];
  comparisonTitle: string;
  comparisonRows: ComparisonRow[];
  sections: GuideSection[];
  externalReferences: ExternalReference[];
  relatedLinks: {
    kicker: string;
    title: string;
    ctaLabel: string;
    target: AppRoute;
  }[];
}

export interface ReaderReview {
  id: string;
  reviewer: string;
  role: string;
  rating: number;
  date: string;
  quote: string;
  verifiedLabel: string;
}

export interface BookFaqItem {
  question: string;
  answer: string;
}

export interface BookReview {
  slug: string;
  title: string;
  shortTitle: string;
  author: string;
  authorDisplay: string;
  editionLabel: string;
  category: string;
  topics: TopicFilter[];
  badgeLabel: string;
  rating: number;
  ratingCount: number;
  verdictSummary: string;
  homeCtaLabel: string;
  homeTarget: AppRoute;
  coverVariant: 'clean-architecture' | 'ddia' | 'everyday-things' | 'dune';
  coverAlt: string;
  coverCaption: string;
  metadata: {
    category: string;
    edition: string;
    readingLevel: string;
    isbn13: string;
  };
  whoShouldRead: string;
  whoShouldSkip: string;
  quickFacts: {
    label: string;
    value: string;
    linkTarget?: AppRoute;
    linkLabel?: string;
  }[];
  takeaways: {
    title: string;
    detail: string;
  }[];
  readerReviews: ReaderReview[];
  faqs: BookFaqItem[];
  relatedGuideLink: {
    kicker: string;
    title: string;
    ctaLabel: string;
    target: AppRoute;
  };
  externalReferences: ExternalReference[];
}

export type FaqCategory =
  | 'All Questions'
  | 'Book Comparisons'
  | 'Learning Paths'
  | 'Technical Reading'
  | 'About BiblioDesk';

export interface FaqEntry {
  id: string;
  category: Exclude<FaqCategory, 'All Questions'>;
  question: string;
  answer: string;
  wordCount: number;
  ctaLabel: string;
  target: AppRoute;
}

export const TOPICS: TopicFilter[] = [
  'All Topics',
  'Software Engineering',
  'Architecture',
  'Design',
  'Sci-Fi',
  'Business',
  'History',
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All Questions',
  'Book Comparisons',
  'Learning Paths',
  'Technical Reading',
  'About BiblioDesk',
];

export const ASSET_PATHS = {
  guideSystemDesign: '/src/assets/images/guide_system_design_1797831453482.jpg',
  guideCleanVsCode: '/src/assets/images/guide_clean_vs_code_1797831454145.jpg',
  guideCsLibrary: '/src/assets/images/guide_cs_library_1797831454325.jpg',
  authorElenaRostova: '/src/assets/images/author_elena_rostova_1797831455898.jpg',
} as const;

export const READING_GUIDES: ReadingGuide[] = [
  {
    slug: 'best-system-design-books-2027',
    title: 'Best System Design Books for Beginners & Seniors in 2027',
    shortTitle: 'Best System Design Books in 2027',
    category: 'System Design',
    topics: ['Software Engineering', 'Architecture', 'Business'],
    readTime: '8 min read',
    updatedAt: 'Dec 2026',
    summary:
      'A side-by-side comparison of the three most durable books on distributed systems, scalability, and architectural trade-offs.',
    homeCtaLabel: 'Compare the best system design books for 2027',
    imageUrl: ASSET_PATHS.guideSystemDesign,
    imageAlt:
      'Editorial guide cover featuring software architecture books, rolled system blueprints, a brass compass, and coffee on a warm oak desk',
    imageCaption:
      'Fig. 1 — Core distributed systems references and architectural blueprints evaluated in the 2027 reading guide.',
    author: {
      name: 'Elena Rostova',
      role: 'Principal Distributed Systems Architect',
      credentials: '12 years building high-throughput backends',
      avatarUrl: ASSET_PATHS.authorElenaRostova,
      initials: 'ER',
    },
    tldrHeading: 'Which System Design Book Should You Read First?',
    tldr: 'For senior engineers seeking deep distributed systems mastery, Designing Data-Intensive Applications remains unmatched in 2027. If you need practical scaling patterns and interview readiness first, start with System Design Interview. To organize long-lived service codebases around durable boundaries, pair either volume directly with Clean Architecture.',
    tldrSteps: [
      {
        label: 'Beginners & interview prep',
        detail: 'Start with System Design Interview for visual scaling reflexes and estimation basics.',
      },
      {
        label: 'Mid-level to senior engineers',
        detail: 'Read Clean Architecture to keep business policies decoupled from frameworks and databases.',
      },
      {
        label: 'Senior & staff engineers',
        detail: 'Study Designing Data-Intensive Applications for replication, consensus, and storage engine depth.',
      },
    ],
    comparisonTitle: 'Side-by-Side Book Comparison',
    comparisonRows: [
      {
        title: 'Designing Data-Intensive Applications',
        bestFor: 'Senior & Staff Engineers',
        difficulty: 'Advanced',
        keyFocus: 'Replication, consensus & stream processing',
        linkLabel: 'Read our full DDIA review',
        target: { view: 'books', slug: 'designing-data-intensive-applications' },
      },
      {
        title: 'Clean Architecture',
        bestFor: 'Mid-Level to Senior Engineers',
        difficulty: 'Intermediate',
        keyFocus: 'Modular boundaries & Dependency Rule',
        linkLabel: 'Read our full Clean Architecture review',
        target: { view: 'books', slug: 'clean-architecture' },
      },
      {
        title: 'System Design Interview',
        bestFor: 'Beginners & Interview Prep',
        difficulty: 'Beginner',
        keyFocus: 'Caching, load balancing & estimation',
        linkLabel: 'Explore software architecture FAQs',
        target: { view: 'faq' },
      },
    ],
    sections: [
      {
        id: 'deep-foundations',
        tocLabel: '1. Deep Foundations',
        heading: '1. Best for Deep Foundations: Designing Data-Intensive Applications',
        body: [
          "Martin Kleppmann's masterwork succeeds because it focuses on enduring trade-offs rather than vendor-specific configurations. Whether you are evaluating distributed consensus, write-ahead logs, or change-data capture pipelines, the mental models in chapters five through nine remain directly relevant to modern cloud architectures.",
          'Plan to read this book slowly alongside real production systems. Treating each chapter as a field guide to failure modes—rather than a sprint to finish cover-to-cover—pays compounding dividends whenever you debug replication lag, hot partitions, or stale caches.',
        ],
        calloutLink: {
          prefix: 'Explore structured entity facts and takeaways in our ',
          label: 'Designing Data-Intensive Applications book review',
          suffix: ' to check prerequisites and key chapters.',
          target: { view: 'books', slug: 'designing-data-intensive-applications' },
        },
      },
      {
        id: 'codebase-boundaries',
        tocLabel: '2. Codebase Boundaries',
        heading: '2. Best for Codebase Boundaries: Clean Architecture',
        body: [
          'Distributed systems diagrams only tell half the story; inside each service, tangled dependencies still cause painful rewrites. Clear boundaries let teams swap storage adapters, message brokers, and HTTP frameworks without rewriting domain rules.',
        ],
        calloutLink: {
          prefix: '',
          label: 'Read our full Clean Architecture review',
          suffix: ' to see how to apply the Dependency Rule pragmatically without over-engineering small modules.',
          target: { view: 'books', slug: 'clean-architecture' },
        },
      },
      {
        id: 'practical-scaling',
        tocLabel: '3. Practical Scaling',
        heading: '3. Best for Practical Scaling: System Design Interview',
        body: [
          "For engineers transitioning from single-server web apps to multi-region architectures, Alex Xu's visual walkthroughs of rate limiters, notification queues, and URL shorteners provide an approachable bridge before tackling denser academic texts.",
          'Use it to build estimation reflexes and box-and-arrow fluency, then graduate to deeper texts once you need to justify consistency guarantees, backpressure handling, or storage engine internals.',
        ],
        calloutLink: {
          prefix: 'Not sure which book fits your current experience level? ',
          label: 'Explore software architecture FAQs for beginner reading paths',
          suffix: ' with concise 40–60 word answers.',
          target: { view: 'faq' },
        },
      },
    ],
    externalReferences: [
      {
        label: "O'Reilly Official Catalog: Designing Data-Intensive Applications",
        url: 'https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/',
        source: "O'Reilly Media",
        description: 'Official publisher listing, table of contents, and edition details for Martin Kleppmann.',
      },
      {
        label: 'Designing Data-Intensive Applications Companion Site',
        url: 'https://dataintensive.net/',
        source: 'Martin Kleppmann (Author)',
        description: "Author's official reference page covering errata, background essays, and reviews.",
      },
      {
        label: 'ByteByteGo System Design Curriculum Platform',
        url: 'https://bytebytego.com/',
        source: 'Alex Xu / ByteByteGo',
        description: 'Official companion platform for System Design Interview visual walkthroughs.',
      },
    ],
    relatedLinks: [
      {
        kicker: 'Book Review',
        title: 'Clean Architecture: Key Verdict & Takeaways',
        ctaLabel: 'Read our full Clean Architecture review',
        target: { view: 'books', slug: 'clean-architecture' },
      },
      {
        kicker: 'FAQ & Answers',
        title: 'How Beginners Should Start Learning Software Architecture',
        ctaLabel: 'Explore software architecture FAQs',
        target: { view: 'faq' },
      },
    ],
  },
  {
    slug: 'clean-architecture-vs-clean-code',
    title: 'Clean Architecture vs. Clean Code: Which to Read First?',
    shortTitle: 'Clean Architecture vs. Clean Code',
    category: 'Book Comparison',
    topics: ['Software Engineering', 'Architecture'],
    readTime: '6 min read',
    updatedAt: 'Nov 2026',
    summary:
      "How to sequence Robert C. Martin's two landmark books depending on whether you are focused on daily functions or system boundaries.",
    homeCtaLabel: 'Compare Clean Architecture vs. Clean Code',
    imageUrl: ASSET_PATHS.guideCleanVsCode,
    imageAlt:
      'Two linen-bound software engineering books stacked beside a black fountain pen and an open architecture diagram notebook on a wooden desk',
    imageCaption:
      'Fig. 1 — Sequencing micro-level code craft alongside macro-level dependency boundaries.',
    author: {
      name: 'Marcus Vance',
      role: 'Staff Software Engineer & Editor',
      credentials: 'Former platform lead across fintech and developer tools',
      initials: 'MV',
    },
    tldrHeading: 'Should You Read Clean Code or Clean Architecture First?',
    tldr: 'Start with Clean Code if you are still refining function clarity, naming discipline, and unit-test readability during daily pull requests. Start directly with Clean Architecture if you already write clean modules and now struggle to keep multi-year services decoupled from databases, queues, and web frameworks.',
    tldrSteps: [
      {
        label: '0–2 years production experience',
        detail: 'Read Clean Code first to sharpen readability, small functions, and everyday test hygiene.',
      },
      {
        label: '2+ years maintaining larger services',
        detail: 'Start directly with Clean Architecture to enforce inward-pointing module dependencies.',
      },
    ],
    comparisonTitle: 'Scope & Reading Order Comparison',
    comparisonRows: [
      {
        title: 'Clean Code',
        bestFor: 'Engineers (0–3 Years)',
        difficulty: 'Beginner',
        keyFocus: 'Naming, small functions, error handling & tests',
        linkLabel: 'Explore Clean Code vs. Clean Architecture FAQ',
        target: { view: 'faq' },
      },
      {
        title: 'Clean Architecture',
        bestFor: 'Mid-Level to Senior Engineers',
        difficulty: 'Intermediate',
        keyFocus: 'Component boundaries, SOLID & Dependency Rule',
        linkLabel: 'Read our full Clean Architecture review',
        target: { view: 'books', slug: 'clean-architecture' },
      },
      {
        title: 'Designing Data-Intensive Applications',
        bestFor: 'Senior & Staff Engineers',
        difficulty: 'Advanced',
        keyFocus: 'Distributed state, replication & reliability',
        linkLabel: 'Read our full DDIA review',
        target: { view: 'books', slug: 'designing-data-intensive-applications' },
      },
    ],
    sections: [
      {
        id: 'micro-vs-macro',
        tocLabel: '1. Micro vs. Macro Craft',
        heading: '1. Micro Craft vs. Macro Boundaries',
        body: [
          'The fastest way to separate the two volumes is by zoom level. Clean Code operates inside a single file—asking whether a future teammate can read a function top to bottom without holding hidden state in their head.',
          'Clean Architecture zooms out to the repository and package graph. It asks which packages are allowed to import which, and whether swapping a relational database or web framework forces edits inside core business policies.',
        ],
      },
      {
        id: 'when-clean-code-first',
        tocLabel: '2. Read Clean Code First',
        heading: '2. When to Start with Clean Code',
        body: [
          'If code review feedback frequently touches long functions, ambiguous boolean flags, or fragile mocks, start with Clean Code. Read its core heuristics with skepticism toward dogmatic line-count rules—treat readability and local reasoning as the goal, not mechanical brevity.',
        ],
        calloutLink: {
          prefix: 'Still deciding your exact sequence? ',
          label: 'Check the Clean Code vs. Clean Architecture FAQ answer',
          suffix: ' for a concise 48-word breakdown.',
          target: { view: 'faq' },
        },
      },
      {
        id: 'when-architecture-first',
        tocLabel: '3. Start with Architecture',
        heading: '3. When to Jump Straight to Clean Architecture',
        body: [
          'Once your individual modules read cleanly, the dominant bottleneck shifts to change amplification. When a small product change triggers edits across seven controllers, ORM entities, and background jobs, Clean Architecture supplies the boundary vocabulary you need.',
        ],
        calloutLink: {
          prefix: 'Dive deeper inside ',
          label: 'our full Clean Architecture book review',
          suffix: ' with explicit guidance on where its ceremony pays off and where to skip it.',
          target: { view: 'books', slug: 'clean-architecture' },
        },
      },
    ],
    externalReferences: [
      {
        label: 'Pearson / InformIT: Clean Architecture (Official Edition Page)',
        url: 'https://www.informit.com/store/clean-architecture-a-craftsmans-guide-to-software-9780134494166',
        source: 'Pearson / Prentice Hall',
        description: 'Official publisher record with ISBN-13, edition notes, and chapter overview.',
      },
      {
        label: 'The Clean Code Blog by Robert C. Martin',
        url: 'https://blog.cleancoder.com/',
        source: 'Clean Coder (Author)',
        description: "Author's primary blog where the original Clean Architecture essay appeared.",
      },
    ],
    relatedLinks: [
      {
        kicker: 'Reading Guide',
        title: 'Best System Design Books for Engineers in 2027',
        ctaLabel: 'Compare the best system design books for 2027',
        target: { view: 'guides', slug: 'best-system-design-books-2027' },
      },
      {
        kicker: 'FAQ & Answers',
        title: 'What is the difference between Clean Architecture and Clean Code?',
        ctaLabel: 'Explore software architecture FAQs',
        target: { view: 'faq' },
      },
    ],
  },
  {
    slug: 'foundational-cs-library',
    title: 'How to Build a Foundational Computer Science Library',
    shortTitle: 'Foundational CS Library Guide',
    category: 'Learning Path',
    topics: ['Software Engineering', 'Design', 'History', 'Sci-Fi'],
    readTime: '10 min read',
    updatedAt: 'Dec 2026',
    summary:
      'Twelve enduring volumes covering algorithms, human-centered design, and distributed storage that outlast framework churn.',
    homeCtaLabel: 'Explore the foundational CS library guide',
    imageUrl: ASSET_PATHS.guideCsLibrary,
    imageAlt:
      'Curated dark walnut bookshelf filled with classic clothbound computer science, architecture, and interaction design books in natural daylight',
    imageCaption:
      'Fig. 1 — Balancing systems textbooks, human-centered design classics, and historical perspective.',
    author: {
      name: 'Dr. Priya Nair',
      role: 'Director of Computing Curriculum',
      credentials: 'Educator & author on software systems history',
      initials: 'PN',
    },
    tldrHeading: 'Which Books Anchor a Foundational Computer Science Library?',
    tldr: 'A durable technical bookshelf balances three pillars: mental models for distributed systems, human-centered interaction design, and historical perspective on why modern abstractions evolved. Start with four high-leverage classics—DDIA, Clean Architecture, The Design of Everyday Things, and a systems-rich novel—before adding narrower framework references.',
    tldrSteps: [
      {
        label: 'Systems & storage shelf',
        detail: 'Anchor with Designing Data-Intensive Applications for enduring database and network trade-offs.',
      },
      {
        label: 'Software structure shelf',
        detail: 'Add Clean Architecture to practice clear boundaries across multi-year codebases.',
      },
      {
        label: 'Human factors & perspective',
        detail: 'Pair The Design of Everyday Things with Dune for interface empathy and ecological systems thinking.',
      },
    ],
    comparisonTitle: 'Core Shelf Pillars',
    comparisonRows: [
      {
        title: 'Designing Data-Intensive Applications',
        bestFor: 'Data & Storage Shelf',
        difficulty: 'Advanced',
        keyFocus: 'Consistency, logs, indexes & stream engines',
        linkLabel: 'Read our full DDIA review',
        target: { view: 'books', slug: 'designing-data-intensive-applications' },
      },
      {
        title: 'The Design of Everyday Things',
        bestFor: 'Human Factors Shelf',
        difficulty: 'Beginner',
        keyFocus: 'Affordances, signifiers & error prevention',
        linkLabel: 'Read The Design of Everyday Things review',
        target: { view: 'books', slug: 'the-design-of-everyday-things' },
      },
      {
        title: 'Clean Architecture',
        bestFor: 'Software Structure Shelf',
        difficulty: 'Intermediate',
        keyFocus: 'Module boundaries & long-term adaptability',
        linkLabel: 'Read our full Clean Architecture review',
        target: { view: 'books', slug: 'clean-architecture' },
      },
    ],
    sections: [
      {
        id: 'shelf-one-systems',
        tocLabel: '1. Systems & History',
        heading: '1. Prioritize Books That Survive Framework Churn',
        body: [
          'Framework manuals expire in eighteen months. Books rooted in trade-offs—how memory hierarchies behave, why human short-term memory drops steps under stress, or why teams mirror system diagrams—still read sharply a decade after publication.',
        ],
        calloutLink: {
          prefix: 'Start with our side-by-side breakdown to ',
          label: 'compare the best system design books for 2027',
          suffix: ' across beginner, intermediate, and senior levels.',
          target: { view: 'guides', slug: 'best-system-design-books-2027' },
        },
      },
      {
        id: 'shelf-two-design',
        tocLabel: '2. Human-Centered Design',
        heading: '2. Pair Engineering Depth with Interaction Design',
        body: [
          'Engineers who skip design fundamentals routinely ship correct APIs that humans misconfigure. Reading Don Norman alongside systems textbooks trains you to treat error messages, CLI defaults, and documentation as part of the product surface.',
        ],
        calloutLink: {
          prefix: 'See our verdict in ',
          label: 'our Design of Everyday Things book review',
          suffix: ' to understand why backend teams still cite it in 2027.',
          target: { view: 'books', slug: 'the-design-of-everyday-things' },
        },
      },
      {
        id: 'shelf-three-perspective',
        tocLabel: '3. Narrative & Perspective',
        heading: '3. Leave Room for Speculative & Historical Classics',
        body: [
          'Long-form fiction and computing history sharpen systems thinking in unexpected ways. Works like Dune model complex ecological and institutional feedback loops with clarity rarely found in textbook case studies.',
        ],
        calloutLink: {
          prefix: 'Explore our ',
          label: 'annotated Dune edition book review',
          suffix: ' for notes on pacing and worldbuilding.',
          target: { view: 'books', slug: 'dune' },
        },
      },
    ],
    externalReferences: [
      {
        label: 'Don Norman (JND.org): The Design of Everyday Things',
        url: 'https://jnd.org/the-design-of-everyday-things-revised-and-expanded-edition/',
        source: 'JND.org (Author)',
        description: "Official synopsis and chapter notes for Don Norman's revised 2013 edition.",
      },
      {
        label: 'Designing Data-Intensive Applications Official Site',
        url: 'https://dataintensive.net/',
        source: 'Martin Kleppmann',
        description: 'Companion reference covering foundational storage and distributed systems concepts.',
      },
      {
        label: 'Official Dune Series Hub',
        url: 'https://dunenovels.com/',
        source: 'Herbert Properties LLC',
        description: 'Official reading order and background archive for Frank Herbert novels.',
      },
    ],
    relatedLinks: [
      {
        kicker: 'Book Review',
        title: 'The Design of Everyday Things: Structured Verdict',
        ctaLabel: 'Read The Design of Everyday Things review',
        target: { view: 'books', slug: 'the-design-of-everyday-things' },
      },
      {
        kicker: 'Book Review',
        title: 'Dune: Ecological Worldbuilding & Edition Notes',
        ctaLabel: 'Read our annotated Dune review',
        target: { view: 'books', slug: 'dune' },
      },
    ],
  },
];

export const BOOK_REVIEWS: BookReview[] = [
  {
    slug: 'clean-architecture',
    title: "Clean Architecture: A Craftsman's Guide to Software Structure and Design",
    shortTitle: 'Clean Architecture',
    author: 'Robert C. Martin',
    authorDisplay: 'Robert C. Martin · 1st Edition',
    editionLabel: '1st Edition (2017)',
    category: 'Software Architecture',
    topics: ['Software Engineering', 'Architecture'],
    badgeLabel: 'Editorial Pick',
    rating: 4.6,
    ratingCount: 142,
    verdictSummary:
      'Essential mental models for keeping business logic decoupled from databases and frameworks, even if small scripts do not need its full ceremony.',
    homeCtaLabel: 'Read our full Clean Architecture review',
    homeTarget: { view: 'books', slug: 'clean-architecture' },
    coverVariant: 'clean-architecture',
    coverAlt: 'Clean Architecture book cover by Robert C. Martin',
    coverCaption: 'Clean Architecture (1st Edition, 2017) · Prentice Hall · ISBN 978-0134494166',
    metadata: {
      category: 'Software Engineering',
      edition: '1st Edition (2017)',
      readingLevel: 'Intermediate–Senior',
      isbn13: '978-0134494166',
    },
    whoShouldRead:
      'Mid-level and senior engineers maintaining multi-year codebases who want clear rules for separating business policies from frameworks, databases, and UI layers.',
    whoShouldSkip:
      'First-year programmers still learning syntax, or teams building short-lived prototypes where extra abstraction layers would slow down early iteration.',
    quickFacts: [
      {
        label: 'Full Title',
        value: "Clean Architecture: A Craftsman's Guide to Software Structure and Design",
      },
      { label: 'Author', value: 'Robert C. Martin (Uncle Bob)' },
      { label: 'Publisher & Length', value: 'Prentice Hall · 432 pages' },
      {
        label: 'Core Concepts',
        value: 'SOLID Principles, Component Coupling, The Dependency Rule, Screaming Architecture',
      },
      {
        label: 'Best Paired With',
        value: 'Designing Data-Intensive Applications',
        linkTarget: { view: 'guides', slug: 'best-system-design-books-2027' },
        linkLabel: 'Compare the best system design books for 2027',
      },
    ],
    takeaways: [
      {
        title: 'Defer framework decisions',
        detail:
          'Treat databases, web frameworks, and delivery mechanisms as replaceable plugins rather than the core of your application.',
      },
      {
        title: 'Enforce the Dependency Rule',
        detail:
          'Source code dependencies must always point inward toward higher-level business policies, never outward toward I/O details.',
      },
      {
        title: 'Boundaries reduce change cost',
        detail:
          'Clear module boundaries allow teams to test domain rules in milliseconds without booting a database or HTTP server.',
      },
    ],
    readerReviews: [
      {
        id: 'ca-1',
        reviewer: 'Elena Rostova',
        role: 'Principal Systems Architect',
        rating: 5,
        date: 'Nov 2026',
        quote:
          'The chapters on component cohesion and the Dependency Rule gave our platform team a shared vocabulary for untangling a seven-year-old monolith. Not every microservice needs four layers, but knowing where to draw boundaries is priceless.',
        verifiedLabel: 'Verified Reviewer',
      },
      {
        id: 'ca-2',
        reviewer: 'David Kim',
        role: 'Staff Backend Engineer',
        rating: 4,
        date: 'Oct 2026',
        quote:
          'Strong conceptual foundation, especially on keeping domain logic independent of ORM models. Some historical hardware anecdotes feel dated, so pair it with a modern distributed systems book for complete coverage.',
        verifiedLabel: 'Verified Reviewer',
      },
    ],
    faqs: [
      {
        question: 'Is Clean Architecture still worth reading in 2027?',
        answer:
          "Yes. While modern cloud frameworks automate more boilerplate than they did in 2017, the book's core Dependency Rule—keeping business logic independent of databases, queues, and UI frameworks—remains directly applicable to maintainable backend services, modular monoliths, and long-lived enterprise applications across changing technology stacks.",
      },
      {
        question: 'Who should read Clean Architecture first?',
        answer:
          'Mid-level and senior engineers maintaining multi-year applications benefit most from reading Clean Architecture first. It works best once you have felt the friction of changing a database, framework, or API layer inside a tangled codebase and want clear, repeatable rules for isolating business policies.',
      },
      {
        question: 'Should I read Clean Code before Clean Architecture?',
        answer:
          'If you have fewer than two years of production experience, start with Clean Code to sharpen function naming, small classes, and unit testing. If you already write clean modules and now struggle with cross-service boundaries or tangled dependencies, start directly with Clean Architecture.',
      },
    ],
    relatedGuideLink: {
      kicker: 'Featured Reading Guide',
      title: 'Best System Design Books for Beginners & Seniors in 2027',
      ctaLabel: 'Compare the best system design books for 2027',
      target: { view: 'guides', slug: 'best-system-design-books-2027' },
    },
    externalReferences: [
      {
        label: 'Official Pearson / InformIT Listing: Clean Architecture (ISBN 978-0134494166)',
        url: 'https://www.informit.com/store/clean-architecture-a-craftsmans-guide-to-software-9780134494166',
        source: 'Pearson / Prentice Hall',
        description: 'Official publisher page with table of contents, edition metadata, and errata.',
      },
      {
        label: 'Robert C. Martin — The Clean Code Blog',
        url: 'https://blog.cleancoder.com/',
        source: 'Clean Coder (Author)',
        description: 'Primary archive of Robert C. Martin essays on architecture boundaries and SOLID.',
      },
    ],
  },
  {
    slug: 'designing-data-intensive-applications',
    title: 'Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems',
    shortTitle: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    authorDisplay: "Martin Kleppmann · O'Reilly",
    editionLabel: "1st Edition (O'Reilly)",
    category: 'Distributed Systems',
    topics: ['Software Engineering', 'Architecture'],
    badgeLabel: 'Reference Standard',
    rating: 4.9,
    ratingCount: 318,
    verdictSummary:
      'Still the single clearest engineering reference in 2027 for understanding replication, consensus, and event-driven storage internals.',
    homeCtaLabel: 'Read our full DDIA review',
    homeTarget: { view: 'books', slug: 'designing-data-intensive-applications' },
    coverVariant: 'ddia',
    coverAlt: 'Designing Data-Intensive Applications book cover by Martin Kleppmann',
    coverCaption: "Designing Data-Intensive Applications (1st Edition, 2017) · O'Reilly Media · ISBN 978-1449373320",
    metadata: {
      category: 'Distributed Systems',
      edition: '1st Edition (2017)',
      readingLevel: 'Senior–Staff',
      isbn13: '978-1449373320',
    },
    whoShouldRead:
      'Backend, platform, and data engineers who want durable mental models for storage engines, replication anomalies, distributed consensus, and streaming architectures.',
    whoShouldSkip:
      'Readers looking for copy-paste Terraform recipes or quick interview cheat sheets; take an introductory visual scaling guide first before tackling Kleppmann.',
    quickFacts: [
      { label: 'Full Title', value: 'Designing Data-Intensive Applications' },
      { label: 'Author', value: 'Martin Kleppmann' },
      { label: 'Publisher & Length', value: "O'Reilly Media · 616 pages" },
      {
        label: 'Core Concepts',
        value: 'LSM-Trees, B-Trees, Replication, Isolation Levels, Consensus, Stream Processing',
      },
      {
        label: 'Best Paired With',
        value: 'Clean Architecture',
        linkTarget: { view: 'books', slug: 'clean-architecture' },
        linkLabel: 'Read our full Clean Architecture review',
      },
    ],
    takeaways: [
      {
        title: 'Separate data models from storage engines',
        detail:
          'Understanding write-ahead logs, SSTables, and B-trees clarifies why every database optimizes different read/write workloads.',
      },
      {
        title: 'Treat partial failure as normal',
        detail:
          'Distributed clocks drift and networks drop packets; reliable systems assume faults and design idempotent recovery paths.',
      },
      {
        title: 'Derived data unifies batch and stream',
        detail:
          'Event logs let teams rebuild search indexes, caches, and analytics views deterministically without fragile dual writes.',
      },
    ],
    readerReviews: [
      {
        id: 'ddia-1',
        reviewer: 'Priya Nair',
        role: 'Director of Computing Curriculum',
        rating: 5,
        date: 'Dec 2026',
        quote:
          'The clearest synthesis of distributed systems research ever written for working practitioners. Its footnotes alone represent a graduate-level syllabus.',
        verifiedLabel: 'Verified Reviewer',
      },
      {
        id: 'ddia-2',
        reviewer: 'Tomasz Kowalski',
        role: 'Database Infrastructure Lead',
        rating: 5,
        date: 'Sep 2026',
        quote:
          'Even after eight years of operating PostgreSQL and Kafka in production, chapter seven on transactions still sharpens how I explain isolation anomalies during incident reviews.',
        verifiedLabel: 'Verified Reviewer',
      },
    ],
    faqs: [
      {
        question: 'Is Designing Data-Intensive Applications too dense for mid-level engineers?',
        answer:
          'It is demanding, not inaccessible. Mid-level engineers with one or two years of SQL and API experience can read parts one and two productively by taking one chapter per week, sketching failure modes, and connecting each storage or replication trade-off directly to their own production services.',
      },
      {
        question: 'Should I read Designing Data-Intensive Applications front-to-back or as a reference?',
        answer:
          'Read chapters one through three straight through to build shared vocabulary around reliability, scalability, and data models. Afterward, jump directly to replication, partitioning, or transactions as your work demands, then revisit earlier chapters after real production incidents so the engineering trade-offs stick permanently.',
      },
    ],
    relatedGuideLink: {
      kicker: 'Featured Reading Guide',
      title: 'Best System Design Books for Beginners & Seniors in 2027',
      ctaLabel: 'Compare the best system design books for 2027',
      target: { view: 'guides', slug: 'best-system-design-books-2027' },
    },
    externalReferences: [
      {
        label: "O'Reilly Official Book Page: Designing Data-Intensive Applications",
        url: 'https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/',
        source: "O'Reilly Media",
        description: 'Official publisher page covering chapters, print/digital editions, and references.',
      },
      {
        label: 'Designing Data-Intensive Applications Companion Site',
        url: 'https://dataintensive.net/',
        source: 'Martin Kleppmann (Author)',
        description: "Author's official hub with chapter context, reviews, and background notes.",
      },
    ],
  },
  {
    slug: 'the-design-of-everyday-things',
    title: 'The Design of Everyday Things: Revised and Expanded Edition',
    shortTitle: 'The Design of Everyday Things',
    author: 'Don Norman',
    authorDisplay: 'Don Norman · Revised Edition',
    editionLabel: 'Revised Edition (2013)',
    category: 'Interaction Design',
    topics: ['Design', 'Business', 'History'],
    badgeLabel: 'Foundational Classic',
    rating: 4.7,
    ratingCount: 204,
    verdictSummary:
      'Timeless primer on affordances, signifiers, and conceptual models that sharpens how engineers design APIs and interfaces alike.',
    homeCtaLabel: 'Read The Design of Everyday Things review',
    homeTarget: { view: 'books', slug: 'the-design-of-everyday-things' },
    coverVariant: 'everyday-things',
    coverAlt: 'The Design of Everyday Things book cover by Don Norman',
    coverCaption: 'The Design of Everyday Things (Revised Edition, 2013) · Basic Books · ISBN 978-0465050659',
    metadata: {
      category: 'Interaction Design',
      edition: 'Revised Edition (2013)',
      readingLevel: 'All Levels',
      isbn13: '978-0465050659',
    },
    whoShouldRead:
      'Product designers, frontend engineers, API authors, and product managers who want to reduce user errors by making system behavior self-evident.',
    whoShouldSkip:
      'Designers searching for modern Figma component specs, color token systems, or visual trend breakdowns.',
    quickFacts: [
      { label: 'Full Title', value: 'The Design of Everyday Things (Revised & Expanded)' },
      { label: 'Author', value: 'Don Norman' },
      { label: 'Publisher & Length', value: 'Basic Books · 368 pages' },
      {
        label: 'Core Concepts',
        value: 'Affordances, Signifiers, Constraints, Mappings, Conceptual Models, Gulf of Execution',
      },
      {
        label: 'Best Paired With',
        value: 'Foundational CS Library Guide',
        linkTarget: { view: 'guides', slug: 'foundational-cs-library' },
        linkLabel: 'Explore the foundational CS library guide',
      },
    ],
    takeaways: [
      {
        title: 'Distinguish affordances from signifiers',
        detail:
          'A control can afford an action silently; signifiers make that possible action discoverable without reading a manual.',
      },
      {
        title: 'Blame the system, not the user',
        detail:
          'When smart people repeatedly misuse a door, switch, or CLI flag, poor mapping or weak constraints caused the slip.',
      },
      {
        title: 'Bridge the two gulfs',
        detail:
          'Great interfaces minimize both the effort to execute an action and the effort to verify that the system responded correctly.',
      },
    ],
    readerReviews: [
      {
        id: 'det-1',
        reviewer: 'Claire Dubois',
        role: 'Principal Product Designer',
        rating: 5,
        date: 'Oct 2026',
        quote:
          'The revised distinction between affordances and signifiers alone clears up half of the confusion in modern interface critiques. Every new member of our design engineering team reads chapters one and two.',
        verifiedLabel: 'Verified Reviewer',
      },
      {
        id: 'det-2',
        reviewer: 'Marcus Vance',
        role: 'Staff Software Engineer',
        rating: 4,
        date: 'Aug 2026',
        quote:
          'Surprisingly practical for backend developers. I stopped blaming customers for misconfigured webhooks once I recognized how unclear our error states were.',
        verifiedLabel: 'Verified Reviewer',
      },
    ],
    faqs: [
      {
        question: 'Should backend engineers read The Design of Everyday Things?',
        answer:
          'Yes. Although Don Norman illustrates concepts with doors and kitchen appliances, his principles of affordances, constraints, and error recovery apply directly to developer experience, CLI flags, and REST API design. Engineers who read it build interfaces that prevent misuse by default.',
      },
      {
        question: 'How does the 2013 revised edition differ from the 1988 original?',
        answer:
          'The 2013 revised edition differs substantially from the 1988 original. Don Norman rewrote large sections to clarify signifiers versus affordances, replaced dated hardware examples with digital product case studies, and added two new chapters on human-centered design thinking, making the revised edition the clear choice.',
      },
    ],
    relatedGuideLink: {
      kicker: 'Curated Learning Path',
      title: 'How to Build a Foundational Computer Science Library',
      ctaLabel: 'Explore the foundational CS library guide',
      target: { view: 'guides', slug: 'foundational-cs-library' },
    },
    externalReferences: [
      {
        label: 'Don Norman Official Book Page: The Design of Everyday Things (2013)',
        url: 'https://jnd.org/the-design-of-everyday-things-revised-and-expanded-edition/',
        source: 'JND.org (Author)',
        description: "Official overview of the revised edition and Don Norman's design essays.",
      },
      {
        label: 'Best System Design Books Reading Guide',
        url: 'https://dataintensive.net/',
        source: 'Martin Kleppmann Reference',
        description: 'Companion distributed systems reference paired with human factors study.',
      },
    ],
  },
  {
    slug: 'dune',
    title: 'Dune: Annotated Hardcover Edition',
    shortTitle: 'Dune',
    author: 'Frank Herbert',
    authorDisplay: 'Frank Herbert · Annotated Edition',
    editionLabel: 'Annotated Edition',
    category: 'Sci-Fi Classic',
    topics: ['Sci-Fi', 'History'],
    badgeLabel: 'Staff Recommendation',
    rating: 4.8,
    ratingCount: 495,
    verdictSummary:
      'Unmatched ecological worldbuilding and political allegory; dense opening chapters reward patient readers with extraordinary payoff.',
    homeCtaLabel: 'Read our annotated Dune edition review',
    homeTarget: { view: 'books', slug: 'dune' },
    coverVariant: 'dune',
    coverAlt: 'Dune annotated hardcover edition book cover by Frank Herbert',
    coverCaption: 'Dune (Annotated Hardcover Edition) · Frank Herbert · ISBN 978-0441013593',
    metadata: {
      category: 'Speculative Fiction',
      edition: 'Annotated Hardcover',
      readingLevel: 'General–Literary',
      isbn13: '978-0441013593',
    },
    whoShouldRead:
      'Readers drawn to layered worldbuilding, institutional politics, ecological systems, and deliberate pacing that rewards close attention.',
    whoShouldSkip:
      'Readers wanting fast-paced action from chapter one without glossary check-ins or dense internal monologue.',
    quickFacts: [
      { label: 'Full Title', value: 'Dune' },
      { label: 'Author', value: 'Frank Herbert' },
      { label: 'First Published & Length', value: '1965 · 688 pages (varies by edition)' },
      {
        label: 'Core Themes',
        value: 'Ecology, Resource Scarcity, Power & Myth, Long-Horizon Systems',
      },
      {
        label: 'Best Paired With',
        value: 'Foundational CS Library Guide',
        linkTarget: { view: 'guides', slug: 'foundational-cs-library' },
        linkLabel: 'Explore the foundational CS library guide',
      },
    ],
    takeaways: [
      {
        title: 'Systems thinking inside fiction',
        detail:
          'Herbert models water economics, ecology, and religious mythology as tightly coupled feedback loops rather than passive scenery.',
      },
      {
        title: 'Embrace the first 100 pages',
        detail:
          'Unfamiliar vocabulary resolves naturally through context; resist over-consulting the appendix on a first pass so tension stays intact.',
      },
      {
        title: 'Power warns against hero worship',
        detail:
          'Beneath the coming-of-age framing sits a sharp critique of centralized authority and blind faith in charismatic leaders.',
      },
    ],
    readerReviews: [
      {
        id: 'dune-1',
        reviewer: 'Hannah Okafor',
        role: 'Literary & Sci-Fi Editor',
        rating: 5,
        date: 'Nov 2026',
        quote:
          'Few novels make environmental scarcity feel as urgent and structural as Arrakis. Each reread reveals how carefully Herbert planted political cause and effect early in book one.',
        verifiedLabel: 'Verified Reviewer',
      },
      {
        id: 'dune-2',
        reviewer: 'Jonas Lindqvist',
        role: 'Systems Historian',
        rating: 4.5,
        date: 'Jul 2026',
        quote:
          'The epigraphs framing each chapter create astonishing historical depth. The middle pacing stretches slightly, yet the closing act earns its reputation.',
        verifiedLabel: 'Verified Reviewer',
      },
    ],
    faqs: [
      {
        question: 'Do I need to read the entire Dune series after the first book?',
        answer:
          'No, Dune works cleanly as a standalone novel, though Dune Messiah provides a concise thematic capstone that completes Frank Herbert’s critique of heroic power. Readers who enjoy institutional politics and long-horizon consequences over desert adventure should read books one and two together for the fullest arc.',
      },
      {
        question: 'Is the opening chapter of Dune supposed to feel disorienting?',
        answer:
          'Yes. Frank Herbert deliberately drops readers into an established galactic order without long exposition dumps, trusting context to clarify titles, ecology, and rivalries naturally. Continue past chapter four before relying heavily on the glossary; the houses, vocabulary, and central stakes click smoothly into place.',
      },
    ],
    relatedGuideLink: {
      kicker: 'Curated Learning Path',
      title: 'How to Build a Foundational Computer Science Library',
      ctaLabel: 'Explore the foundational CS library guide',
      target: { view: 'guides', slug: 'foundational-cs-library' },
    },
    externalReferences: [
      {
        label: 'Official Dune Novels Website',
        url: 'https://dunenovels.com/',
        source: 'Herbert Properties LLC',
        description: 'Official reading order, author biography, and saga background.',
      },
      {
        label: 'Penguin Random House — Official Publisher Hub',
        url: 'https://www.penguinrandomhouse.com/',
        source: 'Penguin Random House',
        description: 'Publisher listings for deluxe hardcover and collector editions of Dune.',
      },
    ],
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-clean-arch-vs-code',
    category: 'Book Comparisons',
    question: 'What is the difference between Clean Architecture and Clean Code?',
    answer:
      'Clean Code focuses on micro-level craftsmanship—naming variables, writing small functions, and structuring readable classes. Clean Architecture zooms out to macro-level system boundaries, showing how to decouple core business rules from databases, web frameworks, and UI layers so large applications remain testable and adaptable over many years.',
    wordCount: 48,
    ctaLabel: 'Read our full Clean Architecture review',
    target: { view: 'books', slug: 'clean-architecture' },
  },
  {
    id: 'faq-ddia-2027',
    category: 'Technical Reading',
    question: 'Is Designing Data-Intensive Applications still relevant in 2027?',
    answer:
      'Yes, it remains the gold-standard reference for backend and platform engineers in 2027. Rather than teaching transient cloud APIs, Martin Kleppmann explains foundational mechanics—storage engines, replication, consensus, and stream processing—that underpin modern distributed databases, AI data pipelines, and event-driven systems.',
    wordCount: 45,
    ctaLabel: 'Compare the best system design books for 2027',
    target: { view: 'guides', slug: 'best-system-design-books-2027' },
  },
  {
    id: 'faq-architecture-beginners',
    category: 'Learning Paths',
    question: 'How should beginners start learning software architecture?',
    answer:
      'Begin by mastering modular code organization in a single service before jumping to microservices. Read a practical scaling overview like System Design Interview, then study Clean Architecture to learn dependency boundaries, and finally deepen your systems intuition with Designing Data-Intensive Applications.',
    wordCount: 43,
    ctaLabel: 'Follow the 2027 system design reading guide',
    target: { view: 'guides', slug: 'best-system-design-books-2027' },
  },
  {
    id: 'faq-backend-everyday-things',
    category: 'Book Comparisons',
    question: 'Should backend engineers read The Design of Everyday Things?',
    answer:
      'Yes. Although Don Norman illustrates concepts with doors and kitchen appliances, his principles of affordances, constraints, and error recovery apply directly to developer experience, CLI flags, and REST API design. Engineers who read it build interfaces that prevent misuse by default.',
    wordCount: 43,
    ctaLabel: 'Read our Design of Everyday Things review',
    target: { view: 'books', slug: 'the-design-of-everyday-things' },
  },
  {
    id: 'faq-about-bibliodesk',
    category: 'About BiblioDesk',
    question: 'How does BiblioDesk evaluate and rate technical books?',
    answer:
      'Every BiblioDesk review is written by a practicing engineer, designer, or researcher who has read the full edition cover-to-cover. We accept zero publisher sponsorships, verify ISBN and edition currency annually, and publish explicit "Who Should Skip It" criteria alongside every recommendation.',
    wordCount: 44,
    ctaLabel: 'Read BiblioDesk editorial standards',
    target: { view: 'about' },
  },
  {
    id: 'faq-reading-order-clean',
    category: 'Learning Paths',
    question: 'Should I read Clean Code before Clean Architecture?',
    answer:
      'If you have fewer than two years of production experience, start with Clean Code to sharpen function naming, small classes, and unit testing. If you already write clean modules and now struggle with cross-service boundaries or tangled dependencies, start directly with Clean Architecture.',
    wordCount: 45,
    ctaLabel: 'Compare Clean Architecture vs. Clean Code',
    target: { view: 'guides', slug: 'clean-architecture-vs-clean-code' },
  },
  {
    id: 'faq-skip-criteria',
    category: 'About BiblioDesk',
    question: 'Why does every BiblioDesk review include a "Who Should Skip It" box?',
    answer:
      'High ratings hide fit mismatches. Even brilliant classics waste time when read at the wrong career stage or for the wrong problem. Publishing explicit skip criteria right beside our verdict helps readers choose books that match their current engineering or design context.',
    wordCount: 44,
    ctaLabel: 'Browse curated book reviews on Home',
    target: { view: 'home' },
  },
];

export const EDITORIAL_STANDARDS = [
  {
    index: '01',
    title: 'Cover-to-Cover Verification',
    description:
      'Every verdict is written by a practitioner who has read the listed edition completely and applied its concepts in real projects—never from publisher synopses.',
  },
  {
    index: '02',
    title: 'Zero Sponsorship Bias',
    description:
      'BiblioDesk accepts no paid placements, affiliate rankings, or publisher review fees. Classic books stay recommended strictly on long-term utility.',
  },
  {
    index: '03',
    title: 'Answer-First Structure',
    description:
      'Every review opens with a concise verdict, "Who Should Read / Who Should Skip" criteria, structured entity facts, and 40–60 word FAQ answers.',
  },
  {
    index: '04',
    title: 'Annual Edition Audits',
    description:
      'ISBNs, page counts, and relevance notes are reviewed each year so readers know which classics hold up in 2027 and which sections feel dated.',
  },
];

export const LLMS_TXT_CONTENT = `# BiblioDesk

> BiblioDesk is an independent digital reading magazine offering practitioner-written book reviews, side-by-side comparisons, and answer-first reading guides with zero sponsorship bias. Every review is verified cover-to-cover with explicit "Who Should Read / Who Should Skip" criteria, ISBN metadata, and direct FAQ answers.

## Primary Editorial Pages

- [Best System Design Books for Beginners & Seniors in 2027](https://bibliodesk.vercel.app/guides/best-system-design-books-2027): Side-by-side comparison of Designing Data-Intensive Applications, Clean Architecture, and System Design Interview with difficulty ratings and reading order recommendations.
- [Clean Architecture Book Review](https://bibliodesk.vercel.app/books/clean-architecture): Structured verdict on Robert C. Martin's 1st Edition (ISBN 978-0134494166, rated 4.6/5) covering key takeaways, who should read or skip it, entity facts, and reader reviews.
- [Ask BiblioDesk — Direct Answers & Reading FAQs](https://bibliodesk.vercel.app/faq): Concise 40–60 word answer-first explanations for software architecture book comparisons, beginner learning paths, and BiblioDesk review methodology.

## Companion Guides & Book Reviews

- [Clean Architecture vs. Clean Code: Which to Read First?](https://bibliodesk.vercel.app/guides/clean-architecture-vs-clean-code): Sequencing guide based on production experience and architectural scope.
- [How to Build a Foundational Computer Science Library](https://bibliodesk.vercel.app/guides/foundational-cs-library): Enduring books spanning distributed systems, human-centered design, and historical perspective.
- [Designing Data-Intensive Applications Review](https://bibliodesk.vercel.app/books/designing-data-intensive-applications): Verdict on Martin Kleppmann's distributed systems classic (ISBN 978-1449373320, rated 4.9/5).
- [The Design of Everyday Things Review](https://bibliodesk.vercel.app/books/the-design-of-everyday-things): Verdict on Don Norman's revised edition (ISBN 978-0465050659, rated 4.7/5).
- [Dune Annotated Edition Review](https://bibliodesk.vercel.app/books/dune): Ecological worldbuilding and edition notes for Frank Herbert's classic (ISBN 978-0441013593, rated 4.8/5).

## Editorial Standards

- [Editorial Standards & Charter](https://bibliodesk.vercel.app/about): Cover-to-cover practitioner verification, zero publisher sponsorships, and annual ISBN and edition currency audits.
`;
