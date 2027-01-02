/**
 * Conteúdo central do portfolio.
 * Edite aqui os seus dados reais — todos os componentes leem deste arquivo.
 * Campos de texto têm versões { pt, en }.
 */

export type Loc = { pt: string; en: string }

export const pick = (loc: Loc, locale: string) => (locale === 'en' ? loc.en : loc.pt)

export const profile = {
  name: 'Pedro Sousa',
  handle: '@PedroSousa-dev13',
  role: { pt: 'Backend Developer', en: 'Backend Developer' } as Loc,
  intro: {
    pt: 'Construo ferramentas que acredito ter potencial para resolver problemas reais, além de projetos para uso próprio que me fazem sentir realizado. De vez em quando partilho o que aprendo pelo caminho.',
    en: 'I build tools that I believe have the potential to solve real problems, along with personal projects that make me feel fulfilled. Every now and then I share what I learn along the way.',
  } as Loc,
  focus: { pt: 'Backend Developer', en: 'Backend Developer' } as Loc,
  base: { pt: 'Portugal', en: 'Portugal' } as Loc,
  timeZone: 'Europe/Lisbon',
  tzLabel: 'WET',
  email: 'pedrosousa12345679@gmail.com',
}

export const socials = [
  { name: 'GitHub', href: 'https://github.com/PedroSousa-dev13', icon: 'github' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/pedro-sousa-751b8b1b1/', icon: 'linkedin' },
] as const

export type ProjectStatus = 'active' | 'archived' | 'wip'

export interface Highlight {
  value: Loc
  label: Loc
}

/**
 * Imagem viva de um sistema. Só pode mostrar o que a descrição do projeto diz.
 * - field: um traço por item de um catálogo (os totais são desenhados à unidade).
 * - rings: camadas de dentro para fora e os sistemas externos ligados a elas.
 * - flow: uma origem e as etapas por onde os dados passam, por ordem.
 */
export type SystemSpec =
  | { kind: 'field'; main: { count: number; label: Loc }; peak: { count: number; label: Loc }; scan: Loc }
  | { kind: 'rings'; layers: string[]; split: [string, string]; left: Loc[]; right: Loc[] }
  | { kind: 'flow'; source: Loc; stages: { title: Loc; note: Loc }[] }

export interface Project {
  id: string
  title: string
  description: Loc
  category: Loc
  tags: string[]
  status: ProjectStatus
  license?: string
  stars?: number
  /** Captura real em /public (ex.: '/projects/x.webp'). Sem imagem, o índice gera uma marca de sinal. */
  image?: string
  links: { demo?: string; github?: string }
  featured?: boolean
  /** Números que a própria descrição afirma; aparecem no capítulo dos destaques. */
  highlights?: Highlight[]
  /** Desenho do sistema no capítulo. Sem este campo, o capítulo usa a marca de sinal gerada. */
  system?: SystemSpec
}

export const projects: Project[] = [
  {
    id: '9',
    title: 'Entre o Ser e o Parecer',
    description: {
      pt: 'Landing page filosófica com sistema de parallax em 8 camadas, atmosfera canvas com partículas de poeira, formas geométricas flutuantes e filósofos que emergem das profundezas ao scroll. Experiência imersiva com acessibilidade (prefers-reduced-motion), suporte touch e motion smoothing via rAF lerp.',
      en: 'Philosophical landing page with an 8-layer parallax system, atmospheric canvas with dust particles, floating geometric shapes and philosophers emerging from the depths on scroll. Immersive experience with accessibility (prefers-reduced-motion), touch support and motion smoothing via rAF lerp.',
    },
    category: { pt: 'Experiência Web', en: 'Web Experience' },
    tags: ['React', 'Next.js', 'TypeScript', 'Canvas', 'Parallax', 'CSS', 'Acessibilidade'],
    status: 'active',
    stars: 0,
    image: '/projects/entre-o-ser-e-o-parecer.webp',
    links: {
      demo: 'https://pedrosousa-dev13.gitlab.io/pessoal/projeto-entre-o-ser-o-parecer/',
      github: 'https://github.com/PedroSousa-dev13/projeto-entre-o-ser-o-parecer',
    },
  },
  {
    id: '15',
    title: 'CensuraAi',
    description: {
      pt: 'Extensão de browser que protege a privacidade quando conversas com serviços de IA: deteta e mascara dados pessoais, financeiros, jurídicos e de saúde com marcadores por categoria antes de o texto sair do browser. Funciona em qualquer site, com painel de estatísticas e revelação dos dados na resposta. Sucessor público do LexGuard-AI (privado). Release v3.0.0.',
      en: 'Browser extension that protects your privacy when using AI services: detects and masks personal, financial, legal and health data with category-specific placeholders before text leaves the browser. Works on any site, with a stats panel and one-click reveal in AI responses. Public successor to the private LexGuard-AI. Release v3.0.0.',
    },
    category: { pt: 'Privacidade & IA', en: 'Privacy & AI' },
    tags: ['JavaScript', 'Browser Extension', 'Privacy', 'AI', 'Local-first'],
    status: 'active',
    stars: 0,
    image: '/projects/censura-ai.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/CensuraAi' },
  },
  {
    id: '3',
    title: 'Livraria Online',
    description: {
      pt: 'Sistema de gestão bibliotecária online em ASP.NET Core 8.0 MVC com Identity, empréstimos, reservas, multas, faturas e dashboard administrativo.',
      en: 'Online library management system in ASP.NET Core 8.0 MVC with Identity, loans, reservations, fines, invoices and admin dashboard.',
    },
    category: { pt: 'Web', en: 'Web' },
    tags: ['C#', 'ASP.NET Core', 'SQL Server', 'EF Core'],
    status: 'active',
    stars: 1,
    image: '/projects/livraria.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/projeto-livraria-online' },
  },
  {
    id: '4',
    title: 'MotoGuard IoT — Monitorização Inteligente',
    description: {
      pt: 'Arquitetura de telemetria e monitorização em tempo real de veículos de duas rodas. Modelação relacional em PostgreSQL para gestão de perfis, veículos e sessões de viagem, combinada com InfluxDB para telemetria de alta frequência. Comunicação assíncrona entre simulador e backend via protocolo MQTT, garantindo baixa latência no envio de métricas. Motor de deteção e processamento de eventos críticos em tempo real, com limites dinâmicos e regras customizáveis. Simulador multiveículo em Python com 8 perfis dinâmicos de condução e orquestração de todo o ecossistema com Docker Compose.',
      en: 'Real-time telemetry and monitoring architecture for two-wheel vehicles. Relational modeling in PostgreSQL for profiles, vehicles and trip sessions, combined with InfluxDB for high-frequency telemetry. Async communication between simulator and backend via MQTT protocol, ensuring low-latency metric delivery. Real-time critical event detection and processing engine with dynamic thresholds and customizable rules. Multi-vehicle Python simulator with 8 dynamic driving profiles and full ecosystem orchestration via Docker Compose.',
    },
    category: { pt: 'IoT', en: 'IoT' },
    tags: ['Python', 'PostgreSQL', 'InfluxDB', 'MQTT', 'Node.js', 'Docker', 'JWT'],
    status: 'active',
    stars: 1,
    image: '/projects/motoguard.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/Moto-Guard-IoT' },
  },
  {
    id: '11',
    title: 'CodeQuest',
    description: {
      pt: 'App desktop em C# (WPF) para aprender a programar sozinho, 100% offline. Catálogo com 5 220 questões de teoria e 485 problemas em Python, C#, Java, C++, Rust e PHP, com juiz local, 13 percursos de frameworks (49 exercícios) e 12 lições guiadas. XP, níveis, streaks, badges e progresso persistido em SQLite. Releases SemVer (v1.5.1), CI e instalador automatizados.',
      en: 'C# (WPF) desktop app to learn programming on your own, 100% offline. Catalog with 5,220 theory questions and 485 problems across Python, C#, Java, C++, Rust and PHP, with a local judge, 13 framework tracks (49 exercises) and 12 guided lessons. XP, levels, streaks, badges and progress persisted in SQLite. SemVer releases (v1.5.1), automated CI and installer.',
    },
    category: { pt: 'Educação / Dev Tools', en: 'Education / Dev Tools' },
    tags: ['C#', '.NET', 'WPF', 'SQLite', 'Gamificação', 'SemVer', 'CI/CD'],
    status: 'active',
    featured: true,
    stars: 0,
    image: '/projects/codequest.webp',
    highlights: [
      { value: { pt: '5 220', en: '5,220' }, label: { pt: 'questões de teoria', en: 'theory questions' } },
      { value: { pt: '485', en: '485' }, label: { pt: 'problemas', en: 'problems' } },
      { value: { pt: '6', en: '6' }, label: { pt: 'linguagens', en: 'languages' } },
      { value: { pt: '13', en: '13' }, label: { pt: 'percursos de frameworks', en: 'framework tracks' } },
      { value: { pt: '12', en: '12' }, label: { pt: 'lições guiadas', en: 'guided lessons' } },
      { value: { pt: 'v1.5.1', en: 'v1.5.1' }, label: { pt: 'release atual', en: 'current release' } },
    ],
    system: {
      kind: 'field',
      main: { count: 5220, label: { pt: 'questões de teoria', en: 'theory questions' } },
      peak: { count: 485, label: { pt: 'problemas', en: 'problems' } },
      scan: { pt: 'juiz local', en: 'local judge' },
    },
    links: { github: 'https://github.com/PedroSousa-dev13/projeto-leetcode' },
  },
  {
    id: '10',
    title: 'API_Verifier',
    description: {
      pt: 'App desktop em Rust (egui) que valida se os modelos de IA de vários providers estão realmente a funcionar com a chave — e não apenas listados em `/models`. Executa um probe com `max_tokens: 1` em paralelo por cada modelo, classifica respostas reais, erros de quota, chaves inválidas e cotas cheias, com histórico em SQLite, alertas desktop e exportação CSV/JSON.',
      en: 'Rust (egui) desktop app that validates whether AI models from multiple providers actually work with your key — not just listed in `/models`. It runs a `max_tokens: 1` probe in parallel per model, classifies real responses, quota errors, invalid keys and exhausted allowances, with SQLite history, desktop alerts and CSV/JSON export.',
    },
    category: { pt: 'Dev Tools / IA', en: 'Dev Tools / AI' },
    tags: ['Rust', 'egui', 'Tokio', 'SQLite', 'CSV/JSON'],
    status: 'active',
    stars: 0,
    image: '/projects/api-verifier.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/ferramentas-api-verifier' },
  },
  {
    id: '5',
    title: 'Sistema de Monitorização Distribuída',
    description: {
      pt: 'Rede de sensores ambientais distribuída em microsserviços com orquestração Docker Compose. Arquitetura composta por 6 microsserviços (C# .NET 9 e Python) com mensagens assíncronas em RabbitMQ (Topic Exchange). Gateway de dados com encaminhamento via TCP usando protocolo binário/JSON próprio e mecanismo de ACK. Comunicação síncrona via RPC/HTTP para pré-processamento, análise estatística e deteção de anomalias em tempo real. Mecanismos avançados de resiliência: reconexão automática com watchdog TCP, políticas de retry com backoff exponencial e graceful shutdown.',
      en: 'Distributed environmental sensor network in microservices with Docker Compose orchestration. Architecture of 6 microservices (C# .NET 9 and Python) with async messaging via RabbitMQ (Topic Exchange). Data gateway with TCP forwarding using a custom binary/JSON protocol and ACK mechanism. Synchronous RPC/HTTP communication for preprocessing, statistical analysis and real-time anomaly detection. Advanced resilience mechanisms: automatic reconnection with TCP watchdog, retry policies with exponential backoff and graceful shutdown.',
    },
    category: { pt: 'Sistemas Distribuídos', en: 'Distributed Systems' },
    tags: ['C#', '.NET 9', 'Python', 'RabbitMQ', 'TCP/IP', 'Multithreading', 'Docker'],
    status: 'active',
    stars: 1,
    image: '/projects/sistemas-distribuidos.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/projeto-sistemas-distribuidos' },
  },
  {
    id: '6',
    title: 'Plataforma de Automação de Onboarding',
    description: {
      pt: 'Solução desktop baseada em Clean Architecture para automação ponta-a-ponta do provisionamento, conformidade e integração de novos postos de trabalho Windows. Software assíncrono com validação de pré-requisitos, tolerância a falhas e persistência transacional de estado em JSONL. Integração com Active Directory (LDAP), DNS, fontes ODBC e pipeline PHC. Interface WPF/MVVM com Commands assíncronos, diagnóstico em tempo real e relatórios de conformidade. Arquitetura desacoplada (Domain, Application, Infrastructure.Windows, UI) com testes unitários em xUnit.',
      en: 'Clean Architecture desktop solution for end-to-end automation of provisioning, compliance and integration of new Windows workstations. Async task engine with prerequisite validation, fault tolerance and transactional state persistence in JSONL. Integration with Active Directory (LDAP), DNS, ODBC data sources and PHC update pipeline. WPF/MVVM interface with async Commands, real-time diagnostics and compliance reports. Decoupled layered architecture (Domain, Application, Infrastructure.Windows, UI) with xUnit test coverage.',
    },
    category: { pt: 'Automação Empresarial', en: 'Enterprise Automation' },
    tags: ['C#', '.NET 8', 'WPF', 'MVVM', 'Clean Architecture', 'Active Directory', 'LDAP', 'xUnit'],
    status: 'active',
    featured: true,
    system: {
      kind: 'rings',
      layers: ['Domain', 'Application'],
      split: ['UI', 'Infrastructure.Windows'],
      left: [{ pt: 'WPF / MVVM', en: 'WPF / MVVM' }, { pt: 'Diagnóstico em tempo real', en: 'Real-time diagnostics' }, { pt: 'Relatórios de conformidade', en: 'Compliance reports' }],
      right: [{ pt: 'Active Directory (LDAP)', en: 'Active Directory (LDAP)' }, { pt: 'DNS', en: 'DNS' }, { pt: 'Fontes ODBC', en: 'ODBC sources' }, { pt: 'Pipeline PHC', en: 'PHC pipeline' }, { pt: 'Estado em JSONL', en: 'State in JSONL' }],
    },
    links: {},
  },
  {
    id: '7',
    title: 'TelemetryCore API',
    description: {
      pt: 'API REST em FastAPI para gestão de sensores e leituras, com filtros, paginação e estatísticas.',
      en: 'FastAPI REST API for managing sensors and readings, with filters, pagination and statistics.',
    },
    category: { pt: 'API', en: 'API' },
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    status: 'active',
    stars: 0,
    links: { github: 'https://github.com/PedroSousa-dev13/projeto-telemetrycore-api' },
  },
  {
    id: '8',
    title: 'Sistema de Gestão de Ativos e Telemetria de TI',
    description: {
      pt: 'Solução corporativa para automatização de inventário e monitorização centralizada de postos de trabalho. App desktop em C# para extração de hardware (WMI/PnP, AnyDesk ID, periféricos) e verificação de presença online. API REST em ASP.NET Core (.NET 10) com autenticação DB-based e persistência transacional em SQL Server 2022. Dashboard web interativa em Blazor Server para consulta de ativos em tempo real e emissão de relatórios operacionais. Arquitetura em camadas (DDD simplificado) com cobertura de testes unitários/integração (xUnit) e orquestração com Docker Compose.',
      en: 'Corporate solution for automated inventory and centralized workstation monitoring. C# desktop app for hardware extraction (WMI/PnP, AnyDesk ID, peripherals) and online presence verification. ASP.NET Core (.NET 10) REST API with DB-based authentication and transactional persistence in SQL Server 2022. Interactive Blazor Server web dashboard for real-time asset lookup and operational reporting. Layered architecture (simplified DDD) with unit/integration test coverage (xUnit) and Docker Compose orchestration.',
    },
    category: { pt: 'Empresarial', en: 'Enterprise' },
    tags: ['C#', '.NET 10', 'ASP.NET Core', 'Blazor Server', 'SQL Server', 'Docker', 'WMI', 'xUnit'],
    status: 'active',
    featured: true,
    system: {
      kind: 'flow',
      source: { pt: 'Postos de trabalho', en: 'Workstations' },
      stages: [
        { title: { pt: 'App desktop C#', en: 'C# desktop app' }, note: { pt: 'WMI/PnP, AnyDesk ID, periféricos', en: 'WMI/PnP, AnyDesk ID, peripherals' } },
        { title: { pt: 'API REST', en: 'REST API' }, note: { pt: 'ASP.NET Core (.NET 10)', en: 'ASP.NET Core (.NET 10)' } },
        { title: { pt: 'SQL Server 2022', en: 'SQL Server 2022' }, note: { pt: 'Persistência transacional', en: 'Transactional persistence' } },
        { title: { pt: 'Dashboard', en: 'Dashboard' }, note: { pt: 'Blazor Server', en: 'Blazor Server' } },
      ],
    },
    links: {},
  },
  {
    id: '12',
    title: 'Natal na Vice',
    description: {
      pt: 'Landing page cinematográfica com estética GTA 6 × Natal em Next.js: parallax de scroll e de rato em mais de 6 camadas, skyline vetorial com outdoors de neon, neve em canvas, countdown ao evento, galeria e lista VIP. Publicada em GitHub Pages, com respeito por prefers-reduced-motion.',
      en: 'Cinematic landing page with a GTA 6 × Christmas aesthetic in Next.js: scroll and mouse parallax across 6+ layers, vector skyline with neon billboards, canvas snow, event countdown, gallery and VIP list. Published on GitHub Pages, respecting prefers-reduced-motion.',
    },
    category: { pt: 'Experiência Web', en: 'Web Experience' },
    tags: ['Next.js', 'React', 'JavaScript', 'Canvas', 'Parallax', 'Framer Motion', 'CSS'],
    status: 'active',
    stars: 0,
    image: '/projects/natal-na-vice.webp',
    links: {
      demo: 'https://pedrosousa-dev13.gitlab.io/pessoal/landing-page-natal/',
      github: 'https://github.com/PedroSousa-dev13/Landing_Page_Natal',
    },
  },
  {
    id: '13',
    title: 'Berserk — Entre o destino e a vontade',
    description: {
      pt: 'Landing page de tributo editorial a Berserk em HTML/CSS/JS puro — tema escuro, tipografia serifada e secções sobre a obra, as personagens e os temas. Publicada em GitHub Pages.',
      en: 'Editorial tribute landing page to Berserk in plain HTML/CSS/JS — dark theme, serif typography and sections about the work, the characters and the themes. Published on GitHub Pages.',
    },
    category: { pt: 'Experiência Web', en: 'Web Experience' },
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Design Editorial'],
    status: 'active',
    stars: 0,
    image: '/projects/berserk.webp',
    links: {
      demo: 'https://pedrosousa-dev13.gitlab.io/pessoal/berserk-landing-page/',
      github: 'https://github.com/PedroSousa-dev13/berserk_landing_page',
    },
  },
  {
    id: '16',
    title: 'Metal Beasts (my_bands)',
    description: {
      pt: 'Parede digital dos meus catorze discos favoritos: carrossel de capas reais, página por álbum com a sua história e excerto oficial, linha do tempo de 1984 a 2025 e números da coleção. React + TypeScript + Tailwind, com testes Vitest e deploy em GitHub Pages.',
      en: 'Digital wall of my fourteen favourite records: a carousel of real cover art, a page per album with its story and an official preview, a timeline from 1984 to 2025 and collection stats. React + TypeScript + Tailwind, with Vitest tests and GitHub Pages deployment.',
    },
    category: { pt: 'Web Pessoal', en: 'Personal Web' },
    tags: ['TypeScript', 'React', 'Tailwind CSS', 'Vitest', 'GitHub Pages'],
    status: 'active',
    stars: 0,
    image: '/projects/metal-beasts.webp',
    links: {
      demo: 'https://pedrosousa-dev13.gitlab.io/pessoal/my-bands/',
      github: 'https://github.com/PedroSousa-dev13/my_bands',
    },
  },
  {
    id: '17',
    title: 'Avaliador de Personalidade',
    description: {
      pt: 'App desktop em C# (WPF/MVVM) para aplicação e interpretação de instrumentos de personalidade IPIP: baterias IPIP-50 e IPIP-NEO-120 (Big Five e facetas) em PT/EN, com percentis, alfa de Cronbach, índice de confiança e relatório interpretativo. Sessões retomáveis e testes de domínio.',
      en: 'C# (WPF/MVVM) desktop app for applying and interpreting IPIP personality instruments: IPIP-50 and IPIP-NEO-120 batteries (Big Five domains and facets) in PT/EN, with percentiles, Cronbach alpha, confidence index and an interpretive report. Resumable sessions and domain tests.',
    },
    category: { pt: 'Desktop / .NET', en: 'Desktop / .NET' },
    tags: ['C#', '.NET', 'WPF', 'MVVM', 'IPIP'],
    status: 'active',
    stars: 0,
    image: '/projects/avaliador.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/avaliador_personalidade' },
  },
  {
    id: '18',
    title: 'linked_in_auto',
    description: {
      pt: 'App desktop para candidaturas Easy Apply no LinkedIn, com browser real controlado por CDP: pesquisas por país/cidade/palavras-chave, CV em PDF anexado via DOM, dry-run, limites diários e exportação CSV/JSON. UI em Tauri 2 + React + Tailwind 4 sobre um núcleo de automação em Rust com 89 testes. Release v0.2.0.',
      en: 'Desktop app for LinkedIn Easy Apply applications, using a real browser controlled via CDP: searches by country/city/keywords, PDF CV attached through the DOM, dry-run, daily limits and CSV/JSON export. Tauri 2 + React + Tailwind 4 UI over a Rust automation core with 89 tests. Release v0.2.0.',
    },
    category: { pt: 'Automação Desktop', en: 'Desktop Automation' },
    tags: ['Rust', 'Tauri', 'React', 'CDP', 'Dry-run', 'CSV/JSON'],
    status: 'active',
    stars: 0,
    image: '/projects/linkedin-auto.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/ferramentas-linked-in-auto' },
  },
  {
    id: '19',
    title: 'S&A Soluções Informáticas',
    description: {
      pt: 'Site informativo estático para apresentação de serviços de assistência técnica, criação de websites e lojas online, com páginas de serviços, processo, contactos, FAQ e política de privacidade. Publicado em GitHub Pages, sem backend — os pedidos são feitos por email.',
      en: 'Static informational website for IT support, website creation and online store services, with service, process, contact, FAQ and privacy policy pages. Published on GitHub Pages with no backend — enquiries are handled by email.',
    },
    category: { pt: 'Web', en: 'Web' },
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'GitHub Pages'],
    status: 'active',
    stars: 0,
    image: '/projects/sa-solucoes.webp',
    links: {
      demo: 'https://pedrosousa-dev13.gitlab.io/freelance/projeto-sa-solucoes-informaticas/',
      github: 'https://github.com/PedroSousa-dev13/projeto-sa-solucoes-informaticas',
    },
  },
  {
    id: '20',
    title: 'PrintSync',
    description: {
      pt: 'App de captura de ecrã local-first para Windows em C# / WPF (.NET 10): região, janela e ecrã inteiro, editor não destrutivo com anotações e redação de privacidade (blur, pixelate, blackout), OCR 100% offline com RapidOCR/ONNX (PP-OCRv5) e fallback Windows OCR, biblioteca indexada em SQLite e pesquisa por texto. Inclui CLI headless e ponte MCP com proteção de janelas sensíveis. Release v1.17.0, licença MIT OR Apache-2.0.',
      en: 'Local-first screenshot app for Windows built in C# / WPF (.NET 10): region, window and full-screen capture, non-destructive editor with annotations and privacy redaction (blur, pixelate, blackout), 100% offline OCR with RapidOCR/ONNX (PP-OCRv5) and Windows OCR fallback, SQLite-indexed library with text search. Includes a headless CLI and an MCP bridge with sensitive-window protection. Release v1.17.0, licensed MIT OR Apache-2.0.',
    },
    category: { pt: 'Desktop / Produtividade', en: 'Desktop / Productivity' },
    tags: ['C#', '.NET 10', 'WPF', 'OCR', 'ONNX', 'SQLite', 'MCP', 'Privacidade'],
    status: 'active',
    stars: 1,
    image: '/projects/printsync.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/printsync' },
  },
  {
    id: '21',
    title: 'PeStal — Guitar Rig',
    description: {
      pt: 'Rig de guitarra para Windows em Avalonia + .NET 10 sobre um fork do motor C++ Stompbox: até 4 amplificadores em paralelo, capturas NAM (.nam/.json/.aidax), respostas de impulso com MicSim, 25 pedais nativos, cadeia de sinal visual reordenável, afinador cromático, MIDI e presets/snapshots. Distribuído sob GPL-3.0.',
      en: 'Windows guitar rig built with Avalonia + .NET 10 on a fork of the C++ Stompbox engine: up to 4 parallel amplifiers, NAM captures (.nam/.json/.aidax), impulse responses with MicSim, 25 native pedals, a reorderable visual signal chain, chromatic tuner, MIDI and presets/snapshots. Distributed under GPL-3.0.',
    },
    category: { pt: 'Desktop / Áudio', en: 'Desktop / Audio' },
    tags: ['C#', 'C++', 'Avalonia', '.NET 10', 'Áudio', 'NAM', 'GPL-3.0'],
    status: 'active',
    stars: 1,
    image: '/projects/pestal.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/PeStal' },
  },
  {
    id: '22',
    title: 'Cleanarator',
    description: {
      pt: 'App de limpeza e desinstalação para Windows em Tauri 2 + React/TypeScript com núcleo Rust: 24 destinos pesquisáveis, desinstalação guiada com fotografia/comparação de resíduos, limpeza de caches de sistema e de desenvolvimento, mapa interativo do disco com varrimento MFT em NTFS e agendamento opcional. Reciclagem por predefinição, modo Simular e blocklist validada no Rust. Beta v0.2.0-beta.8.',
      en: 'Windows cleanup and uninstaller app built with Tauri 2 + React/TypeScript and a Rust core: 24 searchable destinations, guided uninstall with residue snapshot comparison, system and developer cache cleanup, interactive disk map with NTFS MFT scanning and optional scheduling. Recycle Bin by default, Simulate mode and a Rust-enforced blocklist. Beta v0.2.0-beta.8.',
    },
    category: { pt: 'Desktop / Utilitários', en: 'Desktop / Utilities' },
    tags: ['Rust', 'Tauri', 'React', 'TypeScript', 'Windows', 'Limpeza'],
    status: 'wip',
    stars: 0,
    image: '/projects/cleanarator.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/Cleanarator' },
  },
  {
    id: '23',
    title: 'FretLab',
    description: {
      pt: 'Aplicação desktop nativa para Windows, escrita em Blood com pkg/ui (GPU), para aprender teoria musical num braço de guitarra interativo. Explorador de escalas, acordes e padrões, catálogo de 76 frases com tablatura e reprodução, treino auditivo e rítmico, teoria com exemplos gerados, síntese de áudio offline e interface pt-PT/EN.',
      en: 'Native Windows desktop app written in Blood with pkg/ui (GPU) to learn music theory on an interactive guitar fretboard. Scale, chord and pattern explorer, a catalog of 76 riffs with tablature and playback, ear and rhythm training, theory with generated examples, offline audio synthesis and a pt-PT/EN interface.',
    },
    category: { pt: 'Desktop / Educação Musical', en: 'Desktop / Music Education' },
    tags: ['Blood', 'pkg/ui', 'Desktop', 'Música', 'Teoria Musical', 'Áudio', 'Windows'],
    status: 'active',
    stars: 0,
    image: '/projects/fretlab.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/FretLab' },
  },
  {
    id: '24',
    title: 'NutriBudget',
    description: {
      pt: 'Planeador de nutrição e orçamento offline-first para Android em Expo SDK 58 (React Native, Expo Router, TypeScript): plano semanal de refeições face a um orçamento de compras, lista de compras gerada com embalagens, diário de hoje, catálogo de alimentos com pesquisa USDA FoodData Central, preços por loja e substituição de ingredientes. Licença MIT.',
      en: 'Offline-first nutrition and budget planner for Android built with Expo SDK 58 (React Native, Expo Router, TypeScript): weekly meal planning against a grocery budget, a package-aware shopping list, daily diary, food catalog with USDA FoodData Central search, store prices and ingredient swapping. MIT licensed.',
    },
    category: { pt: 'Mobile / Saúde & Finanças', en: 'Mobile / Health & Finance' },
    tags: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Android', 'Offline-first', 'MIT'],
    status: 'active',
    stars: 1,
    license: 'MIT',
    image: '/projects/nutribudget.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/nutribudget' },
  },
  {
    id: '25',
    title: 'Opencode_API',
    description: {
      pt: 'Aplicação desktop em Electron e modo web local para ver e gerir os providers do OpenCode no ficheiro de configuração global (~/.config/opencode/opencode.jsonc): edição segura de JSONC com comentários, indentação e ordem preservados, escritas atómicas com backup, ligação exclusiva a 127.0.0.1 e modo web sem dependências.',
      en: 'Electron desktop app and local web mode to view and manage OpenCode providers in the global config file (~/.config/opencode/opencode.jsonc): JSONC-safe edits preserving comments, indentation and key order, atomic writes with timestamped backups, 127.0.0.1-only binding and a zero-dependency web mode.',
    },
    category: { pt: 'Desktop / Dev Tools', en: 'Desktop / Dev Tools' },
    tags: ['Electron', 'Node.js', 'JavaScript', 'JSONC', 'OpenCode', 'Local-first'],
    status: 'active',
    stars: 0,
    image: '/projects/opencode-api.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/Opencode_API' },
  },
  {
    id: '26',
    title: 'Ferramentas LinkedIn — Project Placer',
    description: {
      pt: 'Aplicação desktop em Tauri v2 + Rust que transforma um repositório Git local num post do LinkedIn: indexa o projeto, gera a descrição com um LLM (BYOK), captura screenshots da app em execução e deixa rever tudo antes de publicar, sempre com gate de aprovação explícito. Chaves guardadas no Windows Credential Manager. Licença MIT.',
      en: 'Tauri v2 + Rust desktop app that turns a local Git repository into a LinkedIn post: indexes the project, generates the copy with an LLM (BYOK), captures screenshots of the running app and lets you review everything before publishing, always behind an explicit approval gate. Keys stay in Windows Credential Manager. MIT licensed.',
    },
    category: { pt: 'Desktop / Automação', en: 'Desktop / Automation' },
    tags: ['Rust', 'Tauri', 'React', 'LLM', 'BYOK', 'LinkedIn', 'Git', 'MIT'],
    status: 'active',
    stars: 0,
    license: 'MIT',
    image: '/projects/linkedin-placer.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/ferramentas-linked-in-auto-project-placer' },
  },
  {
    id: '27',
    title: 'FretZero',
    description: {
      pt: 'Afinador de guitarra e baixo para Android, iOS e Windows em Flutter, offline e sem contas: deteção de pitch pelo microfone com algoritmo YIN (28–400 Hz), barra de afinação e escala de cents, presets de 6 a 9 cordas, afinações personalizadas, referência A4 e tolerância configuráveis. Interface pt-PT minimalista; APK 1.0.7 nas releases.',
      en: 'Guitar and bass tuner for Android, iOS and Windows built with Flutter, offline and account-free: microphone pitch detection with the YIN algorithm (28–400 Hz), tuning bar and cents scale, 6- to 9-string presets, custom tunings, configurable A4 reference and tolerance. Minimalist pt-PT interface; APK 1.0.7 in releases.',
    },
    category: { pt: 'Mobile / Música', en: 'Mobile / Music' },
    tags: ['Flutter', 'Dart', 'Android', 'iOS', 'Windows', 'YIN', 'Offline'],
    status: 'active',
    stars: 1,
    image: '/projects/fretzero.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/fret_zero_mobile' },
  },
  {
    id: '28',
    title: 'WorkBuddy Harness',
    description: {
      pt: 'Orquestrador nativo de contas e sessões para o cliente WorkBuddy, feito em Rust com UI Tauri + React: troca atómica em 7 etapas com snapshots e rollback, histórico e auditoria, cofre de credenciais do Windows (DPAPI), encriptação opcional do vault com AES-256-GCM e Argon2id, bandeja de sistema, atalho global, Quick Switcher e CLI headless.',
      en: 'Native account and session orchestrator for the WorkBuddy client, built in Rust with a Tauri + React UI: 7-step atomic swapping with snapshots and rollback, history and audit, Windows Credential Manager integration (DPAPI), optional vault encryption with AES-256-GCM and Argon2id, system tray, global shortcut, Quick Switcher and headless CLI.',
    },
    category: { pt: 'Desktop / Utilitários', en: 'Desktop / Utilities' },
    tags: ['Rust', 'Tauri', 'React', 'TypeScript', 'Windows', 'Segurança', 'DPAPI'],
    status: 'active',
    stars: 0,
    image: '/projects/workbuddy.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/workbuddy_swaper' },
  },
  {
    id: '29',
    title: 'Memory Game — Premium Web Edition',
    description: {
      pt: 'Jogo da memória web desenvolvido em React e Framer Motion no âmbito de Interação Pessoa-Computador (UTAD): design glassmorphism, acessibilidade a 360° com modo daltónico de alto contraste, narração TTS através da Web Speech API, navegação por teclado, escalonamento de interface e otimizações para 60 FPS.',
      en: 'Web memory game built with React and Framer Motion for the Human-Computer Interaction course (UTAD): glassmorphism design, 360° accessibility with a high-contrast colour-blind mode, TTS narration through the Web Speech API, keyboard navigation, interface scaling and optimizations for 60 FPS.',
    },
    category: { pt: 'Web / Jogos', en: 'Web / Games' },
    tags: ['React', 'JavaScript', 'Framer Motion', 'Web Speech API', 'Acessibilidade', 'CSS'],
    status: 'active',
    stars: 1,
    image: '/projects/memory-game.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/projeto-memory-game' },
  },
  {
    id: '30',
    title: 'Lista de Tarefas & Notícias',
    description: {
      pt: 'Aplicação web em React 18 para gestão de tarefas, notícias e agenda, com autenticação, estatísticas, configurações personalizáveis, notícias por categorias através da NewsAPI e backend em Node.js com MongoDB.',
      en: 'React 18 web app for managing tasks, news and an agenda, with authentication, statistics, customizable settings, category-based news through NewsAPI and a Node.js backend with MongoDB.',
    },
    category: { pt: 'Web / Produtividade', en: 'Web / Productivity' },
    tags: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'NewsAPI', 'Web'],
    status: 'active',
    stars: 1,
    image: '/projects/to-do-list.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/projeto-to-do-list' },
  },
  {
    id: '31',
    title: 'Snake Game 3D',
    description: {
      pt: 'Versão 3D do clássico jogo da cobra em Three.js, desenvolvida para a disciplina de Computação Gráfica (UTAD): texturas e geometria procedurais, materiais PBR com bumpMap e normalMap, iluminação avançada, obstáculos e barreiras temáticas, animações suaves e vários modos de jogo, incluindo campanha.',
      en: '3D take on the classic Snake game built with Three.js for the Computer Graphics course (UTAD): procedural textures and geometry, PBR materials with bumpMap and normalMap, advanced lighting, themed obstacles and barriers, smooth animations and several game modes, including a campaign.',
    },
    category: { pt: 'Web / Jogos 3D', en: 'Web / 3D Games' },
    tags: ['Three.js', 'JavaScript', 'WebGL', '3D', 'Jogos', 'HTML5'],
    status: 'active',
    stars: 3,
    image: '/projects/snake-game.webp',
    links: { github: 'https://github.com/PedroSousa-dev13/projeto-snake-game' },
  },
]

