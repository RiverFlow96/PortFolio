<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="docs/assets/readme/banner-mobile-static.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/readme/banner-static.svg">
  <source media="(max-width: 600px)" srcset="docs/assets/readme/banner-mobile.svg">
  <img src="docs/assets/readme/banner.svg" alt="RiverFlow — Code. Design. Automate. Portafolio de ingeniería full stack" width="100%">
</picture>

# RiverFlow · PortFolio

**Software con propósito.** Un portafolio editorial e interactivo que reúne aplicaciones web, herramientas open source y decisiones de ingeniería de Yordany Almeda Riveron.

[**Explorar portafolio en vivo ↗**](https://portfolio-p6iv.onrender.com/) · [Código](frontend/src/) · [GitHub](https://github.com/RiverFlow96) · [LinkedIn](https://linkedin.com/in/riverflow96) · [English](README-en.md)

[![CI and GitHub Pages](https://github.com/RiverFlow96/PortFolio/actions/workflows/ci-cd.yml/badge.svg?branch=main)](https://github.com/RiverFlow96/PortFolio/actions/workflows/ci-cd.yml)


---

## 01 / El producto

<p align="center"><a href="https://portfolio-p6iv.onrender.com/"><picture><source media="(max-width: 600px)" srcset="docs/assets/readme/screenshots/mobile.jpg"><img src="docs/assets/readme/screenshots/desktop.jpg" alt="Captura real del inicio, vista adaptable de escritorio o móvil" width="100%"></picture></a></p>

**Diseño editorial. Ingeniería visible.** La interfaz combina tipografía Geist, carbón y coral, un campo SVG reactivo al puntero y una composición centrada en el trabajo seleccionado.

<p align="center"><img src="docs/assets/readme/screenshots/projects.jpg" alt="Captura real de la galería de proyectos destacados" width="100%"></p>

[Inicio en escritorio](docs/assets/readme/screenshots/desktop.jpg) · [Inicio en móvil](docs/assets/readme/screenshots/mobile.jpg) · [Captura de tecnologías](docs/assets/readme/screenshots/stack.jpg)

Las imágenes se capturan con Chromium sobre el build real, sin recrear la interfaz.

### Recorrido interactivo

![Captura real del caso de estudio de FreeMarket](docs/assets/readme/screenshots/case-study.jpg)

[Reproducir recorrido real (GIF finito, a petición)](docs/assets/readme/demos/tour.gif) · [Abrir el sitio](https://portfolio-p6iv.onrender.com/)

## 02 / Experiencia y proyectos

| Experiencia | Implementación |
| --- | --- |
| Interfaz responsive | Diseño adaptado a móvil, tablet y escritorio |
| Flow Field y scroll | SVG reactivo, entradas coordinadas y movimiento reducido |
| Casos de estudio | Capturas, funcionalidades, arquitectura conceptual y enlaces al código |
| Engineering Lab | Herramientas públicas de documentación y análisis de código |
| Perfil y contacto | API pública de GitHub y formulario FormSubmit |
| Accesibilidad y SEO | Navegación por teclado, foco de diálogos y metadatos estáticos |

**Trabajo seleccionado**

| Proyecto | Qué demuestra |
| --- | --- |
| [FreeMarket](https://github.com/RiverFlow96/FreeMarket) · [Demo](https://freemarket-7vy.pages.dev/) | Comercio electrónico y flujos de compra y venta |
| [Task Manager Pro](https://github.com/RiverFlow96/FullStack-TodoList) · [Demo](https://fullstack-todolist.pages.dev/) | Productividad, autenticación y sugerencias mediante IA |
| [Restaurant Page](https://github.com/RiverFlow96/Restaurant-Page) · [Demo](https://restaurant-page-11v.pages.dev/) | Experiencia web para menú, ubicación y reservas |
| [SDD Workflow Kit](https://github.com/RiverFlow96/sdd-workflow-kit) | Desarrollo basado en especificaciones y CLI |
| [UML Generator](https://github.com/RiverFlow96/uml-generator) | Análisis estático y generación de diagramas |

## 03 / Tecnología

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="docs/assets/readme/tech-flow-mobile-static.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/readme/tech-flow-static.svg">
  <source media="(max-width: 600px)" srcset="docs/assets/readme/tech-flow-mobile.svg">
  <img src="docs/assets/readme/tech-flow.svg" alt="Flujo tecnológico: TypeScript, React, Tailwind CSS, Vite, Vitest, Playwright y Lighthouse" width="100%">
</picture>

**Herramientas complementarias:** React Router 6, PostCSS, Lucide React, React Icons y Testing Library. La entrega utiliza GitHub Actions, Render y GitHub Pages.

Python, Django, PostgreSQL, Java y automatización con IA aparecen en los **proyectos del autor**, no como dependencias de esta SPA.

## 04 / Arquitectura

<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="docs/assets/readme/architecture-mobile-static.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/readme/architecture-static.svg">
  <source media="(max-width: 600px)" srcset="docs/assets/readme/architecture-mobile.svg">
  <img src="docs/assets/readme/architecture.svg" alt="Arquitectura: código fuente, build, hosting, navegador, contenido local, GitHub API y FormSubmit" width="100%">
</picture>

El navegador ejecuta la SPA React. El contenido editorial se empaqueta desde [portfolio.json](frontend/src/data/portfolio.json). Los datos públicos se consultan mediante GitHub y el contacto utiliza FormSubmit. Render sirve el sitio principal; GitHub Pages es un despliegue alternativo. No existe un backend Django en este repositorio.

## 05 / Ingeniería y calidad


| Comprobación | Cobertura del proceso |
| --- | --- |
| Vitest | Datos y formulario de contacto |
| Playwright | Responsive, SEO sin JavaScript, navegación, casos de estudio, teclado y scroll |
| TypeScript / Vite | Validación de tipos y compilación |
| Capturas | Evidencia visual a 375, 780 y 1440 px |
| Lighthouse | Auditoría informativa de laboratorio, móvil y escritorio |

Consulta los [resultados de Actions](https://github.com/RiverFlow96/PortFolio/actions) y el [workflow](.github/workflows/ci-cd.yml). Lighthouse no impone umbrales de puntuación; sus mediciones no equivalen a Core Web Vitals de usuarios reales.

## 06 / Desarrollo local

Requisitos: Git, Node.js 20 (versión empleada por CI) y npm. Para las pruebas de navegador, Chromium de Playwright o Chrome instalado según la configuración.

```bash
git clone https://github.com/RiverFlow96/PortFolio.git
cd PortFolio/frontend
npm ci
npm run dev
```

<details>
<summary><strong>Pruebas, build y vista previa</strong></summary>

| Comando | Propósito |
| --- | --- |
| `npm run test:unit` | Vitest |
| `npm run test:e2e` | Playwright |
| `npm test` | Todas las pruebas |
| `npm run type-check` | TypeScript |
| `npm run build` | Compilar producción |
| `npm run preview` | Servir el build |

En CI, se instala Chromium mediante `npx playwright install chromium`. Consulta [playwright.config.ts](frontend/playwright.config.ts) para la configuración local.

</details>

<details>
<summary><strong>Estructura del repositorio</strong></summary>

```text
frontend/
  public/           Recursos, iconos y SEO
  src/
    components/     Componentes reutilizables
    data/           Contenido y API GitHub
    hooks/          Scroll reveal
    layout/         Navegación y pie
    pages/          Composición de la página
    sections/       Hero, proyectos, perfil, stack, contacto
  e2e/              Pruebas de navegador
docs/
  assets/readme/    Recursos gráficos y capturas
.github/workflows/  CI y despliegue
```

</details>

<details>
<summary><strong>Configuración y despliegue</strong></summary>

- Actualiza el contenido en [portfolio.json](frontend/src/data/portfolio.json).
- La API pública de GitHub se consulta desde el navegador; no requiere un token privado.
- FormSubmit puede solicitar la confirmación de la dirección receptora antes del primer envío.
- Render: raíz `frontend/`, instalación `npm ci`, build `npm run build`, publicación de `dist/`.
- GitHub Pages: el CI usa `VITE_BASE_PATH=/PortFolio/`.
- Al cambiar el dominio, actualiza canonical, JSON-LD, robots y sitemap de manera coordinada.

</details>

## 07 / Autoría

**Yordany Almeda Riveron · RiverFlow** — [GitHub](https://github.com/RiverFlow96) · [LinkedIn](https://linkedin.com/in/riverflow96) · [Portafolio](https://portfolio-p6iv.onrender.com/)

**Licencia: pendiente de confirmación del propietario.** La documentación anterior mencionaba MIT, pero no se ha encontrado un archivo LICENSE ni una autorización expresa para formalizar esa elección. No se añade ni revoca una licencia mediante esta revisión.

[Referencias y decisiones de diseño](docs/readme-benchmark.md) · [Validación y reproducción de recursos](docs/readme-validation.md)
