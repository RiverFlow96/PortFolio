import { useLanguage, useLocalizedPortfolio } from "../i18n/Language";
import { ArrowUpRight, Download } from "lucide-react";
import { useGitHubData } from "../data/usePortfolio";

export function About(): JSX.Element {
  const portfolioData = useLocalizedPortfolio();
  const { t, language } = useLanguage();
  const { profile, social, projects, openSource } = portfolioData;
  const { stats, statsLoading, error } = useGitHubData();
  return (
    <section id="about" className="section-padding-lg scroll-offset" aria-labelledby="about-heading">
      <div className="container-main">
        <div className="rf-section-heading" data-rf-reveal="heading">
          <div><h2 id="about-heading">{t("Sobre mí")}<span className="rf-accent">.</span></h2></div>
        </div>
        <div className="rf-about-grid">
          <div className="rf-about-profile" data-rf-reveal="card">
            <img src={import.meta.env.BASE_URL + "riverflow.png"} alt={t("Avatar de RiverFlow")} width={80} height={80} loading="lazy" />
            <h3>{profile.displayName}</h3>
            <p className="mt-3 text-[var(--text-secondary)]">{profile.title}</p>
            <p className="rf-kicker mt-5">{profile.location} · {profile.status}</p>
            <a className="rf-button rf-cv-link mt-5" href={import.meta.env.BASE_URL + "cv/Yordany-Almeda-Riveron-CV-" + language.toUpperCase() + ".pdf"} download>
              <Download size={18} aria-hidden="true" /> {language === "en" ? "Download CV (PDF)" : "Descargar CV (PDF)"}
            </a>
            <div className="rf-social mt-5">
              {social.map(item => <a key={item.label} href={item.href} aria-label={language === "en" ? `Visit ${item.label}` : `Visitar ${item.label}`} target={item.icon === "mail" ? undefined : "_blank"} rel={item.icon === "mail" ? undefined : "noopener noreferrer"}>{item.label}<ArrowUpRight size={12} aria-hidden="true" /></a>)}
            </div>
          </div>
          <div className="rf-about-body" data-rf-reveal="card" data-rf-delay="1">
            <p className="rf-about-statement">{t("Me interesa construir aplicaciones que resuelvan problemas concretos: desde una API y un modelo de datos hasta una interfaz accesible y fácil de usar.")}</p>
            <p>{t("Trabajo con React, TypeScript, Python y Django. Exploro la integración de inteligencia artificial en aplicaciones y flujos de automatización, con especial atención a la arquitectura, las pruebas y la mantenibilidad.")}</p>
            <div className="rf-about-stats">
              <div><strong>{(projects.length + openSource.length).toString().padStart(2, "0")}</strong><span>{t("Proyectos seleccionados")}</span></div>
              {stats && <div><strong>{stats.totalRepos}</strong><span>{t("Repositorios públicos")}</span></div>}
              {stats && <div><strong>{stats.totalStars}</strong><span>{t("Stars en GitHub")}</span></div>}
            </div>
            <p className="text-xs">{statsLoading ? t("Consultando GitHub…") : error ? t("Estadísticas de GitHub no disponibles en este momento.") : t("Estadísticas de repositorios públicos consultadas desde GitHub.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