export interface Certification {
  id: string
  name: Loc
  issuer: string
  year: string
  status: 'active' | 'progress'
  credentialId?: string
  glyph: 'sql'
}

export const certifications: Certification[] = [
  {
    id: '1',
    name: { pt: 'SQL Intermédio', en: 'Intermediate SQL' },
    issuer: 'DataCamp',
    year: '2026',
    status: 'active',
    credentialId: '50,068,703',
    glyph: 'sql',
  },
  {
    id: '2',
    name: { pt: 'Introdução ao SQL', en: 'Introduction to SQL' },
    issuer: 'DataCamp',
    year: '2026',
    status: 'active',
    credentialId: '50,050,180',
    glyph: 'sql',
  },
]

export interface DevLog {
  id: string
  title: Loc
  excerpt: Loc
  body: Loc
  category: Loc
  date: string
  readTime: string
  tags: string[]
  slug: string
  status?: 'wip' | 'published'
}

export const devLogs: DevLog[] = [
  {
    id: '3',
    title: {
      pt: 'Direção Sinal — o portfolio como sinal vivo',
      en: 'Sinal Direction — a portfolio as a live signal',
    },
    excerpt: {
      pt: 'A nova home troca os cartões por um sinal vivo: o nome reage ao rato e ao player, os destaques viram capítulos e o índice filtra-se pela stack real dos projetos.',
      en: 'The new home swaps cards for a live signal: the name reacts to the mouse and the player, featured projects become full-screen chapters, and the index filters by the real stack of the projects.',
    },
    body: {
      pt: `## A Ideia

O portfolio deixou de ser uma grelha de cartões. Passou a funcionar como **sinal vivo**: o nome ocupa o ecrã inteiro e cada letra é uma barra de amplitude que reage ao rato, ao clique, ao scroll e à batida do player; o que passa a linha de pico fica vermelho.

## O que mudou

- **Agora** — o que está em desenvolvimento, logo a seguir à abertura (dev logs e projetos com \`status: 'wip'\`).
- **Destaques** — cada projeto com \`featured: true\` ganha um capítulo de ecrã inteiro, com números da própria descrição e um desenho do sistema (\`field\`, \`rings\` ou \`flow\`).
- **Índice e espectro** — filtro por tecnologia; a stack é calculada a partir das tags dos projetos, sem lista manual.
- **Fecho** — trajetória, certificações, dev logs, ofertas, contacto e bandas num registo compacto.
- **Shell** — cabeçalho mínimo com menu de ecrã inteiro, player compacto no cabeçalho, PT/EN e tema claro/escuro.

## Decisões técnicas

- Um único loop \`requestAnimationFrame\` em \`src/lib/signal.ts\` (\`onFrame\` / \`useVisibleFrame\`); nenhum componente abre outro loop.
- Tudo o que se move tem um estado estático completo sob \`prefers-reduced-motion\`.
- A numeração das secções sai da ordem de \`sections\` em \`data.ts\`, nunca escrita à mão.
- Metadados e datas em \`pt-PT\` (antes \`pt-BR\`), título \`Pedro Sousa, Backend Developer\`.
- As outras rotas passaram para o novo shell e para os mesmos tokens visuais.

## Verificação

\`npm run typecheck\`, \`npm run lint\` e \`npm run build\` verdes — 23 páginas estáticas, sem runtime de servidor. Nas 9 rotas em PT e EN, a 1440 px e 390 px: HTTP 200, um \`h1\` por página e sem erros de JavaScript. axe (WCAG A/AA + boas práticas): 0 problemas na home, projetos, contacto, playlist e dev logs.`,
      en: `## The Idea

The portfolio stopped being a grid of cards. It now behaves like a **live signal**: the name fills the screen and each letter is an amplitude bar that reacts to the mouse, clicks, scrolling and the beat of the player; anything above the peak line turns red.

## What Changed

- **Now** — what is currently in development, right after the opening (dev logs and projects with \`status: 'wip'\`).
- **Highlights** — every project with \`featured: true\` gets a full-screen chapter, with numbers taken from its own description and a drawing of its system (\`field\`, \`rings\` or \`flow\`).
- **Index & spectrum** — filter by technology; the stack is computed from project tags, with no manual list.
- **Closing** — journey, certifications, dev logs, offers, contact and bands in a compact ledger.
- **Shell** — minimal header with full-screen menu, compact player in the header, PT/EN and light/dark theme.

## Technical Decisions

- A single \`requestAnimationFrame\` loop in \`src/lib/signal.ts\` (\`onFrame\` / \`useVisibleFrame\`); no component starts another loop.
- Everything animated has a complete still state under \`prefers-reduced-motion\`.
- Section numbering comes from the order of \`sections\` in \`data.ts\`, never typed by hand.
- Metadata and dates in \`pt-PT\` (previously \`pt-BR\`), title \`Pedro Sousa, Backend Developer\`.
- All other routes moved to the new shell and the same visual tokens.

## Verification

\`npm run typecheck\`, \`npm run lint\` and \`npm run build\` green — 23 static pages, no server runtime. Across 9 routes in PT and EN, at 1440 px and 390 px: HTTP 200, one \`h1\` per page and no JavaScript errors. axe (WCAG A/AA + best practices): 0 issues on the home, projects, contact, playlist and dev logs.`,
    },
    category: { pt: 'Design & Frontend', en: 'Design & Frontend' },
    date: '2026-12-30',
    readTime: '6 min',
    tags: ['Next.js', 'TypeScript', 'Canvas', 'Acessibilidade', 'Static Export'],
    slug: 'direcao-sinal-portfolio',
  },
  {
    id: '4',
    title: {
      pt: 'PrintSync — captura de ecrã local-first com OCR offline',
      en: 'PrintSync — local-first screenshots with offline OCR',
    },
    excerpt: {
      pt: 'Do zero em C# / WPF (.NET 10): captura, editor de anotações e redação de privacidade, OCR local com RapidOCR/ONNX, biblioteca em SQLite, CLI e ponte MCP. Já na v1.17.0.',
      en: 'Built from scratch in C# / WPF (.NET 10): capture, annotation and privacy-redaction editor, local OCR with RapidOCR/ONNX, SQLite library, CLI and MCP bridge. Now at v1.17.0.',
    },
    body: {
      pt: `## O Problema

Queria uma ferramenta de captura rápida para Windows que não dependesse de serviços externos e tratasse a privacidade como requisito, não como complemento: anotar, ocultar dados sensíveis e extrair texto sem enviar nada para fora do computador.

## Arquitetura

| Peça | Solução |
|---|---|
| Interface | C# / WPF em .NET 10, temas claro/escuro e PT/EN |
| Editor | Modelo de objetos não destrutivo, 50 passos de undo, blur / pixelate / blackout |
| OCR | RapidOCR/ONNX com modelos PP-OCRv5 locais, fallback Windows OCR |
| Biblioteca | SQLite, pesquisa por texto OCR, índice automático em segundo plano |
| Integração | CLI headless e servidor MCP stdio ligado à instância por Named Pipe |

## Privacidade por desenho

- Todos os PNG exportados têm os chunks ancillares removidos (texto, EXIF, timestamps, perfis de cor).
- A indexação OCR automática exclui processos sensíveis por defeito (KeePass, 1Password, Bitwarden, Dashlane, LastPass) e pode ser desligada.
- O bridge MCP bloqueia janelas protegidas e exige opt-in para capturas via IA; o modo \`--mcp\` partilha o estado da app aberta por IPC.
- Tokens e chaves de upload são encriptados em repouso com DPAPI do utilizador atual.

## Estado

Release \`v1.17.0\` com instalador e build portátil self-contained para \`win-x64\`, licença MIT OR Apache-2.0. Código em [printsync](https://github.com/PedroSousa-dev13/printsync).`,
      en: `## The Problem

I wanted a fast Windows capture tool that does not depend on external services and treats privacy as a requirement, not an afterthought: annotate, hide sensitive data and extract text without sending anything off the machine.

## Architecture

| Piece | Solution |
|---|---|
| UI | C# / WPF on .NET 10, light/dark themes and EN/pt-PT |
| Editor | Non-destructive object model, 50 undo steps, blur / pixelate / blackout |
| OCR | RapidOCR/ONNX with bundled local PP-OCRv5 models, Windows OCR fallback |
| Library | SQLite, OCR text search, automatic background indexing |
| Integration | Headless CLI and stdio MCP server bridged to the running instance over a Named Pipe |

## Privacy by Design

- Every exported PNG has ancillary chunks stripped (text, EXIF, timestamps, colour profiles).
- Automatic OCR indexing excludes sensitive processes by default (KeePass, 1Password, Bitwarden, Dashlane, LastPass) and can be turned off.
- The MCP bridge blocks protected windows and requires opt-in for AI-driven captures; \`--mcp\` shares state with the running desktop instance over IPC.
- Upload tokens and keys are encrypted at rest with current-user DPAPI.

## Status

Release \`v1.17.0\` with a self-contained installer and portable build for \`win-x64\`, licensed MIT OR Apache-2.0. Source at [printsync](https://github.com/PedroSousa-dev13/printsync).`,
    },
    category: { pt: 'Desktop / Produtividade', en: 'Desktop / Productivity' },
    date: '2026-12-30',
    readTime: '7 min',
    tags: ['C#', '.NET 10', 'WPF', 'OCR', 'MCP', 'Privacidade'],
    slug: 'printsync-captura-ocr-local',
  },
  {
    id: '5',
    title: {
      pt: 'PeStal e Cleanarator — dois utilitários Windows',
      en: 'PeStal and Cleanarator — two Windows utilities',
    },
    excerpt: {
      pt: 'Um rig de guitarra sobre o motor Stompbox em C++ e uma app de limpeza com núcleo Rust: dois projetos desktop muito diferentes com a mesma regra — controlo local e nenhuma decisão escondida do utilizador.',
      en: 'A guitar rig on the C++ Stompbox engine and a cleanup app with a Rust core: two very different desktop projects sharing one rule — local control and no hidden decisions.',
    },
    body: {
      pt: `## PeStal — guitar rig sem DAW

Aplicação Windows em **Avalonia + .NET 10** que corre um fork do motor C++ [Stompbox](https://github.com/mikeoliphant/Stompbox) em processo. Carregas uma captura NAM e uma IR de cabinet, escolhes o driver de áudio e tocas.

- Até **4 amplificadores em paralelo**, cada um com ganho, captura, IR e nível próprios; um amp sem captura fica silenciado.
- **25 pedais nativos** com interface própria, cadeia de sinal visual reordenável e slots de pedal antes dos amps, por lane ou na saída.
- Capturas \`.nam\`, \`.json\`, \`.aidax\` e ZIP, IRs \`.wav\` com MicSim (posição, ângulo, distância, mistura e fase), afinador cromático, MIDI CC e snapshots.
- O fork do motor acrescenta \`Split\`/\`Branch\`, \`AmpTone\`, \`MicSim\`, \`VstHost\` e remove o limite de 2048 amostras nas IRs. Licença GPL-3.0.

## Cleanarator — limpeza com travões

App **Tauri 2 + React/TypeScript** com núcleo **Rust**, em beta (\`v0.2.0-beta.8\`), para descobrir e remover o que ocupa espaço no Windows sem surpresas.

- 24 destinos pesquisáveis (\`Ctrl+K\`): desinstalador com fotografia antes/depois e comparação de resíduos, limpeza de sistema e de caches de desenvolvimento, mapa de disco e agendamento opcional.
- Três modos explícitos: **Reciclagem por predefinição**, **Simular** (não altera nada) e **Permanente** (exige confirmação extra).
- A blocklist e as exclusões do utilizador são validadas no Rust antes de qualquer remoção, inclusive no processo elevado; nada começa selecionado.
- Análise de disco com cache incremental e leitura \`$MFT\` em volumes NTFS quando há administrador.

## O que liga os dois

Apesar de serem domínios diferentes, ambos foram construídos para correr localmente, com o utilizador a ver exactamente o que acontece: nenhum serviço obrigatório, nenhuma telemetria e decisões de segurança tomadas antes da confirmação, não depois.

Código: [PeStal](https://github.com/PedroSousa-dev13/PeStal) · [Cleanarator](https://github.com/PedroSousa-dev13/Cleanarator).`,
      en: `## PeStal — a guitar rig without a DAW

A Windows app in **Avalonia + .NET 10** running a fork of the C++ [Stompbox](https://github.com/mikeoliphant/Stompbox) engine in process. Load a NAM capture and a cabinet IR, pick your audio driver and play.

- Up to **4 amplifiers in parallel**, each with its own gain, capture, IR and level; an amp without a loaded capture stays muted.
- **25 native pedals** with their own interface, a reorderable visual signal chain and pedal slots before the amps, per lane or on the shared output.
- \`.nam\`, \`.json\`, \`.aidax\` and ZIP captures, \`.wav\` IRs with MicSim (position, angle, distance, mix and phase), chromatic tuner, MIDI CC and snapshots.
- The engine fork adds \`Split\`/\`Branch\`, \`AmpTone\`, \`MicSim\`, \`VstHost\` and removes the 2048-sample cabinet IR limit. Licensed GPL-3.0.

## Cleanarator — cleanup with brakes

A **Tauri 2 + React/TypeScript** app with a **Rust** core, in beta (\`v0.2.0-beta.8\`), for finding and removing what takes up space on Windows without surprises.

- 24 searchable destinations (\`Ctrl+K\`): uninstaller with before/after snapshots and residue comparison, system and developer cache cleanup, disk map and optional scheduling.
- Three explicit modes: **Recycle Bin by default**, **Simulate** (changes nothing) and **Permanent** (requires an extra confirmation).
- The blocklist and user exclusions are validated in Rust before any removal, including in the elevated process; nothing starts selected.
- Disk analysis with incremental cache and raw \`$MFT\` reading on NTFS volumes when running as administrator.

## What Connects Them

Despite being very different domains, both were built to run locally with the user seeing exactly what happens: no mandatory service, no telemetry, and safety decisions made before confirmation rather than after.

Source: [PeStal](https://github.com/PedroSousa-dev13/PeStal) · [Cleanarator](https://github.com/PedroSousa-dev13/Cleanarator).`,
    },
    category: { pt: 'Desktop / Ferramentas', en: 'Desktop / Tools' },
    date: '2026-12-30',
    readTime: '6 min',
    tags: ['Avalonia', 'Tauri', 'Rust', 'C++', 'Windows'],
    slug: 'pestal-cleanarator-utilitarios-windows',
  },
  {
    id: '1',
    title: {
      pt: 'LinkedIn Auto-Apply — Automação de Candidaturas em Rust',
      en: 'LinkedIn Auto-Apply — Application Automation in Rust',
    },
    excerpt: {
      pt: 'Núcleo de automação em Rust com browser real controlado por CDP e interface Tauri 2 + React: v0.2.0, 89 testes, CI e instalador NSIS. Em desenvolvimento ativo.',
      en: 'Rust automation core with a real browser controlled via CDP and a Tauri 2 + React UI: v0.2.0, 89 tests, CI and NSIS installer. In active development.',
    },
    body: {
      pt: `## O Projeto

Aplicação desktop que automatiza candidaturas "Easy Apply" no LinkedIn através de um navegador real controlado pelo **Chrome DevTools Protocol (CDP)**. A arquitetura separa um núcleo Rust (biblioteca) de uma interface **Tauri 2 + React + Tailwind 4**, que substituiu a antiga interface egui das versões 0.1.x.

| Pasta | Conteúdo |
|---|---|
| \`app/desktop-v2/\` | App Tauri 2 + React + Tailwind 4, instalador NSIS |
| \`app/linkedin-auto-apply/\` | Núcleo Rust: browser/CDP, fila, pesquisa, persistência |

## Funcionalidades

- **Pesquisas automáticas** geradas a partir de país + cidade/código postal + palavras-chave, com filtro de país
- **CV em PDF** anexado via \`DOM.setFileInputFiles\` (upload real, não simulação)
- **Preenchimento de formulários** com respostas guardadas, rádio buttons e checkboxes
- **Registo CSV v2** com localização, país, motivo e duração de cada vaga
- **Estatísticas e histórico** com exportação CSV/JSON
- **Proteções**: \`dry_run\`, limite diário, delays aleatórios e intervalo entre envios

## Qualidade e CI

O núcleo tem **89 testes** (79 unitários + 10 de integração) via \`cargo test\`. A CI corre os testes Rust e compila o instalador da UI v2; as releases em tags \`v\` publicam automaticamente o instalador NSIS no GitHub.

## Estado e aviso

Release \`v0.2.0\` (17/12/2026), em desenvolvimento ativo a iterar sobre edge cases e robustez. Código em [ferramentas-linked-in-auto](https://github.com/PedroSousa-dev13/ferramentas-linked-in-auto).

⚠️ A automação viola os Termos de Uso do LinkedIn e pode levar à restrição ou banimento da conta. Teto sensato: 10–20 candidaturas por dia, mantendo \`dry_run = true\` até validar o fluxo manualmente.`,
      en: `## The Project

A desktop application that automates LinkedIn "Easy Apply" applications through a real browser controlled by the **Chrome DevTools Protocol (CDP)**. The architecture separates a Rust core (library) from a **Tauri 2 + React + Tailwind 4** UI, which replaced the earlier egui interface in the 0.1.x releases.

| Folder | Contents |
|---|---|
| \`app/desktop-v2/\` | Tauri 2 + React + Tailwind 4 app, NSIS installer |
| \`app/linkedin-auto-apply/\` | Rust core: browser/CDP, queue, search, persistence |

## Features

- **Automatic searches** generated from country + city/postal code + keywords, with country filtering
- **PDF CV** attached via \`DOM.setFileInputFiles\` (real upload, not simulation)
- **Form filling** with saved answers, radio buttons and checkboxes
- **CSV v2 logging** with location, country, reason and duration per listing
- **Statistics and history** with CSV/JSON export
- **Guardrails**: \`dry_run\`, daily limit, random delays and interval between submissions

## Quality & CI

The Rust core has **89 tests** (79 unit + 10 integration) via \`cargo test\`. CI runs the Rust tests and builds the v2 UI installer; tagged \`v\` releases publish the NSIS installer to GitHub automatically.

## Status & Warning

Release \`v0.2.0\` (2026-12-17), in active development, iterating on edge cases and robustness. Source at [ferramentas-linked-in-auto](https://github.com/PedroSousa-dev13/ferramentas-linked-in-auto).

⚠️ Automation violates LinkedIn's Terms of Use and can lead to account restriction or ban. Sensible ceiling: 10–20 applications per day, keeping \`dry_run = true\` until you validate the flow manually.`,
    },
    category: { pt: 'Automação Desktop', en: 'Desktop Automation' },
    date: '2026-12-17',
    readTime: '7 min',
    tags: ['Rust', 'Tauri', 'React', 'CDP', 'Automação', 'LinkedIn'],
    slug: 'linkedin-auto-apply-rust',
    status: 'wip',
  },
]

