type Project = {
  name: string;
  description: string;
  technologies: string[];
  repository: string;
  releases?: string;
};

const githubProfile = "https://github.com/Fernando-Almeida582";

export const projects: Project[] = [
  {
    name: "MiniBar",
    description:
      "Widget de mídia para a barra de tarefas do Windows, com controles de reprodução, letras sincronizadas, temas e indicadores de bateria de periféricos.",
    technologies: ["C#", ".NET", "WPF", "Rust"],
    repository: `${githubProfile}/MiniBar`,
    releases: `${githubProfile}/MiniBar/releases`,
  },
  {
    name: "Anotador de Tela",
    description:
      "Aplicativo para desenhar sobre a área de trabalho do Windows, salvar capturas e gravar a tela com as anotações visíveis.",
    technologies: ["C#", ".NET", "WPF"],
    repository: `${githubProfile}/anotador-de-tela`,
    releases: `${githubProfile}/anotador-de-tela/releases/latest`,
  },
  {
    name: "XChat",
    description:
      "Protótipo de interface de chat em Flutter, com lista de conversas, tela de mensagens e layout responsivo.",
    technologies: ["Dart", "Flutter", "Material Design"],
    repository: `${githubProfile}/XChat`,
  },
];
