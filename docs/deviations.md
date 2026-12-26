# Desviaciones del mockup

| Qué                        | Mockup                                           | Sitio                                                 | Motivo                                                                                 |
| -------------------------- | ------------------------------------------------ | ----------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Estilos                    | CSS propio                                       | Tailwind CSS                                          | Decisión de Álvaro. Mismas medidas y colores.                                          |
| Fuentes                    | `<link>` a Google Fonts                          | `next/font/google`                                    | Se sirven desde el propio sitio.                                                       |
| Imágenes                   | Incrustadas en base64                            | Archivos en `public/`                                 | HTML liviano e imágenes en caché.                                                      |
| Logo                       | Dos símbolos SVG en el HTML                      | `public/logo.svg`                                     | Un solo archivo. Se ve igual.                                                          |
| Menú en celular            | Un enlace "Servicios" aparte                     | El primer enlace del menú                             | Evita repetir el enlace. Se ve igual.                                                  |
| Imagen del cierre          | Animación atada al scroll que no avanza          | Imagen fija, con la misma inclinación                 | En el mockup queda siempre quieta. Se ve igual, con diferencias mínimas en los bordes. |
| Textos                     | Primera persona del plural y notas `[COMPLETAR]` | Primera persona del singular, con los datos definidos | Alcance es un proyecto de una sola persona.                                            |
| Quiénes somos              | Espacio para foto y texto                        | "Quién soy", solo con texto                           | No se publica foto.                                                                    |
| Borde de foco en las demos | Blanco sobre rosa y celeste sobre blanco         | Bordó y azul noche                                    | El contraste no llegaba a 3:1.                                                         |
| Agenda en alto contraste   | No se distingue lo elegido                       | Usa el color de selección del sistema                 | Se perdía el día y el horario elegidos.                                                |
