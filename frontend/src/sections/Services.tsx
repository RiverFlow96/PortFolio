import { ArrowUpRight, Database, PanelLeft, Workflow } from "lucide-react";

const services = [
  {
    icon: PanelLeft,
    title: "Aplicaciones web completas",
    description: "De la interfaz a la API y la base de datos. Flujos de venta, paneles de gestión y productos para usuarios reales.",
    example: "FreeMarket · POS Retail",
  },
  {
    icon: Database,
    title: "Herramientas para equipos",
    description: "Sistemas internos para organizar operaciones, información y tareas que hoy requieren pasos manuales.",
    example: "Task Manager · CRM",
  },
  {
    icon: Workflow,
    title: "Integraciones y automatización",
    description: "Conexión entre servicios, datos y asistentes de IA cuando aportan valor a un proceso concreto.",
    example: "Netsy CRM AI · Open source",
  },
];

export function Services() {
  return (
    <section id="services" className="services section-padding-lg" aria-labelledby="services-heading">
      <div className="container-main">
        <div className="rf-section-heading" data-rf-reveal="heading">
          <h2 id="services-heading">En qué puedo ayudarte<span className="rf-accent">.</span></h2>
          <p>Desarrollo productos web de extremo a extremo y trabajo sobre aplicaciones existentes.</p>
        </div>
        <div className="services-grid">
          {services.map(({ icon: Icon, title, description, example }) => (
            <article className="service-card" key={title} data-rf-reveal="card">
              <Icon size={27} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <span>{example}</span>
            </article>
          ))}
        </div>
        <a className="services-contact" href="#contact">Cuéntame qué necesitas <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
