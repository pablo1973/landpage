/* ============================================================
   CONFIGURACIÓN  (datos de contacto y ORIGEN DE LOS DATOS)
   Es el único archivo que hay que tocar para conectar el sitio
   a otra base de datos o completar los datos de contacto.
   ============================================================ */
const CONFIG = {

  /* Contacto: si WhatsApp y mail están vacíos, los botones bajan a la sección Contacto */
  contacto: {
    whatsapp: "",   // con código de país, sin + ni espacios. Ej: "5491155550000"
    email:    "",   // Ej: "contacto@armonia.com"
    legal:    ""    // Ej: "Matrícula / CUIT / razón social"
  },

  /* Origen de las propiedades, sus características, fotos y videos */
  datos: {
    fuente: "supabase",

    supabase: {
      url:    "https://yuenciixvmkjarthwrof.supabase.co",
      clave:  "sb_publishable_g50FwJizp6Q9AnBXkpUmKg_5VQteNb6",   // solo sb_publishable_..., nunca sb_secret_
      tabla:  "propiedades",
      filtro: "publicada=eq.true",
      orden:  "creada.desc",
      limite: 12,

      /* campo del sitio  →  nombre de la columna en la base.
         Las columnas que no existan en tu tabla simplemente no se muestran. */
      columnas: {
        titulo:       "titulo",
        tipo:         "tipo",             // Departamento, Casa, PH...
        operacion:    "operacion",        // Venta, Alquiler, Temporario
        barrio:       "barrio",
        ciudad:       "ciudad",
        descripcion:  "descripcion",
        referencia:   "referencia",
        precio:       "precio",
        moneda:       "moneda",           // USD o ARS
        ambientes:    "ambientes",
        dormitorios:  "dormitorios",
        banos:        "banos",
        m2:           "m2",
        supCubierta:  "sup_cubierta",
        supSemi:      "sup_semicubierta",
        supTotal:     "sup_total",
        foto:         "foto_url",
        fotos:        "fotos",
        video:        "video_url"
      }
    }
  },

  /* Portada: si existe este video se usa de fondo a pantalla completa */
  hero: {
    video:  "hero.mp4",
    imagen: "portada.jpg"
  }
};
