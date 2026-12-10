# RiverFlow — rediseño editorial / benchmark

## Investigación y alcance

Fecha: 2026-12-09. Referencia solicitada: [Aissa Dahmani](https://aissa-dahmani.vercel.app/). La extracción de contenido y branding confirmó una identidad inspirada en un códice, fondos cálidos, serif Playfair Display, Geist y JetBrains Mono, capítulos numerados, CTAs directos, proyectos seleccionados, repositorios y timeline. No se reproduce su ilustración, marca ni composición exacta.

La base comparativa es el [case study de Mateusz Muszarski](https://muszarski.com/en/blog/case-study/), que evaluó 20 webs premiadas por Awwwards (2023–2026) el 5 de octubre de 2026, con criterios de memorabilidad y acceso práctico. Es un benchmark secundario, no una nueva auditoría visual individual de los 20 sitios. Lusion es un estudio, no un portafolio personal. Para complementar el enfoque de contratación se incluye [Brittany Chiang](https://brittanychiang.com/), recomendada en [iTechGuides](https://www.itechguides.com/21-best-developer-portfolio-examples-to-study-in-2026/).

| Referencia | Lección de diseño que se extrae o hipótesis de aplicación |
| --- | --- |
| Bruno Simon | Una experiencia memorable no debe ser requisito para acceder al contenido. |
| Samsy | Separar la expresión visual de la navegación y los enlaces. |
| Jordan Delcros | Evitar pantallas de carga y bloquear el primer contacto. |
| Lusion (estudio) | Concentrar el trabajo visual en una pieza de marca. |
| Jesper Landberg | Mostrar proyectos accesibles junto a la expresión visual. |
| Kris Temmerman | El contenido principal debe funcionar sin WebGL. |
| Max Milkin | Equilibrar impacto con claridad y jerarquía. |
| Corentin Bernadou | Mantener una dirección visual coherente sin sacrificar lectura. |
| Rafa de las Heras | Limitar la complejidad interactiva a elementos secundarios. |
| Hiroto Sato | Preservar accesos directos a la evidencia del trabajo. |
| Ravi Klaassens | Diseñar una experiencia útil en pantallas pequeñas. |
| Abhishek Jha | Priorizar una primera impresión reconocible. |
| Antoine Wodniack | Contacto directo en la cabecera. |
| Stefan Vitasović | Un único efecto visual de firma. |
| Edoardo Lunardi | Enlaces reales desde la primera pantalla. |
| Francesco Michelini | Balancear exploración con navegación convencional. |
| Grégory Lallé | No sobrecargar la jerarquía con efectos. |
| Clément Grellier | Priorizar comprensión rápida del contenido. |
| Elliott Mangham | Reducir la distancia hasta proyectos y contacto. |
| Valentin Mor | La funcionalidad sola no sustituye una marca memorable. |
| Brittany Chiang (extra) | Cuidar selección, legibilidad y evidencia para contratación. |

Las lecciones de los sitios no descritos individualmente en el case study son recomendaciones inferidas de su posición en el benchmark, no afirmaciones de características visuales no verificadas.

## Dirección de diseño

- RiverFlow / Flow Field: identidad tecnológica editorial, negro cálido, blanco papel y rojo coral; Geist + Geist Mono; líneas estructurales y tipografía de gran escala.
- Hero: propuesta inmediata, identidad nominal, enlaces directos, SVG de curvas de flujo sin librerías ni carga WebGL. El contenido no depende de la API de GitHub.
- Trabajo seleccionado: primer proyecto destacado con dos columnas, resto en galería responsive; imágenes de producto reales, problema, tecnologías, demo, código y diálogos accesibles existentes.
- Perfil: identidad estable desde portfolio.json y estadísticas públicas reales; guion cuando no están disponibles en lugar de cifras inventadas.
- Metodología, stack y contacto: capítulos, jerarquía editorial, menos tarjetas repetitivas y etiquetas de formulario visibles.
- La rama conserva React, Vite, TypeScript, FormSubmit, rutas y URLs existentes; no agrega dependencias, servicios de pago ni repositorios privados al sitio.

## Validación pendiente

El entorno de edición no pudo resolver github.com para clonar y ejecutar npm; no afirmar que se pasaron build, unit tests, Playwright, Lighthouse ni inspección visual. Antes de merge: ejecutar npm ci, npm run type-check, npm run test:unit, npm run test:e2e, npm run build. Revisar móvil 320/390 px, desktop 1440 px, navegación por teclado, contraste, reduced motion, diálogos de proyecto, FormSubmit (sin enviar mensajes de prueba reales sin autorización), enlaces y fallback sin GitHub. Medir LCP/INP/CLS, no inventar puntuaciones. Si los tests codifican el orden anterior o el texto exacto anterior, actualizarlos con aserciones equivalentes que cubran el comportamiento real.
