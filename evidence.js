(() => {
  const data = window.griffinEvidence;
  const byId = id => document.getElementById(id);
  const gallery = id => byId("gallery-" + id);
  const modal = byId("gallery");
  if (!data || !modal.showModal) return;
  const picker = gallery("project"), strip = gallery("strip"), stage = gallery("stage");
  const picture = gallery("image"), zoom = gallery("zoom"), magnify = gallery("magnify");
  const prev = gallery("prev"), next = gallery("next"), full = gallery("full");
  const close = gallery("close"), open = byId("show-evidence");
  const lang = () => document.documentElement.lang;
  const label = (es, en) => lang() === "es" ? es : en;
  const path = (key, photo) => "assets/evidence/" + key + "/" + photo.file;
  let index, savedHash = "", drag, dragged, enteredFull = false;

  function describe(button, text) {
    button.title = text;
    button.setAttribute("aria-label", text);
  }

  function setZoom(active, point) {
    const box = stage.getBoundingClientRect();
    const photo = data[picker.value].pictures[index];
    const width = Math.min(box.width, box.height * photo.width / photo.height);
    const height = width * photo.height / photo.width;
    stage.style.setProperty("--zoom-width", Math.max(width * 2, photo.width) + "px");
    stage.classList.toggle("zoomed", active);
    const action = active ? label("Ajustar a la pantalla", "Fit to screen") : label("Ampliar", "Zoom in");
    describe(magnify, action);
    zoom.ariaLabel = action;
    magnify.setAttribute("aria-pressed", active);
    if (active) {
      const x = point ? (point.clientX - box.left - box.width / 2) / width + .5 : .5;
      const y = point ? (point.clientY - box.top - box.height / 2) / height + .5 : .5;
      stage.scrollLeft = x * zoom.offsetWidth - stage.clientWidth / 2;
      stage.scrollTop = y * zoom.offsetHeight - stage.clientHeight / 2;
    } else {
      stage.scrollTop = stage.scrollLeft = 0;
    }
  }
  const enlarged = () => stage.classList.contains("zoomed");
  magnify.onclick = () => setZoom(!enlarged());
  zoom.onclick = event => {
    if (event.detail && dragged) return;
    setZoom(!enlarged(), event.detail ? event : null);
  };

  // Swipe between screenshots, or pan a magnified image with the mouse.
  zoom.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary) return;
    dragged = false;
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY, left:stage.scrollLeft, top:stage.scrollTop};
    zoom.setPointerCapture(event.pointerId);
  };
  zoom.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 7) dragged = true;
    if (enlarged() && event.pointerType === "mouse") {
      stage.scrollLeft = drag.left - dx;
      stage.scrollTop = drag.top - dy;
    }
  };
  zoom.onpointerup = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    drag = null;
    if (!enlarged() && Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.3)) {
      dragged = true;
      (dx < 0 ? next : prev).click();
    }
  };
  zoom.onpointercancel = () => { drag = null; };

  function fullscreenLabel() {
    const active = Boolean(document.fullscreenElement);
    full.setAttribute("aria-pressed", active);
    describe(full, active ? label("Salir de pantalla completa", "Exit full screen") : label("Pantalla completa", "Full screen"));
  }
  full.hidden = !document.fullscreenEnabled;
  full.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await document.documentElement.requestFullscreen();
        enteredFull = true;
      }
    } catch {
      full.hidden = true;
    }
  };
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) enteredFull = false;
    fullscreenLabel();
  });

  function buildStrip(key) {
    strip.replaceChildren();
    strip.ariaLabel = label("Capturas", "Screenshots");
    data[key].pictures.forEach((photo, i) => {
      const button = document.createElement("button");
      const thumb = new Image();
      thumb.src = path(key, photo);
      thumb.alt = "";
      button.append(thumb);
      describe(button, (i + 1) + " · " + photo[lang()]);
      button.onclick = () => show(key, i);
      strip.append(button);
    });
  }

  function show(key, position = 0) {
    const project = data[key], count = project.pictures.length;
    index = (position + count) % count;
    const photo = project.pictures[index];
    picker.value = key;
    picker.ariaLabel = label("Proyecto", "Project");
    describe(close, label("Cerrar", "Close"));
    describe(prev, label("Captura anterior", "Previous screenshot"));
    describe(next, label("Captura siguiente", "Next screenshot"));
    fullscreenLabel();
    gallery("scope").textContent = project.local
      ? label("Simulación local", "Local simulation")
      : key === "intelligent-finops" ? label("Prueba parcial en AWS", "Partial AWS test")
      : label("Prueba en AWS", "AWS test");
    gallery("count").textContent = (index + 1) + " / " + count;
    gallery("caption").textContent = picture.alt = photo[lang()];
    picture.src = gallery("original").href = path(key, photo);
    stage.style.setProperty("--ambient", 'url("' + picture.src + '")');
    gallery("readme").href = byId(key).querySelector(".proof-links a").href;
    gallery("ci").href = project.run;
    if (!modal.open || strip.dataset.key !== key) {
      buildStrip(key);
      strip.dataset.key = key;
    }
    [...strip.children].forEach((button, i) => button.setAttribute("aria-current", i === index));
    if (!modal.open) {
      savedHash = location.hash.startsWith("#evidence-") ? "" : location.hash;
      modal.showModal();
    }
    setZoom(false);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      picture.animate([{opacity:.4, transform:"scale(.99)"}, {opacity:1, transform:"none"}], {duration:215, easing:"ease-out"});
    }
    history.replaceState(null, "", "#evidence-" + key + (index ? "/" + (index + 1) : ""));
  }

  const labels = [];
  for (const section of document.querySelectorAll("#services details")) {
    const key = section.id, project = data[key];
    if (!project) continue;
    picker.add(new Option(project.project, key));
    const preview = document.createElement("button");
    preview.className = "evidence-preview";
    preview.setAttribute("aria-haspopup", "dialog");
    const thumb = new Image();
    thumb.alt = "";
    thumb.loading = "lazy";
    thumb.src = path(key, project.pictures[0]);
    const title = document.createElement("span");
    const text = document.createTextNode("");
    const icon = full.querySelector("svg").cloneNode(true);
    title.append(text, icon);
    labels.push(() => {
      const count = project.pictures.length;
      text.data = label("Ver " + count + " capturas", "View " + count + " screenshots");
      preview.ariaLabel = project.project + " · " + text.data;
    });
    preview.append(thumb, title);
    preview.onclick = () => show(key);
    const name = document.createElement("b");
    name.className = "project-name";
    name.textContent = project.project;
    section.querySelector(".evidence > div").prepend(name);
    section.querySelector(".evidence").prepend(preview);
  }
  const translate = () => labels.forEach(update => update());
  new MutationObserver(translate).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
  translate();
  for (const link of document.querySelectorAll("[data-project]")) {
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(link.dataset.project);
    };
  }
  open.hidden = false;
  open.onclick = () => show(document.querySelector("#services details[open]")?.id || "secure-cloud-foundation");
  picker.onchange = () => show(picker.value);
  prev.onclick = () => show(picker.value, index - 1);
  next.onclick = () => show(picker.value, index + 1);
  modal.onkeydown = event => {
    if (event.target === picker || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") next.click();
    if (event.key === "ArrowLeft") prev.click();
    if (event.key.toLowerCase() === "z") magnify.click();
    if (event.key.toLowerCase() === "f" && !full.hidden) full.click();
  };
  close.onclick = () => modal.close();
  modal.onclose = () => {
    if (enteredFull && document.fullscreenElement) document.exitFullscreen().catch(() => {});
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
