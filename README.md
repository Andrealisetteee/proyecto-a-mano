# Andrea Lisette Photography — Portafolio Web

Sitio web personal y portafolio de fotografía de **Andrea Lisette**, concebido con una estética editorial, natural y limpia que prioriza siempre las imágenes y sus colores. El objetivo principal es ofrecer a visitantes y potenciales clientes una navegación fluida y ordenada para descubrir proyectos por temática, conocer la trayectoria de la fotógrafa y facilitar el contacto o la solicitud de presupuestos.

## Demo

- **Sitio en vivo:** [https://andrealisetteee.github.io/proyecto-a-mano/](https://andrealisetteee.github.io/proyecto-a-mano/)
- **Repositorio:** [https://andrealisetteee.github.io/proyecto-a-mano/](https://andrealisetteee.github.io/proyecto-a-mano/)

## Secciones del sitio

- **Inicio (`index.html`):** Presentación visual rápida con fotografía personal, breve introducción y accesos directos a las galerías destacadas.
- **Sobre mí (`sobre-mi.html`):** Historia y trayectoria fotográfica para generar cercanía y conexión con el público.
- **Galerías (`galerias.html`):** Colección de proyectos y sesiones fotográficas individuales, organizadas de forma dinámica para resaltar los trabajos principales.
- **Galería interna (`galeria.html`):** Vista detallada de cada sesión fotográfica con diferentes ritmos visuales.
- **Blog (`blog.html`):** Artículos que comparten experiencias, aprendizajes y trayectoria a lo largo de los años.
- **Cotizador (`cotizador.html`):** Formulario interactivo para solicitar presupuestos de sesiones de manera rápida.
- **Contacto (`contacto.html`):** Enlaces directos, redes sociales y formulario de contacto.

## Funcionalidades principales

- **Navegación responsive y menú hamburguesa:** Permite desplazarse entre todas las páginas del portafolio desde cualquier dispositivo, con transiciones fluidas en móvil.
- **Filtrado dinámico de galerías:** Clasifica y muestra u oculta las tarjetas de proyectos según la temática seleccionada mediante JavaScript, facilitando la exploración visual.
- **Vista editorial de galerías individuales:** Presenta cada sesión fotográfica con diferentes ritmos y formatos de imagen para destacar su composición y color.
- **Cotizador interactivo y reserva de videollamada:** Permite a los clientes seleccionar detalles de su sesión, consultar un resumen y elegir día u horario para agendar una reunión.
- **Blog editorial:** Espacio con artículos y experiencias que acercan la trayectoria y forma de trabajar al público.
- **Sección de preguntas frecuentes (acordeón):** Despliega y oculta respuestas clave de forma dinámica para resolver dudas antes de contratar.
- **Contacto directo y redes sociales:** Reúne canales de comunicación rápida, formulario de contacto y enlaces a perfiles profesionales.

## Tecnologías utilizadas

- **HTML5 semántico:** Estructura accesible (`header`, `nav`, `main`, `section`, `article`, `footer`).
- **CSS3:**
  - Variables CSS (`Custom Properties`) en `:root` para centralizar colores y tipografías.
  - Metodología **SUIT CSS** (`.Componente-elemento`, `.Componente--modificador`, `.isActive`) para mantener el código organizado y con baja especificidad.
  - Diseño responsive con `rem`, `em`, `%`, `vh`, `vw`, `svh` y *media queries*.
  - Animaciones `@keyframes` ligadas al scroll (`animation-timeline: view()`) y transiciones específicas.
- **JavaScript:** Interactividad desacoplada con carga diferida (`defer`) y manejadores de eventos (`addEventListener`).

## Optimización, SEO y Accesibilidad

- Etiquetas meta **Open Graph** y **favicon** en todas las páginas.
- `preconnect` en fuentes externas (Google Fonts).
- Imágenes optimizadas con `loading="lazy"` y atributo `alt`.
- Atributos `title` en enlaces y botones, `target="_blank"` y `rel="noreferrer"` en enlaces externos, y `label` asociados en formularios.

## Estructura de carpetas

```text
├── index.html
├── sobre-mi.html
├── galerias.html
├── galeria.html
├── blog.html
├── cotizador.html
├── contacto.html
├── css/
│   └── index.css
├── js/
│   └── main.js
└── recursos/
    ├── iconos/
    │   └── favicon.png
    └── imagenes/