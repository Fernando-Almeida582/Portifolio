import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Background from "./components/layout/Background/Background";
import { socialLinks } from "./data/social";
import { content, projects } from "./data/portfolio";
import "./App.css";

export default function App() {
  const [language, setLanguage] = useState<keyof typeof content>(() => new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "pt");
  const copy = content[language];
  const isEnglish = language === "en";

  useEffect(() => {
    document.documentElement.lang = isEnglish ? "en" : "pt-BR";
    document.title = copy.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", copy.intro);
  }, [copy, isEnglish]);

  function changeLanguage(nextLanguage: keyof typeof content) {
    const url = new URL(window.location.href);
    if (nextLanguage === "pt") url.searchParams.delete("lang");
    else url.searchParams.set("lang", "en");
    window.history.replaceState(null, "", url);
    setLanguage(nextLanguage);
  }

  const links = [
    ["experience", copy.experienceLabel],
    ["projects", copy.projectsLabel],
    ["skills", copy.skillsLabel],
    ["education", copy.educationLabel],
    ["contact", copy.contactLabel],
  ];

  return (
    <div className="isolate min-h-screen bg-[#030712] text-white">
      <Background />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#030712]/90 backdrop-blur-xl">
        <div className="portfolio-wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <a href="#home" aria-label="Fernando Almeida" className="text-2xl font-bold"><span className="text-blue-400">F</span>A</a>
          <nav aria-label={copy.navigation} className="order-last flex w-full flex-wrap gap-x-4 gap-y-2 text-sm text-gray-300 sm:order-none sm:w-auto">
            {links.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-blue-300">{label}</a>)}
          </nav>
          <div className="relative">
            <select
              aria-label={isEnglish ? "Site language" : "Idioma do site"}
              value={language}
              onChange={(event) => changeLanguage(event.currentTarget.value === "en" ? "en" : "pt")}
              className="portfolio-button portfolio-language cursor-pointer appearance-none bg-[#030712] text-white [color-scheme:dark]"
            >
              <option value="pt" lang="pt-BR">Português (Brasil)</option>
              <option value="en" lang="en">English</option>
            </select>
            <ChevronDown aria-hidden="true" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </header>

      <main id="home" className="relative">
        <section id="about" className="portfolio-wrap scroll-mt-32 grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.35fr_1fr] lg:items-center">
          <div>
            <h1 className="text-6xl font-black leading-none sm:text-7xl">Fernando <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">Almeida</span></h1>
            <p className="mt-5 text-xl font-semibold text-blue-200 sm:text-2xl">{copy.role}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-gray-300">{copy.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`/resumes/${encodeURIComponent(copy.resumeFilename)}`} download={copy.resumeFilename} className="portfolio-button bg-blue-600 hover:bg-blue-500">{copy.download}</a>
              <a href="#projects" className="portfolio-button">{copy.seeProjects}</a>
            </div>
          </div>
          <aside className="portfolio-card">
            <h2 className="text-xl font-semibold">{copy.highlightsLabel}</h2>
            <ul className="mt-4 space-y-4 text-gray-300">
              {copy.highlights.map(([title, description]) => (
                <li key={title} className="border-l-2 border-blue-500 pl-4">
                  <strong className="block font-semibold text-white">{title}</strong>
                  <p className="mt-1 text-sm leading-relaxed">{description}</p>
                </li>
              ))}
            </ul>
            <a href="#experience" className="portfolio-link mt-5 inline-block text-sm">{copy.seeExperience}</a>
          </aside>
        </section>

        <section id="experience" className="portfolio-section portfolio-wrap" aria-labelledby="experience-title">
          <h2 id="experience-title">{copy.experienceLabel}</h2>
          <div className="mt-6 grid gap-4">
            {copy.experience.map(({ company, role, date, bullets }) => (
              <article className="portfolio-card" key={company}>
                <h3>{company} <span className="font-normal text-gray-300">· {role}</span></h3>
                <p className="mt-1 text-sm text-blue-200">{date}</p>
                <ul className="mt-4 list-disc space-y-3 pl-5 text-gray-300">
                  {bullets.map(([topic, description]) => (
                    <li key={topic}><strong className="font-semibold text-white">{topic}.</strong> {description}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="portfolio-section portfolio-wrap" aria-labelledby="projects-title">
          <h2 id="projects-title">{copy.projectsLabel}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <article className={`portfolio-card flex flex-col ${project.featured ? "sm:col-span-2" : ""}`} key={project.name}>
                <h3>{project.name}</h3>
                <p className="mt-2 text-gray-300">{project.description[language]}</p>
                {project.demo && (
                  <figure className="mt-4">
                    <video key={project.demo.src[language]} controls muted playsInline preload="none" src={project.demo.src[language]} poster={project.demo.poster[language]} aria-label={project.demo.title[language]} className="aspect-video w-full rounded-lg border border-white/10" />
                    <figcaption className="mt-2 text-sm text-gray-400">{project.demo.title[language]}</figcaption>
                  </figure>
                )}
                {project.images.length > 0 && (
                  <div className={`mt-4 grid gap-3 ${project.images.length > 1 ? "grid-cols-2" : ""}`}>
                    {project.images.map((image) => <img key={image.src.pt} src={image.src[language]} alt={image.alt[language]} loading="lazy" className="h-auto w-full max-w-xl rounded-lg border border-white/10" />)}
                  </div>
                )}
                {project.macPreview && (
                  <figure className="mt-4">
                    <img src={project.macPreview.src[language]} alt="" loading="lazy" className="h-auto w-full max-w-xl rounded-lg border border-white/10" />
                    <figcaption className="mt-2 text-sm text-gray-400">{project.macPreview.caption[language]}</figcaption>
                  </figure>
                )}
                <p className="mt-4 text-sm text-blue-200">{project.technologies}</p>
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-4">
                  <a href={project.repository} target="_blank" rel="noopener noreferrer" className="portfolio-link">{copy.source} <span className="sr-only">{project.name}</span></a>
                  {project.downloads.map((item) => <a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer" className="portfolio-link">{item.label[language]}</a>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="portfolio-section portfolio-wrap" aria-labelledby="skills-title">
          <h2 id="skills-title">{copy.skillsLabel}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {copy.skills.map(([title, tools, example]) => (
              <article className="portfolio-card" key={title}>
                <h3>{title}</h3>
                <p className="mt-2 text-sm text-blue-200">{tools}</p>
                <p className="mt-3 text-gray-300">{example}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="portfolio-section portfolio-wrap" aria-labelledby="education-title">
          <h2 id="education-title">{copy.educationLabel}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-[2fr_1fr]">
            <ul className="portfolio-card space-y-3 text-gray-300">
              {copy.education.map((entry) => <li key={entry}>{entry}</li>)}
            </ul>
            <div className="portfolio-card">
              <h3>{copy.languagesLabel}</h3>
              <ul className="mt-3 space-y-2 text-gray-300">{copy.languages.map((entry) => <li key={entry}>{entry}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="contact" className="portfolio-section portfolio-wrap" aria-labelledby="contact-title">
          <h2 id="contact-title">{copy.contactLabel}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} className="portfolio-card flex items-center gap-3 hover:border-blue-400">
                <Icon aria-hidden="true" className="text-blue-300" />{label}
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="relative border-t border-white/10 py-6 text-center text-sm text-gray-400">© {new Date().getFullYear()} Fernando Almeida</footer>
    </div>
  );
}
