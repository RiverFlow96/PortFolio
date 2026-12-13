import { useLanguage, useLocalizedPortfolio } from "../i18n/Language";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ExternalLink, Github, X, LayoutGrid, Rows } from "lucide-react";
import portfolioData from "../data/portfolio.json";

type Project = (typeof portfolioData.projects)[number];

function ProjectImage({ project }: { project: Project }) {
  const { language } = useLanguage();
  return (
    <img
      src={`${import.meta.env.BASE_URL}${project.image}`}
      alt={language === "en" ? `Screenshot of ${project.title}` : `Captura de ${project.title}`}
      className="h-full w-full object-cover object-top"
      loading="lazy"
      decoding="async"
    />
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { t, language } = useLanguage();
  const linkClass = "inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]";

  return (
    <div className="flex flex-wrap gap-x-3">
      <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={language === "en" ? `Demo of ${project.title} (new tab)` : `Demo de ${project.title} (nueva pestaña)`} className={linkClass}>
        <ExternalLink size={16} aria-hidden="true" /> Demo
      </a>
      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={language === "en" ? `Code for ${project.title} (new tab)` : `Código de ${project.title} (nueva pestaña)`} className={linkClass}>
        <Github size={16} aria-hidden="true" /> {t("Código")}
      </a>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useLanguage();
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
            aria-label={t("Cerrar caso de estudio")}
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
            <p className="rf-kicker mb-2">{t("RIVERFLOW / CASO DE ESTUDIO")}</p>
            <h3 id="project-dialog-title" className="text-2xl font-bold sm:text-4xl">{project.title}</h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{t("Tiempo de desarrollo")} {project.timeToBuild}</p>
          </header>

          <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
            <div>
              <h4 className="mb-1 font-semibold text-[var(--text-primary)]">{t("Problema")}</h4>
              <p>{project.problem}</p>
            </div>
            <div>
              <h4 className="mb-1 font-semibold text-[var(--text-primary)]">{t("Mi aportación")}</h4>
              <p>{project.solution}</p>
            </div>
            <div>
              <h4 className="mb-1 font-semibold text-[var(--text-primary)]">{t("Funcionalidades")}</h4>
              <ul className="list-disc space-y-1 pl-5">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>
          </div>

          <section className="rf-case-section" aria-labelledby="case-architecture-heading">
            <p className="rf-kicker">{t("01 / ESTRUCTURA TÉCNICA")}</p>
            <h4 id="case-architecture-heading" className="text-xl font-semibold">{t("Arquitectura")}</h4>
            <p className="text-sm text-[var(--text-secondary)]">{t("Esquema conceptual de responsabilidades.")}</p>
            <ol className="rf-case-layers">
              {project.caseStudy.layers.map((layer, i) => <li key={layer.name}><span className="rf-kicker">0{i + 1}</span><div><strong>{layer.name}</strong><p>{layer.detail}</p></div></li>)}
            </ol>
          </section>
          <section className="rf-case-section" aria-labelledby="case-decisions-heading">
            <p className="rf-kicker">{t("02 / DISEÑO DE SOLUCIÓN")}</p>
            <h4 id="case-decisions-heading" className="text-xl font-semibold">{t("Decisiones de ingeniería")}</h4>
            <ul className="rf-lab-features">{project.caseStudy.decisions.map(decision => <li key={decision}>{decision}</li>)}</ul>
          </section>
          <div className="rf-case-section">
            <a href={project.caseStudy.evidence} target="_blank" rel="noopener noreferrer" className="rf-work-case">{t("Consultar código y documentación")} <ArrowUpRight size={16} aria-hidden="true" /></a>
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </dialog>
  );
}


function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const { t, language } = useLanguage();
  const contributions = [
  t("Autenticación y permisos por rol, API de productos y flujos de compra."),
  t("API de tareas y prioridades, autenticación y sugerencias con IA."),
  t("Menú, ubicación y reservas móviles con gestión desde Django."),
];

  return (
    <article
      id={index === 0 ? "featured-project" : undefined}
      tabIndex={index === 0 ? -1 : undefined}
      data-rf-reveal="card"
      data-rf-delay={index === 2 ? "1" : "0"}
      data-project-tone={["olive", "violet", "ember"][index]}
      className={`rf-work-card ${index === 0 ? "rf-work-feature scroll-offset" : ""}`}
    >
      <div className="rf-work-visual"><ProjectImage project={project} /></div>
      <div className="rf-work-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <p className="project-contribution"><strong>{t("Mi aportación")}</strong>{contributions[index]}</p>
        <ul aria-label={t("Tecnologías")} className="rf-work-tech">
          {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="rf-work-actions">
          <ProjectLinks project={project} />
          <button type="button" aria-haspopup="dialog" aria-label={language === "en" ? `View case study for ${project.title}` : `Ver caso de estudio de ${project.title}`} onClick={(event) => { event.currentTarget.focus(); onOpen(); }} className="rf-work-case cursor-pointer">
            {t("Ver caso de estudio")} <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}



function LiveDemoShowcase() {
  const { t, language } = useLanguage();
  const liveDemos = [
  {
    slug: "pos-retail",
    title: "POS Retail Platform",
    category: t("Punto de venta · Retail"),
    description: t("Sistema de punto de venta para administrar productos, inventario y operaciones de tienda."),
    url: "https://pos-retail-web.onrender.com",
    tech: ["React", "TypeScript", "Django", "PostgreSQL"],
    preview: "pos",
  },
  {
    slug: "crm-personal",
    title: "CRM Personal",
    category: t("CRM · Atención al cliente con IA"),
    description: t("Plataforma omnicanal con inbox de atención, CRM, agenda y asistente de IA."),
    url: "#contact",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    preview: "crm",
  },
];

  return (
    <section className="live-demos" aria-labelledby="live-demos-heading">
      <div className="rf-section-heading">
        <h2 id="live-demos-heading">{t("Aplicaciones en vivo")}<span className="rf-accent">.</span></h2>
        <p>{language === "en" ? "Explore the working POS platform and request a private CRM demonstration." : "Explora la plataforma POS y solicita una demostración privada del CRM."}</p>
      </div>
      <div className="live-demo-grid">
        {liveDemos.map((demo) => (
          <article className="live-demo-card" key={demo.slug}>
            {demo.preview === "pos" ? (
              <div className="live-demo-preview pos-evidence">
                <img src={import.meta.env.BASE_URL + "evidence/pos-dashboard.jpg"} alt={language === "en" ? "Actual POS operational dashboard, empty store state" : "Panel operativo real del POS, tienda sin movimientos"} loading="lazy" />
              </div>
            ) : (
              <div className="live-demo-preview crm" aria-hidden="true">
                <div className="demo-window">
                  <div className="demo-bar"><i /><i /><i /><span>{t("Bandeja / Conversaciones")}</span></div>
                  <div className="crm-screen"><aside><b>CRM</b>{["Inbox",t("Contactos"),t("Agenda"),t("Campañas")].map(x=><span key={x}>{x}</span>)}</aside><div className="crm-list"><b>{t("Conversaciones")}</b>{["María Gómez","Carlos Pérez","Ana Rodríguez"].map((x,i)=><span key={x}><i style={{background:["#a4c8b8","#e7c29e","#b1bce3"][i]}}/>{x}<small>{[t("Consulta sobre el servicio"),t("Necesito reservar una cita"),t("Gracias por la información")][i]}</small></span>)}</div><div className="crm-chat"><b>María Gómez <small>{t("WhatsApp · En línea")}</small></b><p>{t("Hola, quisiera conocer más sobre sus servicios.")}</p><p>{t("¡Hola María! Claro, con gusto te ayudo.")}</p><div>{t("Escribe un mensaje…")}</div></div></div>
                </div>
              </div>
            )}
            <p className="live-evidence-label">{demo.preview === "pos" ? (language === "en" ? "Actual application screenshot · empty demo store" : "Captura real de la aplicación · tienda de prueba vacía") : (language === "en" ? "Illustrative preview · private demonstration" : "Vista ilustrativa · demostración privada")}</p>
            <div className="live-demo-info">
              <span className="rf-kicker">{demo.category}</span>
              <h3>{demo.title}</h3>
              <p>{demo.description}</p>
              <ul className="rf-work-tech" aria-label={language === "en" ? `Technologies for ${demo.title}` : `Tecnologías de ${demo.title}`}>{demo.tech.map(tag=><li key={tag}>{tag}</li>)}</ul>
              {demo.preview === "pos" ? (
                <a className="rf-work-case" href={demo.url} target="_blank" rel="noopener noreferrer" aria-label={language === "en" ? `Open web demo for ${demo.title} in a new tab` : `Abrir demo web de ${demo.title} en pestaña nueva`}>
                  {t("Abrir demo web")} <ExternalLink size={16} aria-hidden="true"/>
                </a>
              ) : (
                <a className="rf-work-case" href="#contact">{language === "en" ? "Request a demonstration" : "Solicitar demostración"} <ArrowUpRight size={16} aria-hidden="true"/></a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function OpenSourceShowcase() {
  const portfolioData = useLocalizedPortfolio();
  const { t, language } = useLanguage();
  return (
    <section id="open-source" aria-labelledby="open-source-heading" className="mt-16 scroll-offset">
      <div className="rf-section-heading" data-rf-reveal="heading">
        <div><h2 id="open-source-heading" className="rf-lab-heading">Open source<span className="rf-accent">.</span></h2></div>
        <p>{t("Herramientas para documentar código y organizar el desarrollo de software.")}</p>
      </div>
      <div className="rf-lab-grid">
        {portfolioData.openSource.map((project, index) => (
          <article key={project.slug} id={project.slug} data-rf-reveal="card" data-rf-delay={index} className="rf-lab-card scroll-offset">
            <div className="rf-work-info">
              <span className="rf-kicker">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <details><summary>{t("Cómo funciona")}</summary>
                <p>{project.steps.join(" → ")}</p>
                <ul className="rf-lab-features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              </details>
              <ul className="rf-work-tech" aria-label={t("Tecnologías")}>{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
              <div className="rf-work-actions"><a href={project.github} target="_blank" rel="noopener noreferrer" className="rf-button" aria-label={language === "en" ? `Code for ${project.title} (new tab)` : `Código de ${project.title} (nueva pestaña)`}>{t("Ver repositorio")} <Github size={16} aria-hidden="true" /></a></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Projects(): JSX.Element {
  const portfolioData = useLocalizedPortfolio();
  const { t } = useLanguage();
  const [list, setList] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  return (
    <section id="projects" className="section-padding-lg scroll-offset" aria-labelledby="projects-heading">
      <div className="container-main">
        <div className="rf-section-heading" data-rf-reveal="heading">
          <h2 id="projects-heading">{t("Proyectos")}<span className="rf-accent">.</span></h2>
          <div role="group" aria-label={t("Vista de proyectos")} className="switch">
            <button aria-label={t("Cuadrícula")} aria-pressed={!list} onClick={() => setList(false)}><LayoutGrid size={19} /></button>
            <button aria-label={t("Lista")} aria-pressed={list} onClick={() => setList(true)}><Rows size={19} /></button>
          </div>
        </div>
        <div className={list ? "rf-work-grid list" : "rf-work-grid"}>
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.github} project={project} index={index} onOpen={() => setSelectedProject(index)} />
          ))}
        </div>
        <LiveDemoShowcase />
        <OpenSourceShowcase />
        <div className="mt-8 flex justify-end">
          <a href={`https://github.com/${portfolioData.config.githubUsername}`} target="_blank" rel="noopener noreferrer" className="rf-button">{t("Ver más en GitHub")} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      {selectedProject !== null && <ProjectModal project={portfolioData.projects[selectedProject]} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
