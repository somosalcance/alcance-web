# Desviaciones del mockup

| Qué             | Mockup                       | Sitio                     | Motivo                                        |
| --------------- | ---------------------------- | ------------------------- | --------------------------------------------- |
| Estilos         | CSS propio                   | Tailwind CSS              | Decisión de Álvaro. Mismas medidas y colores. |
| Fuentes         | `<link>` a Google Fonts      | `next/font/google`        | Se sirven desde el propio sitio.              |
| Imágenes        | Incrustadas en base64        | Archivos en `public/`     | HTML liviano e imágenes en caché.             |
| Logo            | Dos símbolos SVG en el HTML  | `public/logo.svg`         | Un solo archivo. Se ve igual.                 |
| Menú en celular | Un enlace "Servicios" aparte | El primer enlace del menú | Evita repetir el enlace. Se ve igual.         |
