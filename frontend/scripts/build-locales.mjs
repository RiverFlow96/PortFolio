// Generate the Spanish HTML entry point with localized crawler metadata.
import { readFile, writeFile, mkdir } from "node:fs/promises";
const en = await readFile("dist/index.html","utf8");
const es = en
  .replace('lang="en"', 'lang="es"')
  .replaceAll("RiverFlow | Full-stack web product development", "RiverFlow | Desarrollo de productos web full stack")
  .replaceAll("Yordany Almeda Riveron builds applications for sales, operations, and customer service, from the interface to the API and data.", "Yordany Almeda Riveron desarrolla aplicaciones para ventas, operaciones y atención al cliente, desde la interfaz hasta la API y los datos.")
  .replace('rel="canonical" href="https://riverflow.dpdns.org/"', 'rel="canonical" href="https://riverflow.dpdns.org/es/"')
  .replace('property="og:url" content="https://riverflow.dpdns.org/"', 'property="og:url" content="https://riverflow.dpdns.org/es/"')
  .replace('property="og:locale" content="en_US"', 'property="og:locale" content="es_ES"')
  .replace("FreeMarket screenshot, RiverFlow featured project","Captura de FreeMarket, proyecto destacado de RiverFlow")
  .replace("Full-stack developer","Desarrollador full stack")
  .replace("Software automation","Automatización de software")
  .replace("RiverFlow — full-stack development and automation. View my projects on","RiverFlow — desarrollo full stack y automatización. Consulta mis proyectos en")
  .replace("Enable JavaScript to access the interactive portfolio.","Activa JavaScript para acceder al portafolio interactivo.");
await mkdir("dist/es",{recursive:true});
await writeFile("dist/es/index.html",es);
console.log("Generated dist/es/index.html");
