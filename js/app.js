/* ============================================================
   APP  (comportamiento: menú, scroll, búsqueda, carga de datos)
   ============================================================ */
(() => {
  const $ = s => document.querySelector(s);

  Vista.armarEstatico();

  /* ---------- cabecera ---------- */
  const barra = $("#top");
  const alScroll = () => barra.classList.toggle("solid", scrollY > 40);
  alScroll();
  addEventListener("scroll", alScroll, { passive: true });

  const menu = $("#menu"), links = $("#links");
  menu.onclick = () => { const abierto = links.classList.toggle("open"); menu.setAttribute("aria-expanded", abierto); };
  links.addEventListener("click", e => {
    if (e.target.closest("a")) { links.classList.remove("open"); menu.setAttribute("aria-expanded", false); }
  });

  /* ---------- sección activa y aparición ---------- */
  if ("IntersectionObserver" in window) {
    const espia = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) document.querySelectorAll(".top .links a")
        .forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["inicio", "venta", "alquiler", "serv", "nos", "con"].forEach(id => { const s = document.getElementById(id); if (s) espia.observe(s); });

    const aparecer = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); aparecer.unobserve(e.target); }
    }), { threshold: .15 });
    document.querySelectorAll(".rv").forEach(n => aparecer.observe(n));
  } else document.querySelectorAll(".rv").forEach(n => n.classList.add("in"));

  /* ---------- portada: si existe el video, se usa de fondo ---------- */
  const h = CONFIG.hero;
  fetch(h.video, { method: "HEAD" }).then(r => {
    if (!r.ok || !(r.headers.get("content-type") || "").includes("video")) return;
    const v = document.createElement("video");
    v.src = h.video; v.poster = h.imagen;
    v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute("aria-hidden", "true");
    $("#heroMedia").replaceChildren(v);
    $("#inicio").classList.add("hero--video");
    v.play().catch(() => {});
  }).catch(() => {});

  /* ---------- propiedades y búsqueda ---------- */
  let todas = [];
  $("#search").addEventListener("submit", e => {
    e.preventDefault();
    Vista.pintarPropiedades(todas, $("#q").value);
    $("#prop").scrollIntoView({ behavior: "smooth" });
  });
  $("#q").addEventListener("input", e => { if (!e.target.value) Vista.pintarPropiedades(todas, ""); });

  Datos.propiedades()
    .then(lista => { todas = lista; Vista.pintarPropiedades(todas, ""); })
    .catch(err => { console.warn(err); Vista.pintarError(); });
})();
