/* ============================================================
   DATOS  (capa que habla con la base de datos)
   Devuelve siempre propiedades con la misma forma, sin importar
   de dónde vengan. Para sumar otro origen (por ejemplo la API
   propia) se agrega una función en `fuentes` y se elige en
   CONFIG.datos.fuente.

   Forma de cada propiedad:
   { titulo, barrio, ambientes, m2, precio, moneda,
     foto, fotos[], video }
   ============================================================ */
const Datos = (() => {

  const esHttps = u => typeof u === "string" && u.startsWith("https://");

  function normalizar(fila, col) {
    return {
      titulo:    fila[col.titulo],
      barrio:    fila[col.barrio],
      ambientes: fila[col.ambientes],
      m2:        fila[col.m2],
      precio:    fila[col.precio],
      moneda:    fila[col.moneda],
      foto:      esHttps(fila[col.foto]) ? fila[col.foto] : "",
      fotos:     (fila[col.fotos] || []).filter(esHttps),
      video:     esHttps(fila[col.video]) ? fila[col.video] : ""
    };
  }

  const fuentes = {

    async supabase(c) {
      if (!c.clave.startsWith("sb_publishable_")) throw new Error("Clave de Supabase inválida (usar solo sb_publishable_...)");
      const col = c.columnas;
      const pedir = columnas =>
        fetch(`${c.url}/rest/v1/${c.tabla}?select=${columnas.join(",")}&${c.filtro}&order=${c.orden}&limit=${c.limite}`,
              { headers: { apikey: c.clave } });

      const todas = Object.values(col);
      let r = await pedir(todas);
      if (!r.ok && col.video) r = await pedir(todas.filter(x => x !== col.video));   // tabla sin columna de video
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
