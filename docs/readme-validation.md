# Validación y reproducción

Base: main 2949c235c92a4f40cae22b38dffe76c4805b8402. Se inspeccionaron README, AGENTS.md, package.json, composición de HomePage, secciones y workflow existente. PR #5 aprobó CI (48442981872); su artefacto visual contiene capturas Playwright a 375/780/1440 px. No se encontró LICENSE; se conserva la declaración previa sin inventar un archivo. La terminal no está montada en HomePage.

## Reproducir recursos

Desde la raíz, instala las dependencias existentes del frontend y Chromium, compila con VITE_BASE_PATH=/ y ejecuta `node docs/readme-capture.mjs` (requiere ffmpeg). El script sirve el build, no envía formularios y captura la interfaz real. El GIF registra un recorrido finito, no una ilustración generada. Las capturas se comprimen como JPEG.

## Control de calidad

La validación final debe revisar los artefactos de README (claro/oscuro, escritorio/móvil), SVG en reposo y movimiento, enlaces y recursos. El sandbox local no resuelve github.com ni el dominio de producción; se usa GitHub Actions para capturas del build y verificación de recursos. El render de Markdown con CSS aproximado no equivale a la vista autenticada de GitHub. No se asigna una nota de 9/10 sin observar los resultados finales.

La auditoría de Lighthouse existente es informativa; no se modificó el workflow de despliegue ni las dependencias de la aplicación.

## Iteración editorial

La validación de medios versionados y la regeneración son ahora operaciones distintas. El workflow acepta cambios del README en español o inglés sin depender de una rama de diseño, comprueba recursos antes del render y publica capturas de ambas versiones en claro/oscuro a 390 y 1440 px, con movimiento normal y reducido. La captura del sitio es opcional y manual: produce un artefacto de revisión, sin empujar cambios a ninguna rama.

Para revisar localmente, renderiza GitHub Markdown (modo GFM) a `readme-evidence/es/rendered.html` y `readme-evidence/en/rendered.html`, y ejecuta `node docs/readme-preview.mjs es` y `node docs/readme-preview.mjs en`. Puedes usar `README_CHROMIUM` para una instalación local de Chromium. El enlace directo a la vista GitHub sigue siendo necesario para comprobar el comportamiento del sitio real.

La licencia sigue pendiente de confirmación; no se afirma una licencia MIT sin un archivo que la establezca.
