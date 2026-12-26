# PRODUCTION_QUALITY

Instrucciones para llevar la landing de Alcance a calidad de producción. Se usan cuando las piezas 1 a 8 de `CLAUDE.md` están terminadas.

## Antes de empezar: mostrame el plan

No cambies nada todavía. Primero presentá un plan con los pasos 1 a 8, qué archivos toca cada uno y en qué orden.

- Desactivá Caveman (`/caveman off`) para presentarlo con claridad.
- Esperá mi aprobación antes de ejecutarlo.

## Pasos

1. **Contenido listo para publicar.**
   - Ningún `[COMPLETAR]` en `out/`.
   - Servicios, pasos y preguntas confirmados por mí, uno por uno.
   - Todas las demos dicen "Ejemplo".
   - Ningún cliente, testimonio, cifra, precio o plazo que yo no haya dado.
   - Los enlaces a la autoevaluación y a Instagram abren el destino correcto.
   - _Plugins:_ `design:ux-copy`, solo para proponer. No cambia textos aprobados.

2. **Calidad del código.** Código muerto, duplicación, tipos débiles (`any`, casts innecesarios), `"use client"` de más, estilos sin usar y textos escritos en componentes en vez de en `src/content/`.
   - _Plugins:_ `/ponytail-audit` para el repo, `/ponytail-review` por commit, `/ponytail-debt` para listar los `shortcut:`.

3. **SEO y GEO**, verificados en el HTML de `out/`, no en el código:
   - Todo el texto está presente sin ejecutar JavaScript.
   - Un solo `h1`, y encabezados en orden.
   - Título, descripción, canónica y Open Graph con URL absolutas correctas. La imagen de Open Graph carga.
   - `sitemap.xml` con la URL final y `robots.txt` que permite `OAI-SearchBot`. Sin dominio propio, dejar anotado que `robots.txt` no tiene efecto.
   - JSON-LD válido (`Organization` y `Service`) que coincide con el texto visible.

4. **Rendimiento en celular.** Metas para la página publicada:
   - LCP menor que 2,5 s, CLS menor que 0,1 e INP menor que 200 ms.
   - Imágenes en WebP, del tamaño que se muestran. La de la apertura se carga con prioridad; las demás, diferidas.
   - Solo los pesos de Inter que se usan.
   - _Plugins:_ `cloudflare:web-perf`.

5. **Accesibilidad.** WCAG 2.1 AA:
   - axe sin errores, con los plegables cerrados y abiertos.
   - Contraste de los globos sobre la imagen de vidrio, revisado a mano: axe no puede medirlo.
   - Recorrido completo con teclado y foco siempre visible.
   - Zoom al 200 %, `forced-colors` y `prefers-reduced-motion`.
   - Lector de pantalla: la agenda anuncia el día, la hora y la confirmación.
   - _Plugins:_ `design:accessibility-review`.

6. **Puntos de falla.** Indicá qué pasa en cada caso y cómo se degrada:
   - Sin JavaScript: se lee todo y los enlaces funcionan. Solo la agenda deja de responder.
   - Las fuentes o las imágenes no cargan.
   - Instagram o la autoevaluación no responden.
   - Se entra por una URL inexistente: página 404 con enlace al inicio.
   - Cambio de `basePath` a dominio propio: imágenes, canónica, sitemap y Open Graph.
   - Pantalla de 320 px y de 2560 px.

7. **Dependencias y publicación.**
   - `npm audit`, `npm audit --omit=dev` y `npm outdated`. Clasificá cada hallazgo por severidad y por si llega al navegador.
     - **patch y minor:** un commit por paquete o grupo relacionado.
     - **majors:** solo con mi aprobación.
     - **sin solución disponible:** documentalos.
     - NUNCA `npm audit fix --force`.
   - GitHub Actions: permisos mínimos, acciones fijadas a una versión y `npm ci`.
   - El flujo corre typecheck, lint, tests, build y el control de `[COMPLETAR]`. Si algo falla, no publica.
   - HTTPS forzado en la configuración de Pages.
   - En el repositorio público no hay secretos, datos personales ni `manual-de-marca.pdf`.

8. **Verificación final.** `npm run typecheck`, `npm run lint`, `npm run build` y los tests tocados, con rutas explícitas. Comparación visual con el mockup a 390 px y a 1440 px.
   - Cerrá con recomendaciones priorizadas por impacto y esfuerzo, separando lo que se arregló de lo que queda pendiente.

## Tests

Pocos y de alto valor. Sin umbral de cobertura: es una página estática.

- **Unit (Vitest):** funciones de `src/lib/` (URL con y sin `basePath`, JSON-LD).
- **End-to-end (Playwright), contra `out/`:**
  - Los botones apuntan a la autoevaluación y a Instagram.
  - La agenda cambia los horarios según el día y confirma, con mouse y con teclado.
  - Sin scroll horizontal a 320, 390, 768 y 1440 px.
  - axe sin errores.
  - Un solo `h1` y JSON-LD que coincide con el texto visible.
- Cualquier dependencia nueva va solo con mi aprobación.

## Reglas del proyecto (de `CLAUDE.md`)

- **Modalidad:** Claude entrega el código listo para pegar, con ruta y punto de inserción. Yo lo aplico, lo corro y lo commiteo.
- **Tests:** NUNCA la suite completa en local. Siempre con rutas explícitas.
- **Ediciones:** NUNCA `sed` ni reemplazos automáticos.
- **Publicación:** push, configuración de GitHub y dominio los hago yo.
- **Idioma:** código, comentarios y commits en inglés; la conversación y el sitio en español.
- **Commits:** conventional commits con dos `-m`, sin atribución de Claude.
- **Diseño:** el mockup manda. Si algo rompe AA, señalalo antes.
- **Resultados:** reportá cada fallo con su salida real y decí qué pasos se saltaron.
