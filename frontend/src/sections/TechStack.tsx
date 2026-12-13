import { useLanguage } from "../i18n/Language";
import portfolioData from "../data/portfolio.json";

export function TechStack(): JSX.Element {
  const { t } = useLanguage();
  const groups = [
    { label: "Frontend", description: t("Interfaces, componentes y aplicaciones web."), items: portfolioData.tech.frontend.map(t => t.name) },
    { label: "Backend", description: t("APIs, lógica de negocio y datos."), items: [...portfolioData.tech.backend.map(t => t.name), "Django REST Framework"] },
    { label: t("Herramientas"), description: t("Control de versiones, desarrollo y despliegue."), items: portfolioData.tech.tools.map(t => t.name) },
  ];
  return (
    <section id="stack" className="section-padding-lg scroll-offset" aria-labelledby="stack-heading">
      <div className="container-main">
        <div className="rf-section-heading" data-rf-reveal="heading">
          <div><h2 id="stack-heading">{t("Tecnologías")}<span className="rf-accent">.</span></h2></div>
        </div>
        <div className="rf-stack-grid grid gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
          {groups.map((group, index) => (
            <div key={group.label} data-rf-reveal="card" data-rf-delay={index} className="bg-[var(--bg-secondary)] p-6 sm:p-8">
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{group.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{group.description}</p>
              <ul className="mt-6 border-t border-[var(--border)]">
                {group.items.map(item => <li key={item} className="flex items-center justify-between border-b border-[var(--border)] py-3 text-sm"><span>{item}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
