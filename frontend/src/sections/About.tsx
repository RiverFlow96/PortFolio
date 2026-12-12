import { ArrowUpRight } from "lucide-react";
import { useGitHubData } from "../data/usePortfolio";
import portfolioData from "../data/portfolio.json";

export function About(): JSX.Element {
  const { profile, social, projects, openSource } = portfolioData;
  const { user, stats, statsLoading, error } = useGitHubData();
  return (
    <section id="about" className="section-padding-lg scroll-offset" aria-labelledby="about-heading">
      <div className="container-main">
        <div className="rf-section-heading" data-rf-reveal="heading">
          <div><span className="rf-kicker">02 / PERFIL</span><h2 id="about-heading">Sobre mí<span className="rf-accent">.</span></h2></div>
          <p>Desarrollo de software de extremo a extremo, con atención al diseño y a la calidad del código.</p>
        </div>
        <div className="rf-about-grid">
          <div className="rf-about-profile" data-rf-reveal="card">
            <img src={user?.avatar_url || profile.avatar} alt="Avatar de RiverFlow" width={80} height={80} loading="lazy" />
            <p className="rf-kicker mb-3">RF / DESARROLLADOR</p>
            <h3>{profile.displayName}</h3>
            <p className="mt-3 text-[var(--text-secondary)]">{profile.title}</p>
            <p className="rf-kicker mt-5">{profile.location} · {profile.status}</p>
            <div className="rf-social mt-5">
              {social.map(item => <a key={item.label} href={item.href} aria-label={`Visitar ${item.label}`} target={item.icon === "mail" ? undefined : "_blank"} rel={item.icon === "mail" ? undefined : "noopener noreferrer"}>{item.label}<ArrowUpRight size={12} aria-hidden="true" /></a>)}
            </div>
          </div>
          <div className="rf-about-body" data-rf-reveal="card" data-rf-delay="1">
            <span className="rf-kicker">PERSPECTIVA / SISTEMAS</span>
            <p className="rf-about-statement">Me interesa construir aplicaciones que resuelvan problemas concretos: desde una API y un modelo de datos hasta una interfaz accesible y fácil de usar.</p>
            <p>Trabajo con React, TypeScript, Python y Django. Exploro la integración de inteligencia artificial en aplicaciones y flujos de automatización, con especial atención a la arquitectura, las pruebas y la mantenibilidad.</p>
            <div className="rf-about-stats">
              <div><strong>{(projects.length + openSource.length).toString().padStart(2, "0")}</strong><span>Proyectos seleccionados</span></div>
              <div><strong>{stats?.totalRepos ?? "—"}</strong><span>Repositorios públicos</span></div>
              <div><strong>{stats?.totalStars ?? "—"}</strong><span>Stars en GitHub</span></div>
            </div>
            <p className="text-xs">{statsLoading ? "Consultando GitHub…" : error ? "Estadísticas de GitHub no disponibles en este momento." : "Estadísticas de repositorios públicos consultadas desde GitHub."}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
