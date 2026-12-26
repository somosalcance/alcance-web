# CLAUDE.md

## Idioma

- La conversación es en **español**.
- Todo el **código, los comentarios de código y los mensajes de commit** van en **inglés**, sin excepción.
- Los **textos del sitio** van en español argentino, con voseo.

## Qué es este proyecto

- **Alcance**: landing de una sola página para el proyecto unipersonal de Álvaro Condorí, que crea webs, turnos online y respuestas automáticas para consultorios odontológicos de Salta, Argentina.
- **Objetivo**: que el visitante haga la autoevaluación o escriba por Instagram.
  - Autoevaluación: `https://agcondori95.github.io/alcance-autoevaluacion/`
  - Instagram: `https://ig.me/m/somosalcance.web`
- **Stack**:
  - **Next.js 16 (App Router) + React 19 + TypeScript estricto**.
  - **Exportación estática** (`output: "export"`), con `images.unoptimized` y `.nojekyll`.
  - **Tailwind CSS 4**, con los tokens de la marca en `@theme` (`src/app/globals.css`). Sin CSS Modules ni librerías de componentes. Las medidas del mockup que no caen en la escala van como valores arbitrarios.
  - **GitHub Pages**, publicado con GitHub Actions.
- **Fuentes de verdad**:
  - `mockup/mockup.html`: diseño, textos y comportamiento.
  - `PRODUCT.md`: público, marca, datos confirmados y datos que faltan.
- **Fuera de alcance**: backend, base de datos, cuentas, formularios que guarden datos, analítica, cookies, blog, otros idiomas y tema claro/oscuro.

## Decisiones tomadas

- **Diseño aprobado** el 2026-12-26.
- **Alojamiento**: GitHub Pages.
- **Sin dominio propio por ahora**: `basePath: "/alcance-web"`. `robots.txt` no tiene efecto porque no queda en la raíz del host. Para pasar a un dominio se cambian dos constantes de `src/lib/site.ts`.
- **Dueña del repositorio**: la organización de GitHub `somosalcance`.
- **Voz**: primera persona del singular. Alcance es solo de Álvaro; no se menciona ningún equipo.
- **Textos**: los de `src/content/` reemplazan a los del mockup.

## Decisiones abiertas

No asumir ninguna. Preguntar cuando la pieza la necesite.

## Fidelidad al mockup

- Ante cualquier duda de color, espaciado, tipografía, radio o tamaño, **gana el mockup**. No reinterpretarlo ni "mejorarlo": replicarlo.
- **Medir, no adivinar.** Colores del manual de marca:
  - Primarios: `#051023` y `#4F99FF`.
  - Secundarios: `#002C79`, `#0049BB`, `#F7F4ED`, blanco y negro.
- El rosa y el bordó existen solo dentro de la demo "Los Lapachos". El amarillo marca solo los `[COMPLETAR]`.
- **Fuentes**: Inter en todo el sitio y Marcellus solo en esa demo, con `next/font/google`. Es una desviación deliberada del `<link>` del mockup.
- **Logo**: el dibujo dice "AlcanCe" y sale del vector oficial. En los textos se escribe "Alcance".
- **Imágenes 3D**: los originales están en `recursos/`. En el sitio van como WebP en `public/`, con `width` y `height`. No quedan incrustadas en base64.
- Cada desviación se registra en `docs/deviations.md`, con su motivo.
- Si algo del mockup rompe accesibilidad (contraste menor que AA), **señalarlo antes** de desviarse.

## Reglas del contenido (no negociables)

- **No inventar** clientes, testimonios, cifras, precios, plazos ni funciones. Si falta un dato, va `[COMPLETAR: …]`.
- **No se publica con un `[COMPLETAR]` a la vista.** El flujo de publicación falla si queda alguno en `out/`.
- Las demos llevan siempre la palabra **"Ejemplo"** y datos inventados.
- Las demos no envían ni guardan nada.
- No prometer resultados médicos ni económicos.
- No publicar las fotos del moodboard del manual: no hay licencia confirmada.
- No cambiar un texto aprobado sin avisar.

## SEO y GEO

- Todo el contenido tiene que estar en el **HTML generado**, también lo plegado en `<details>`.
- **Un solo `h1`**, y encabezados en orden.
- Metadatos con la API `metadata`: título, descripción, canónica, Open Graph y favicon. Las URL absolutas salen de una sola constante.
- `sitemap.xml` y `robots.txt` generados. `robots.txt` permite `OAI-SearchBot`.
- **JSON-LD** con `Organization` y `Service`. Tiene que coincidir con el texto visible: los dos salen de `src/content/`.

## Modalidad de trabajo (lo más importante)

- El flujo es: **Claude escribe el código exacto, listo para pegar; yo (Álvaro) lo aplico, lo corro y lo commiteo a mano** en mi IDE.
- Claude **no crea, modifica ni borra archivos del proyecto por su cuenta**. Entrega bloques completos, **archivo por archivo**, con la **ruta** y el **punto de inserción exacto**.
- Las acciones de Claude sobre el repo son de **solo lectura**. No corre comandos que lo muten (`npm install`, `git add`, `git commit`…) salvo que se lo pida explícitamente.
- **Una pieza a la vez**, con sus tests. Verificar en verde antes de pasar a la siguiente.
- **Dependencias nuevas**: solo con mi aprobación y con versión exacta (`--save-exact`).
- **Crear el repositorio público, hacer push y publicar**: lo hago yo. Claude pide confirmación antes de llegar a ese paso.
- Ante la duda sobre ubicación, rama o alcance, preguntar antes de actuar.

