import { githubProfile as github } from "./social";

type Translation = { pt: string; en: string };
type Project = {
  name: string;
  featured?: boolean;
  description: Translation;
  technologies: string;
  repository: string;
  images: { src: Translation; alt: Translation }[];
  demo?: { src: Translation; poster: Translation; title: Translation };
  downloads: { url: string; label: Translation }[];
};

export const projects: Project[] = [
  {
    name: "Minhas Despesas",
    featured: true,
    description: {
      pt: "Controle de despesas com interface Web em React e app Flutter para Android e iOS. A mesma conta permite registrar gastos, acompanhar totais mensais e acessar os registros sincronizados nas duas versões.",
      en: "Expense tracker with a React web interface and a Flutter app for Android and iOS. One account lets users log expenses, track monthly totals, and access synced records across both versions.",
    },
    technologies: "React · Vite · Flutter · Dart · Cubit · Firebase Authentication · Cloud Firestore",
    repository: github + "/minhas-despesas",
    images: [{
      src: { pt: "/projects/despesas-web-pt.webp", en: "/projects/despesas-web-en.webp" },
      alt: { pt: "Minhas Despesas Web com formulário, lista de gastos fictícios e total do mês", en: "Minhas Despesas Web showing the expense form, sample expenses, and monthly total" },
    }, {
      src: { pt: "/projects/despesas-app-pt.webp", en: "/projects/despesas-app-en.webp" },
      alt: { pt: "Demonstração do app Flutter com resumo mensal, formulário e lista de despesas fictícias", en: "Flutter app demo showing the monthly summary, expense form, and sample expense list" },
    }],
    downloads: [],
  },
  {
    name: "Central de OS",
    description: {
      pt: "Aplicativo desktop para Windows que organiza ordens de serviço, clientes, equipamentos e técnicos. Tem painel de acompanhamento, histórico de alterações, impressão de ordens e backups locais em SQLite.",
      en: "Windows desktop app for managing work orders, customers, equipment, and technicians. It includes a dashboard, change history, printable service orders, and local SQLite backups.",
    },
    technologies: "C# · .NET · Windows Forms · SQLite",
    repository: github + "/central-de-os",
    images: [
      { src: { pt: "/projects/sistemaos-dashboard-pt.webp", en: "/projects/sistemaos-dashboard-en.webp" }, alt: { pt: "Painel da Central de OS com indicadores e ordens de serviço fictícias", en: "Central de OS dashboard with key figures and sample work orders" } },
      { src: { pt: "/projects/sistemaos-orders-pt.webp", en: "/projects/sistemaos-orders-en.webp" }, alt: { pt: "Lista de ordens de serviço fictícias com cliente, equipamento, status e prioridade", en: "Sample work order list with customers, equipment, status, and priority" } },
    ],
    downloads: [
      { url: github + "/central-de-os/releases/latest", label: { pt: "Baixar para Windows", en: "Download for Windows" } },
    ],
  },
  {
    name: "MiniBar",
    description: {
      pt: "Widget de mídia para a barra de tarefas do Windows, com controles de reprodução, letras sincronizadas e indicadores de bateria. O projeto inclui uma edição WPF e uma migração nativa para Rust.",
      en: "Windows taskbar media widget with playback controls, synchronized lyrics, and battery indicators. Includes a WPF edition and a native Rust port.",
    },
    technologies: "C# · .NET · WPF · Rust · Win32",
    repository: github + "/MiniBar",
    images: [{ src: { pt: "/projects/minibar.webp", en: "/projects/minibar-en.webp" }, alt: { pt: "MiniBar com capa, título e controles de reprodução em uma sessão de mídia de teste", en: "MiniBar showing the track title, playback controls, and battery indicator in a test session" } }],
    downloads: [
      { url: github + "/MiniBar/releases/tag/v1.5.6", label: { pt: ".NET estável", en: ".NET stable" } },
      { url: github + "/MiniBar/releases/tag/v2.0.8", label: { pt: "Rust pré-release", en: "Rust pre-release" } },
    ],
  },
  {
    name: "Meu Diário Alimentar",
    featured: true,
    description: {
      pt: "Diário de refeições com interface Web em React e app Flutter para Android e iOS. Permite registrar refeições manualmente ou revisar estimativas do Gemini antes de salvar, além de acompanhar calorias, proteínas, carboidratos e gorduras por período.",
      en: "Food diary with a React web interface and a Flutter app for Android and iOS. Log meals manually or review Gemini estimates before saving, and track calories, protein, carbs, and fat over time.",
    },
    technologies: "React · Vite · Flutter · Dart · Firebase · Gemini",
    repository: github + "/meu-diario-alimentar",
    images: [
      { src: { pt: "/projects/diario-dashboard-pt.webp", en: "/projects/diario-dashboard-en.webp" }, alt: { pt: "Painel nutricional com refeições fictícias e progresso de metas", en: "Nutrition dashboard with sample meals and progress toward goals" } },
      { src: { pt: "/projects/diario-chat-pt.webp", en: "/projects/diario-chat-en.webp" }, alt: { pt: "Chat com uma estimativa simulada para revisar antes de salvar", en: "Food chat showing a simulated estimate that can be reviewed before saving" } },
    ],
    downloads: [],
  },
  {
    name: "Anotador de Tela",
    description: {
      pt: "Aplicativo para desenhar sobre janelas, salvar capturas e gravar a tela com as anotações visíveis.",
      en: "Windows application for drawing over other windows, saving screenshots, and recording the screen with annotations visible.",
    },
    technologies: "C# · .NET · WPF",
    repository: github + "/anotador-de-tela",
    images: [],
    demo: {
      src: { pt: "/projects/anotador-demo.mp4", en: "/projects/anotador-demo-en.mp4" },
      poster: { pt: "/projects/anotador-demo.webp", en: "/projects/anotador-demo-en.webp" },
      title: { pt: "Demonstração de anotações em uma tela de exemplo", en: "Annotation demo on a sample screen" },
    },
    downloads: [{ url: github + "/anotador-de-tela/releases/latest", label: { pt: "Baixar para Windows", en: "Download for Windows" } }],
  },
  {
    name: "XChat",
    description: {
      pt: "Protótipo de interface multiplataforma em Flutter com lista de conversas e tela de mensagens, desenvolvido como estudo de componentização e responsividade.",
      en: "Cross-platform Flutter UI prototype with a conversation list and message screen, built to practice component design and responsive layouts.",
    },
    technologies: "Dart · Flutter · Material Design",
    repository: github + "/XChat",
    images: [
      { src: { pt: "/projects/xchat-list.webp", en: "/projects/xchat-list-en.webp" }, alt: { pt: "Lista de conversas do XChat com avatares e prévias de mensagens", en: "XChat conversation list with avatars and message previews" } },
      { src: { pt: "/projects/xchat-chat.webp", en: "/projects/xchat-chat-en.webp" }, alt: { pt: "Conversa no XChat com balões de mensagem e campo de texto", en: "XChat conversation with message bubbles and a text field" } },
    ],
    downloads: [],
  },
];

