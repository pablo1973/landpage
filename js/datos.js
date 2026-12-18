/* ============================================================
   DATOS  (capa que habla con la base de datos)
   Devuelve siempre propiedades con la misma forma, sin importar
   de dónde vengan. Para sumar otro origen (por ejemplo la API
   propia) se agrega una función en `fuentes` y se elige en
   CONFIG.datos.fuente.

   Forma de cada propiedad:
   { titulo, tipo, operacion, barrio, ciudad, descripcion, referencia,
     precio, moneda, ambientes, dormitorios, banos, m2,
     supCubierta, supSemi, supTotal, foto, fotos[], video }
   ============================================================ */
const Datos = (() => {

  const esHttps = u => typeof u === "string" && u.startsWith("https://");

  function normalizar(fila, col) {
    const v = campo => fila[col[campo]];
    return {
      titulo:      v("titulo"),
      tipo:        v("tipo"),
      operacion:   v("operacion"),
      barrio:      v("barrio"),
      ciudad:      v("ciudad"),
      descripcion: v("descripcion"),
      referencia:  v("referencia"),
      precio:      v("precio"),
      moneda:      v("moneda"),
      ambientes:   v("ambientes"),
      dormitorios: v("dormitorios"),
      banos:       v("banos"),
      m2:          v("m2"),
      supCubierta: v("supCubierta"),
      supSemi:     v("supSemi"),
      supTotal:    v("supTotal"),
      foto:        esHttps(v("foto")) ? v("foto") : "",
      fotos:       (v("fotos") || []).filter(esHttps),
      video:       esHttps(v("video")) ? v("video") : ""
    };
  }

  const fuentes = {

    async supabase(c) {
      if (!c.clave.startsWith("sb_publishable_")) throw new Error("Clave de Supabase inválida (usar solo sb_publishable_...)");
      const col = c.columnas;
      /* select=* : trae las columnas que existan; las que falten quedan vacías y no se muestran */
      const r = await fetch(`${c.url}/rest/v1/${c.tabla}?select=*&${c.filtro}&order=${c.orden}&limit=${c.limite}`,
                            { headers: { apikey: c.clave } });
      if (!r.ok) throw new Error("Supabase " + r.status);
      return (await r.json()).map(f => normalizar(f, col));
    }

  };

  async function propiedades() {
    const nombre = CONFIG.datos.fuente;
    if (!fuentes[nombre]) throw new Error("Fuente de datos desconocida: " + nombre);
    return fuentes[nombre](CONFIG.datos[nombre]);
  }

  return { propiedades };
})();
