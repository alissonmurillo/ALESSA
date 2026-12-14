/*
  Datos generales de ALESSA. Cambia aquí el correo, el teléfono, la dirección
  y las redes: se actualizan en todo el sitio (menú, pie y página de contacto).
*/

export const sitio = {
  nombre: "ALESSA",
  eslogan: "Vístete con tu estilo",
  descripcion:
    "ALESSA: tienda de ropa cómoda y moderna para mujeres jóvenes. Vístete con tu estilo.",

  correo: "alejandraarcos669@gmail.com",
  telefono: "0996330534",
  direccion: "Av. República de El Salvador N34-180 y Suecia, Local 2, Quito",

  redes: [
    {
      nombre: "Instagram",
      href: "https://www.instagram.com/alejandraarcoss?jplx=MWlxNWlhYzJpbW1hNA%3D%3D&utm_source=qr",
    },
    {
      nombre: "TikTok",
      href: "https://www.tiktok.com/@alejandra.arcoss?_r=1&_t=ZS-9CEAcPko995",
    },
    {
      nombre: "Facebook",
      href: "https://www.facebook.com/share/1FFcQu4zrN/?mibextid=wwXIfr",
    },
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
