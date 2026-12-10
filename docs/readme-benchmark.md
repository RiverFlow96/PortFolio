# Benchmark editorial del README

Revisión textual de 20 README públicos, 10-12-2026. Selección cualitativa de portafolios, proyectos open source y repositorios de referencia; no es un ranking global ni una auditoría visual individual. No se reutilizan recursos gráficos de terceros.

| Referencia | Técnica observada |
|---|---|
| [bchiang7/v4](https://github.com/bchiang7/v4) | Enlace al sitio, contexto de versión y atribución. |
| [saadpasta/developerFolio](https://github.com/saadpasta/developerFolio) | Índice, requisitos y personalización. |
| [emmabostian/developer-portfolios](https://github.com/emmabostian/developer-portfolios) | Propósito conciso y navegación. |
| [abhisheknaiidu/awesome-github-profile-readme](https://github.com/abhisheknaiidu/awesome-github-profile-readme) | Categorías de GIF, badges y animación; evitar métricas decorativas. |
| [othneildrew/Best-README-Template](https://github.com/othneildrew/Best-README-Template) | CTA, índice, instalación y licencia. |
| [matiassingers/awesome-readme](https://github.com/matiassingers/awesome-readme) | Curaduría de ejemplos con banners, capturas y diagramas. |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | Propuesta de valor concisa y documentación secundaria. |
| [vitejs/vite](https://github.com/vitejs/vite) | Separación de capacidades, documentación y contribución. |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Ejemplos ejecutables de captura y navegación. |
| [withastro/astro](https://github.com/withastro/astro) | Inicio rápido y rutas a documentación. |
| [fastfetch-cli/fastfetch](https://github.com/fastfetch-cli/fastfetch) | Capturas de uso, comandos y configuración. |
| [termux/termux-app](https://github.com/termux/termux-app) | Requisitos y restricciones explícitos. |
| [tauri-apps/tauri](https://github.com/tauri-apps/tauri) | Explicación de fronteras arquitectónicas. |
| [supabase/supabase](https://github.com/supabase/supabase) | Documentación y contribución separadas. |
| [appwrite/appwrite](https://github.com/appwrite/appwrite) | Jerarquía por producto, instalación, arquitectura y seguridad. |
| [immich-app/immich](https://github.com/immich-app/immich) | Demo funcional y enlaces claros. |
| [zed-industries/zed](https://github.com/zed-industries/zed) | Separación de instalación y desarrollo. |
| [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid) | Diagramas como ejemplos explicativos. |
| [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) | Funciones concretas, formatos y aplicación real. |
| [Kishore-Krish19/Portfolio](https://github.com/Kishore-Krish19/Portfolio) | Inventario de funcionalidades animadas y tecnologías. |

## Decisiones

- Portada original con los colores reales del sitio: #111110, #242321, #f5eee3 y #ff6258.
- Producto primero, documentación después; imágenes reales y texto alternativo.
- Diagramas y animaciones SVG con estado estático; no scripts ni GIF decorativos.
- Los perfiles sirven como inspiración de presentación, no como justificación de contadores de visitas.
- Las referencias de GitHub sobre [imágenes relativas](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) y [formatos gráficos](https://docs.github.com/en/repositories/working-with-files/using-files/working-with-non-code-files) respaldan el enfoque. El soporte exacto de SMIL debe comprobarse en GitHub real.

## Segunda iteración — referencias visuales específicas

- [Immich, README principal](https://github.com/immich-app/immich): screenshot de producto enlazado, navegación entre traducciones y jerarquía. Se aplica la misma evidencia real y paridad entre idiomas, sin copiar su composición.
- [Fastfetch, README y ejemplos](https://github.com/fastfetch-cli/fastfetch): la evidencia de uso demuestra la herramienta mejor que una ilustración ficticia. Las capturas de RiverFlow conservan el build real; no se inventan pantallas.
- [Excalidraw](https://github.com/excalidraw/excalidraw): producto y capacidades diferenciadas; los diagramas se usan para explicar arquitectura, no para sustituir una demo real.
- [GitHub: imágenes adaptables](https://github.blog/developer-skills/github/how-to-make-your-images-in-markdown-on-github-adjust-for-dark-mode-and-light-mode/): picture/source como mecanismo documentado para temas. El banner carbón tiene fondo autosuficiente para ambos temas; media queries de anchura y movimiento se comprueban por separado.
- [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide): animaciones automáticas finitas de menos de cinco segundos, GIF de recorrido disponible únicamente a petición y variantes explícitas estáticas.

La selección se basa en los README y ejemplos publicados, no en mediciones artísticas completas de cada sitio. Los recursos SVG originales de RiverFlow se refinan con una composición asimétrica, capas de corriente, núcleo luminoso y recepción escalonada. Las variantes móviles tienen coordenadas propias, en vez de reducir una cuadrícula horizontal.

### Inspección directa de recursos visuales publicados

- [Immich: imagen principal](https://github.com/immich-app/immich/blob/main/design/immich-screenshots.png) (blob 6123279f2d652b0d3469921aa1bde9814acca008): se inspeccionó el montaje real de vistas de escritorio y móviles, con ventanas superpuestas y prioridad visual a la foto. RiverFlow toma la selección de vistas según contexto, no el montaje denso: muestra una captura real móvil en pantallas estrechas y enlaza las alternativas.
- [Excalidraw: banner oscuro](https://github.com/excalidraw/excalidraw/blob/master/.github/assets/banner-dark.png) (blob 242e27aa01067cf797015669f6be23457fc1d50a): se observó la jerarquía asimétrica, fondo reticulado, contraste de titulares y composición gráfica conectada. Se aprovechan los principios de jerarquía y contraste en el banner propio; no se reutiliza su arte, código ni interfaz.

Las dos imágenes de referencia se inspeccionaron directamente. Las capturas del producto RiverFlow continúan siendo los archivos auténticos del PR #6.
