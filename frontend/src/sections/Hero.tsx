import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";
import portfolioData from "../data/portfolio.json";

export function Hero(): JSX.Element {
  const { profile, cta, social } = portfolioData;
  const moveFlow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    event.currentTarget.style.setProperty("--rf-pointer-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--rf-pointer-y", `${y * 100}%`);
    event.currentTarget.style.setProperty("--rf-tilt-x", `${(y - .5) * -7}deg`);
    event.currentTarget.style.setProperty("--rf-tilt-y", `${(x - .5) * 7}deg`);
  };
  const resetFlow = (event: PointerEvent<HTMLDivElement>) => {
    ["--rf-pointer-x", "--rf-pointer-y", "--rf-tilt-x", "--rf-tilt-y"].forEach(property => event.currentTarget.style.removeProperty(property));
  };
  return (
    <section className="rf-hero scroll-offset" aria-label="Sección de presentación">
      <div className="container-main rf-hero-inner">
        <div className="rf-hero-top">
          <span className="rf-kicker">RF / PORTAFOLIO DIGITAL</span>
          <span className="rf-kicker"><i className="rf-status-dot" aria-hidden="true" /> {profile.status}</span>
        </div>
        <div className="rf-hero-grid">
          <div className="rf-hero-content">
            <p className="rf-kicker rf-eyebrow">Yordany Almeda Riveron · Full stack</p>
            <h1 className="rf-display">Construyo<br />software<span className="rf-accent">.</span><br /><span className="rf-outline">Con propósito.</span></h1>
            <p className="rf-intro">Soy <strong>RiverFlow</strong>, desarrollador full stack. Creo aplicaciones web, APIs y automatizaciones con IA, desde la arquitectura hasta la interfaz.</p>
            <div className="rf-actions">
              <a className="rf-button rf-button-primary" href={cta.primary.href}>{cta.primary.text}<ArrowDown size={17} aria-hidden="true" /></a>
              <a className="rf-button" href={cta.secondary.href}>{cta.secondary.text}<ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="rf-hero-art" aria-hidden="true" onPointerMove={moveFlow} onPointerLeave={resetFlow}>
            <div className="rf-flow-light" />
            <svg className="rf-flow" viewBox="0 0 480 520" fill="none" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="rf-flow-color" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#fbf6eb" stopOpacity=".13" />
                  <stop offset=".48" stopColor="#ff5449" />
                  <stop offset="1" stopColor="#fbf6eb" stopOpacity=".24" />
                </linearGradient>
              </defs>
              {Array.from({ length: 24 }, (_, i) => (
                <path key={i} d={`M -45 ${35 + i * 10} C 155 ${-90 + i * 15}, 395 ${95 + i * 8}, 224 ${245 + i * 4} S 125 ${440 + i * 5}, 540 ${400 + i * 7}`} stroke="url(#rf-flow-color)" strokeWidth=".8" opacity={0.4 + i / 48} />
              ))}
              <circle cx="240" cy="260" r="165" stroke="#f5e8db" strokeOpacity=".12" strokeDasharray="2 8" />
              <circle cx="240" cy="260" r="108" stroke="#f5e8db" strokeOpacity=".09" />
              <path d="M240 72V448M52 260H428" stroke="#f5e8db" strokeOpacity=".09" />
            </svg>
            <div className="rf-art-label"><span>FIG. 01 / FLOW FIELD</span><span>INPUT → OUTPUT</span></div>
            <div className="rf-art-word">RF<span>.</span></div>
            <div className="rf-art-bottom"><span>DESIGN<br />ENGINEERING</span><span>RF / SYSTEM 01</span></div>
          </div>
        </div>
        <div className="rf-hero-bottom">
          <span className="rf-kicker">REACT / TYPESCRIPT / PYTHON / DJANGO</span>
          <div className="rf-social">{social.filter(item => item.icon !== "facebook").map(item => (
            <a href={item.href} key={item.label} target={item.icon === "mail" ? undefined : "_blank"} rel={item.icon === "mail" ? undefined : "noopener noreferrer"}>{item.label}<ArrowUpRight size={12} aria-hidden="true" /></a>
          ))}</div>
        </div>
        <a href="#projects" className="rf-scroll" aria-label="Desplazarse a la sección Proyectos">Explorar trabajo <ArrowDown size={14} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
