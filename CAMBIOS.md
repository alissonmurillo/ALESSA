# CAMBIOS.md · ALESSA (Proyecto 2 · Sitio web de una marca)

Alisson Murillo · Introducción a la cultura digital

> Borrador: ajusta cualquier punto que no coincida con lo que hiciste tú.

## Identidad (plan de marca)
- `src/styles/global.css`: paleta de 7 colores del plan (#ED809D, #C9C769, #461312, #FFF7F0, #F4C2C2, #7A7D3E, #2B2B2B) como tokens de Tailwind; fuentes locales Playfair Display SC (títulos) e Inter (texto y menús) con `@font-face` desde `public/fonts/`; radio de tarjeta de 16 px y sombra suave.
- Foco visible, enlace "Saltar al contenido" y respeto a `prefers-reduced-motion`.

## Datos y navegación
- `src/datos/sitio.ts`: nombre, eslogan, descripción, correo, teléfono, dirección, redes y menú.
- `src/datos/productos.ts`: productos de ejemplo con foto, precio y texto alternativo.
- `src/components/Encabezado.astro`: logo, menú (barra en computadora, desplegable en celular y tablet) e ícono de carrito.
- `src/components/PiePagina.astro`: nombre, eslogan, redes y correo en todas las páginas.
- `src/layouts/Layout.astro`: `<head>`, título por página, encabezado, pie y animaciones.

## Páginas del mapa del sitio
- Inicio (`/`): Portada "NUEVA TEMPORADA", Colecciones destacadas y Más vendidos.
- Mujer, Hombre, Nuevas llegadas y Ofertas: catálogo reutilizable con filtros (categoría, talla, precio, color) y cuadrícula de productos.
- Nosotros: historia de la marca, misión y visión.
- Contacto: formulario (nombre, correo, asunto, mensaje), datos de contacto, redes y ubicación.
- Carrito: productos seleccionados y resumen de compra.
- Detalle del producto: galería, tallas, cantidad y botón "Agregar al carrito".

## Animación
- `src/scripts/animaciones.ts`: aparición al entrar en pantalla y en cascada con Motion, una sola vez; se desactiva si la persona pide menos movimiento.

## Accesibilidad y responsive
- Un solo `<h1>` por página, imágenes con `alt`, formularios con `label`, contraste revisado.
- Probado a 360, 768 y 1280 px sin scroll horizontal.

## Correcciones de la revisión final
- Portada: el `<h1>` es "NUEVA TEMPORADA" y el botón "Comprar ahora" lleva a `/mujer`.
- Se agregó `public/favicon.svg`.
- Se agregó el color #C9C769 a la paleta como `acento` (etiqueta "Oferta").
- Se reemplazaron los datos de ejemplo (correo, teléfono, dirección, redes y precios).
