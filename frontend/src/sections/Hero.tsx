import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, type PointerEvent } from "react";
import portfolioData from "../data/portfolio.json";

// Procedural sculpture: a torus knot with a flattened, metallic cross-section.
// Project once, then paint far-to-near. No canvas, network asset or animation loop.
type Vec = [number, number, number];
const TAU = Math.PI * 2;
const STEPS = 112;
const SIDES = 12;
const cross = (a: Vec, b: Vec): Vec => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const unit = (v: Vec): Vec => {
  const len = Math.hypot(...v);
  return [v[0]/len,v[1]/len,v[2]/len];
};
const center = (t: number): Vec => {
  const radius = 1.38 + .48*Math.cos(3*t);
  return [radius*Math.cos(2*t),radius*Math.sin(2*t),.48*Math.sin(3*t)];
};
const view = (p: Vec): Vec => {
  const [x,y,z] = p;
  const a = -.24, b = .58;
  const yy = y*Math.cos(b)-z*Math.sin(b);
  const zz = y*Math.sin(b)+z*Math.cos(b);
  return [x*Math.cos(a)-yy*Math.sin(a),x*Math.sin(a)+yy*Math.cos(a),zz];
};
const surface = (t: number, phi: number): Vec => {
  const p = center(t), next = center(t+.001), prev = center(t-.001);
  const tangent = unit([next[0]-prev[0],next[1]-prev[1],next[2]-prev[2]]);
  const radial: Vec = [Math.cos(3*t)*Math.cos(2*t),Math.cos(3*t)*Math.sin(2*t),Math.sin(3*t)];
  const binormal = unit(cross(tangent, radial));
  const angle = phi + .45*Math.sin(3*t);
  return view([p[0]+.31*Math.cos(angle)*radial[0]+.16*Math.sin(angle)*binormal[0],
    p[1]+.31*Math.cos(angle)*radial[1]+.16*Math.sin(angle)*binormal[1],
    p[2]+.31*Math.cos(angle)*radial[2]+.16*Math.sin(angle)*binormal[2]]);
};
const project = (p: Vec): string => {
  const scale = 112 * (7/(7-p[2]));
  return `${(300+p[0]*scale).toFixed(2)},${(248-p[1]*scale).toFixed(2)}`;
};
const sculpture = Array.from({length:STEPS}, (_,i) =>
  Array.from({length:SIDES}, (_,j) => {
    const t = i*TAU/STEPS, u = (i+1)*TAU/STEPS, a = j*TAU/SIDES, b = (j+1)*TAU/SIDES;
    const p = surface(t,a), q = surface(u,a), s = surface(t,b), v = surface(u,b);
    const normal = unit(cross([q[0]-p[0],q[1]-p[1],q[2]-p[2]],[s[0]-p[0],s[1]-p[1],s[2]-p[2]]));
    // Orient the facet normal away from the centerline, regardless of winding.
    const c = view(center(t));
    const sign = normal[0]*(p[0]-c[0])+normal[1]*(p[1]-c[1])+normal[2]*(p[2]-c[2]) < 0 ? -1 : 1;
    const light = Math.max(0, sign*(normal[0]*-.35+normal[1]*.55+normal[2]*.76));
    const spec = Math.pow(light, 7);
    const color = `rgb(${Math.round(65+155*light+35*spec)},${Math.round(22+70*light+82*spec)},${Math.round(18+46*light+83*spec)})`;
    return { key: i*SIDES+j, d: `M${project(p)}L${project(q)}L${project(v)}L${project(s)}Z`, color, depth: (p[2]+q[2]+s[2]+v[2])/4 };
  })
).flat().sort((a,b)=>a.depth-b.depth);
const flowPath = (angle: number) => Array.from({length:STEPS+1}, (_,i) =>
  `${i===0?"M":"L"}${project(surface(i*TAU/STEPS,angle))}`
).join(" ");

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
    <section className="rf-hero rf-hero-cinema scroll-offset" aria-label="Sección de presentación">
      <div className="container-main rf-hero-inner">
        <div className="rf-hero-top">
          <span className="rf-kicker">RIVERFLOW / PORTAFOLIO DIGITAL</span>
          <span className="rf-kicker"><i className="rf-status-dot" aria-hidden="true" /> {profile.status}</span>
        </div>
        <div className="rf-hero-grid">
          <div className="rf-hero-content">
            <p className="rf-kicker rf-eyebrow">Yordany Almeda Riveron / Ingeniería de software</p>
            <h1 className="rf-display"><span className="rf-hero-title-line">Software</span><br /><span className="rf-hero-title-line rf-hero-title-accent">que fluye<span className="rf-accent">.</span></span><br /><span className="rf-outline">De la idea al sistema.</span></h1>
            <p className="rf-intro">Soy <strong>RiverFlow</strong>. Diseño y construyo aplicaciones web, APIs y automatizaciones con IA. Del primer diagrama a la experiencia final.</p>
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
              <svg className="rf-flow" viewBox="0 0 600 496" fill="none" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <radialGradient id="rf-flow-halo">
                    <stop stopColor="#ff6039" stopOpacity=".18" />
                    <stop offset="1" stopColor="#ff6039" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="300" cy="248" rx="285" ry="225" fill="url(#rf-flow-halo)" />
                <g className="rf-orbit-guides" stroke="#f5e8db" strokeOpacity=".16" strokeWidth=".7">
                  <circle cx="300" cy="248" r="206" strokeDasharray="3 8" />
                  <circle cx="300" cy="248" r="226" />
                  <path d="M40 248H560M300 14V482" />
                  <path d="M62 64h18m-9-9v18m449 359h18m-9-9v18" />
                </g>
                <g className="rf-sculpture" data-rf-sculpture="torus-knot">
                  {sculpture.map(face => <path key={face.key} d={face.d} fill={face.color} stroke={face.color} strokeWidth=".65" strokeLinejoin="round" />)}
                  {[.1, 1.5, 3.1].map((angle, index) => (
                    <path key={angle} d={flowPath(angle)} pathLength="100" className="rf-flow-signal" style={{ animationDelay: `${index * 160}ms` }} />
                  ))}
                </g>
              </svg>
              <div className="rf-art-label"><span>FIG. 01 / FLOW FIELD</span><span>RF / 026</span></div>
              <div className="rf-art-word"><span className="rf-signature-type">RF<b>.</b></span></div>
              <div className="rf-art-bottom"><span>GEOMETRÍA GENERATIVA</span><span>02:03 / TORUS</span></div>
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
          <span className="rf-kicker">FULL STACK / IA / AUTOMATIZACIÓN</span>
          <div className="rf-social">{social.filter(item => item.icon !== "facebook").map(item => (
            <a href={item.href} key={item.label} target={item.icon === "mail" ? undefined : "_blank"} rel={item.icon === "mail" ? undefined : "noopener noreferrer"}>{item.label}<ArrowUpRight size={12} aria-hidden="true" /></a>
          ))}</div>
        </div>
        <a href="#projects" className="rf-scroll" aria-label="Desplazarse a la sección Proyectos">Explorar trabajo <ArrowDown size={14} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
