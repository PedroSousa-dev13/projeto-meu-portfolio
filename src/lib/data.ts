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
    links: { github: 'https://github.com/PedroSousa-dev13/avaliador_personalidade' },
  },
  {
    id: '18',
    title: 'linked_in_auto',
    description: {
      pt: 'App desktop nativa em Rust (egui) para candidaturas Easy Apply no LinkedIn, com browser real controlado por CDP: pesquisas por país/cidade/palavras-chave, CV em PDF anexado via DOM, dry-run, limites diários e exportação CSV/JSON. Release v0.1.1.',
      en: 'Native Rust (egui) desktop app for LinkedIn Easy Apply applications, using a real browser controlled via CDP: searches by country/city/keywords, PDF CV attached through the DOM, dry-run, daily limits and CSV/JSON export. Release v0.1.1.',
    },
    category: { pt: 'Automação Desktop', en: 'Desktop Automation' },
    tags: ['Rust', 'egui', 'CDP', 'Dry-run', 'CSV/JSON'],
    status: 'active',
    stars: 0,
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
    id: '1',
    title: {
      pt: 'LinkedIn Auto-Apply — Automação de Candidaturas em Rust',
      en: 'LinkedIn Auto-Apply — Application Automation in Rust',
    },
    excerpt: {
      pt: 'App desktop nativo em Rust + egui para candidaturas Easy Apply no LinkedIn, com navegador real controlado por CDP. Já público no GitHub, em desenvolvimento ativo.',
      en: 'Native desktop app in Rust + egui for LinkedIn Easy Apply automation, with a real browser controlled via CDP. Public on GitHub, in active development.',
    },
    body: {
      pt: `## O Projeto

Aplicação desktop nativa construída em **Rust + egui** que automatiza o processo de candidatura a vagas "Easy Apply" no LinkedIn, utilizando um navegador real controlado através do **Chrome DevTools Protocol (CDP)**.

## Funcionalidades Implementadas

- **Interface completa** em egui: perfil, pesquisas, respostas e perguntas pendentes
- **Pesquisas automáticas** geradas a partir de país + cidade/código postal + palavras-chave
- **CV em PDF** anexado via \`DOM.setFileInputFiles\` (upload real, não simulação)
- **Preenchimento inteligente** de formulários com respostas guardadas, rádio buttons e checkboxes
- **Registo CSV v2** com localização, país, motivo e duração de cada vaga
- **Aba Estatísticas**: totais agregados — enviadas, taxa de sucesso, puladas por motivo
- **Aba Histórico**: registos agrupados por dia com exportação CSV/JSON
- **Modo list-only**: regista vagas sem abrir formulários (não consome limite diário)
- **Perguntas pendentes**: guarda perguntas sem resposta para resolver na UI
- **Proteções**: limite diário, delays aleatórios, intervalo entre envios, dry_run

## Stack & Arquitetura

| Componente | Tecnologia |
|---|---|
| Linguagem | Rust 1.100+ |
| UI Framework | egui (immediate mode GUI) |
| Browser Control | Chrome DevTools Protocol (CDP) |
| File Picker | Win32 API nativa (GetOpenFileNameW) |
| Persistência | JSON atómico com backups .bak |
| Build | Cargo + build.rs (ícone/metadata Windows) |
| Testes | 68 unitários + 10 integração (78 no total) |

### Módulos

\`\`\`
src/main.rs        → arranque, carregamento tolerante de config/profile
src/ui.rs          → ecrãs, editores, validação, thread da automação
src/browser.rs     → BrowserSession/CDP, lançamento, eval JS, upload
src/linkedin.rs    → fluxo Easy Apply, filtro de país, paginação
src/search.rs      → geração/filtragem de pesquisas, encoding URLs
src/validation.rs  → validação pré-execução e pesquisa de respostas
src/logging.rs     → CSV v2, migração, deduplicação e contagens
src/persist.rs     → escrita atómica, backups e recuperação JSON
\`\`\`

## Estado Atual

Em desenvolvimento ativo. Funcionalidades core completas, a iterar sobre edge cases e robustez. Código publicado em [ferramentas-linked-in-auto](https://github.com/PedroSousa-dev13/ferramentas-linked-in-auto), release v0.1.1.`,
      en: `## The Project

Native desktop application built in **Rust + egui** that automates the LinkedIn "Easy Apply" job application process, using a real browser controlled through the **Chrome DevTools Protocol (CDP)**.

## Implemented Features

- **Complete UI** in egui: profile, searches, answers and pending questions
- **Automatic searches** generated from country + city/postal code + keywords
- **PDF CV** attached via \`DOM.setFileInputFiles\` (real upload, not simulation)
- **Smart form filling** with saved answers, radio buttons and checkboxes
- **CSV v2 logging** with location, country, reason and duration per listing
- **Statistics tab**: aggregated totals — sent, success rate, skipped by reason
- **History tab**: records grouped by day with CSV/JSON export
- **List-only mode**: logs listings without opening forms (doesn't consume daily limit)
- **Pending questions**: stores unanswered questions to resolve in the UI
- **Protections**: daily limit, random delays, interval between sends, dry_run

## Stack & Architecture

| Component | Technology |
|---|---|
| Language | Rust 1.100+ |
| UI Framework | egui (immediate mode GUI) |
| Browser Control | Chrome DevTools Protocol (CDP) |
| File Picker | Native Win32 API (GetOpenFileNameW) |
| Persistence | Atomic JSON with .bak backups |
| Build | Cargo + build.rs (Windows icon/metadata) |
| Tests | 68 unit + 10 integration (78 total) |

## Current Status

In active development. Core features complete, iterating on edge cases and robustness. Source published at [ferramentas-linked-in-auto](https://github.com/PedroSousa-dev13/ferramentas-linked-in-auto), release v0.1.1.`,
    },
    category: { pt: 'Automação Desktop', en: 'Desktop Automation' },
    date: '2026-11-23',
    readTime: '6 min',
    tags: ['Rust', 'egui', 'CDP', 'Automação', 'LinkedIn'],
    slug: 'linkedin-auto-apply-rust',
    status: 'wip',
  },
  {
    id: '2',
    title: {
      pt: 'Config-Agentes — Ecossistema Portátil de Agentes IA',
      en: 'Config-Agentes — Portable AI Agent Ecosystem',
    },
    excerpt: {
      pt: 'Configuração portátil de agentes especializados para Zed, OpenCode e GitHub Copilot. Skills, agents MVVM, QA baseada em risco e integração com Blazor/Avalonia/WPF.',
      en: 'Portable configuration of specialized agents for Zed, OpenCode and GitHub Copilot. Skills, MVVM agents, risk-based QA and Blazor/Avalonia/WPF integration.',
    },
    body: {
      pt: `## O Projeto

Ecossistema de configuração portátil que reúne **agents especializados**, **skills técnicas** e **instruções MVVM** para três plataformas de IA: **Zed**, **OpenCode CLI** e **GitHub Copilot (VS Code)**.

O objetivo é ter um setup replicável e consistente em qualquer repositório novo, com agentes que entendem arquitetura empresarial .NET, padrões MVVM e boas práticas de código.

## Agentes Incluídos

| Agente | Função |
|---|---|
| Planner | Planeamento e decomposição de tarefas |
| Coder | Implementação com QA baseada em risco |
| QA Tester | Testes e validação completa (risco alto) |
| Reviewer | Code review arquitetural |
| UI Architect | Design de interfaces WPF/Avalonia/Blazor |
| Blazor UI Generator | Geração de componentes Blazor |
| Commit Reviewer | Validação de mensagens de commit |
| Scanner de Segredos | Deteção de credenciais/PII no código |
| Limpador de Código Morto | Identificação e remoção de dead code |
| Bug Catcher | Análise proativa de bugs potenciais |
| Analisador MVVM | Validação de conformidade MVVM |
| Avalonia UI | Especialista em Avalonia 11+ |
| Power Automate | Integração com Power Platform |
| REA Analista | Reverse engineering assistido |
| PHC/Cegid | Integração com ERP PHC |

## Skills Técnicas

- **Blazor** — Componentes, lifecycle, state management
- **Avalonia** — Controls, MVVM databinding, styling, animações
- **WPF** — Fundamentals, advanced, architecture, performance, MVVM patterns
- **API Design** — REST conventions, versioning, error handling
- **Backend** — .NET patterns, EF Core, Minimal APIs
- **Concurrency** — async/await, CancellationToken, parallelism
- **Testing** — xUnit, Moq, WebApplicationFactory, Playwright
- **Observability** — Serilog, OpenTelemetry, Prometheus/Grafana
- **Refactoring** — Safe refactoring patterns, code smells
- **Git Workflow** — Branching, commits, PRs
- **Infra** — Docker, CI/CD, Kubernetes

## QA Baseada em Risco

O agente \`coder\` classifica cada tarefa automaticamente:

| Risco | Exemplos | Ação |
|---|---|---|
| BAIXO | Texto, renames, config, UI cosmética | Build + test → done |
| ALTO | Nova lógica, API, DB, auth, segurança | Invoca qa-tester para validação completa |

## Skill Ponytail

Todos os agentes têm a skill **ponytail** ativa em modo **full**: a menor alteração que resolve completamente o pedido, reutilizando código e padrões existentes, sem over-engineering.

## Estado Atual

Em uso ativo em múltiplos projetos. A iterar sobre novos agentes e skills conforme as necessidades dos projetos enterprise.`,
      en: `## The Project

Portable configuration ecosystem gathering **specialized agents**, **technical skills** and **MVVM instructions** for three AI platforms: **Zed**, **OpenCode CLI** and **GitHub Copilot (VS Code)**.

The goal is a replicable, consistent setup across any new repository, with agents that understand enterprise .NET architecture, MVVM patterns and coding best practices.

## Included Agents

| Agent | Purpose |
|---|---|
| Planner | Task planning and decomposition |
| Coder | Implementation with risk-based QA |
| QA Tester | Full testing and validation (high risk) |
| Reviewer | Architectural code review |
| UI Architect | WPF/Avalonia/Blazor interface design |
| Blazor UI Generator | Blazor component generation |
| Commit Reviewer | Commit message validation |
| Secret Scanner | Credential/PII detection in code |
| Dead Code Cleaner | Identification and removal of dead code |
| Bug Catcher | Proactive potential bug analysis |
| MVVM Analyzer | MVVM compliance validation |
| Avalonia UI | Avalonia 11+ specialist |
| Power Automate | Power Platform integration |
| REA Analyst | Assisted reverse engineering |
| PHC/Cegid | PHC ERP integration |

## Technical Skills

- **Blazor** — Components, lifecycle, state management
- **Avalonia** — Controls, MVVM databinding, styling, animations
- **WPF** — Fundamentals, advanced, architecture, performance, MVVM patterns
- **API Design** — REST conventions, versioning, error handling
- **Backend** — .NET patterns, EF Core, Minimal APIs
- **Concurrency** — async/await, CancellationToken, parallelism
- **Testing** — xUnit, Moq, WebApplicationFactory, Playwright
- **Observability** — Serilog, OpenTelemetry, Prometheus/Grafana
- **Refactoring** — Safe refactoring patterns, code smells
- **Git Workflow** — Branching, commits, PRs
- **Infra** — Docker, CI/CD, Kubernetes

## Risk-Based QA

The \`coder\` agent automatically classifies each task:

| Risk | Examples | Action |
|---|---|---|
| LOW | Text, renames, config, cosmetic UI | Build + test → done |
| HIGH | New logic, API, DB, auth, security | Invokes qa-tester for full validation |

## Current Status

In active use across multiple projects. Iterating on new agents and skills as enterprise project needs evolve.`,
    },
    category: { pt: 'Ferramentas IA', en: 'AI Tooling' },
    date: '2026-11-23',
    readTime: '8 min',
    tags: ['AI Agents', 'OpenCode', 'Copilot', 'MVVM', '.NET', 'Blazor', 'Avalonia', 'WPF'],
    slug: 'config-agentes-ecossistema-ia',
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
