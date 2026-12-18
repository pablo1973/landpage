# ARmonia · landing

| Qué querés cambiar            | Dónde                                              |
|-------------------------------|----------------------------------------------------|
| Colores, medidas, tipografía (tema oscuro por defecto; claro con `<html data-tema="claro">`) | `css/01-variables.css` |
| Diseño de una sección         | `css/NN-seccion.css` (un archivo por sección)      |
| Textos del sitio              | `js/contenido.js`                                  |
| WhatsApp, mail, datos legales | `js/config.js` → `contacto`                        |
| Base de datos (propiedades, fotos, videos) | `js/config.js` → `datos` (conexión y columnas) y `js/datos.js` (adaptador) |
| Estructura de la página       | `index.html`                                       |
| Armado en pantalla            | `js/vista.js` · comportamiento: `js/app.js` · galería: `js/galeria.js` |

Para probar en local: `python3 -m http.server` dentro de esta carpeta (no abrir el HTML con doble clic: el video de portada y las rutas requieren servidor).
