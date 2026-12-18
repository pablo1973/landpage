/* ============================================================
   VISTA  (arma la página con CONTENIDO y con los datos)
   No contiene textos ni datos propios: solo los pone en pantalla.
   ============================================================ */
const Vista = (() => {

  const el = (tag, cls, texto) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto) e.textContent = texto;
    return e;
  };
  const norm = t => (t || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const ruta = r => r.split(".").reduce((o, k) => (o == null ? o : o[k]), CONTENIDO);
  const plantilla = (t, vars) => t.replace(/\{(\w+)\}/g, (_, k) => vars[k]);

  /* ---------- iconos ---------- */
  const TRAZOS = {
    personas: '<path d="M17 20h5v-2a4 4 0 0 0-3-3.87M9 20H4v-2a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v2z"/><circle cx="9" cy="7" r="3.5"/><path d="M16 3.13a3.5 3.5 0 0 1 0 6.74"/>',
    tilde:    '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
    rayo:     '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
    casa:     '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    lupa:     '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    llave:    '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>'
  };
  const icono = (nombre, grosor) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round">${TRAZOS[nombre] || ""}</svg>`;

  /* ---------- contacto ---------- */
  function hrefContacto(mensaje) {
    const c = CONFIG.contacto;
    if (c.whatsapp) return "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(mensaje);
    if (c.email)    return "mailto:" + c.email + "?subject=" + encodeURIComponent("Consulta") + "&body=" + encodeURIComponent(mensaje);
    return "#con";
  }
  function aplicarHref(a, mensaje) {
    a.href = hrefContacto(mensaje);
    if (a.href.startsWith("https://wa.me")) { a.target = "_blank"; a.rel = "noopener"; }
  }

  /* ---------- textos fijos de la página ---------- */
  function enlazarTextos() {
    document.querySelectorAll("*").forEach(n => {
      for (const a of [...n.attributes]) {
        if (a.name === "data-c") n.textContent = ruta(a.value);
        else if (a.name.startsWith("data-c-")) n.setAttribute(a.name.slice(7), ruta(a.value));
      }
    });
    document.querySelectorAll(".logo").forEach(l => {
      const b = el("b", "", CONTENIDO.marca.a);
      l.replaceChildren(b, document.createTextNode(CONTENIDO.marca.b));
    });
    document.querySelectorAll("[data-msg-c]").forEach(a => aplicarHref(a, ruta(a.dataset.msgC)));
  }

  function pintarMenu() {
    const armar = items => items.map(i => { const a = el("a", "", i.texto); a.href = i.href; return a; });
    document.getElementById("links").replaceChildren(...armar(CONTENIDO.menu));
    document.getElementById("linksPie").replaceChildren(...armar(CONTENIDO.menu.filter(i => i.href !== "#inicio")));
  }

  function pintarConfianza() {
    document.getElementById("confianza").replaceChildren(...CONTENIDO.confianza.map(i => {
      const d = el("div", "rv"), p = el("p"), b = el("b", "", i.titulo), s = el("span", "", i.texto);
      d.innerHTML = icono(i.icono, 1.6);
      p.append(b, s);
      d.append(p);
      return d;
    }));
  }

  function pintarServicios() {
    const s = CONTENIDO.servicios;
    document.getElementById("servicios").replaceChildren(...s.items.map(i => {
      const a = el("a", "s rv");
      const ic = el("span", "ico");
      ic.innerHTML = icono(i.icono, 1.7);
      a.append(ic, el("h3", "", i.titulo), el("p", "", i.texto), el("span", "more", s.mas));
      aplicarHref(a, CONTENIDO.mensajes[i.mensaje]);
      return a;
    }));
  }

  function pintarContactoYPie() {
    const c = CONFIG.contacto;
    if (c.whatsapp) document.getElementById("wa").classList.add("on");
    if (c.email) { const m = document.getElementById("mail"); m.textContent = c.email; m.hidden = false; }
    const legal = document.getElementById("legal");
    legal.textContent = "© " + new Date().getFullYear() + " " + CONTENIDO.pie.derechos + (c.legal ? " · " + c.legal : "");
  }

  /* ---------- propiedades ---------- */
  function tarjeta(p) {
    const t = CONTENIDO.propiedades;
    const card = el("article", "card"), pic = el("div", "pic"), info = el("div", "info");

    if (p.foto) { const i = el("img"); i.src = p.foto; i.alt = p.titulo || ""; i.loading = "lazy"; pic.append(i); }

    if (p.fotos.length > 1 || p.video) {
      const ver = el("button", "ver", plantilla(p.video ? t.verFotosVideo : t.verFotos, { n: p.fotos.length }));
      ver.type = "button";
      pic.append(ver);
      pic.style.cursor = "pointer";
      pic.onclick = () => Galeria.abrir(p.titulo, p.fotos, p.video);
    }

    const meta = [p.barrio, p.ambientes && p.ambientes + " " + t.ambientes, p.m2 && p.m2 + " m²"].filter(Boolean).join(" · ");
    const btn = el("a", "btn dark sm", t.botonConsultar);
    aplicarHref(btn, CONTENIDO.mensajes.propiedad + (p.titulo || "") + (p.barrio ? " (" + p.barrio + ")" : ""));

    info.append(
      el("p", "price", p.precio == null ? t.precioConsultar : (p.moneda || "USD") + " " + Number(p.precio).toLocaleString("es-AR")),
      el("h3", "", p.titulo),
      el("p", "meta", meta),
      btn);
    card.append(pic, info);
    return card;
  }

  function pintarPropiedades(todas, filtro) {
    const t = CONTENIDO.propiedades, grid = document.getElementById("grid"), count = document.getElementById("count");
    const f = norm(filtro).trim();
    const lista = f ? todas.filter(p => norm((p.titulo || "") + " " + (p.barrio || "")).includes(f)) : todas;
    grid.classList.toggle("few", lista.length <= 2);
    if (!lista.length) {
      grid.replaceChildren(el("p", "msg", f ? plantilla(t.sinResultados, { q: filtro.trim() }) : t.vacio));
      count.textContent = "";
      return;
    }
    grid.replaceChildren(...lista.map(tarjeta));
    count.textContent = lista.length + " " + (lista.length === 1 ? t.singular : t.plural);
  }

  function pintarError() {
    document.getElementById("grid").replaceChildren(el("p", "msg", CONTENIDO.propiedades.error));
  }

  function armarEstatico() {
    enlazarTextos();
    pintarMenu();
    pintarConfianza();
    pintarServicios();
    pintarContactoYPie();
  }

  return { armarEstatico, pintarPropiedades, pintarError };
})();
