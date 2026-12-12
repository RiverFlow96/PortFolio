import portfolioData from "../data/portfolio.json";

export function TechStack(): JSX.Element {
  const groups = [
    { label: "Frontend", description: "Interfaces, componentes y aplicaciones web.", items: portfolioData.tech.frontend.map(t => t.name) },
    { label: "Backend", description: "APIs, lógica de negocio y datos.", items: [...portfolioData.tech.backend.map(t => t.name), "Django REST Framework"] },
    { label: "Herramientas", description: "Control de versiones, desarrollo y despliegue.", items: portfolioData.tech.tools.map(t => t.name) },
  ];
  return (
    <section id="stack" className="section-padding-lg scroll-offset" aria-labelledby="stack-heading">
      <div className="container-main">
        <div className="rf-section-heading" data-rf-reveal="heading">
          <div><span className="rf-kicker">04 / CAJA DE HERRAMIENTAS</span><h2 id="stack-heading">Tecnologías<span className="rf-accent">.</span></h2></div>
          <p>Herramientas que utilizo en mis proyectos, organizadas por responsabilidad técnica.</p>
        </div>
        <div className="rf-stack-grid grid gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-3">
          {groups.map((group, index) => (
            <div key={group.label} data-rf-reveal="card" data-rf-delay={index} className="bg-[var(--bg-secondary)] p-6 sm:p-8">
              <p className="rf-kicker text-[var(--accent)]">0{index + 1} / STACK</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{group.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{group.description}</p>
              <ul className="mt-6 border-t border-[var(--border)]">
                {group.items.map(item => <li key={item} className="flex items-center justify-between border-b border-[var(--border)] py-3 text-sm"><span>{item}</span><span className="text-[var(--accent)]" aria-hidden="true">+</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
