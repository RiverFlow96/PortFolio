import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type PointerEvent } from "react";
import portfolioData from "../data/portfolio.json";

// Projected curves give the identity an asymmetric, folded silhouette.
const flowPath = (i: number) =>
  `M -42 ${391 + i * 3} C ${108 + i * 2} ${459 - i * 4}, 419 ${362 + i * 3}, ${347 + i * 3} ${219 + i}
  C ${277 - i * 2} ${81 + i}, ${130 + i} ${130 + i * 3}, ${200 + i * 2} ${239 - i * 4}
  C ${260 + i} ${355 - i * 2}, 416 ${169 + i}, 530 ${84 + i * 5}`;

export function Hero(): JSX.Element {
  const { profile, cta, social, projects } = portfolioData;
  const featured = projects[0];
  const signature = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const art = signature.current;
    if (!art) return;
    const start = () => { art.dataset.rfMotion = "ready"; };
    if (!("IntersectionObserver" in window)) {
      start();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || entry.intersectionRatio < .28) return;
      start();
      observer.disconnect();
    }, { threshold: .28 });
    observer.observe(art);
    return () => observer.disconnect();
  }, []);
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
          <div className="rf-hero-showcase">
            <div
              ref={signature}
              className="rf-hero-art rf-hero-signature"
              onPointerMove={moveFlow}
              onPointerLeave={resetFlow}
              aria-hidden="true"
            >
              <div className="rf-flow-light" aria-hidden="true" />
              <svg className="rf-flow" viewBox="0 0 480 520" fill="none" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="rf-flow-color" x1="0%" y1="90%" x2="100%" y2="5%">
                    <stop stopColor="#6c3b37" stopOpacity=".3" />
                    <stop offset=".48" stopColor="#ff6c59" />
                    <stop offset=".74" stopColor="#ffd0ad" />
                    <stop offset="1" stopColor="#e86756" stopOpacity=".26" />
                  </linearGradient>
                  <radialGradient id="rf-flow-halo">
                    <stop stopColor="#a94435" stopOpacity=".48" />
                    <stop offset="1" stopColor="#673531" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="266" cy="250" rx="240" ry="210" fill="url(#rf-flow-halo)" />
                <path d="M36 260H444M240 78V442" stroke="#f5e8db" strokeOpacity=".10" />
                {Array.from({ length: 26 }, (_, i) => (
                  <path key={i} d={flowPath(i)} stroke="url(#rf-flow-color)" strokeWidth={i % 5 === 0 ? "1.55" : ".75"} opacity={0.3 + i / 50} />
                ))}
                {[6, 13, 20].map((line, index) => (
                  <path key={line} d={flowPath(line)} pathLength="100" className="rf-flow-signal" style={{ animationDelay: `${index * 160}ms` }} />
                ))}
              </svg>
              <div className="rf-art-label"><span>FIG. 01 / FLOW FIELD</span><span>RIVERFLOW</span></div>
              <div className="rf-art-word"><span className="rf-signature-type">RF<b>.</b></span></div>
              <div className="rf-art-bottom"><span>DISEÑO · INGENIERÍA</span><span>ENTRADA → SALIDA</span></div>
            </div>
            <figure className="rf-hero-feature">
              <div className="rf-hero-feature-image">
                <img
                  src={`${import.meta.env.BASE_URL}${featured.image}`}
                  width={1905}
                  height={919}
                  alt={`Vista de la interfaz real de ${featured.title}`}
                  fetchPriority="high"
                />
              </div>
              <figcaption>
                <span className="rf-hero-feature-eyebrow">Proyecto destacado</span>
                <a href="#featured-project" aria-label={`Ver ${featured.title} en Proyectos`}>
                  {featured.title}<ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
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
