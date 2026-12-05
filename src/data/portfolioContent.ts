import type { Locale, PortfolioCopy } from '../types/portfolio';

export const EXTERNAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/altin-gashi-90b9b0282/',
  github: 'https://github.com/CodeKING-Tini',
  githubUserApi: 'https://api.github.com/users/CodeKING-Tini',
  githubReposApi: 'https://api.github.com/users/CodeKING-Tini/repos?sort=updated&per_page=6',
  email: 'altin.gashi6@student.uni-pr.edu',
  inspirationLinkedin: 'https://www.linkedin.com/in/celestinotavio/',
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_ai_workspace_1796483423236.jpg';

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioCopy> = {
  en: {
    metaTitle: 'Altin Gashi — AI Engineering Portfolio',
    nav: {
      about: 'Biography',
      projects: 'Projects',
      notes: 'Notes',
      skills: 'Skills',
      connectCta: 'Connect',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    languageSwitcherLabel: 'Language',
    hero: {
      institutionLine: 'University of Prishtina · Computer & Electrical Engineering',
      headline: 'Engineering AI systems with hardware discipline and global ambition.',
      subheadline:
        'I am Altin Gashi, a first-year Computer and Electrical Engineering student building foundational mastery across neural networks, Python/C++ systems, and applied LLM automation.',
      primaryCta: 'Explore Projects',
      secondaryCta: 'View LinkedIn Profile',
      imageCaption: 'Prishtina Studio · Hardware prototypes, neural math notes, and systems code.',
      imageAlt: 'Minimalist monochrome engineering desk with laptop, circuit board prototype, and technical notebook.',
      metrics: [
        { value: 'Year 01', label: 'Computer & Electrical Engineering, UP' },
        { value: '3 Languages', label: 'Albanian, English, and German fluency' },
        { value: 'AI + Hardware', label: 'Bridging silicon fundamentals with intelligence' },
        { value: 'Open Learning', label: 'Documenting systems architecture in public' },
      ],
    },
    about: {
      kicker: 'Biography & Ethos',
      heading: 'Grounded in electrical fundamentals, driven by high-impact AI.',
      mottoQuote: '“Learn deeply from first principles, build reliable systems, and share every breakthrough openly.”',
      mottoAttribution: 'Personal engineering ethos · Inspired by the Create, Code & Share spirit of Otávio Celestino',
      paragraphs: [
        'As a first-year Computer and Electrical Engineering student at the University of Prishtina, I study how computation works from physical logic gates and differential equations all the way up to modern artificial intelligence architectures.',
        'My ambition is straightforward: to create meaningful AI systems that solve real human and industrial problems at scale. Rather than treating machine learning as a black box, I focus on understanding the mathematical and systems foundations underneath every model.',
        'Following the open technical culture championed by engineers like Otávio Celestino, I treat writing, modular experimentation, and clean code architecture as essential habits from day one of my career.',
      ],
      milestonesHeading: 'Academic & Engineering Trajectory',
      milestones: [
        {
          period: '2026 — Present',
          title: 'B.Sc. Computer & Electrical Engineering',
          institution: 'University of Prishtina (FIEK)',
          detail: 'Core coursework in linear algebra, circuit theory, digital logic design, and structured C++ programming.',
        },
        {
          period: '2025 — Present',
          title: 'Applied AI & LLM Agent Prototyping',
          institution: 'Independent Research & Open Source',
          detail: 'Designing deterministic tool-calling workflows, retrieval pipelines, and compact neural network classifiers.',
        },
        {
          period: 'Ongoing',
          title: 'Public Technical Writing & Systems Notes',
          institution: 'Engineering Journal',
          detail: 'Publishing clear breakdowns connecting electrical engineering theory with modern software and AI engineering.',
        },
      ],
    },
    projects: {
      kicker: 'Selected Works',
      heading: 'Curated AI architectures and live GitHub repositories.',
      intro:
        'Each project below pairs a concrete engineering constraint with clean, modular design. Select any showcase to inspect its system architecture.',
      filters: [
        { id: 'all', label: 'All Projects' },
        { id: 'llms', label: 'LLMs & Agents' },
        { id: 'neural', label: 'Neural Networks' },
        { id: 'systems', label: 'Systems & Hardware' },
      ],
      openProjectLabel: 'Inspect Architecture',
      emptyFilterMessage: 'No curated projects match this filter yet.',
      resetFilterLabel: 'Show All Projects',
      modal: {
        closeLabel: 'Close modal',
        problemHeading: 'Engineering Challenge',
        architectureHeading: 'System Architecture',
        outcomeHeading: 'Key Insights & Outcome',
        stackHeading: 'Core Stack',
        viewOnGithub: 'GitHub Profile',
      },
      items: [
        {
          id: 'study-agent-orchestrator',
          index: '01',
          category: 'llms',
          year: '2026',
          title: 'Structured Academic Research Agent',
          categoryLabel: 'LLMs & Agents',
          summary:
            'A deterministic multi-step workflow that synthesizes engineering lecture notes, verifies mathematical formulas, and generates spaced-repetition study briefs.',
          problem:
            'Generic chat prompts often hallucinate derivations when assisting with electrical engineering and linear algebra coursework.',
          architecture:
            'Separates retrieval, formula verification, and synthesis into typed pipeline stages with strict JSON schema validation in Python and TypeScript.',
          outcome:
            'Eliminates ungrounded claims by forcing citation-linked source excerpts before generating concise study summaries.',
          stack: ['Python', 'TypeScript', 'Structured Tool Calling', 'Schema Validation'],
          image: '/src/assets/images/project_agent_orchestrator_1796483421990.jpg',
          imageAlt: 'Monochrome architectural photograph of interlocking brushed steel blocks and optical glass prisms.',
          repoUrl: EXTERNAL_LINKS.github,
        },
        {
          id: 'neural-signal-classifier',
          index: '02',
          category: 'neural',
          year: '2026',
          title: 'First-Principles Neural Signal Classifier',
          categoryLabel: 'Neural Networks',
          summary:
            'An interpretable feedforward and convolutional model built from scratch in NumPy and PyTorch to classify noisy waveform and sensor patterns.',
          problem:
            'High-level ML abstractions hide how gradient flow, weight initialization, and regularization behave under real sensor noise.',
          architecture:
            'Implements custom forward/backward passes first in vectorized NumPy, then benchmarks convergence stability against modular PyTorch layers.',
          outcome:
            'Demonstrates clear decision boundaries and ablation curves across learning rates and batch normalization strategies.',
          stack: ['Python', 'PyTorch', 'NumPy', 'Linear Algebra'],
          image: '/src/assets/images/project_neural_architecture_1796483421076.jpg',
          imageAlt: 'High-contrast monochrome light diffraction lines over dark anodized aluminum plates.',
          repoUrl: EXTERNAL_LINKS.github,
        },
        {
          id: 'edge-telemetry-bridge',
          index: '03',
          category: 'systems',
          year: '2026',
          title: 'Real-Time Microcontroller Telemetry Bridge',
          categoryLabel: 'Systems & Hardware',
          summary:
            'Low-latency C++ serial packet parser and local dashboard stream connecting embedded ADC sensor readings to automated anomaly alerts.',
          problem:
            'Bridging raw microcontroller hardware streams with modern AI inference services requires deterministic framing and zero-allocation parsing.',
          architecture:
            'Uses a ring-buffer binary frame decoder in C++17 feeding a lightweight Python inference worker over structured IPC.',
          outcome:
            'Maintains predictable sub-millisecond frame decoding while isolating hardware timing from downstream analysis.',
          stack: ['C++17', 'Embedded Systems', 'Ring Buffers', 'Python'],
          image: '/src/assets/images/project_embedded_hardware_1796483422170.jpg',
          imageAlt: 'Minimalist black-and-white top-down view of a custom microcontroller PCB and aluminum enclosure.',
          repoUrl: EXTERNAL_LINKS.github,
        },
        {
          id: 'trilingual-knowledge-index',
          index: '04',
          category: 'llms',
          year: '2026',
          title: 'Trilingual Engineering Glossary & Retrieval Engine',
          categoryLabel: 'LLMs & Agents',
          summary:
            'Cross-lingual technical search system aligning Computer & Electrical Engineering terminology across Albanian, English, and German.',
          problem:
            'Engineering students working across Prishtina, global English papers, and German technical standards lose precision across translations.',
          architecture:
            'Pairs normalized domain glossaries with semantic similarity scoring and clean TypeScript query filtering.',
          outcome:
            'Enables fast cross-language lookup for circuit, algorithm, and neural architecture terminology without ambiguity.',
          stack: ['TypeScript', 'Semantic Retrieval', 'i18n Architecture', 'Applied Automation'],
          repoUrl: EXTERNAL_LINKS.github,
        },
      ],
    },
    github: {
      heading: 'Live GitHub Activity',
      subheading: 'Synchronized directly with github.com/CodeKING-Tini',
      loadingText: 'Fetching public repositories from GitHub...',
      emptyTitle: 'Fresh open-source workspace ready for first public commits',
      emptyDescription:
        'My CodeKING-Tini GitHub profile is live and connected. As I finalize and clean up my first-year AI and C++ coursework repositories, they will appear here automatically.',
      errorRateLimit: 'GitHub API rate limit reached momentarily. You can inspect repositories directly on GitHub.',
      errorNotFound: 'GitHub profile could not be reached right now.',
      errorNetwork: 'Unable to reach GitHub right now. Check your connection or retry.',
      retryLabel: 'Retry Sync',
      visitProfileLabel: 'Open GitHub Profile',
      reposCountLabel: 'Public Repos',
      followersCountLabel: 'Followers',
      noDescriptionFallback: 'Repository initialized on GitHub without a summary description yet.',
      updatedLabel: 'Updated',
    },
    notes: {
      kicker: 'Engineering Notes',
      heading: 'Writing to clarify systems, architecture, and AI fundamentals.',
      intro:
        'Inspired by HunCoding’s practical teaching ethos—short technical monographs translating classroom theory and architecture experiments into clear takeaways.',
      readArticleLabel: 'Read Note',
      closeLabel: 'Close article',
      takeawayLabel: 'Core Principle',
      items: [
        {
          id: 'note-circuits-to-tensors',
          index: '01',
          topic: 'Foundations · Electrical Engineering & AI',
          publishedDate: 'November 2026',
          readTimeMinutes: 4,
          title: 'From Logic Gates and Linear Systems to Neural Computation',
          excerpt:
            'Why studying Computer and Electrical Engineering provides an unfair advantage when reasoning about matrix multiplications, hardware throughput, and neural architectures.',
          keyTakeaway:
            'Intelligence at scale is constrained by memory bandwidth, numerical precision, and hardware topology—not just model size.',
          sections: [
            {
              heading: '1. Hardware Reality Shapes Model Design',
              body: 'Every forward pass in a neural network reduces to weighted sums and non-linear activations moving through memory hierarchies. Understanding combinational logic and signal propagation makes concepts like quantization and parallel tensor ops intuitive rather than abstract.',
            },
            {
              heading: '2. Why First Principles Beat Framework Memorization',
              body: 'Frameworks evolve every twelve months, whereas linear algebra, probability, and systems architecture remain constant. Writing small gradient steps by hand before reaching for PyTorch builds lasting diagnostic intuition.',
              codeSnippet: 'y_hat = sigmoid(W @ x + b)\ngrad_W = np.outer(y_hat - y, x)',
            },
          ],
        },
        {
          id: 'note-deterministic-agents',
          index: '02',
          topic: 'Architecture · LLMs & Automation',
          publishedDate: 'November 2026',
          readTimeMinutes: 5,
          title: 'Designing Deterministic Boundaries Around Probabilistic LLMs',
          excerpt:
            'How clean software architecture patterns—typed interfaces, strict schemas, and isolated tool calls—turn unpredictable language models into dependable engineering tools.',
          keyTakeaway:
            'Keep the language model inside a strictly typed boundary; validate every tool input and output in deterministic code.',
          sections: [
            {
              heading: '1. Separate Reasoning From Execution',
              body: 'Drawing inspiration from clean architecture principles taught across modern backend engineering communities, an AI agent should never mutate state directly without passing through a deterministic validation layer.',
            },
            {
              heading: '2. Fail Loudly With Typed Contracts',
              body: 'Whether orchestrating in TypeScript or Python, wrapping model tool calls in explicit schema checks prevents silent cascading failures in multi-step automation pipelines.',
              codeSnippet: 'interface ToolResult {\n  verified: boolean;\n  citations: string[];\n}',
            },
          ],
        },
        {
          id: 'note-cpp-systems-discipline',
          index: '03',
          topic: 'Systems · C++ & Python',
          publishedDate: 'October 2026',
          readTimeMinutes: 4,
          title: 'Pairing Python Velocity With C++ Systems Discipline',
          excerpt:
            'Lessons from first-year systems programming on memory layout, algorithmic complexity, and why high-impact AI engineers think across both high-level orchestration and low-level execution.',
          keyTakeaway:
            'Prototype rapidly in Python, but understand memory ownership and latency budgets like a C++ systems engineer.',
          sections: [
            {
              heading: '1. Respecting Memory and Cache Locality',
              body: 'When processing thousands of telemetry samples or embedding vectors, contiguous memory allocation and zero-copy interfaces dictate real-world latency far more than micro-syntax tweaks.',
            },
            {
              heading: '2. Building Habits That Scale',
              body: 'Writing clean, well-tested helper functions early in university establishes the engineering discipline needed for production AI infrastructure later.',
            },
          ],
        },
      ],
    },
    skills: {
      kicker: 'Technical Capabilities',
      heading: 'Core stack across AI, systems software, and engineering fundamentals.',
      intro:
        'Focused depth in the technologies powering modern intelligent systems, supported by formal engineering training.',
      groups: [
        {
          id: 'ml-nn',
          index: '01',
          title: 'Machine Learning & Neural Networks',
          description: 'Mathematical intuition and practical model experimentation from scratch to modern frameworks.',
          skills: [
            'PyTorch & NumPy',
            'Backpropagation & Gradient Descent',
            'Feedforward & CNN Architectures',
            'Loss Evaluation & Regularization',
            'Linear Algebra & Calculus',
          ],
        },
        {
          id: 'systems-languages',
          index: '02',
          title: 'Python, C++ & TypeScript Systems',
          description: 'Multi-paradigm engineering spanning low-level performance, scientific computing, and typed web apps.',
          skills: [
            'Python (Data & Automation)',
            'C++ (Algorithms & Memory)',
            'TypeScript & React',
            'Data Structures & Complexity',
            'Git, Linux & Modular Architecture',
          ],
        },
        {
          id: 'llm-agents',
          index: '03',
          title: 'LLMs, AI Agents & Applied Automation',
          description: 'Building structured, reliable AI workflows that connect reasoning models with real-world tools.',
          skills: [
            'Structured Tool Calling',
            'Retrieval-Augmented Workflows (RAG)',
            'Prompt & Context Engineering',
            'Schema-Validated Pipelines',
            'Automated Task Orchestration',
          ],
        },
        {
          id: 'ce-ee-core',
          index: '04',
          title: 'Computer & Electrical Engineering Core',
          description: 'First-principles university training uniting hardware behavior with software execution.',
          skills: [
            'Digital Logic & Boolean Systems',
            'Circuit Analysis Fundamentals',
            'Embedded Telemetry Concepts',
            'Discrete Mathematics',
            'Technical Documentation (EN / SQ / DE)',
          ],
        },
      ],
    },
    connect: {
      kicker: 'Connect & Profiles',
      heading: 'Open to ambitious AI projects, mentorship, and engineering collaboration.',
      description:
        'Explore my professional background on LinkedIn, follow upcoming repositories on GitHub, or reach out directly via university email.',
      linkedinTitle: 'LinkedIn',
      linkedinSubtitle: 'Academic background, updates & professional network',
      githubTitle: 'GitHub · CodeKING-Tini',
      githubSubtitle: 'Source code, experiments & upcoming open-source work',
      emailLabel: 'Direct Email',
      copyEmailLabel: 'Copy Email',
      copiedEmailLabel: 'Copied',
      openProfileLabel: 'Open Profile',
    },
    footer: {
      copyright: 'Altin Gashi',
      motto: 'Learn · Build · Share',
      location: 'University of Prishtina · Kosovo',
    },
  },

  sq: {
    metaTitle: 'Altin Gashi — Portofoli i Inxhinierisë së AI',
    nav: {
      about: 'Biografia',
      projects: 'Projektet',
      notes: 'Shënime',
      skills: 'Aftësitë',
      connectCta: 'Kontakto',
      menuOpen: 'Hap menunë e navigimit',
      menuClose: 'Mbyll menunë e navigimit',
    },
    languageSwitcherLabel: 'Gjuha',
    hero: {
      institutionLine: 'Universiteti i Prishtinës · Inxhinieri Kompjuterike dhe Elektrike',
      headline: 'Ndërtoj sisteme AI me disiplinë inxhinierike dhe ambicie globale.',
      subheadline:
        'Jam Altin Gashi, student i vitit të parë në Inxhinieri Kompjuterike dhe Elektrike, i fokusuar në rrjetet neurale, sistemet Python/C++ dhe automatizimin e aplikuar me LLM.',
      primaryCta: 'Shiko Projektet',
      secondaryCta: 'Profili në LinkedIn',
      imageCaption: 'Studio Prishtinë · Prototipe harduerike, shënime matematike dhe kod sistemesh.',
      imageAlt: 'Tavolinë minimaliste bardh e zi e inxhinierisë me laptop, pllakë qarku dhe fletore teknike.',
      metrics: [
        { value: 'Viti 01', label: 'Inxhinieri Kompjuterike & Elektrike, UP' },
        { value: '3 Gjuhë', label: 'Shqip, Anglisht dhe Gjermanisht' },
        { value: 'AI + Harduer', label: 'Lidhja e elektronikës me inteligjencën' },
        { value: 'Mësim i Hapur', label: 'Dokumentimi i arkitekturës në publik' },
      ],
    },
    about: {
      kicker: 'Biografia & Etika',
      heading: 'Rrënjosur në bazat elektrike, i shtyrë nga AI me ndikim të lartë.',
      mottoQuote: '“Mëso thellë nga parimet bazë, ndërto sisteme të besueshme dhe ndaj çdo zbulim hapur.”',
      mottoAttribution: 'Etikë personale inxhinierike · Frymëzuar nga fryma Krijo, Kodo & Ndaj e Otávio Celestino',
      paragraphs: [
        'Si student i vitit të parë në Inxhinieri Kompjuterike dhe Elektrike në Universitetin e Prishtinës, studioj se si funksionon llogaritja nga portat logjike fizike dhe ekuacionet diferenciale deri te arkitekturat moderne të inteligjencës artificiale.',
        'Ambicia ime është e qartë: të krijoj sisteme AI me ndikim të madh që zgjidhin probleme reale njerëzore dhe industriale. Në vend që ta trajtoj mësimin makinerik si kuti të zezë, fokusohem te matematika dhe sistemet nën çdo model.',
        'Duke ndjekur kulturën e hapur teknike të inxhinierëve si Otávio Celestino, shkrimin teknik, eksperimentimin modular dhe arkitekturën e pastër të kodit i trajtoj si zakone thelbësore që nga dita e parë.',
      ],
      milestonesHeading: 'Rrugëtimi Akademik & Inxhinierik',
      milestones: [
        {
          period: '2026 — Sot',
          title: 'B.Sc. Inxhinieri Kompjuterike & Elektrike',
          institution: 'Universiteti i Prishtinës (FIEK)',
          detail: 'Lëndët bazë në algjebër lineare, teori qarqesh, logjikë digjitale dhe programim të strukturuar në C++.',
        },
        {
          period: '2025 — Sot',
          title: 'Prototipim i Aplikuar i AI & Agjentëve LLM',
          institution: 'Kërkim i Pavarur & Open Source',
          detail: 'Projektimi i rrjedhave deterministe me thirrje mjetesh, sistemeve të kërkimit dhe klasifikuesve neuralë.',
        },
        {
          period: 'Vazhdimisht',
          title: 'Shkrime Teknike & Shënime Sistemesh',
          institution: 'Ditar Inxhinierik',
          detail: 'Publikimi i analizave të qarta që lidhin teorinë e inxhinierisë elektrike me zhvillimin modern të AI.',
        },
      ],
    },
    projects: {
      kicker: 'Punime të Përzgjedhura',
      heading: 'Arkitektura AI të kuruara dhe depo live në GitHub.',
      intro:
        'Çdo projekt më poshtë kombinon një sfidë konkrete inxhinierike me dizajn të pastër modular. Zgjidhni cilindo projekt për të inspektuar arkitekturën e tij.',
      filters: [
        { id: 'all', label: 'Të gjitha' },
        { id: 'llms', label: 'LLM & Agjentë' },
        { id: 'neural', label: 'Rrjete Neurale' },
        { id: 'systems', label: 'Sisteme & Harduer' },
      ],
      openProjectLabel: 'Shiko Arkitekturën',
      emptyFilterMessage: 'Nuk ka ende projekte të kuruara për këtë filtër.',
      resetFilterLabel: 'Shfaq të gjitha projektet',
      modal: {
        closeLabel: 'Mbyll dritaren',
        problemHeading: 'Sfida Inxhinierike',
        architectureHeading: 'Arkitektura e Sistemit',
        outcomeHeading: 'Rezultati & Përfundimet',
        stackHeading: 'Teknologjitë Kryesore',
        viewOnGithub: 'Profili GitHub',
      },
      items: [
        {
          id: 'study-agent-orchestrator',
          index: '01',
          category: 'llms',
          year: '2026',
          title: 'Agjent i Strukturuar për Kërkim Akademik',
          categoryLabel: 'LLM & Agjentë',
          summary:
            'Një rrjedhë deterministe me shumë hapa që sintetizon shënimet e ligjëratave, verifikon formulat matematikore dhe gjeneron përmbledhje studimore.',
          problem:
            'Bisedat gjenerike me modele gjuhësore shpesh gabojnë në derivimet e inxhinierisë elektrike dhe algjebrës lineare.',
          architecture:
            'Ndan kërkimin e burimeve, verifikimin e formulave dhe sintezën në faza të tipizuara me validim strikt JSON në Python dhe TypeScript.',
          outcome:
            'Eliminon pohimet e pabazuara duke detyruar referenca të verifikuara para krijimit të përmbledhjeve.',
          stack: ['Python', 'TypeScript', 'Tool Calling', 'Validim Skemash'],
          image: '/src/assets/images/project_agent_orchestrator_1796483421990.jpg',
          imageAlt: 'Fotografi arkitekturore bardh e zi me blloqe çeliku dhe prizma qelqi optik.',
          repoUrl: EXTERNAL_LINKS.github,
        },
        {
          id: 'neural-signal-classifier',
          index: '02',
          category: 'neural',
          year: '2026',
          title: 'Klasifikues Neural i Sinjaleve nga Parimet Bazë',
          categoryLabel: 'Rrjete Neurale',
          summary:
            'Model i interpretueshëm i ndërtuar nga e para në NumPy dhe PyTorch për të klasifikuar sinjale dhe matje sensorësh me zhurmë.',
          problem:
            'Abstraksionet e larta fshehin mënyrën se si funksionojnë gradientët, inicializimi i peshave dhe rregullarizimi nën zhurmë reale.',
          architecture:
            'Implementon kalimet forward/backward në NumPy vektorial dhe krahason stabilitetin me shtresat modulare në PyTorch.',
          outcome:
            'Tregon kufij të qartë vendimmarrjeje dhe kurba konvergjence përmes strategjive të ndryshme të normalizimit.',
          stack: ['Python', 'PyTorch', 'NumPy', 'Algjebër Lineare'],
          image: '/src/assets/images/project_neural_architecture_1796483421076.jpg',
          imageAlt: 'Vija gjeometrike të difraksionit të dritës mbi pllaka alumini të anodizuar.',
          repoUrl: EXTERNAL_LINKS.github,
        },
        {
          id: 'edge-telemetry-bridge',
          index: '03',
          category: 'systems',
          year: '2026',
          title: 'Urë Telemetrie në Kohë Reale për Mikrokontrollerë',
          categoryLabel: 'Sisteme & Harduer',
          summary:
            'Dekodues paketash serike në C++ me vonesë të ulët që lidh leximet e sensorëve ADC me sinjalizimin e anomalive në AI.',
          problem:
            'Lidhja e rrjedhave të papërpunuara të harduerit me shërbimet e inferencës AI kërkon dekodim determinist pa alokime të panevojshme.',
          architecture:
            'Përdor një dekodues binar me ring-buffer në C++17 që ushqen një proces të lehtë inferencash në Python.',
          outcome:
            'Ruan dekodim nën një milisekondë duke izoluar kohëzgjatjen e harduerit nga analiza e mëtejshme.',
          stack: ['C++17', 'Sisteme të Ngulitura', 'Ring Buffers', 'Python'],
          image: '/src/assets/images/project_embedded_hardware_1796483422170.jpg',
          imageAlt: 'Pamje bardh e zi nga lart e një pllake mikrokontrolleri dhe kase alumini.',
          repoUrl: EXTERNAL_LINKS.github,
        },
        {
          id: 'trilingual-knowledge-index',
          index: '04',
          category: 'llms',
          year: '2026',
          title: 'Indeks dhe Kërkues Teknik Trigjuhësh',
          categoryLabel: 'LLM & Agjentë',
          summary:
            'Sistem kërkimi teknik që lidh terminologjinë e Inxhinierisë Kompjuterike dhe Elektrike në Shqip, Anglisht dhe Gjermanisht.',
          problem:
            'Studentët që punojnë mes Prishtinës, literaturës angleze dhe standardeve gjermane humbasin saktësinë terminologjike.',
          architecture:
            'Kombinon fjalorë të normalizuar teknikë me vlerësim semantik dhe filtra të shpejtë në TypeScript.',
          outcome:
            'Mundëson kërkim të shpejtë ndër-gjuhësor për konceptet e qarqeve, algoritmeve dhe arkitekturave neurale.',
          stack: ['TypeScript', 'Kërkim Semantik', 'Arkitekturë i18n', 'Automatizim'],
          repoUrl: EXTERNAL_LINKS.github,
        },
      ],
    },
    github: {
      heading: 'Aktiviteti Live në GitHub',
      subheading: 'Sinkronizuar drejtpërdrejt me github.com/CodeKING-Tini',
      loadingText: 'Duke ngarkuar depot publike nga GitHub...',
      emptyTitle: 'Hapësirë e re open-source gati për komitet e para publike',
      emptyDescription:
        'Profili im CodeKING-Tini në GitHub është aktiv dhe i lidhur. Ndërsa përfundoj dhe pastroj projektet e vitit të parë në AI dhe C++, depot publike do të shfaqen këtu automatikisht.',
      errorRateLimit: 'Limiti i kërkesave në GitHub API u arrit përkohësisht. Mund t’i shihni depot direkt në GitHub.',
      errorNotFound: 'Profili në GitHub nuk u arrit dot tani.',
      errorNetwork: 'Lidhja me GitHub dështoi. Kontrolloni rrjetin ose provoni përsëri.',
      retryLabel: 'Provo Përsëri',
      visitProfileLabel: 'Hap Profilin GitHub',
      reposCountLabel: 'Depo Publike',
      followersCountLabel: 'Ndjekës',
      noDescriptionFallback: 'Depo e inicializuar në GitHub pa përshkrim të plotë ende.',
      updatedLabel: 'Përditësuar',
    },
    notes: {
      kicker: 'Shënime Inxhinierike',
      heading: 'Shkruaj për të qartësuar sistemet, arkitekturën dhe bazat e AI.',
      intro:
        'Frymëzuar nga qasja praktike e HunCoding—monografi të shkurtra teknike që kthejnë teorinë e fakultetit dhe eksperimentet në mësime të qarta.',
      readArticleLabel: 'Lexo Shënimin',
      closeLabel: 'Mbyll artikullin',
      takeawayLabel: 'Parimi Kryesor',
      items: [
        {
          id: 'note-circuits-to-tensors',
          index: '01',
          topic: 'Bazat · Inxhinieria Elektrike & AI',
          publishedDate: 'Nëntor 2026',
          readTimeMinutes: 4,
          title: 'Nga Portat Logjike dhe Sistemet Lineare te Llogaritja Neurale',
          excerpt:
            'Pse studimi i Inxhinierisë Kompjuterike dhe Elektrike jep avantazh të jashtëzakonshëm kur analizon shumëzimin e matricave, shpejtësinë e harduerit dhe arkitekturat neurale.',
          keyTakeaway:
            'Inteligjenca në shkallë të gjerë kufizohet nga memoria, saktësia numerike dhe topologjia e harduerit—jo vetëm madhësia e modelit.',
          sections: [
            {
              heading: '1. Realiteti i Harduerit Formëson Modelin',
              body: 'Çdo kalim forward në një rrjet neural reduktohet në shuma të peshuara dhe aktivizime jolineare nëpër hierarkinë e memories. Kuptimi i logjikës kombinuese e bën kuptimin e kuantizimit dhe operacioneve tensoriale shumë intuitiv.',
            },
            {
              heading: '2. Parimet Bazë Mbi Memorizimin e Librarive',
              body: 'Libraritë ndryshojnë çdo vit, ndërsa algjebra lineare, probabiliteti dhe arkitektura e sistemeve mbeten të pandryshuara. Shkrimi i hapave të gradientit me dorë para përdorimit të PyTorch ndërton intuitë të qëndrueshme diagnostikuese.',
              codeSnippet: 'y_hat = sigmoid(W @ x + b)\ngrad_W = np.outer(y_hat - y, x)',
            },
          ],
        },
        {
          id: 'note-deterministic-agents',
          index: '02',
          topic: 'Arkitektura · LLM & Automatizimi',
          publishedDate: 'Nëntor 2026',
          readTimeMinutes: 5,
          title: 'Vendosja e Kufijve Deterministë Rreth Modeleve Probabilistike',
          excerpt:
            'Si modelet e arkitekturës së pastër—ndërfaqet e tipizuara, skemat strikte dhe thirrjet e izoluara—i kthejnë LLM-të në mjete të besueshme inxhinierike.',
          keyTakeaway:
            'Mbajeni modelin gjuhësor brenda një kufiri strikt të tipizuar; verifikoni çdo hyrje dhe dalje në kod determinist.',
          sections: [
            {
              heading: '1. Ndani Arsyetimin nga Ekzekutimi',
              body: 'Frymëzuar nga parimet e arkitekturës së pastër në komunitetet moderne të backend-it, një agjent AI nuk duhet të ndryshojë gjendjen direkt pa kaluar nëpër një shtresë verifikimi.',
            },
            {
              heading: '2. Kontrata të Tipizuara Kundër Gabimeve të Heshtura',
              body: 'Qoftë në TypeScript apo Python, kontrolli i skemave për çdo thirrje mjeti parandalon dështimet zinxhirore në proceset e automatizuara.',
              codeSnippet: 'interface ToolResult {\n  verified: boolean;\n  citations: string[];\n}',
            },
          ],
        },
        {
          id: 'note-cpp-systems-discipline',
          index: '03',
          topic: 'Sisteme · C++ & Python',
          publishedDate: 'Tetor 2026',
          readTimeMinutes: 4,
          title: 'Kombinimi i Shpejtësisë së Python me Disiplinën e C++',
          excerpt:
            'Mësime nga programimi i vitit të parë mbi menaxhimin e memories, kompleksitetin algoritmik dhe rëndësinë e mendimit sistemor në AI.',
          keyTakeaway:
            'Prototiponi shpejt në Python, por kuptoni strukturën e memories dhe buxhetin e vonesës si një inxhinier C++.',
          sections: [
            {
              heading: '1. Respektimi i Memories dhe Cache-it',
              body: 'Kur përpunohen mijëra mostra telemetrie ose vektorë, alokimi i vazhdueshëm në memorie përcakton shpejtësinë reale shumë më tepër sesa detajet e sintaksës.',
            },
            {
              heading: '2. Zakone që Shkallëzohen',
              body: 'Ndërtimi i funksioneve të pastra dhe të testuara që në vitin e parë krijon disiplinën e duhur për infrastrukturën e AI në prodhim.',
            },
          ],
        },
      ],
    },
    skills: {
      kicker: 'Aftësitë Teknike',
      heading: 'Baza teknologjike në AI, softuer sistemesh dhe inxhinieri.',
      intro:
        'Fokus i thelluar në teknologjitë që fuqizojnë sistemet inteligjente moderne, mbështetur nga formimi formal inxhinierik.',
      groups: [
        {
          id: 'ml-nn',
          index: '01',
          title: 'Mësimi Makinerik & Rrjetet Neurale',
          description: 'Intuitë matematikore dhe eksperimentim praktik nga e para deri te libraritë moderne.',
          skills: [
            'PyTorch & NumPy',
            'Backpropagation & Gradient Descent',
            'Arkitektura Feedforward & CNN',
            'Vlerësimi i Humbjes & Rregullarizimi',
            'Algjebër Lineare & Analizë Matematike',
          ],
        },
        {
          id: 'systems-languages',
          index: '02',
          title: 'Sisteme me Python, C++ & TypeScript',
          description: 'Inxhinieri shumë-paradigmatike nga performanca e nivelit të ulët te aplikacionet web.',
          skills: [
            'Python (Të dhëna & Automatizim)',
            'C++ (Algoritme & Memorie)',
            'TypeScript & React',
            'Struktura të Dhënash & Kompleksitet',
            'Git, Linux & Arkitekturë Modulare',
          ],
        },
        {
          id: 'llm-agents',
          index: '03',
          title: 'LLM, Agjentë AI & Automatizim',
          description: 'Ndërtimi i rrjedhave të strukturuara dhe të besueshme që lidhin modelet me mjete reale.',
          skills: [
            'Thirrje e Strukturuar e Mjeteve',
            'Rrjedha me Kërkim (RAG)',
            'Inxhinieri e Kontekstit dhe Prompt-eve',
            'Pipeline të Validimit me Skema',
            'Orkestrim i Automatizuar i Detyrave',
          ],
        },
        {
          id: 'ce-ee-core',
          index: '04',
          title: 'Bazat e Inxhinierisë Kompjuterike & Elektrike',
          description: 'Formim universitar mbi parimet bazë që bashkon sjelljen e harduerit me softuerin.',
          skills: [
            'Logjikë Digjitale & Sisteme Buleane',
            'Bazat e Analizës së Qarqeve',
            'Koncepte të Telemetrisë së Ngulitur',
            'Matematikë Diskrete',
            'Dokumentim Teknik (SQ / EN / DE)',
          ],
        },
      ],
    },
    connect: {
      kicker: 'Kontakti & Profilet',
      heading: 'I hapur për projekte ambicioze në AI, mentorim dhe bashkëpunim inxhinierik.',
      description:
        'Shikoni profilin tim profesional në LinkedIn, ndiqni projektet e ardhshme në GitHub, ose më shkruani direkt në emailin universitar.',
      linkedinTitle: 'LinkedIn',
      linkedinSubtitle: 'Edukimi akademik, përditësimet & rrjeti profesional',
      githubTitle: 'GitHub · CodeKING-Tini',
      githubSubtitle: 'Kodi burimor, eksperimentet & puna open-source',
      emailLabel: 'Email Direkt',
      copyEmailLabel: 'Kopjo Emailin',
      copiedEmailLabel: 'U kopjua',
      openProfileLabel: 'Hap Profilin',
    },
    footer: {
      copyright: 'Altin Gashi',
      motto: 'Mëso · Ndërto · Ndaj',
      location: 'Universiteti i Prishtinës · Kosovë',
    },
  },

  de: {
    metaTitle: 'Altin Gashi — Portfolio für KI-Engineering',
    nav: {
      about: 'Biografie',
      projects: 'Projekte',
      notes: 'Notizen',
      skills: 'Kompetenzen',
      connectCta: 'Kontakt',
      menuOpen: 'Navigationsmenü öffnen',
      menuClose: 'Navigationsmenü schließen',
    },
    languageSwitcherLabel: 'Sprache',
    hero: {
      institutionLine: 'Universität Prishtina · Computer- & Elektrotechnik',
      headline: 'KI-Systeme mit Hardware-Disziplin und globalem Anspruch entwickeln.',
      subheadline:
        'Ich bin Altin Gashi, Student der Computer- und Elektrotechnik im ersten Jahr, und vertiefe mein Wissen in neuronalen Netzen, Python-/C++-Systemen und angewandter LLM-Automatisierung.',
      primaryCta: 'Projekte ansehen',
      secondaryCta: 'LinkedIn-Profil',
      imageCaption: 'Studio Prishtina · Hardware-Prototypen, mathematische Notizen und Systemcode.',
      imageAlt: 'Minimalistischer Schwarz-Weiß-Arbeitsplatz mit Laptop, Mikrocontroller-Platine und technischem Notizbuch.',
      metrics: [
        { value: '1. Jahr', label: 'Computer- & Elektrotechnik, UP' },
        { value: '3 Sprachen', label: 'Albanisch, Englisch und Deutsch' },
        { value: 'KI + Hardware', label: 'Brücke zwischen Schaltung und Intelligenz' },
        { value: 'Open Learning', label: 'Systemarchitektur transparent dokumentieren' },
      ],
    },
    about: {
      kicker: 'Biografie & Ethos',
      heading: 'Verwurzelt in der Elektrotechnik, angetrieben von wirkungsvoller KI.',
      mottoQuote: '„Aus ersten Prinzipien lernen, verlässliche Systeme bauen und Erkenntnisse offen teilen.“',
      mottoAttribution: 'Persönliches Engineering-Ethos · Inspiriert vom „Create, Code & Share“-Prinzip von Otávio Celestino',
      paragraphs: [
        'Als Student der Computer- und Elektrotechnik im ersten Studienjahr an der Universität Prishtina untersuche ich, wie Berechnung funktioniert — von physischen Logikgattern und Differenzialgleichungen bis hin zu modernen Architekturen der Künstlichen Intelligenz.',
        'Mein Ziel ist klar: KI-Systeme mit hoher gesellschaftlicher und industrieller Wirkung zu entwickeln. Statt Machine Learning als Blackbox zu nutzen, konzentriere ich mich auf das mathematische und systemtechnische Fundament hinter jedem Modell.',
        'In Anlehnung an die offene Entwicklerkultur von Ingenieuren wie Otávio Celestino betrachte ich technisches Schreiben, modulares Experimentieren und saubere Softwarearchitektur von Beginn an als zentrale Gewohnheiten.',
      ],
      milestonesHeading: 'Akademischer & Technischer Werdegang',
      milestones: [
        {
          period: '2026 — Heute',
          title: 'B.Sc. Computer- & Elektrotechnik',
          institution: 'Universität Prishtina (FIEK)',
          detail: 'Grundlagen in linearer Algebra, Schaltungstheorie, Digitaltechnik und strukturierter C++-Programmierung.',
        },
        {
          period: '2025 — Heute',
          title: 'Angewandte KI & LLM-Agenten-Prototyping',
          institution: 'Unabhängige Forschung & Open Source',
          detail: 'Entwicklung deterministischer Tool-Calling-Workflows, Retrieval-Pipelines und kompakter neuronaler Klassifikatoren.',
        },
        {
          period: 'Laufend',
          title: 'Technische Notizen & Systemanalysen',
          institution: 'Engineering-Journal',
          detail: 'Klare Beiträge, die Elektrotechnik-Theorie mit moderner KI- und Softwarearchitektur verbinden.',
        },
      ],
    },
    projects: {
      kicker: 'Ausgewählte Arbeiten',
      heading: 'Kuratierte KI-Architekturen und Live-GitHub-Repositories.',
      intro:
        'Jedes Projekt verbindet eine konkrete technische Herausforderung mit sauberem, modularem Design. Wählen Sie eine Karte für Details zur Systemarchitektur.',
      filters: [
        { id: 'all', label: 'Alle Projekte' },
        { id: 'llms', label: 'LLMs & Agenten' },
        { id: 'neural', label: 'Neuronale Netze' },
        { id: 'systems', label: 'Systeme & Hardware' },
      ],
      openProjectLabel: 'Architektur ansehen',
      emptyFilterMessage: 'Für diesen Filter liegen noch keine kuratierten Projekte vor.',
      resetFilterLabel: 'Alle Projekte anzeigen',
      modal: {
        closeLabel: 'Dialog schließen',
        problemHeading: 'Technische Herausforderung',
        architectureHeading: 'Systemarchitektur',
        outcomeHeading: 'Ergebnisse & Erkenntnisse',
        stackHeading: 'Technologie-Stack',
        viewOnGithub: 'GitHub-Profil',
      },
      items: [
        {
          id: 'study-agent-orchestrator',
          index: '01',
          category: 'llms',
          year: '2026',
          title: 'Strukturierter Forschungs- und Studienagent',
          categoryLabel: 'LLMs & Agenten',
          summary:
            'Ein deterministischer mehrstufiger Workflow, der Vorlesungsnotizen strukturiert, mathematische Formeln prüft und kompakte Lernleitfäden erstellt.',
          problem:
            'Allgemeine Chat-Prompts halluzinieren häufig Herleitungen bei Elektrotechnik- und Lineare-Algebra-Aufgaben.',
          architecture:
            'Trennt Quellenabruf, Formelprüfung und Synthese in typisierte Pipeline-Schritte mit strenger JSON-Schema-Validierung in Python und TypeScript.',
          outcome:
            'Verhindert unbelegte Aussagen durch erzwungene Quellenverweise vor der Zusammenfassung.',
          stack: ['Python', 'TypeScript', 'Tool Calling', 'Schema-Validierung'],
          image: '/src/assets/images/project_agent_orchestrator_1796483421990.jpg',
          imageAlt: 'Minimalistische Schwarz-Weiß-Aufnahme von gebürsteten Stahlblöcken und optischen Glasprismen.',
          repoUrl: EXTERNAL_LINKS.github,
        },
        {
          id: 'neural-signal-classifier',
          index: '02',
          category: 'neural',
          year: '2026',
          title: 'Neuronaler Signalklassifikator aus ersten Prinzipien',
          categoryLabel: 'Neuronale Netze',
          summary:
            'Ein interpretierbares Feedforward- und Faltungsmodell in NumPy und PyTorch zur Klassifikation verrauschter Sensorsignale.',
          problem:
            'High-Level-Abstraktionen verdecken, wie Gradientenfluss, Gewichtsinitialisierung und Regularisierung bei realem Sensorrauschen reagieren.',
          architecture:
            'Implementiert Vorwärts- und Rückwärtsdurchläufe zunächst vektorisiert in NumPy und vergleicht die Konvergenz mit modularen PyTorch-Layern.',
          outcome:
            'Visualisiert klare Entscheidungsgrenzen und Ablationskurven über verschiedene Lernraten und Normalisierungsstrategien.',
          stack: ['Python', 'PyTorch', 'NumPy', 'Lineare Algebra'],
          image: '/src/assets/images/project_neural_architecture_1796483421076.jpg',
          imageAlt: 'Kontrastreiche Schwarz-Weiß-Aufnahme geometrischer Lichtlinien auf eloxiertem Metall.',
          repoUrl: EXTERNAL_LINKS.github,
        },
        {
          id: 'edge-telemetry-bridge',
          index: '03',
          category: 'systems',
          year: '2026',
          title: 'Echtzeit-Telemetriebrücke für Mikrocontroller',
          categoryLabel: 'Systeme & Hardware',
          summary:
            'Latenzarmer C++-Paketparser für serielle Schnittstellen zur Anbindung von ADC-Sensordaten an automatisierte Anomalie-Erkennung.',
          problem:
            'Die Kopplung direkter Mikrocontroller-Datenströme mit KI-Inferenz erfordert deterministisches Framing ohne Speicherfragmentierung.',
          architecture:
            'Nutzt einen binären Ringpuffer-Decoder in C++17 zur Speisung eines schlanken Python-Inferenzprozesses.',
          outcome:
            'Gewährleistet vorhersagbare Sub-Millisekunden-Dekodierung bei sauberer Trennung von Hardware-Timing und Analyse.',
          stack: ['C++17', 'Embedded Systems', 'Ringpuffer', 'Python'],
          image: '/src/assets/images/project_embedded_hardware_1796483422170.jpg',
          imageAlt: 'Schwarz-Weiß-Draufsicht einer Mikrocontroller-Platine mit Aluminiumgehäuse.',
          repoUrl: EXTERNAL_LINKS.github,
        },
        {
          id: 'trilingual-knowledge-index',
          index: '04',
          category: 'llms',
          year: '2026',
          title: 'Dreisprachiger Technik-Glossar & Retrieval-Index',
          categoryLabel: 'LLMs & Agenten',
          summary:
            'Sprachübergreifendes Suchsystem für Fachbegriffe der Computer- und Elektrotechnik auf Albanisch, Englisch und Deutsch.',
          problem:
            'Studierende zwischen Prishtina, englischer Fachliteratur und deutschen Industrienormen verlieren bei Übersetzungen oft Präzision.',
          architecture:
            'Kombiniert normalisierte Fachglossare mit semantischer Ähnlichkeitsbewertung und schneller TypeScript-Filterung.',
          outcome:
            'Ermöglicht eindeutiges Nachschlagen von Schaltungs-, Algorithmik- und KI-Begriffen über alle drei Sprachen hinweg.',
          stack: ['TypeScript', 'Semantisches Retrieval', 'i18n-Architektur', 'Automatisierung'],
          repoUrl: EXTERNAL_LINKS.github,
        },
      ],
    },
    github: {
      heading: 'Live-GitHub-Aktivität',
      subheading: 'Direkt synchronisiert mit github.com/CodeKING-Tini',
      loadingText: 'Öffentliche Repositories werden von GitHub geladen...',
      emptyTitle: 'Frischer Open-Source-Workspace bereit für erste öffentliche Commits',
      emptyDescription:
        'Mein GitHub-Profil CodeKING-Tini ist live verbunden. Sobald ich meine ersten KI- und C++-Studienprojekte veröffentliche, erscheinen die Repositories automatisch hier.',
      errorRateLimit: 'GitHub-API-Ratenlimit vorübergehend erreicht. Öffnen Sie Repositories direkt auf GitHub.',
      errorNotFound: 'Das GitHub-Profil konnte derzeit nicht abgerufen werden.',
      errorNetwork: 'Verbindung zu GitHub fehlgeschlagen. Bitte prüfen Sie Ihre Verbindung oder versuchen Sie es erneut.',
      retryLabel: 'Erneut laden',
      visitProfileLabel: 'GitHub-Profil öffnen',
      reposCountLabel: 'Öffentliche Repos',
      followersCountLabel: 'Follower',
      noDescriptionFallback: 'Repository auf GitHub ohne Beschreibung initialisiert.',
      updatedLabel: 'Aktualisiert',
    },
    notes: {
      kicker: 'Engineering-Notizen',
      heading: 'Schreiben, um Systeme, Architektur und KI-Grundlagen zu schärfen.',
      intro:
        'Inspiriert von der praxisnahen Vermittlung bei HunCoding — kompakte Fachnotizen zwischen Hochschultheorie und konkreter Systemarchitektur.',
      readArticleLabel: 'Notiz lesen',
      closeLabel: 'Artikel schließen',
      takeawayLabel: 'Kernprinzip',
      items: [
        {
          id: 'note-circuits-to-tensors',
          index: '01',
          topic: 'Grundlagen · Elektrotechnik & KI',
          publishedDate: 'November 2026',
          readTimeMinutes: 4,
          title: 'Von Logikgattern und linearen Systemen zur neuronalen Berechnung',
          excerpt:
            'Warum ein Studium der Computer- und Elektrotechnik beim Verständnis von Matrixmultiplikation, Hardware-Durchsatz und KI-Architekturen hilft.',
          keyTakeaway:
            'Skalierende Intelligenz wird durch Speicherbandbreite, numerische Präzision und Hardware-Topologie begrenzt — nicht nur durch Parameterzahl.',
          sections: [
            {
              heading: '1. Hardware-Realität prägt das Modelldesign',
              body: 'Jeder Forward-Pass reduziert sich auf gewichtete Summen und Aktivierungen entlang realer Speicherhierarchien. Wer Schaltlogik und Signalausbreitung versteht, begreift Quantisierung und parallele Tensor-Operationen intuitiv.',
            },
            {
              heading: '2. Erste Prinzipien vor reinem Framework-Wissen',
              body: 'Frameworks ändern sich jährlich, während lineare Algebra, Wahrscheinlichkeitstheorie und Systemarchitektur bestehen bleiben. Wer Gradienten zuerst von Hand berechnet, entwickelt ein sicheres Gespür für Modellfehler.',
              codeSnippet: 'y_hat = sigmoid(W @ x + b)\ngrad_W = np.outer(y_hat - y, x)',
            },
          ],
        },
        {
          id: 'note-deterministic-agents',
          index: '02',
          topic: 'Architektur · LLMs & Automatisierung',
          publishedDate: 'November 2026',
          readTimeMinutes: 5,
          title: 'Deterministische Grenzen um probabilistische Sprachmodelle',
          excerpt:
            'Wie saubere Softwarearchitektur — typisierte Schnittstellen, strikte Schemata und isolierte Tool-Aufrufe — aus LLMs verlässliche Werkzeuge macht.',
          keyTakeaway:
            'Halten Sie das Sprachmodell innerhalb streng typisierter Grenzen und validieren Sie jede Ein- und Ausgabe deterministisch.',
          sections: [
            {
              heading: '1. Argumentation von Ausführung trennen',
              body: 'Angelehnt an Prinzipien sauberer Backend-Architektur darf ein KI-Agent niemals direkt Systemzustände ändern, ohne eine deterministische Prüfschicht zu passieren.',
            },
            {
              heading: '2. Typisierte Verträge statt stiller Fehler',
              body: 'Ob in TypeScript oder Python: explizite Schema-Prüfungen bei jedem Tool-Aufruf verhindern Kaskadenfehler in automatisierten Pipelines.',
              codeSnippet: 'interface ToolResult {\n  verified: boolean;\n  citations: string[];\n}',
            },
          ],
        },
        {
          id: 'note-cpp-systems-discipline',
          index: '03',
          topic: 'Systeme · C++ & Python',
          publishedDate: 'Oktober 2026',
          readTimeMinutes: 4,
          title: 'Python-Geschwindigkeit mit C++-Systemdisziplin verbinden',
          excerpt:
            'Erkenntnisse aus dem ersten Studienjahr über Speicherlayout, algorithmische Komplexität und Systemdenken in der KI-Entwicklung.',
          keyTakeaway:
            'Prototypen schnell in Python bauen, aber Speicherlayout und Latenzbudgets wie ein C++-Systemingenieur durchdenken.',
          sections: [
            {
              heading: '1. Speicher- und Cache-Lokalität beachten',
              body: 'Bei der Verarbeitung tausender Telemetrie-Samples oder Vektoren bestimmt zusammenhängende Speicherbelegung die reale Latenz stärker als syntaktische Details.',
            },
            {
              heading: '2. Gewohnheiten, die mitwachsen',
              body: 'Saubere, getestete Hilfsfunktionen schon zu Beginn des Studiums legen das Fundament für produktionsreife KI-Infrastruktur.',
            },
          ],
        },
      ],
    },
    skills: {
      kicker: 'Technische Kompetenzen',
      heading: 'Kernstack aus KI, Systemsoftware und Ingenieurgrundlagen.',
      intro:
        'Vertiefter Fokus auf die Technologien moderner intelligenter Systeme, fundiert durch ein ingenieurwissenschaftliches Studium.',
      groups: [
        {
          id: 'ml-nn',
          index: '01',
          title: 'Machine Learning & Neuronale Netze',
          description: 'Mathematisches Verständnis und praxisnahes Experimentieren von der Basis bis zum Framework.',
          skills: [
            'PyTorch & NumPy',
            'Backpropagation & Gradientenabstieg',
            'Feedforward- & CNN-Architekturen',
            'Loss-Evaluation & Regularisierung',
            'Lineare Algebra & Analysis',
          ],
        },
        {
          id: 'systems-languages',
          index: '02',
          title: 'Python-, C++- & TypeScript-Systeme',
          description: 'Vielseitige Entwicklung zwischen hardwarenaher Performance, Datenverarbeitung und Web-Apps.',
          skills: [
            'Python (Daten & Automatisierung)',
            'C++ (Algorithmen & Speicher)',
            'TypeScript & React',
            'Datenstrukturen & Komplexität',
            'Git, Linux & Modulare Architektur',
          ],
        },
        {
          id: 'llm-agents',
          index: '03',
          title: 'LLMs, KI-Agenten & Automatisierung',
          description: 'Zuverlässige, strukturierte KI-Workflows, die Sprachmodelle mit realen Werkzeugen verbinden.',
          skills: [
            'Strukturiertes Tool Calling',
            'Retrieval-Workflows (RAG)',
            'Prompt- & Kontext-Engineering',
            'Schema-validierte Pipelines',
            'Automatisierte Aufgabenorchestrierung',
          ],
        },
        {
          id: 'ce-ee-core',
          index: '04',
          title: 'Grundlagen Computer- & Elektrotechnik',
          description: 'Akademische Basisausbildung, die Hardware-Verhalten und Software-Ausführung vereint.',
          skills: [
            'Digitaltechnik & Boolesche Logik',
            'Grundlagen der Schaltungsanalyse',
            'Embedded-Telemetrie-Konzepte',
            'Diskrete Mathematik',
            'Technische Dokumentation (DE / EN / SQ)',
          ],
        },
      ],
    },
    connect: {
      kicker: 'Kontakt & Profile',
      heading: 'Offen für ambitionierte KI-Projekte, Mentoring und technische Zusammenarbeit.',
      description:
        'Entdecken Sie meinen Werdegang auf LinkedIn, verfolgen Sie kommende Repositories auf GitHub oder schreiben Sie mir direkt per Universitäts-E-Mail.',
      linkedinTitle: 'LinkedIn',
      linkedinSubtitle: 'Akademischer Werdegang, Updates & berufliches Netzwerk',
      githubTitle: 'GitHub · CodeKING-Tini',
      githubSubtitle: 'Quellcode, Experimente & kommende Open-Source-Arbeiten',
      emailLabel: 'Direkte E-Mail',
      copyEmailLabel: 'E-Mail kopieren',
      copiedEmailLabel: 'Kopiert',
      openProfileLabel: 'Profil öffnen',
    },
    footer: {
      copyright: 'Altin Gashi',
      motto: 'Lernen · Bauen · Teilen',
      location: 'Universität Prishtina · Kosovo',
    },
  },
};
