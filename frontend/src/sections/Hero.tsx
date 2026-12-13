import { useLanguage, useLocalizedPortfolio } from "../i18n/Language";
import { SourcePreview } from "../components/SourcePreview";
import { SiReact, SiTypescript, SiDjango, SiPython, SiPostgresql, SiDocker } from "react-icons/si";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const icons = { github: Github, linkedin: Linkedin, mail: Mail };

export function Hero() {
  const data = useLocalizedPortfolio();
  const { t, language } = useLanguage();
  return (
    <section className="vista" aria-label={t("Sección de presentación")}>
      <div className="container-main">
        <div className="lead">
          <p className="available">{data.profile.status}</p>
          <h1>{language === "en" ? <><em>Full Stack</em> <span>Developer</span></> : <><span>Desarrollador</span> <em>Full Stack</em></>}</h1>
          <p className="intro">{t("Soy")} <strong>{data.profile.displayName}</strong>. {t("Desarrollo aplicaciones para ventas, operaciones y atención al cliente. Me encargo de la interfaz, la API y los datos.")}</p>
          <div className="actions">
            <a className="primary" href="#projects">{t("Ver proyectos")} <ArrowDown size={18} /></a>
            <a className="hero-contact" href="#contact">{t("Hablemos de tu proyecto")}</a>
            {data.social.map(item => {
              const Icon = icons[item.icon as keyof typeof icons];
              return Icon && <a key={item.icon} aria-label={item.label} href={item.href}><Icon size={21} /></a>;
            })}
          </div>
        </div>
        <div className="stage">
          <svg className="traces" viewBox="0 0 800 600" fill="none" aria-hidden="true">
            {["M80 340V112L136 56H320L352 24H515", "M455 184L573 66H692L736 22", "M642 310H766V442L688 520H554L506 568H405", "M132 410V523L174 565H281"].map((d, i) => (
              <g key={d}>
                <path d={d} stroke="currentColor" />
                <path d={d} pathLength={100} className="pulse" style={{animationDelay: i * 0.22 + "s"}} />
              </g>
            ))}
            {[[515,24],[736,22],[405,568],[281,565]].map(([cx,cy]) =>
              <circle key={cx} cx={cx} cy={cy} r="4" fill="currentColor" />
            )}
          </svg>
          <SourcePreview />
        </div>
      </div>
      <ul className="toolbelt container-main" aria-label={t("Tecnologías principales")}>
        <li><SiReact />React</li>
        <li><SiTypescript />TypeScript</li>
        <li><SiPython />Python</li>
        <li><SiDjango />Django</li>
        <li><SiPostgresql />PostgreSQL</li>
        <li><SiDocker />Docker</li>
      </ul>
    </section>
  );
}