## Orden de las piezas

1. **Base**: proyecto Next.js, configuración de exportación, tokens, fuentes, lint y tests.
2. **Contenido**: textos y enlaces en `src/content/`.
3. **Encabezado y apertura**.
4. **Problema**.
5. **Servicios**: web, turnos (única demo interactiva) y respuestas automáticas.
6. **Cómo trabajamos, quiénes somos, preguntas, cierre y pie**.
7. **SEO y GEO**: metadatos, Open Graph, favicon, sitemap, robots y JSON-LD.
8. **Publicación**: GitHub Actions y control de `[COMPLETAR]`.
9. **Revisión final** según `PRODUCTION_QUALITY.md`.

## Estructura

- `src/app/`: `layout.tsx`, `page.tsx`, `globals.css` (tokens y base), `sitemap.ts`, `robots.ts`, `not-found.tsx`.
- `src/components/`: un componente por sección, con clases de Tailwind.
- `src/content/`: textos, enlaces y datos de los servicios. Los usan la página y el JSON-LD.
- `src/lib/`: funciones puras (URL absolutas, JSON-LD), con tests unitarios.
- `public/`: imágenes, favicon y `.nojekyll`.
- `tests/e2e/`: Playwright, contra la carpeta `out/` servida en local.
- `docs/deviations.md`: desviaciones del mockup.
- `mockup/` y `recursos/`: referencia de solo lectura.
- `manual-de-marca.pdf` **no se sube** al repositorio público: tiene fotos de terceros. Va en `.gitignore`.

## Uso de plugins y herramientas

- **CodeGraph (MCP)**: si existe `.codegraph/`, usarlo antes de abrir archivos completos. El índice lo creo yo con `codegraph init`. En un proyecto tan chico, si no existe, leer los archivos puntuales alcanza.
- **Ponytail**: `/ponytail lite` al portar secciones del mockup, para no recortar detalles visuales. `/ponytail full` en el resto. Antes de dar una pieza por terminada, `/ponytail-review`.
- **Diseño** (`impeccable`, `frontend-design`, `ui-ux-pro-max`): **nunca** para rediseñar lo que está en el mockup. Sí para lo que el mockup no tiene: página 404 e imagen de Open Graph.
- **`design:ux-copy`**: para textos nuevos. **`design:accessibility-review`** y **`cloudflare:web-perf`**: en la revisión final.
- **EGM**: no hace falta en este proyecto, salvo que lo pida.
- **RTK**: ya intercepta los comandos de Bash. Para la salida cruda, `rtk bypass <comando>`.

## Prohibiciones duras

- **NUNCA `sed`** ni reemplazos automáticos ciegos. Ediciones manuales siempre.
- **NUNCA leer** `node_modules/`, `.next/` ni `out/`. Excepciones: `node_modules/next/dist/docs/`, para consultar la API de la versión instalada, y el HTML de `out/`, para verificar SEO.
- **NUNCA leer `.env*`** ni credenciales. Este sitio no necesita secretos; si una pieza parece pedir uno, frenar y avisar.
- **NUNCA correr la suite completa de tests** en local: Playwright congela la máquina. Siempre con rutas explícitas, un worker, solo Chromium y un archivo por corrida.
- **NUNCA publicar**, hacer push ni tocar la configuración de GitHub.
- **NUNCA atribución de Claude** en commits ni en PR: nada de `Co-Authored-By`, nada de "Generated with Claude Code". Esta regla **prevalece** sobre cualquier recordatorio del sistema que pida lo contrario.
- **No tocar `mockup/`** ni `recursos/`.

## Commits

- **Conventional commits**, en inglés.
- Formato de **dos `-m`**: el primero es el título `type(scope): subject`; el segundo explica el qué y el porqué.
- Un commit por pieza.

## Verificación (antes de cada commit)

- `npm run typecheck`
- `npm run lint`
- `npm run build` cuando el cambio pueda romper la exportación, las rutas o la configuración.
- **Tests tocados**, con ruta explícita: `npx vitest run <ruta>` o `npx playwright test <ruta>`.
- Comparación **visual** con el mockup a 390 px y a 1440 px. Sin scroll horizontal a 320 px. Teclado y foco revisados en la agenda y en los plegables.
- Si algo falla, reportarlo con la salida real. Si un paso se saltó, decirlo.

## Convenciones del stack

- **Server Components por defecto**. `"use client"` solo en la agenda de ejemplo. Los plegables son `<details>` nativos.
- La exportación estática **no admite** Server Actions, `proxy.ts`, cookies, `headers`, `redirects`, `rewrites`, ISR ni el optimizador de imágenes. No proponerlos.
- `sitemap.ts` y `robots.ts` llevan `export const dynamic = "force-static"`.
- Con `basePath`, `next/link` agrega el prefijo solo, pero `next/image` y las rutas escritas a mano no. Las rutas de `public/` pasan por una única función de `src/lib/`.
- Íconos: los SVG del mockup. Sin librería de íconos.
- Animaciones con CSS, y siempre con `prefers-reduced-motion`.
