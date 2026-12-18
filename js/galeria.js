/* ============================================================
   GALERÍA  (ventana con todas las fotos y el video)
   ============================================================ */
const Galeria = (() => {

  function crearVideo(url) {
    const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
    if (yt) {
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + yt[1];
      f.title = "Video";
      f.allow = "fullscreen; encrypted-media; picture-in-picture";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      return f;
    }
    const v = document.createElement("video");
    v.src = url;
    v.controls = true;
    v.playsInline = true;
    v.preload = "metadata";
    return v;
  }

  function abrir(titulo, fotos, video) {
    const t = CONTENIDO.galeria;
    const d = document.createElement("dialog");
    d.className = "gal";

    const cerrar = document.createElement("button");
    cerrar.type = "button";
    cerrar.textContent = t.cerrar;
    cerrar.onclick = () => d.close();
    d.append(cerrar);

    if (video) d.append(crearVideo(video));

    const grilla = document.createElement("div");
    grilla.className = "fotos";
    fotos.forEach((u, n) => {
      const i = document.createElement("img");
      i.src = u;
      i.alt = titulo + " - " + t.foto + " " + (n + 1);
      i.loading = "lazy";
      i.onclick = () => { if (i.classList.toggle("big")) i.scrollIntoView({ block: "center" }); };
      grilla.append(i);
    });
    d.append(grilla);

    d.onclose = () => { d.remove(); document.body.style.overflow = ""; };
    document.body.style.overflow = "hidden";
    document.body.append(d);
    d.showModal();
  }

  return { abrir };
})();
