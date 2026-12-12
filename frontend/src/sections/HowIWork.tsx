const steps = [
  { title: "Entender", description: "Defino el problema, los usuarios y las restricciones antes de elegir tecnologías.", output: "Requisitos · arquitectura · modelo de datos" },
  { title: "Construir", description: "Implemento por iteraciones, con interfaces claras, código mantenible y pruebas.", output: "React · TypeScript · Django · API REST" },
  { title: "Verificar y desplegar", description: "Compruebo los flujos, el rendimiento y los casos límite antes de publicar.", output: "Git · Docker · CI/CD · revisión" },
];

export function HowIWork(): JSX.Element {
  return (
    <section id="process" className="section-padding-lg scroll-offset" aria-labelledby="process-heading">
      <div className="container-main">
        <div className="rf-section-heading" data-rf-reveal="heading">
          <div><span className="rf-kicker">03 / METODOLOGÍA</span><h2 id="process-heading">Cómo trabajo<span className="rf-accent">.</span></h2></div>
          <p>Mi enfoque conecta diseño, desarrollo y validación. Cada decisión técnica debe tener un motivo.</p>
        </div>
        <ol className="rf-process-list border-t border-[var(--border)]">
          {steps.map((step, index) => (
            <li key={step.title} data-rf-reveal="row" data-rf-delay={index} className="grid gap-4 border-b border-[var(--border)] py-7 md:grid-cols-[5rem_1fr_1.2fr] md:items-start">
              <span className="font-mono text-sm text-[var(--accent)]">0{index + 1} /</span>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">{step.title}</h3>
              <div><p className="leading-relaxed text-[var(--text-secondary)]">{step.description}</p><p className="rf-kicker mt-3">{step.output}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