export interface Role {
  id: string
  title: Loc
  type: Loc
  period: string
  duration: Loc
  tags: string[]
}

export interface Experience {
  id: string
  company: string
  location: Loc
  current?: boolean
  roles: Role[]
}

export const experience: Experience[] = [
  {
    id: '0',
    company: 'Global Embalagem',
    location: { pt: 'Portugal', en: 'Portugal' },
    roles: [
      {
        id: '0a',
        title: { pt: 'Engenheiro Informático (Automação de Serviços Empresariais)', en: 'Computer Engineer (Business Services Automation)' },
        type: { pt: 'Integral', en: 'Full-time' },
        period: 'Out 2026 - Dez 2026',
        duration: { pt: '3 meses', en: '3 months' },
        tags: ['Automação', 'Serviços Empresariais'],
      },
    ],
  },
]

export interface Education {
  id: string
  institution: string
  location: Loc
  degree: Loc
  type: Loc
  period: string
  duration: Loc
  tags: string[]
}

export const education: Education[] = [
  {
    id: '1',
    institution: 'UTAD - Universidade Trás-os-Montes e Alto Douro',
    location: { pt: 'Portugal', en: 'Portugal' },
    degree: { pt: 'Engenharia Informática', en: 'Computer Engineering' },
    type: { pt: 'Graduação', en: 'Bachelor' },
    period: '2022 - 2026',
    duration: { pt: '4a', en: '4y' },
    tags: ['Engenharia Informática'],
  },
]

