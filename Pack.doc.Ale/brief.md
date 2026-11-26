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
- Los 7 tokens de color exactos están definidos en las variables de CSS y en la configuración.
- Las fuentes Playfair Display SC e Inter cargan con `@font-face` desde `pack/fuentes/`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 02 · Marco · Datos del sitio, navegación y páginas del mapa

**Tarea:** Configurar los datos de ALESSA, crear las páginas vacías del mapa del sitio con su título de pestaña, configurar el menú desplegable y limpiar secciones de ejemplo de Inicio.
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
- Todas las rutas del mapa existen y abren con su respectivo título en la pestaña del navegador.
- El menú es visible como barra en computadora y como desplegable en celular/tablet.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 03 · Inicio · Sección Hero

**Tarea:** Crear la sección Hero de la página de inicio con el llamado de nueva temporada y botón de compra.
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
- El botón "Comprar ahora" redirige a `/mujer`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 04 · Inicio · Sección Colecciones destacadas

**Tarea:** Crear la sección de Colecciones destacadas con cuadrícula de tarjetas de colecciones.
**Datos:** brief, sección 9, Página Inicio, Sección Colecciones destacadas.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/ColeccionesDestacadas.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: tarjetas apiladas verticalmente una tras otra; computadora: cuadrícula de 3 columnas horizontales de tarjetas de colección con imagen grande y título.
**Referencia:** 1b (fotografías grandes y títulos en negrita para destacar las colecciones).
**Terminado cuando:**
- Se muestra el título de la sección y las 3 tarjetas de colección.
- Las imágenes y títulos se distribuyen en 3 columnas en escritorio y 1 columna en celular.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 05 · Mujer · Catálogo Mujer

**Tarea:** Construir la sección de catálogo para la categoría Mujer con filtros laterales y grilla de productos.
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
- Muestra el título `<h1>` "Mujer", los filtros de búsqueda y las tarjetas de producto.
- En móvil se organiza en 2 columnas de productos y en escritorio muestra barra lateral más 3 columnas.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 06 · Hombre · Catálogo Hombre

**Tarea:** Construir la sección de catálogo para la categoría Hombre con filtros y grilla de productos.
**Datos:** brief, sección 9, Página Hombre, Sección Catálogo Hombre.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/hombre.astro`
**Devuélveme completos:**
- `src/components/hombre/CatalogoHombre.astro` (NUEVO)
- `src/pages/hombre.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: botón superior de filtros y cuadrícula en 2 columnas; computadora: filtros en barra lateral izquierda y cuadrícula de productos a la derecha en 3 columnas.
**Referencia:** 1a (navegación y fondo limpio), 1b (fotos de producto grandes).
**Terminado cuando:**
- Muestra el título `<h1>` "Hombre" y la cuadrícula de productos con sus precios y nombres.
- Cumple con la disposición responsive especificada en el boceto.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 07 · Nuevas llegadas · Catálogo Nuevas Llegadas

**Tarea:** Construir la sección de catálogo para Nuevas llegadas.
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
- Se visualiza el título `<h1>` "Nuevas llegadas" y las tarjetas de los últimos productos.
- Los productos enlazan al detalle del producto (`/producto`).
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 08 · Ofertas · Catálogo Ofertas

**Tarea:** Construir la sección de catálogo para la sección de Ofertas con productos en descuento.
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
- Se visualiza el título `<h1>` "Ofertas" y los productos con precio regular y precio de oferta.
- La navegación responde fluidamente en celular (2 columnas) y escritorio (3 columnas + filtros).
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 09 · Nosotros · Sección Historia y Misión

**Tarea:** Construir la sección principal de la página Nosotros con el texto fundacional de la marca.
**Datos:** brief, sección 9, Página Nosotros, Sección Historia y Misión.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nosotros.astro`
**Devuélveme completos:**
- `src/components/nosotros/HistoriaMision.astro` (NUEVO)
- `src/pages/nosotros.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título y bloque de texto apilados verticalmente; computadora: encabezado centrado con texto y bloques informativos ordenados horizontalmente.
**Referencia:** 1a (espacio libre y lectura clara).
**Terminado cuando:**
- Se muestra el título `<h1>` "Nosotros" y el texto íntegro: "ALESSA nace para mujeres que quieren sentirse auténticas en cada outfit. Diseños pensados para combinar comodidad, personalidad y actitud.".
- Los bloques de historia, misión y visión están estructurados limpiamente.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 10 · Contacto · Sección Formulario y Contacto

**Tarea:** Construir la sección de contacto con formulario y datos informativos de atención y redes.
**Datos:** brief, sección 9, Página Contacto, Sección Formulario y Contacto.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/FormularioContacto.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título arriba, formulario de contacto en la parte superior, datos de contacto, redes y ubicación debajo en una sola columna; computadora: título arriba, a la izquierda formulario "Envíanos un mensaje" y a la derecha datos de contacto (teléfono, email, redes) y ubicación.
**Referencia:** 1a, 2b (botones y campos con bordes suaves/redondeados).
**Terminado cuando:**
- Aparece el título `<h1>` "CONTÁCTANOS" y el texto exacto: "¿Tienes dudas? Escríbenos y te respondemos en menos de 24 horas.".
- El formulario incluye campos para nombre, correo y mensaje con su respectivo botón de envío.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 11 · Carrito · Sección Resumen de Carrito

**Tarea:** Construir la sección del carrito con lista de productos seleccionados y desglose de compra.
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

## Prompt 12 · Detalle del producto · Ficha de Producto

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
- Se muestran la imagen principal y las miniaturas de producto.
- Están presentes los botones de tallas (S, M, L, XL) y el botón "Agregar al carrito" que enlaza a `/carrito`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

---

## Prompt 13 · Revisión final · Verificación de responsividad, accesibilidad y enlaces

**Tarea:** Revisar integralmente todas las páginas del sitio en busca de errores visuales, textos alternativos faltantes o enlaces rotos.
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
- Los archivos de página o componentes que requieran corrección de errores (REEMPLAZA).
**Borrar:** nada
**Terminado cuando:**
- Todas las imágenes cuentan con atributo `alt` descriptivo.
- Todos los botones y enlaces del menú, carrito y catálogo navegan correctamente.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.