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
    name: "MiniBar",
    featured: true,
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
      pt: "Protótipo de interface Flutter com lista de conversas e tela de mensagens, desenvolvido como estudo de componentização e responsividade.",
      en: "Flutter UI prototype with a conversation list and message screen, built to practice component design and responsive layouts.",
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
    intro: "Tenho mais de quatro anos de experiência em desenvolvimento de software, com atuação em aplicativos Flutter para Android e iOS e backend .NET. Publiquei na Google Play o app de uma instituição financeira digital na Argentina e trabalhei com sincronização offline, integração de APIs e diagnóstico de falhas em produção.",
    download: "Baixar currículo",
    seeProjects: "Ver projetos",
    otherResumes: "Outras versões do currículo",
    profile: "Perfil",
    resumes: [["", "Geral"], ["flutter", "Flutter"], ["dotnet", "Backend .NET"]],
    highlightsLabel: "Destaques profissionais",
    highlights: ["Publicação de um app financeiro na Google Play", "Liderança de uma equipe de duas pessoas em QA", "Apps com cache e sincronização em segundo plano"],
    experienceLabel: "Experiência",
    experience: [
      {
        company: "AGL Solutions",
        role: "Desenvolvedor de Sistemas",
        date: "Set 2022 · atual",
        bullets: [
          "Desenvolvi funcionalidades com Flutter, BLoC e .NET e integrei Firebase Analytics, Remote Config e notificações push no app financeiro publicado na Google Play.",
          "Implementei armazenamento local, cache e sincronização em segundo plano para manter funcionalidades acessíveis com conexão instável.",
          "Liderei uma equipe de duas pessoas em QA e combinei testes manuais e Cypress. Automatizei fluxos mobile com Moropo e fluxos de backend com Postman.",
          "Implementei suporte a DOM e Shadow DOM em uma extensão do Chrome e Edge para tradução automática de sites e sistemas web.",
        ],
      },
      {
        company: "Compass UOL",
        role: "Estagiário de Desenvolvimento React",
        date: "Mar 2022 · jul 2022",
        bullets: ["Desenvolvi interfaces responsivas para e-commerce com React, TypeScript e Tailwind CSS e integrei APIs REST e Oracle Cloud Commerce."],
      },
    ],
    projectsLabel: "Projetos",
    source: "Código no GitHub",
    skillsLabel: "Competências",
    skills: [
      ["Mobile", "Flutter · Dart · BLoC · Firebase · SQLite", "Desenvolvimento para Android e iOS, publicação na Google Play e uso offline com armazenamento local e sincronização."],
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
    intro: "I have over four years of software development experience, including Flutter apps for Android and iOS and .NET backend development. I published an app for a digital financial institution in Argentina on Google Play and worked on offline synchronization, API integrations, and production troubleshooting.",
    download: "Download résumé",
    seeProjects: "View projects",
    otherResumes: "Other résumé versions",
    profile: "Profile",
    resumes: [["", "General"], ["flutter", "Flutter"], ["dotnet", ".NET Backend"]],
    highlightsLabel: "Career highlights",
    highlights: ["Published a financial app on Google Play", "Led a two-person QA team", "Built apps with caching and background sync"],
    experienceLabel: "Experience",
    experience: [
      {
        company: "AGL Solutions",
        role: "Software Developer",
        date: "Sep 2022 · present",
        bullets: [
          "Built features with Flutter, BLoC, and .NET and integrated Firebase Analytics, Remote Config, and push notifications for the financial app published on Google Play.",
          "Implemented local storage, caching, and background synchronization to keep features available on unreliable connections.",
          "Led a two-person QA team and combined manual testing with Cypress. Automated mobile workflows with Moropo and backend workflows with Postman.",
          "Implemented DOM and Shadow DOM support in a Chrome and Edge extension that automatically translates websites and web applications.",
        ],
      },
      {
        company: "Compass UOL",
        role: "React Developer Intern",
        date: "Mar 2022 · Jul 2022",
        bullets: ["Built responsive e-commerce interfaces with React, TypeScript, and Tailwind CSS and integrated REST APIs and Oracle Cloud Commerce."],
      },
    ],
    projectsLabel: "Projects",
    source: "Code on GitHub",
    skillsLabel: "Skills",
    skills: [
      ["Mobile", "Flutter · Dart · BLoC · Firebase · SQLite", "Android and iOS development, Google Play publishing, and offline use through local storage and synchronization."],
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
