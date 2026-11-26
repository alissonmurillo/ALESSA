# Prompts

## Prompt 01 · Identidad · Paleta, tipografías, forma y animación

**Tarea:** Configurar la paleta de 7 colores, fuentes locales con @font-face, variables de forma y animaciones globales.
**Datos:** brief, secciones 3 (Paleta de color), 4 (Tipografías), 5 (Forma) y 6 (Animación).
**Pega estos archivos (versión actual, con su ruta):**
- `src/styles/global.css`
- `src/components/ui/Contenedor.astro`
- `src/datos/sitio.ts`
**Devuélveme completos:**
- `src/styles/global.css` (REEMPLAZA)
- `src/components/ui/Contenedor.astro` (REEMPLAZA)
- `src/datos/sitio.ts` (REEMPLAZA)
**Borrar:** nada
**Terminado cuando:**
- Los 7 tokens de color exactos (#FFF7F0, #F4C2C2, #2B2B2B, #7A7D3E, #C9C769, #ED809D, #461312) están configurados en CSS y datos.
- Las fuentes Playfair Display SC e Inter cargan con `@font-face` desde `pack/fuentes/`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 02 · Marco · Datos del sitio, navegación y páginas del mapa

**Tarea:** Configurar los datos de la marca ALESSA, crear las páginas vacías del mapa del sitio con sus títulos de pestaña, activar el menú desplegable y retirar secciones de ejemplo de Inicio.
**Datos:** brief, secciones 1 (Marca), 7 (Logo y menú), 8 (Mapa del sitio) y 10 (Contacto y pie de página).
**Pega estos archivos (versión actual, con su ruta):**
- `src/datos/sitio.ts`
- `src/pages/index.astro`
- `src/components/Encabezado.astro`
**Devuélveme completos:**
- `src/datos/sitio.ts` (REEMPLAZA)
- `src/pages/index.astro` (REEMPLAZA)
- `src/components/Encabezado.astro` (REEMPLAZA)
- `src/pages/mujer.astro` (NUEVO)
- `src/pages/hombre.astro` (NUEVO)
- `src/pages/nuevas-llegadas.astro` (NUEVO)
- `src/pages/ofertas.astro` (NUEVO)
- `src/pages/nosotros.astro` (NUEVO)
- `src/pages/contacto.astro` (NUEVO)
- `src/pages/carrito.astro` (NUEVO)
- `src/pages/producto.astro` (NUEVO)
**Borrar:**
- `src/components/inicio/Portada.astro`
- `src/components/inicio/Comprobacion.astro`
- `src/components/inicio/Pasos.astro`
**Terminado cuando:**
- Todas las rutas del mapa existen y despliegan su título respectivo en la pestaña del navegador.
- El menú es visible como barra en computadora y como botón desplegable en celular y tablet.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 03 · Inicio · Sección Hero

**Tarea:** Crear el componente Hero de la página de inicio con el banner de temporada y botón de compra.
**Datos:** brief, sección 9, Página Inicio, Sección Hero.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/Hero.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: banner con texto "NUEVA TEMPORADA" centrado y botón "Comprar ahora" debajo apilado; computadora: banner horizontal amplio con texto centrado y botón debajo en bloque central.
**Referencia:** 1a (navegación limpia y espacio libre), 2b (botones redondeados).
**Terminado cuando:**
- Se muestra el título `<h1>` "NUEVA TEMPORADA" y el texto "Vístete con tu estilo. Ropa cómoda y moderna para tu día a día.".
- El botón "Comprar ahora" enlaza correctamente hacia `/mujer`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 04 · Inicio · Sección Colecciones destacadas

**Tarea:** Crear la sección Colecciones destacadas con cuadrícula de tarjetas de colecciones.
**Datos:** brief, sección 9, Página Inicio, Sección Colecciones destacadas.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/ColeccionesDestacadas.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: tarjetas apiladas verticalmente una tras otra; computadora: cuadrícula de 3 columnas horizontales de tarjetas de colección con imagen grande y título.
**Referencia:** 1b (fotografías grandes de producto y títulos en negrita para destacar las colecciones).
**Terminado cuando:**
- Se muestra el título "Colecciones destacadas" con sus 3 tarjetas.
- En celular las tarjetas están apiladas y en computadora se muestran en 3 columnas.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 05 · Mujer · Sección Catálogo Mujer

**Tarea:** Construir la sección de catálogo para la página Mujer con filtros y grilla de productos.
**Datos:** brief, sección 9, Página Mujer, Sección Catálogo Mujer.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/mujer.astro`
**Devuélveme completos:**
- `src/components/mujer/CatalogoMujer.astro` (NUEVO)
- `src/pages/mujer.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: botón superior para filtrar/ordenar y cuadrícula de productos en 2 columnas; computadora: barra lateral de filtros a la izquierda y cuadrícula de productos a la derecha en 3 columnas.
**Referencia:** 1a (diseño limpio y espacioso), 1b (fotos grandes de producto y títulos destacados).
**Terminado cuando:**
- Muestra el título `<h1>` "Mujer", los filtros laterales o botón de filtro y las tarjetas de productos con nombre y precio.
- Los productos enlazan hacia la ficha de producto `/producto`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 06 · Hombre · Sección Catálogo Hombre

**Tarea:** Construir la sección de catálogo para la página Hombre con filtros y grilla de productos.
**Datos:** brief, sección 9, Página Hombre, Sección Catálogo Hombre.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/hombre.astro`
**Devuélveme completos:**
- `src/components/hombre/CatalogoHombre.astro` (NUEVO)
- `src/pages/hombre.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: botón superior de filtros y cuadrícula en 2 columnas; computadora: filtros en barra lateral izquierda y cuadrícula de productos a la derecha en 3 columnas.
**Referencia:** 1a, 1b.
**Terminado cuando:**
- Muestra el título `<h1>` "Hombre" y la cuadrícula organizada según la vista de celular (2 columnas) o computadora (3 columnas con barra lateral).
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 07 · Nuevas llegadas · Sección Catálogo Nuevas Llegadas

**Tarea:** Construir la sección de catálogo para la página Nuevas llegadas.
**Datos:** brief, sección 9, Página Nuevas llegadas, Sección Catálogo Nuevas Llegadas.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nuevas-llegadas.astro`
**Devuélveme completos:**
- `src/components/nuevas-llegadas/CatalogoNuevasLlegadas.astro` (NUEVO)
- `src/pages/nuevas-llegadas.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: botón de filtros y cuadrícula en 2 columnas; computadora: barra lateral izquierda con filtros y cuadrícula en 3 columnas.
**Referencia:** 1a, 1b.
**Terminado cuando:**
- Muestra el título `<h1>` "Nuevas llegadas" y las tarjetas de los últimos productos agregados.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 08 · Ofertas · Sección Catálogo Ofertas

**Tarea:** Construir la sección de catálogo para la página Ofertas con productos en descuento.
**Datos:** brief, sección 9, Página Ofertas, Sección Catálogo Ofertas.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/ofertas.astro`
**Devuélveme completos:**
- `src/components/ofertas/CatalogoOfertas.astro` (NUEVO)
- `src/pages/ofertas.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: botón de filtros y cuadrícula en 2 columnas; computadora: barra lateral izquierda con filtros y cuadrícula en 3 columnas.
**Referencia:** 1a, 1b.
**Terminado cuando:**
- Muestra el título `<h1>` "Ofertas" y los productos con precio regular y precio promocional.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 09 · Nosotros · Sección Historia y Misión

**Tarea:** Construir la sección institucional de la página Nosotros con la descripción de marca.
**Datos:** brief, sección 9, Página Nosotros, Sección Historia y Misión.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nosotros.astro`
**Devuélveme completos:**
- `src/components/nosotros/HistoriaMision.astro` (NUEVO)
- `src/pages/nosotros.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título y bloque de texto apilados verticalmente; computadora: encabezado centrado con texto y bloques informativos ordenados horizontalmente.
**Referencia:** 1a (navegación minimalista y fondo limpio con espacio libre).
**Terminado cuando:**
- Se muestra el título `<h1>` "Nosotros" y el texto exacto: "ALESSA nace para mujeres que quieren sentirse auténticas en cada outfit. Diseños pensados para combinar comodidad, personalidad y actitud.".
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 10 · Contacto · Sección Formulario y Contacto

**Tarea:** Construir la sección de contacto con formulario y datos de atención y redes sociales.
**Datos:** brief, sección 9, Página Contacto, Sección Formulario y Contacto.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/FormularioContacto.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título arriba, formulario de contacto en la parte superior, datos de contacto, redes y ubicación debajo en una sola columna; computadora: título arriba, a la izquierda formulario "Envíanos un mensaje" y a la derecha datos de contacto (teléfono, email, redes) y ubicación.
**Referencia:** 1a, 2b (diseño limpio con tipografía sencilla y botones redondeados).
**Terminado cuando:**
- Se visualiza el título `<h1>` "CONTÁCTANOS" y el texto: "¿Tienes dudas? Escríbenos y te respondemos en menos de 24 horas.".
- El formulario contiene campos de Nombre, Email, Mensaje y botón "Enviar".
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 11 · Carrito · Sección Resumen de Carrito

**Tarea:** Construir la sección de carrito con el listado de productos seleccionados y desglose de compra.
**Datos:** brief, sección 9, Página Carrito, Sección Resumen de Carrito.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/carrito.astro`
**Devuélveme completos:**
- `src/components/carrito/ResumenCarrito.astro` (NUEVO)
- `src/pages/carrito.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: lista de productos y resumen de compra apilados verticalmente; computadora: lista de productos a la izquierda y bloque de resumen de compra a la derecha.
**Referencia:** 1a, 2b.
**Terminado cuando:**
- Se muestra el título `<h1>` "Carrito", artículos seleccionados y el resumen de compra con botón para finalizar compra.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 12 · Detalle del producto · Sección Ficha de Producto

**Tarea:** Construir la página de detalle del producto con galería de imágenes, selector de tallas y botón de compra.
**Datos:** brief, sección 9, Página Detalle del producto, Sección Ficha de Producto.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/producto.astro`
**Devuélveme completos:**
- `src/components/producto/FichaProducto.astro` (NUEVO)
- `src/pages/producto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: foto grande del producto arriba con fila de miniaturas debajo; a continuación nombre del producto, precio, descripción, selector de tallas y botón "Agregar al carrito" apilados; computadora: galería de fotos a la izquierda (foto principal y miniaturas) y columna de compra a la derecha (nombre, precio, descripción, selector de tallas y botón "Agregar al carrito").
**Referencia:** 1b (fotografía grande de producto), 2b (botones redondeados de selección de talla y compra).
**Terminado cuando:**
- Se visualiza la galería con imagen principal y miniaturas.
- Se muestran los botones de selección de tallas (S, M, L, XL) y el botón "Agregar al carrito" enlazando a `/carrito`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 13 · Todas · Revisión final

**Tarea:** Revisar integralmente todas las páginas del sitio para corregir errores de accesibilidad, atributos alt y enlaces rotos.
**Datos:** brief completo.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
- `src/pages/mujer.astro`
- `src/pages/hombre.astro`
- `src/pages/nuevas-llegadas.astro`
- `src/pages/ofertas.astro`
- `src/pages/nosotros.astro`
- `src/pages/contacto.astro`
- `src/pages/carrito.astro`
- `src/pages/producto.astro`
**Devuélveme completos:**
- Los archivos de página o componentes que requieran correcciones (REEMPLAZA).
**Borrar:** nada
**Terminado cuando:**
- Todas las imágenes tienen un atributo `alt` descriptivo.
- Todos los botones y enlaces del encabezado, páginas y pie navegan correctamente.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.