# Nativa Global — Sitio web

Sitio estático (HTML + CSS + JavaScript, sin framework ni paso de compilación)
construido a partir del diseño de Claude Design. Abre en cualquier navegador.

## Estructura

```
NGWebPage/
├─ index.html          Página de inicio — SOLO estructura + contenido
├─ styles/
│  ├─ tokens.css        Sistema de diseño: colores, tipografías, espaciados, primitivos
│  └─ main.css          Estilos de los componentes (header, hero, previews, footer…)
├─ scripts/
│  └─ main.js           Comportamiento: slideshow del hero, header al hacer scroll, side rail, idioma
└─ assets/
   └─ grain.svg         Textura de grano usada en fondos oscuros
```

La separación es deliberada:
- **Colores y design tokens** viven solo en `styles/tokens.css`. Cambia un color ahí y se actualiza en todo el sitio.
- **Estilos de componentes** viven en `styles/main.css`.
- **Estructura y contenido** viven en `index.html`.
- **Interactividad** vive en `scripts/main.js`.

## Cómo verlo

Por las imágenes y rutas relativas, ábrelo desde un servidor local (no con doble clic):

```powershell
# Python
python -m http.server 5500
# luego abre http://localhost:5500
```

> Las imágenes del hero y de los previews se cargan desde Unsplash, así que
> necesitas conexión a internet para verlas. El resto del diseño funciona offline.

## Páginas

Las cinco páginas del diseño están implementadas y enlazadas en la navegación:

- `index.html` — Inicio (hero con slideshow, previews, cifras, CTA)
- `nosotros.html` — Empresa, valores, equipo y oficinas
- `servicios.html` — Diagrama de ciclo de 4 etapas + 8 áreas técnicas
- `experiencia.html` — 5 sectores con tabs interactivos y casos
- `contacto.html` — Canales, formulario y preguntas frecuentes

El header, footer y side rail se repiten en cada archivo HTML (sitio estático,
sin sistema de plantillas). Si cambias uno, recuerda replicarlo en las cinco
páginas — o pídeme que lo haga.

## Notas

- El **formulario de contacto** no tiene backend: al enviarlo muestra el mensaje
  de éxito (demo). Para recibir correos reales hay que conectarlo a un servicio
  (Formspree, un endpoint propio, etc.).
- Los **tabs de sectores** y el **slideshow** funcionan con `scripts/main.js`.