export interface Offer {
  id: string
  audience: Loc
  title: Loc
  meta: Loc
  description: Loc
  cta: Loc
  href: string
  icon: 'grad' | 'people'
}

export const offers: Offer[] = [
  {
    id: 'web',
    audience: { pt: 'Freelance', en: 'Freelance' },
    title: { pt: 'Desenvolvimento de websites', en: 'Website development' },
    meta: { pt: 'Freelance · à medida', en: 'Freelance · tailored' },
    description: {
      pt: 'Criação de websites modernos, responsivos e otimizados, do design à publicação, adaptados às necessidades do seu negócio.',
      en: 'Creation of modern, responsive and optimized websites, from design to deployment, tailored to your business needs.',
    },
    cta: { pt: 'Pedir orçamento', en: 'Request a quote' },
    href: 'mailto:pedrosousa12345679@gmail.com',
    icon: 'grad',
  },
  {
    id: 'scale',
    audience: { pt: 'Empresa', en: 'Company' },
    title: { pt: 'Aplicações à escala', en: 'Scalable applications' },
    meta: { pt: 'Arquitetura · performance', en: 'Architecture · performance' },
    description: {
      pt: 'Desenvolvimento de aplicações robustas e escaláveis, com arquitetura pensada para crescer com o seu produto.',
      en: 'Development of robust and scalable applications, with architecture designed to grow with your product.',
    },
    cta: { pt: 'Falar comigo', en: 'Talk to me' },
    href: 'mailto:pedrosousa12345679@gmail.com',
    icon: 'people',
  },
]