export const content = {
  pt: {
    title: "Fernando Almeida | Desenvolvedor Flutter e .NET",
    navigation: "Navegação principal",
    role: "Desenvolvedor de Software | Flutter e .NET",
    intro: "Tenho mais de quatro anos de experiência em desenvolvimento de software, com atuação em desenvolvimento multiplataforma com Flutter para Android e iOS e backend .NET. Publiquei o app de uma instituição financeira digital na Argentina na Google Play e na App Store e trabalhei com sincronização offline, integração de APIs e diagnóstico de falhas em produção.",
    download: "Baixar currículo",
    resumeFilename: "Fernando Almeida - Currículo.pdf",
    seeProjects: "Ver projetos",
    highlightsLabel: "Entregas em destaque",
    highlights: [
      ["Operações de campo com conexão instável", "Implementei armazenamento local e sincronização em segundo plano em um app Flutter para ordens de serviço, inspeções e inventário."],
      ["Escrita com IA no navegador", "Implementei suporte a DOM e Shadow DOM para aplicar sugestões de escrita diretamente em campos editáveis de aplicações web."],
      ["Liderança de QA e automação", "Liderei uma equipe de duas pessoas e automatizei testes web, mobile e de API com Cypress, Moropo e Postman."],
    ],
    seeExperience: "Ver experiência",
    experienceLabel: "Experiência",
    experience: [
      {
        company: "AGL Solutions",
        role: "Desenvolvedor de Sistemas",
        date: "Set 2022 · atual",
        bullets: [
          ["Aplicativo financeiro", "Desenvolvi funcionalidades com Flutter, BLoC e C#/.NET e contribuí para APIs REST de operações bancárias e identidade. Publiquei o app na Google Play e na App Store e integrei Firebase Analytics, Remote Config e notificações push. O app usa Shorebird para distribuir correções de código e inclui autenticação biométrica, armazenamento seguro de tokens e verificação de identidade com OCR e prova de vida."],
          ["Operações de campo e uso offline", "Implementei persistência local, cache e sincronização em segundo plano para manter funcionalidades disponíveis com conexão instável. O app integra leitura de QR Code, SQLite e APIs .NET para ordens de serviço, inspeções e inventário."],
          ["Assistência de escrita com IA", "Implementei suporte a DOM e Shadow DOM para aplicar sugestões de escrita em campos editáveis. A solução inclui uma extensão de navegador, um painel em React e TypeScript e uma API ASP.NET Core com PostgreSQL."],
          ["Integrações e relatórios", "Identifiquei uma incompatibilidade na integração com uma API REST que impedia a exibição de dados em um relatório operacional. Documentei consultas e o cálculo de indicadores de atendimento."],
          ["Liderança de QA e automação", "Liderei uma equipe de QA de duas pessoas. Automatizei verificações web com Cypress, testes mobile de ponta a ponta com Moropo e fluxos de API com Postman. Também escrevi testes unitários."],
          ["Diagnóstico em produção", "Investiguei encerramentos do app Android sob pressão de memória, analisando a inicialização, o ciclo de vida do leitor de QR Code e o acesso ao SQLite. Usei Sentry para investigar falhas em produção."],
        ],
      },
      {
        company: "Compass UOL",
        role: "Estagiário de Desenvolvimento React",
        date: "Mar 2022 · jul 2022",
        bullets: [
          ["Front-end de e-commerce", "Desenvolvi interfaces responsivas com React, TypeScript e Tailwind CSS, com foco em componentização e reutilização."],
          ["Integração com serviços", "Integrei APIs REST e Oracle Cloud Commerce para exibir dados dinamicamente nas interfaces."],
        ],
      },
    ],
    projectsLabel: "Projetos",
    source: "Código no GitHub",
    skillsLabel: "Competências",
    skills: [
      ["Mobile", "Flutter · Dart · BLoC · Firebase · SQLite · Shorebird", "Desenvolvimento para Android e iOS, publicação na Google Play e na App Store, code push com Shorebird e sincronização offline."],
      ["Backend e integrações", ".NET · C# · REST · Swagger/OpenAPI · Postman", "Implementação de funcionalidades .NET e diagnóstico de incompatibilidades em integrações com APIs."],
      ["Web", "React · TypeScript · Tailwind CSS · DOM", "Interfaces de e-commerce e suporte a Shadow DOM em uma extensão para Chrome e Edge."],
      ["Testes e diagnóstico", "Cypress · Moropo · Postman · Sentry", "Automação de testes web, mobile e de backend e investigação de falhas em produção."],
    ],
    educationLabel: "Formação e idiomas",
    languagesLabel: "Idiomas",
    education: ["Pós-graduação em Segurança da Informação · FETES · 2026", "Pós-graduação em Desenvolvimento Backend com ênfase em Java · FETES · 2026", "Pós-graduação em Desenvolvimento Mobile com ênfase em Flutter · FETES · 2025", "Tecnólogo em Análise e Desenvolvimento de Sistemas · FATEC Botucatu · 2024"],
    languages: ["Português nativo", "Inglês intermediário", "Espanhol básico"],
    contactLabel: "Contato",
  },
  en: {
    title: "Fernando Almeida | Flutter and .NET Developer",
    navigation: "Main navigation",
    role: "Software Developer | Flutter and .NET",
    intro: "I have over four years of software development experience, including cross-platform Flutter apps for Android and iOS and .NET backend development. I published an app for a digital financial institution in Argentina on Google Play and the App Store, and worked on offline synchronization, API integrations, and production troubleshooting.",
    download: "Download résumé",
    resumeFilename: "Fernando Almeida - Resume.pdf",
    seeProjects: "View projects",
    highlightsLabel: "Selected work",
    highlights: [
      ["Field operations with unreliable connectivity", "Implemented local storage and background sync in a Flutter app for work orders, inspections, and inventory."],
      ["AI writing assistance in the browser", "Implemented DOM and Shadow DOM support to apply writing suggestions directly in editable fields across web applications."],
      ["QA leadership and automation", "Led a two-person QA team and automated web, mobile, and API testing with Cypress, Moropo, and Postman."],
    ],
    seeExperience: "View experience",
    experienceLabel: "Experience",
    experience: [
      {
        company: "AGL Solutions",
        role: "Software Developer",
        date: "Sep 2022 · present",
        bullets: [
          ["Financial app", "Built features with Flutter, BLoC, and C#/.NET and contributed to REST APIs for banking operations and identity. Published the app on Google Play and the App Store and integrated Firebase Analytics, Remote Config, and push notifications. The app uses Shorebird to deliver code patches and includes biometric authentication, secure token storage, and identity verification with OCR and liveness detection."],
          ["Field operations and offline use", "Implemented local persistence, caching, and background synchronization to keep features available on unreliable connections. The app uses QR code scanning, SQLite, and .NET APIs for work orders, inspections, and inventory."],
          ["AI writing assistance", "Implemented DOM and Shadow DOM support to apply writing suggestions in editable fields. The solution includes a browser extension, a React and TypeScript dashboard, and an ASP.NET Core API backed by PostgreSQL."],
          ["Integrations and reporting", "Identified a REST API integration mismatch that prevented data from appearing in an operational report. Documented queries and how to calculate customer service metrics."],
          ["QA leadership and automation", "Led a two-person QA team. Automated web checks with Cypress, end-to-end mobile tests with Moropo, and API workflows with Postman. Also wrote unit tests."],
          ["Production troubleshooting", "Investigated Android app terminations under memory pressure by analyzing startup, the QR scanner lifecycle, and SQLite access. Used Sentry to investigate production issues."],
        ],
      },
      {
        company: "Compass UOL",
        role: "React Developer Intern",
        date: "Mar 2022 · Jul 2022",
        bullets: [
          ["E-commerce front end", "Built responsive interfaces with React, TypeScript, and Tailwind CSS, with an emphasis on reusable components."],
          ["Service integrations", "Integrated REST APIs and Oracle Cloud Commerce to display data dynamically in the interfaces."],
        ],
      },
    ],
    projectsLabel: "Projects",
    source: "Code on GitHub",
    skillsLabel: "Skills",
    skills: [
      ["Mobile", "Flutter · Dart · BLoC · Firebase · SQLite · Shorebird", "Cross-platform Android and iOS development, publishing on Google Play and the App Store, code push with Shorebird, and offline sync."],
      ["Backend and integrations", ".NET · C# · REST · Swagger/OpenAPI · Postman", "Built .NET features and diagnosed API integration mismatches."],
      ["Web", "React · TypeScript · Tailwind CSS · DOM", "E-commerce interfaces and Shadow DOM support in a Chrome and Edge extension."],
      ["Testing and troubleshooting", "Cypress · Moropo · Postman · Sentry", "Automated tests across web, mobile, and backend workflows and investigated production issues."],
    ],
    educationLabel: "Education and languages",
    languagesLabel: "Languages",
    education: ["Postgraduate Specialization in Information Security · FETES · 2026", "Postgraduate Specialization in Backend Development (Java) · FETES · 2026", "Postgraduate Specialization in Mobile Development (Flutter) · FETES · 2025", "Technologist Degree in Systems Analysis and Development · FATEC Botucatu · 2024"],
    languages: ["Native Portuguese", "Intermediate English", "Basic Spanish"],
    contactLabel: "Contact",
  },
};
