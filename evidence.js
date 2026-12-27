(() => {
  const data = window.griffinEvidence;
  const byId = id => document.getElementById(id);
  const modal = byId("gallery");
  if (!data || !modal.showModal) return;
  const picker = byId("gallery-project");
  const open = byId("show-evidence");
  const picture = byId("gallery-image");
  const prev = byId("gallery-prev"), next = byId("gallery-next");
  const close = byId("gallery-close");
  const lang = () => document.documentElement.lang;
  const label = (es, en) => lang() === "es" ? es : en;
  const path = (key, photo) => "assets/evidence/" + key + "/" + photo.file;
  let index, savedHash = "";

  function show(key, position = 0) {
    const project = data[key];
    const count = project.pictures.length;
    index = (position + count) % count;
    const photo = project.pictures[index];
    picker.value = key;
    picker.ariaLabel = label("Proyecto", "Project");
    close.ariaLabel = label("Cerrar", "Close");
    prev.ariaLabel = label("Captura anterior", "Previous screenshot");
    next.ariaLabel = label("Captura siguiente", "Next screenshot");
    byId("gallery-scope").textContent = project.local
      ? label("Simulación local", "Local simulation")
      : label("Prueba en AWS", "AWS test");
    byId("gallery-count").textContent = (index + 1) + " / " + count;
    byId("gallery-caption").textContent = picture.alt = photo[lang()];
    picture.src = byId("gallery-zoom").href = byId("gallery-original").href = path(key, photo);
    byId("gallery-zoom").ariaLabel = label("Ampliar captura", "Full size");
    byId("gallery-readme").href = byId(key).querySelector(".proof-links a").href;
    byId("gallery-ci").href = project.run;
    if (!modal.open) {
      savedHash = location.hash.startsWith("#evidence-") ? "" : location.hash;
      modal.showModal();
    }
    history.replaceState(null, "", "#evidence-" + key + (index ? "/" + (index + 1) : ""));
  }

  for (const section of document.querySelectorAll("#services details")) {
    const key = section.id, project = data[key];
    if (!project) continue;
    const count = project.pictures.length;
    picker.add(new Option(project.project + " (" + count + ")", key));
    const preview = document.createElement("button");
    preview.className = "evidence-preview";
    preview.setAttribute("aria-haspopup", "dialog");
    const thumb = new Image();
    thumb.alt = "";
    thumb.loading = "lazy";
    thumb.src = path(key, project.pictures[0]);
    const title = document.createElement("span");
    function localize() {
      title.textContent = label("Ver " + count + " capturas", "View " + count + " screenshots");
    }
    localize();
    document.addEventListener("click", event => {
      if (event.target.closest("[data-lang]")) localize();
    });
    preview.append(thumb, title);
    preview.onclick = () => show(key);
    section.querySelector(".evidence").prepend(preview);
  }
  open.hidden = false;
  open.onclick = () => show("secure-cloud-foundation");
  picker.onchange = () => show(picker.value);
  prev.onclick = () => show(picker.value, index - 1);
  next.onclick = () => show(picker.value, index + 1);
  modal.onkeydown = event => {
    if (event.target === picker) return;
    if (event.key === "ArrowRight") next.click();
    if (event.key === "ArrowLeft") prev.click();
  };
  close.onclick = () => modal.close();
  modal.onclose = () => {
    if (!modal.open && location.hash.startsWith("#evidence-"))
      history.replaceState(null, "", location.pathname + location.search + savedHash);
  };
  function route() {
    const match = /^#evidence-([a-z-]+)(?:\/(\d{1,3}))?$/.exec(location.hash);
    if (match && Object.hasOwn(data, match[1])) show(match[1], Number(match[2] || 1) - 1);
    else if (modal.open) modal.close();
  }
  window.addEventListener("hashchange", route);
  route();
})();