/** Playlist do dock de som (YouTube) — cicla sozinha no fim de cada faixa. */
export const playlist = [
  { id: 'B_HSa1dEL9s', label: 'Metallica — For Whom the Bell Tolls', band: 'Metallica' },
  { id: '9LN_Yeob_9Q', label: 'Death — Story to Tell', band: 'Death' },
  { id: 'h8g5QsT-RSw', label: 'Death — Crystal Mountain', band: 'Death' },
  { id: 'cZnnb_53Bvw', label: 'Children of Bodom — Rebel Yell', band: 'Children of Bodom' },
  { id: 'L397TWLwrUU', label: 'Judas Priest — Breaking the Law', band: 'Judas Priest' },
  { id: 'vfpgpf6QVnI', label: 'Megadeth — Symphony of Destruction', band: 'Megadeth' },
  { id: 'X4bgXH3sJ2Q', label: 'Iron Maiden — The Trooper', band: 'Iron Maiden' },
  { id: '4ntwKzpX9Cg', label: 'Kreator — Violent Revolution', band: 'Kreator' },
]

/** Bandas únicas da playlist, na ordem de aparição. */
export const metalBands = [...new Set(playlist.map((t) => t.band))]

/** Secções da home, na ordem. A numeração no ecrã sai daqui: não há números escritos à mão. */
export const sections = [
  { id: 'agora', label: { pt: 'Agora', en: 'Now' } },
  { id: 'destaques', label: { pt: 'Destaques', en: 'Highlights' } },
  { id: 'projetos', label: { pt: 'Índice', en: 'Index' } },
  { id: 'stack', label: { pt: 'Stack', en: 'Stack' } },
  { id: 'trajetoria', label: { pt: 'Trajetória', en: 'Journey' } },
  { id: 'logs', label: { pt: 'Dev Logs', en: 'Dev Logs' } },
  { id: 'oferta', label: { pt: 'Como eu posso ajudar', en: 'How I can help' } },
  { id: 'contacto', label: { pt: 'Contacto', en: 'Contact' } },
] as const

export type SectionId = (typeof sections)[number]['id']

/** Número de duas casas da secção ('01', '02', …). */
export const sectionNumber = (id: SectionId) =>
  String(sections.findIndex((s) => s.id === id) + 1).padStart(2, '0')
