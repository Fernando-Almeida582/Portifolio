import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, Download, ExternalLink, Sparkles, X } from "lucide-react";
import Background from "./components/layout/Background/Background";
import { socialLinks } from "./data/social";
import { content, projects } from "./data/portfolio";
import "./App.css";

type ProjectItem = (typeof projects)[number];

export default function App() {
  const [language, setLanguage] = useState<keyof typeof content>(() =>
    new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "pt"
  );
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>("");

  const copy = content[language];
  const isEnglish = language === "en";

  useEffect(() => {
    document.documentElement.lang = isEnglish ? "en" : "pt-BR";
    document.title = copy.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", copy.intro);
  }, [copy, isEnglish]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ["experience", "projects", "skills", "education", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  function changeLanguage(nextLanguage: keyof typeof content) {
    const url = new URL(window.location.href);
    if (nextLanguage === "pt") url.searchParams.delete("lang");
    else url.searchParams.set("lang", "en");
    window.history.replaceState(null, "", url);
    setLanguage(nextLanguage);
  }

  const filterOptions = useMemo(
    () => [
      { id: "all", label: isEnglish ? "All Pins" : "Todos" },
      { id: "flutter", label: "Flutter & Mobile" },
      { id: "dotnet", label: ".NET & Backend" },
      { id: "web", label: "Web & Desktop" },
    ],
    [isEnglish]
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => {
      const tech = p.technologies.toLowerCase();
      if (activeFilter === "flutter") return tech.includes("flutter") || tech.includes("dart");
      if (activeFilter === "dotnet") return tech.includes(".net") || tech.includes("c#") || tech.includes("asp.net");
      if (activeFilter === "web") return tech.includes("react") || tech.includes("typescript") || tech.includes("macos") || tech.includes("web");
      return true;
    });
  }, [activeFilter]);

  const links = [
    ["experience", copy.experienceLabel],
    ["projects", copy.projectsLabel],
    ["skills", copy.skillsLabel],
    ["education", copy.educationLabel],
    ["contact", copy.contactLabel],
  ];

  return (
    <div className="isolate min-h-screen bg-[#060913] text-slate-100 selection:bg-blue-500/30 selection:text-white">
      <Background />

      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060913]/80 backdrop-blur-xl">
        <div className="portfolio-wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3.5 sm:grid sm:grid-cols-[1fr_auto_1fr]">
          <a href="#home" aria-label="Fernando Almeida" className="justify-self-start text-xl font-extrabold tracking-tight">
            <span className="text-blue-400">F</span>A
          </a>

          <nav
            aria-label={copy.navigation}
            className="order-last flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-slate-300 sm:order-none sm:w-auto sm:justify-self-center"
          >
            {links.map(([id, label]) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`rounded-full px-3 py-1 transition-all ${
                    isActive
                      ? "bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/40"
                      : "hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          <div className="relative justify-self-end">
            <select
              aria-label={isEnglish ? "Site language" : "Idioma do site"}
              value={language}
              onChange={(event) => changeLanguage(event.currentTarget.value === "en" ? "en" : "pt")}
              className="portfolio-button portfolio-language cursor-pointer appearance-none bg-[#060913] py-2 text-xs text-white [color-scheme:dark]"
            >
              <option value="pt" lang="pt-BR">Português (BR)</option>
              <option value="en" lang="en">English</option>
            </select>
            <ChevronDown
              aria-hidden="true"
              size={14}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>
        </div>
      </header>

      <main id="home" className="relative">
        {/* Editorial Bento Hero */}
        <section
          id="about"
          className="portfolio-wrap scroll-mt-28 grid gap-10 py-14 sm:py-24 lg:grid-cols-[1.35fr_1fr] lg:items-center"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-300">
              <Sparkles size={14} aria-hidden="true" />
              <span>{isEnglish ? "Software Engineer · Flutter & .NET" : "Engenheiro de Software · Flutter & .NET"}</span>
            </div>

            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
              Fernando{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Almeida
              </span>
            </h1>

            <p className="mt-5 text-xl font-semibold text-blue-200/90 sm:text-2xl">{copy.role}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">{copy.intro}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`/resumes/${encodeURIComponent(copy.resumeFilename)}`}
                download={copy.resumeFilename}
                className="portfolio-button-primary"
              >
                <Download size={16} aria-hidden="true" />
                {copy.download}
              </a>
              <a href="#projects" className="portfolio-button">
                {copy.seeProjects}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="portfolio-card relative overflow-hidden">
            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-500/15 blur-2xl" />
            <h2 className="text-lg font-bold text-white">{copy.highlightsLabel}</h2>
            <ul className="mt-5 space-y-4 text-slate-300">
              {copy.highlights.map(([title, description]) => (
                <li key={title} className="border-l-2 border-blue-500/80 pl-4">
                  <strong className="block text-sm font-semibold text-white">{title}</strong>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300/90">{description}</p>
                </li>
              ))}
            </ul>
            <a href="#experience" className="portfolio-link mt-6">
              {copy.seeExperience}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </aside>
        </section>

        {/* Experience Section */}
        <section id="experience" className="portfolio-section portfolio-wrap" aria-labelledby="experience-title">
          <span className="portfolio-eyebrow">01 / {copy.experienceLabel}</span>
          <h2 id="experience-title">{copy.experienceLabel}</h2>

          <div className="mt-8 grid gap-5">
            {copy.experience.map(({ company, role, date, bullets }) => (
              <article className="portfolio-card portfolio-card-interactive" key={company}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3>
                    {company} <span className="font-medium text-slate-300">· {role}</span>
                  </h3>
                  <span className="portfolio-chip text-blue-200">{date}</span>
                </div>
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {bullets.map(([topic, description]) => (
                    <li key={topic}>
                      <strong className="font-semibold text-white">{topic}.</strong> {description}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Pinterest-Style Masonry Projects Section */}
        <section id="projects" className="portfolio-section portfolio-wrap" aria-labelledby="projects-title">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="portfolio-eyebrow">02 / {copy.projectsLabel}</span>
              <h2 id="projects-title">{copy.projectsLabel}</h2>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label={isEnglish ? "Filter projects" : "Filtrar projetos"}>
              {filterOptions.map((opt) => {
                const isActive = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setActiveFilter(opt.id)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-white text-slate-950 shadow-md"
                        : "border border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 columns-1 gap-5 space-y-5 md:columns-2 lg:columns-3">
            {filteredProjects.map((project) => {
              const techList = project.technologies.split(",").map((t) => t.trim()).filter(Boolean);
              return (
                <article
                  key={project.name}
                  className="portfolio-card portfolio-card-interactive group break-inside-avoid overflow-hidden p-0"
                >
                  {project.demo && (
                    <div className="relative overflow-hidden border-b border-white/10 bg-black/40">
                      <video
                        key={project.demo.src[language]}
                        controls
                        muted
                        playsInline
                        preload="none"
                        src={project.demo.src[language]}
                        poster={project.demo.poster[language]}
                        aria-label={project.demo.title[language]}
                        className="aspect-video w-full object-cover"
                      />
                    </div>
                  )}

                  {project.images.length > 0 && project.name.toLowerCase().includes("minibar") ? (
                    <div className="space-y-3 border-b border-white/10 bg-[#0a0d1a] p-4">
                      {/* Simulated Windows 11 Taskbar (no personal apps) */}
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141720] px-2.5 py-1.5 shadow-inner">
                        <div className="flex items-center justify-between gap-2">
                          <img
                            src={project.images[0].src[language]}
                            alt={project.images[0].alt[language]}
                            loading="lazy"
                            className="h-7 w-auto rounded object-contain"
                          />
                          <div className="hidden items-center gap-2 sm:flex">
                            {/* Windows 11 Start Icon */}
                            <span className="grid h-5 w-5 grid-cols-2 gap-0.5 rounded p-0.5">
                              <span className="bg-sky-400" />
                              <span className="bg-sky-400" />
                              <span className="bg-sky-500" />
                              <span className="bg-sky-500" />
                            </span>
                            {/* File Explorer Icon */}
                            <span className="h-4 w-5 rounded-sm bg-amber-400/90" />
                          </div>
                          <div className="text-right font-mono text-[9px] leading-tight text-slate-400">
                            <div>14:40</div>
                            <div>POR</div>
                          </div>
                        </div>
                      </div>

                      {project.images[1] && (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="block w-full cursor-zoom-in overflow-hidden rounded-xl text-left"
                        >
                          <img
                            src={project.images[1].src[language]}
                            alt={project.images[1].alt[language]}
                            loading="lazy"
                            className="mx-auto max-h-56 w-auto rounded-lg object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </button>
                      )}
                    </div>
                  ) : project.images.length > 0 && (
                    <div className={`grid gap-1 border-b border-white/10 bg-[#0a0d1a] ${project.images.length > 1 ? "grid-cols-2" : "grid-cols-1 p-4"}`}>
                      {project.images.map((image) => (
                        <button
                          key={image.src.pt}
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="relative block w-full cursor-zoom-in overflow-hidden text-left"
                        >
                          <img
                            src={image.src[language]}
                            alt={image.alt[language]}
                            loading="lazy"
                            className={`mx-auto h-auto transition-transform duration-500 group-hover:scale-[1.03] ${
                              project.images.length === 1 ? "max-h-64 w-auto object-contain" : "w-full object-cover"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  {project.macPreview && (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="relative block w-full cursor-zoom-in overflow-hidden border-b border-white/10 bg-black/30 text-left"
                    >
                      <img
                        src={project.macPreview.src[language]}
                        alt={`${project.name} - macOS`}
                        loading="lazy"
                        className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="block bg-white/[0.03] px-4 py-1.5 text-[11px] text-slate-400">
                        {project.macPreview.caption[language]}
                      </span>
                    </button>
                  )}

                  <div className="p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-bold text-white">{project.name}</h3>
                      {project.featured && (
                        <span className="shrink-0 rounded-full bg-blue-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-blue-300">
                          {isEnglish ? "Featured" : "Destaque"}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.description[language]}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {techList.slice(0, 5).map((tech) => (
                        <span key={tech} className="portfolio-chip text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4">
                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-link text-xs"
                      >
                        {copy.source}
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                      {project.downloads.map((item) => (
                        <a
                          key={item.url}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="portfolio-link text-xs"
                        >
                          {item.label[language]}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Skills Bento */}
        <section id="skills" className="portfolio-section portfolio-wrap" aria-labelledby="skills-title">
          <span className="portfolio-eyebrow">03 / {copy.skillsLabel}</span>
          <h2 id="skills-title">{copy.skillsLabel}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {copy.skills.map(([title, tools, example]) => (
              <article className="portfolio-card portfolio-card-interactive" key={title}>
                <h3>{title}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {tools.split(",").map((tool) => (
                    <span key={tool.trim()} className="portfolio-chip text-blue-200">
                      {tool.trim()}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">{example}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Education & Languages */}
        <section id="education" className="portfolio-section portfolio-wrap" aria-labelledby="education-title">
          <span className="portfolio-eyebrow">04 / {copy.educationLabel}</span>
          <h2 id="education-title">{copy.educationLabel}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-[2fr_1fr]">
            <ul className="portfolio-card space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {copy.education.map((entry) => (
                <li key={entry} className="border-l-2 border-white/15 pl-4">
                  {entry}
                </li>
              ))}
            </ul>
            <div className="portfolio-card">
              <h3>{copy.languagesLabel}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {copy.languages.map((entry) => (
                  <li key={entry} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="portfolio-section portfolio-wrap" aria-labelledby="contact-title">
          <span className="portfolio-eyebrow">05 / {copy.contactLabel}</span>
          <h2 id="contact-title">{copy.contactLabel}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card portfolio-card-interactive flex items-center justify-between gap-3"
              >
                <span className="flex items-center gap-3 font-medium text-white">
                  <Icon aria-hidden="true" className="text-blue-400" />
                  {label}
                </span>
                <ArrowUpRight size={16} className="text-slate-400" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/10 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Fernando Almeida
      </footer>

      {/* Quick-View Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0b1020] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label={isEnglish ? "Close modal" : "Fechar"}
              className="absolute right-4 top-4 cursor-pointer rounded-full border border-white/15 bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            >
              <X size={18} />
            </button>

            <h3 className="pr-10 text-2xl font-bold text-white">{selectedProject.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{selectedProject.description[language]}</p>

            {selectedProject.images.length > 0 && selectedProject.name.toLowerCase().includes("minibar") ? (
              <div className="mt-5 space-y-4">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141720] px-4 py-2.5 shadow-inner">
                  <div className="flex items-center justify-between gap-3">
                    <img
                      src={selectedProject.images[0].src[language]}
                      alt={selectedProject.images[0].alt[language]}
                      className="h-9 w-auto rounded object-contain"
                    />
                    <div className="hidden items-center gap-2.5 sm:flex">
                      <span className="grid h-5 w-5 grid-cols-2 gap-0.5 rounded p-0.5">
                        <span className="bg-sky-400" />
                        <span className="bg-sky-400" />
                        <span className="bg-sky-500" />
                        <span className="bg-sky-500" />
                      </span>
                      <span className="h-4 w-5 rounded-sm bg-amber-400/90" />
                    </div>
                    <div className="text-right font-mono text-[10px] leading-tight text-slate-400">
                      <div>14:40</div>
                      <div>POR</div>
                    </div>
                  </div>
                </div>
                {selectedProject.images[1] && (
                  <img
                    src={selectedProject.images[1].src[language]}
                    alt={selectedProject.images[1].alt[language]}
                    className="mx-auto h-auto max-h-72 w-auto rounded-xl border border-white/10 object-contain"
                  />
                )}
              </div>
            ) : selectedProject.images.length > 0 && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {selectedProject.images.map((image) => (
                  <img
                    key={image.src.pt}
                    src={image.src[language]}
                    alt={image.alt[language]}
                    className="h-auto w-full rounded-xl border border-white/10"
                  />
                ))}
              </div>
            )}

            {selectedProject.macPreview && (
              <figure className="mt-5">
                <img
                  src={selectedProject.macPreview.src[language]}
                  alt={selectedProject.name}
                  className="h-auto w-full rounded-xl border border-white/10"
                />
                <figcaption className="mt-2 text-xs text-slate-400">
                  {selectedProject.macPreview.caption[language]}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
