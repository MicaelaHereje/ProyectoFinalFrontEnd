# UMBRA — E-commerce de ropa streetwear

## Qué es

UMBRA es un sitio de e-commerce de ropa urbana, con estética nocturna (negro, gris oscuro y un acento en tono bronce). El proyecto muestra un catálogo de productos, un carrito de compras funcional, reseñas de clientes y un formulario de contacto.

Hecho como proyecto final de un curso de desarrollo web (Front-End JS).

- **Sitio en línea:** https://micaelahereje.github.io/ProyectoFinalFrontEnd/
- **Repositorio:** https://github.com/MicaelaHereje/ProyectoFinalFrontEnd

## Estructura del proyecto

```
ProyectoFinalFrontEnd/
├── index.html
├── styles.css
├── script.js
├── products.json
├── README.md
└── assets/
    └── img/
        ├── logo.png
        ├── hero-image.jpg
        └── (imágenes de productos)
```

## Secciones de la página

- **Header:** logo, navegación y botones de "Mi cuenta" / "Carrito" (con contador de productos).
- **Hero:** imagen de fondo con título y descripción.
- **Productos:** tarjetas generadas con JavaScript a partir de `products.json`, organizadas con Flexbox.
- **Carrito:** panel lateral con cantidades, total, opciones para editar y eliminar, y compra simulada.
- **Reseñas:** testimonios de clientes, organizados con CSS Grid.
- **Contacto:** formulario (nombre, email, mensaje) con validación en JavaScript, conectado a Formspree.
- **Footer:** logo, enlaces, redes sociales y datos legales.

## Funcionalidades

- **Productos desde un archivo JSON:** se piden con `fetch` (`async/await`, con manejo de errores) y se dibujan en el DOM.
- **Carrito de compras:** agregar productos, subir o bajar la cantidad, eliminar, vaciar y ver el total. Se guarda en `localStorage`, por lo que se mantiene al recargar la página.
- **Validación del formulario:** campos requeridos, formato de email y largo mínimo del mensaje, con mensajes de error debajo de cada campo.
- **Accesibilidad y SEO:** textos `alt`, enlace "Saltar al contenido", foco visible con teclado, `aria-label` en la navegación y metaetiquetas en el `<head>`.

## Cómo verlo

1. Clonar el repositorio:
   ```
   git clone https://github.com/MicaelaHereje/ProyectoFinalFrontEnd.git
   ```
2. Abrir la carpeta en Visual Studio Code.
3. Abrir `index.html` con la extensión **Live Server** (click derecho sobre el archivo → *Open with Live Server*).

Es necesario usar un servidor local: si se abre `index.html` con doble click, el navegador bloquea el `fetch` de `products.json` y los productos no se cargan.

## Tecnologías usadas

- HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (Flexbox, Grid, Media Queries, variables CSS, degradés)
- JavaScript (DOM, `fetch`, `async/await`, `localStorage`)
- [Google Fonts](https://fonts.google.com/) — Archivo + Space Grotesk
- [Font Awesome](https://fontawesome.com/) — íconos
- [Formspree](https://formspree.io/) — manejo del formulario de contacto sin backend propio
- [GitHub Pages](https://pages.github.com/) — publicación del sitio

## Responsive

El sitio se adapta a pantallas chicas mediante media queries (breakpoint en 768px): el header y el footer pasan a disposición en columna, la grilla de reseñas pasa de 3 a 1 columna, y los productos se reacomodan automáticamente gracias a Flexbox.

