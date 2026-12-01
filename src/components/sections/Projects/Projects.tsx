import { FaDownload, FaGithub } from "react-icons/fa";
import { projects } from "../../../data/projects";

export default function Projects() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <h2 id="projects-title" className="text-3xl font-bold text-white">
        Projetos
      </h2>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.repository}
            className="flex flex-col rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-blue-500"
          >
            <h3 className="text-xl font-semibold text-white">{project.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">
              {project.description}
            </p>
            <ul aria-label="Tecnologias" className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full bg-blue-500/10 px-2.5 py-1 text-xs text-blue-200"
                >
                  {technology}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
              <a
                href={project.repository}
                aria-label={`Código de ${project.name} no GitHub`}
                className="inline-flex items-center gap-2 text-blue-300 hover:text-white"
              >
                <FaGithub aria-hidden="true" />
                Código
              </a>
              {project.releases && (
                <a
                  href={project.releases}
                  aria-label={`Downloads de ${project.name}`}
                  className="inline-flex items-center gap-2 text-blue-300 hover:text-white"
                >
                  <FaDownload aria-hidden="true" />
                  Downloads
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
