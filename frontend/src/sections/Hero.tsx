import { ArrowDown, ArrowUpRight } from "lucide-react";
import portfolioData from "../data/portfolio.json";
import { KineticScene } from "../components/KineticScene";

export function Hero(): JSX.Element {
  const { profile, cta, social, projects } = portfolioData;
  const featured = projects[0];
  return (
    <section className="rf-hero kinetic-hero scroll-offset" aria-label="Sección de presentación">
      <div className="kinetic-backdrop" aria-hidden="true" />
      <KineticScene />
      <div className="container-main kinetic-inner">
        <div className="kinetic-meta">
          <span>INDEPENDENT SOFTWARE DEVELOPER / 2026</span>
          <span><i aria-hidden="true" /> {profile.status}</span>
        </div>
        <div className="kinetic-copy">
          <p className="kinetic-eyebrow">01 / SOFTWARE ENGINEERING</p>
          <h1 className="kinetic-title"><span>Yordany</span><span>Almeda<span className="kinetic-dot">.</span></span></h1>
          <p className="kinetic-role">Desarrollo full stack <span aria-hidden="true">/</span> IA aplicada</p>
          <p className="kinetic-intro">Construyo aplicaciones, sistemas y automatizaciones. Del problema real al software que funciona.</p>
          <div className="kinetic-actions">
            <a href={cta.primary.href} className="kinetic-primary">{cta.primary.text}<ArrowDown size={18} aria-hidden="true" /></a>
            <a href={cta.secondary.href} className="kinetic-secondary">{cta.secondary.text}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="kinetic-foot">
          <figure className="kinetic-project">
            <img src={`${import.meta.env.BASE_URL}${featured.image}`} width={1905} height={919} alt={`Vista de la interfaz real de ${featured.title}`} />
            <figcaption><span>PROYECTO DESTACADO / 01</span><a href="#featured-project" aria-label={`Ver ${featured.title} en Proyectos`}>{featured.title}<ArrowUpRight size={16} aria-hidden="true"/></a></figcaption>
          </figure>
          <div className="kinetic-social">{social.filter(item=>item.icon!=="facebook").map(item=><a key={item.label} href={item.href} target={item.icon==="mail"?undefined:"_blank"} rel={item.icon==="mail"?undefined:"noopener noreferrer"}>{item.label}<ArrowUpRight size={12} aria-hidden="true"/></a>)}</div>
        </div>
      </div>
    </section>
  );
}
