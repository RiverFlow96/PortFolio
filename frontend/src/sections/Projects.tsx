import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import portfolioData from "../data/portfolio.json";

type Project = (typeof portfolioData.projects)[number];

function ProjectImage({ project }: { project: Project }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}${project.image}`}
      alt={`Captura de ${project.title}`}
      className="h-full w-full object-cover object-top"
      loading="lazy"
      decoding="async"
    />
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const linkClass = "inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]";

  return (
    <div className="flex flex-wrap gap-x-3">
      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Demo de ${project.title} (nueva pestaña)`} className={linkClass}>
        <ExternalLink size={16} aria-hidden="true" /> Demo
      </a>
      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Código de ${project.title} (nueva pestaña)`} className={linkClass}>
        <Github size={16} aria-hidden="true" /> Código
      </a>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="rf-case-dialog m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-3xl overflow-y-auto border border-[var(--border)] bg-[var(--bg-secondary)] p-0 text-[var(--text-primary)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="relative">
        <div className="sticky top-0 z-10 h-0">
          <button
            ref={closeRef}
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Cerrar caso de estudio"
            className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--bg-tertiary)] hover:border-[var(--accent)]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="rf-case-preview aspect-video overflow-hidden">
          <ProjectImage project={project} />
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <header>
            <p className="rf-kicker mb-2">RIVERFLOW / CASO DE ESTUDIO</p>
            <h3 id="project-dialog-title" className="text-2xl font-bold sm:text-4xl">{project.title}</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">Tiempo de desarrollo {project.timeToBuild}</p>
          </header>

          <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            <div>
              <h4 className="mb-1 font-semibold text-[var(--text-primary)]">Problema</h4>
              <p>{project.problem}</p>
            </div>
            <div>
              <h4 className="mb-1 font-semibold text-[var(--text-primary)]">Mi aportación</h4>
              <p>{project.solution}</p>
            </div>
            <div>
              <h4 className="mb-1 font-semibold text-[var(--text-primary)]">Funcionalidades</h4>
              <ul className="list-disc space-y-1 pl-5">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>
          </div>

          <section className="rf-case-section" aria-labelledby="case-architecture-heading">
            <p className="rf-kicker">01 / ESTRUCTURA TÉCNICA</p>
            <h4 id="case-architecture-heading" className="text-xl font-semibold">Arquitectura</h4>
            <p className="text-sm text-[var(--text-secondary)]">Esquema conceptual de responsabilidades.</p>
            <ol className="rf-case-layers">
              {project.caseStudy.layers.map((layer, i) => <li key={layer.name}><span className="rf-kicker">0{i + 1}</span><div><strong>{layer.name}</strong><p>{layer.detail}</p></div></li>)}
            </ol>
          </section>
          <section className="rf-case-section" aria-labelledby="case-decisions-heading">
            <p className="rf-kicker">02 / DISEÑO DE SOLUCIÓN</p>
            <h4 id="case-decisions-heading" className="text-xl font-semibold">Decisiones de ingeniería</h4>
            <ul className="rf-lab-features">{project.caseStudy.decisions.map(decision => <li key={decision}>{decision}</li>)}</ul>
          </section>
          <div className="rf-case-section">
            <a href={project.caseStudy.evidence} target="_blank" rel="noopener noreferrer" className="rf-work-case">Consultar código y documentación <ArrowUpRight size={16} aria-hidden="true" /></a>
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </dialog>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <article
      id={index === 0 ? "featured-project" : undefined}
      tabIndex={index === 0 ? -1 : undefined}
      data-rf-reveal="card"
      data-rf-delay={index === 2 ? "1" : "0"}
      data-project-tone={["olive", "violet", "ember"][index]}
      className={`rf-work-card ${index === 0 ? "rf-work-feature scroll-offset" : ""}`}
    >
      <div className="rf-work-visual">
        <div className="rf-work-index"><span>PROYECTO / {String(index + 1).padStart(2, "0")}</span><span>{index === 0 ? "DESTACADO" : "DESARROLLO WEB"}</span></div>
        <div className="rf-work-image"><div className="rf-work-chrome" aria-hidden="true"><span /><span /><span /></div><ProjectImage project={project} /></div>
        <div className="rf-work-index"><span>CAPTURA DE PRODUCTO</span><span>{project.timeToBuild}</span></div>
      </div>
      <div className="rf-work-info">
        <span className="rf-editorial-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <span className="rf-kicker">{index === 0 ? "01 / Comercio electrónico" : index === 1 ? "02 / Productividad e IA" : "03 / Experiencia web"}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul aria-label="Tecnologías" className="rf-work-tech">
          {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="rf-work-actions">
          <ProjectLinks project={project} />
          <button type="button" aria-haspopup="dialog" aria-label={`Ver caso de estudio de ${project.title}`} onClick={(event) => { event.currentTarget.focus(); onOpen(); }} className="rf-work-case cursor-pointer">
            Ver caso de estudio <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

function OpenSourceShowcase() {
  return (
    <section id="open-source" aria-labelledby="open-source-heading" className="mt-16 scroll-offset">
      <div className="rf-section-heading" data-rf-reveal="heading">
        <div><span className="rf-kicker">01.B / ENGINEERING LAB</span><h2 id="open-source-heading" className="rf-lab-heading">Open source<span className="rf-accent">.</span></h2></div>
        <p>El taller de RiverFlow: herramientas para documentar, comprender y hacer reproducible el trabajo de ingeniería.</p>
      </div>
      <div className="rf-lab-grid">
        {portfolioData.openSource.map((project, index) => (
          <article key={project.slug} id={project.slug} data-rf-reveal="card" data-rf-delay={index} className="rf-lab-card scroll-offset">
            <div className="rf-lab-visual">
              <div className="rf-work-index"><span>LAB / {String(index + 1).padStart(2, "0")}</span><span>PUBLIC REPOSITORY</span></div>
              <div className="rf-lab-diagram" aria-label="Flujo conceptual de la herramienta">
                <ol>{project.steps.map((step, i) => <li key={step}><span className="rf-lab-number">0{i + 1}</span><span>{step}</span>{i !== project.steps.length - 1 && <span className="rf-lab-arrow" aria-hidden="true">↓</span>}</li>)}</ol>
              </div>
              <p className="rf-kicker">Esquema conceptual · flujo de trabajo</p>
            </div>
            <div className="rf-work-info">
              <span className="rf-kicker">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="rf-lab-features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              <ul className="rf-work-tech" aria-label="Tecnologías">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
              <div className="rf-work-actions"><a href={project.github} target="_blank" rel="noopener noreferrer" className="rf-button" aria-label={`Código de ${project.title} (nueva pestaña)`}>Ver repositorio <Github size={16} aria-hidden="true" /></a></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Projects(): JSX.Element {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return (
    <section id="projects" className="section-padding-lg scroll-offset" aria-labelledby="projects-heading">
      <div className="container-main">
        <div className="rf-section-heading" data-rf-reveal="heading">
          <div><span className="rf-kicker">01 / TRABAJO SELECCIONADO</span><h2 id="projects-heading">Proyectos<span className="rf-accent">.</span></h2></div>
          <p>Una selección de productos reales. Cada uno tiene una historia: el problema, las decisiones de arquitectura y la experiencia que construí.</p>
        </div>
        <div className="rf-work-grid">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} onOpen={() => setSelectedProject(project)} />
          ))}
        </div>
        <OpenSourceShowcase />
        <div className="mt-8 flex justify-end">
          <a href={`https://github.com/${portfolioData.config.githubUsername}`} target="_blank" rel="noopener noreferrer" className="rf-button">Ver más en GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
