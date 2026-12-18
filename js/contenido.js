/* ============================================================
   CONTENIDO  (todos los textos del sitio)
   Se edita acá sin tocar el diseño ni la lógica.
   ============================================================ */
const CONTENIDO = {

  marca: { a: "AR", b: "monia" },

  menu: [
    { texto: "Inicio",       href: "#inicio" },
    { texto: "Venta",         href: "#venta"    },
    { texto: "Alquiler",      href: "#alquiler" },
    { texto: "Servicios",    href: "#serv"   },
    { texto: "Nosotros",     href: "#nos"    },
    { texto: "Contacto",     href: "#con"    }
  ],

  mensajes: {
    general:  "Hola, quiero consultar",
    venta:    "Hola, quiero consultar por la venta de una propiedad",
    compra:   "Hola, quiero consultar por la compra de una propiedad",
    alquiler: "Hola, quiero consultar por un alquiler",
    propiedad: "Hola, quiero consultar por: "
  },

  cabecera: { boton: "Consultar" },

  hero: {
    eyebrow:        "Compra · Venta · Alquiler",
    tituloA:        "Tu próximo departamento en",
    tituloB:        "Buenos Aires",
    texto:          "Compra, venta y alquiler de propiedades con asesoramiento cercano.",
    placeholder:    "Buscar por barrio o calle",
    botonBuscar:    "Buscar",
    botonConsultar: "Consultar ahora",
    botonVer:       "Ver propiedades"
  },

  confianza: [
    { icono: "personas", titulo: "Trato directo",     texto: "Hablás con quien te asesora" },
    { icono: "tilde",    titulo: "Respuestas claras", texto: "Opciones que encajan con vos" },
    { icono: "rayo",     titulo: "Gestiones ágiles",  texto: "Sin vueltas ni trámites innecesarios" }
  ],

  propiedades: {
    /* una sección por tipo de operación */
    secciones: {
      venta:    { eyebrow: "Comprá",  titulo: "Propiedades en venta",    vacio: "Pronto publicaremos propiedades en venta." },
      alquiler: { eyebrow: "Alquilá", titulo: "Propiedades en alquiler", vacio: "Pronto publicaremos propiedades en alquiler." }
    },
    singular:        "propiedad",
    plural:          "propiedades",
    tipoDefecto:     "Propiedad",
    ciudadDefecto:   "Capital Federal",
    precioConsultar: "Precio a consultar",
    botonConsultar:  "Consultar",
    verFotos:        "Ver {n} fotos",
    verFotosVideo:   "Ver {n} fotos y video",
    vacio:           "Pronto publicaremos propiedades.",
    sinResultados:   "No encontramos propiedades para “{q}”. Probá con otro barrio o contanos qué buscás.",
    sinResultadosSeccion: "Sin resultados en esta sección.",
    error:           "No pudimos cargar las propiedades. Intentá nuevamente en unos minutos.",

    /* etiquetas de las características (se muestran solo las que tengan dato) */
    etiquetas: {
      referencia:  "Ref.",
      supCubierta: "Superficie cubierta",
      ambientes:   "Ambientes",
      supSemi:     "Superficie semicubierta",
      supTotal:    "Total construido",
      dormitorios: "Dormitorios",
      banos:       "Baños",
      m2:          "Superficie"
    },
    unidadSuperficie: "m²"
  },

  servicios: {
    eyebrow: "Qué hacemos",
    titulo:  "Servicios",
    mas:     "Consultar →",
    items: [
      { icono: "casa",  titulo: "Venta",    texto: "Publicación y acompañamiento hasta la firma.", mensaje: "venta"    },
      { icono: "lupa",  titulo: "Compra",   texto: "Búsqueda según tu presupuesto y barrio.",      mensaje: "compra"   },
      { icono: "llave", titulo: "Alquiler", texto: "Gestión para propietarios e inquilinos.",      mensaje: "alquiler" }
    ]
  },

  nosotros: {
    eyebrow: "Nosotros",
    titulo:  "Una forma distinta de buscar propiedades.",
    texto:   "Escuchamos lo que necesitás y vamos al punto: opciones que encajan con vos, respuestas claras y gestiones ágiles, sin vueltas ni trámites innecesarios. Un equipo profesional, de trato directo y cordial, que cuida tu tiempo y acompaña cada decisión."
  },

  contacto: {
    titulo: "¿Qué estás buscando?",
    texto:  "Contanos y te respondemos por WhatsApp.",
    boton:  "Escribinos"
  },

  pie: { derechos: "ARmonia" },

  galeria: { cerrar: "Cerrar ✕", foto: "foto" }
};
