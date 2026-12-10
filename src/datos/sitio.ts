/*
  Datos generales de ALESSA. Cambia aquí el correo, el teléfono, la dirección
  y las redes: se actualizan en todo el sitio (menú, pie y página de contacto).
*/

export const sitio = {
  nombre: "ALESSA",
  eslogan: "Vístete con tu estilo",
  descripcion:
    "ALESSA: tienda de ropa cómoda y moderna para mujeres jóvenes. Vístete con tu estilo.",

  correo: "alessa.ec@hotmail.com",
  telefono: "+593 99 482 7190",
  direccion: "Av. República de El Salvador N34-180 y Suecia, Local 2, Quito",

  redes: [
    { nombre: "Instagram", href: "https://www.instagram.com/alessa.ec/" },
    { nombre: "TikTok", href: "https://www.tiktok.com/@alessa.ec" },
    { nombre: "Facebook", href: "https://www.facebook.com/alessa.ec" },
  ],

  // Enlaces del menú, en orden.
  menu: [
    { texto: "Inicio", href: "/" },
    { texto: "Mujer", href: "/mujer" },
    { texto: "Nuevas llegadas", href: "/nuevas-llegadas" },
    { texto: "Ofertas", href: "/ofertas" },
    { texto: "Nosotros", href: "/nosotros" },
    { texto: "Contacto", href: "/contacto" },
  ],
};

export const redes = sitio.redes;
