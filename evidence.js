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

  const hd = gallery("render"), download = gallery("download");
  const detail = gallery("detail"), inset = detail.querySelector("img");
  const frame = gallery("frame"), focusBox = gallery("focus");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const number = n => String(n).padStart(2, "0");
  const seriesLabel = project => label("Serie AWS ", "AWS series ") + number(project.series) + " / " + number(Object.keys(data).length);
  const enlarged = () => stage.classList.contains("zoomed");
  const selected = () => data[picker.value].pictures[index];

  // A single pass per selection. Keep the original image and manual zoom independent.
  let selection = 0;
  const effects = [];
  function stopMotion() {
    selection++;
    stage.removeAttribute("aria-busy");
    for (const effect of effects) effect.cancel();
    effects.length = 0;
  }
  reduced.addEventListener("change", stopMotion);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopMotion();
  });

  async function revealPhoto(direction) {
    if (reduced.matches || !frame.animate) return;
    const current = selection;
    // Prevent a flash of the previous shot or a full-size detail before the entrance.
    stage.setAttribute("aria-busy", "true");
    try { await picture.decode(); } catch { return; }
    finally { if (current === selection) stage.removeAttribute("aria-busy"); }
    if (current !== selection || !modal.open || document.hidden || enlarged() || drag) return;
    fitImage();
    const enter = "cubic-bezier(.18,.76,.24,1)";
    const glide = "cubic-bezier(.38,0,.2,1)";
    function animate(element, frames, duration, delay = 0, easing = enter) {
      effects.push(element.animate(frames, {duration, delay, easing, fill:"backwards"}));
    }
    if (detail.hidden) {
      // Keep the frame filled even when the focal point is near an edge.
      const {focus, width, detailWidth} = selected();
      const scale = Math.min(1.55, Math.max(1.16, .55 * width / detailWidth));
      const shift = (center, axis) => 100 * Math.max(1 - scale, Math.min(0, axis - scale * center));
      const target = "translate(" + shift(focus[0], .5) + "%," + shift(focus[1], .47) + "%) scale(" + scale + ")";
      const rest = "translate(0%,0%) scale(1)";
      animate(frame, [
        {transform:rest, easing:glide},
        {transform:target, offset:.32},
        {transform:target, offset:.72, easing:glide},
        {transform:rest}
      ], 4350, 300, "linear");
    } else {
      // Expand the exact crop from its position in the overview into the reading pane.
      const pane = inset.parentElement;
      const source = focusBox.getBoundingClientRect(), end = pane.getBoundingClientRect();
      const dx = source.x + source.width / 2 - end.x - end.width / 2;
      const dy = source.y + source.height / 2 - end.y - end.height / 2;
      const from = "translate(" + dx + "px," + dy + "px) scale(" + source.width / end.width + ")";
      animate(focusBox, [{opacity:0},{opacity:1, offset:.12},{opacity:1, offset:.79},{opacity:0}], 3300, 190, "linear");
      animate(pane, [{transform:from, opacity:0},{opacity:1, offset:.3},{transform:"none", opacity:1}], 780, 470, glide);
      animate(detail.firstElementChild, [{opacity:0},{opacity:1}], 350, 740);
    }
    const offset = direction ? (direction * 22) + "px,0" : "0,10px";
    animate(zoom, [{opacity:.3, transform:"translate(" + offset + ")"},{opacity:1, transform:"none"}], 390);
    for (const [i, id] of ["heading","caption"].entries()) {
      animate(gallery(id), [{opacity:0, transform:"translateY(7px)"},{opacity:1, transform:"none"}], 360, 50 + 65*i);
    }
  }

  // Keep one high-density buffer for the current public PNG. Never change the source.
  function render2x() {
    if (!picture.complete || !picture.naturalWidth) return false;
    if (hd.dataset.src === picture.src) return true;
    hd.width = picture.naturalWidth * 2;
    hd.height = picture.naturalHeight * 2;
    const context = hd.getContext("2d");
    if (!context) return false;
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.drawImage(picture, 0, 0, hd.width, hd.height);
    hd.dataset.src = picture.src;
    return true;
  }
  function releaseBuffer() {
    hd.hidden = true;
    hd.width = hd.height = 0;
    delete hd.dataset.src;
  }
  download.onclick = () => {
    if (!render2x()) return;
    const name = "griffin-aws-" + number(data[picker.value].series) + "-" + picker.value + "-" + number(index + 1) + "-2x.png";
    hd.toBlob(blob => {
      if (!blob) return;
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }, "image/png");
  };

  // Use spare portrait space for a readable detail from the same screenshot.
  function fitImage() {
    if (!modal.open || enlarged()) return;
    // Each focus point is relative to the original. detailWidth is in source pixels.
    const {width, height, focus, detailWidth} = selected();
    const fit = Math.min(stage.clientWidth / width, stage.clientHeight / height);
    // Avoid fractional upscaling when the screenshot already fits at native width.
    const ratio = fit > 1 && fit < 1.07 ? 1 : fit;
    zoom.style.width = Math.floor(width * ratio) + "px";
    zoom.style.height = Math.floor(height * ratio) + "px";
    hd.hidden = !(ratio * devicePixelRatio > 1.1 && render2x());
    const space = stage.clientHeight - height * ratio;
    detail.hidden = space < 156 || ratio >= .7;
    focusBox.hidden = detail.hidden || reduced.matches;
    if (!detail.hidden) {
      const pane = inset.parentElement;
      pane.style.height = Math.floor(Math.min(172, space - 62)) + "px";
      const scale = Math.min(1.4, Math.max(.58, pane.clientWidth / detailWidth));
      const w = Math.round(width * scale), h = Math.round(height * scale);
      const offset = (center,size,frame) => Math.max(frame-size, Math.min(0, Math.round(frame/2-center*size)));
      const left = offset(focus[0],w,pane.clientWidth), top = offset(focus[1],h,pane.clientHeight);
      inset.style.width = w + "px";
      inset.style.left = left + "px";
      inset.style.top = top + "px";
      focusBox.style.left = -100 * left / w + "%";
      focusBox.style.top = -100 * top / h + "%";
      focusBox.style.width = 100 * pane.clientWidth / w + "%";
      focusBox.style.height = 100 * pane.clientHeight / h + "%";
    }
  }
  new ResizeObserver(fitImage).observe(stage);
  picture.onload = () => {
    if (!modal.open) return;
    download.disabled = false;
    if (enlarged()) hd.hidden = !render2x();
    else fitImage();
  };
  function setZoom(active, point) {
    const {width,height,focus} = selected();
    const box = frame.getBoundingClientRect();
    const x = point ? (point.clientX - box.left) / box.width : focus[0];
    const y = point ? (point.clientY - box.top) / box.height : focus[1];
    stopMotion();
    stage.classList.toggle("zoomed", active);
    const action = active ? label("Ajustar a la pantalla", "Fit to screen") : label("Ampliar detalle", "Zoom to detail");
    describe(magnify, action);
    zoom.ariaLabel = action;
    magnify.setAttribute("aria-pressed", active);
    if (active) {
      detail.hidden = focusBox.hidden = true;
      const scale = Math.min(2, Math.max(1.15, 2 * zoom.clientWidth / width));
      zoom.style.width = Math.round(width * scale) + "px";
      zoom.style.height = Math.round(height * scale) + "px";
      hd.hidden = !render2x();
      stage.scrollLeft = x * zoom.offsetWidth - stage.clientWidth / 2;
      stage.scrollTop = y * zoom.offsetHeight - stage.clientHeight / 2;
    } else {
      stage.scrollTop = stage.scrollLeft = 0;
      fitImage();
    }
  }
  detail.onclick = event => {
    if (event.detail && dragged) return;
    zoom.focus({preventScroll:true});
    setZoom(true);
  };
  magnify.onclick = () => setZoom(!enlarged());
  zoom.onclick = event => {
    if (event.detail && dragged) return;
    setZoom(!enlarged(), event.detail ? event : null);
  };

  // Swipe between screenshots, or pan a magnified image with the mouse.
  stage.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary) return;
    for (const effect of effects) if (effect.playState === "running") effect.pause();
    dragged = false;
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY, left:stage.scrollLeft, top:stage.scrollTop};
    (event.target.closest("button") || stage).setPointerCapture(event.pointerId);
  };
  stage.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 7) dragged = true;
    if (enlarged() && event.pointerType === "mouse") {
      stage.scrollLeft = drag.left - dx;
      stage.scrollTop = drag.top - dy;
    }
  };
  function endDrag() {
    drag = null;
    for (const effect of effects) if (effect.playState === "paused") effect.play();
  }
  stage.onpointerup = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    endDrag();
    if (!enlarged() && Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.3)) {
      dragged = true;
      (dx < 0 ? next : prev).click();
    }
  };
  stage.onpointercancel = endDrag;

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
      const tag = document.createElement("span");
      tag.textContent = photo.thumb[lang()];
      button.append(thumb, tag);
      describe(button, (i + 1) + " · " + photo[lang()]);
      button.onclick = () => show(key, i);
      strip.append(button);
    });
  }

  function show(key, position = 0) {
    const project = data[key], count = project.pictures.length;
    const direction = modal.open && strip.dataset.key === key ? Math.sign(position - index) : 0;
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
    gallery("series").textContent = seriesLabel(project);
    gallery("name").textContent = project.project;
    gallery("heading").textContent = photo.title[lang()];
    const positionLabel = label("Captura ", "Screenshot ") + number(index + 1) + " / " + number(count);
    gallery("count").textContent = gallery("position").textContent = positionLabel;
    gallery("original").title = "PNG · " + photo.width + " × " + photo.height;
    describe(download, label("Descargar PNG ampliado", "Download upscaled PNG") +
      " · " + (2 * photo.width) + " × " + (2 * photo.height));
    releaseBuffer();
    download.disabled = true;
    gallery("caption").textContent = picture.alt = photo[lang()];
    picture.src = gallery("original").href = path(key, photo);
    if (picture.complete && picture.naturalWidth) download.disabled = false;
    inset.src = picture.src;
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
    revealPhoto(direction);
    history.replaceState(null, "", "#evidence-" + key + (index ? "/" + (index + 1) : ""));
  }

  const labels = [];
  Object.entries(data).sort((a,b) => a[1].series - b[1].series).forEach(([key,project]) => {
    picker.add(new Option(project.project, key));
  });
  for (const section of document.querySelectorAll("#services details")) {
    const key = section.id, project = data[key];
    if (!project) continue;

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
    const badge = document.createElement("small");
    badge.className = "preview-series";
    labels.push(() => {
      badge.textContent = seriesLabel(project);
      const count = project.pictures.length;
      text.data = label("Ver " + count + " capturas", "View " + count + " screenshots");
      preview.ariaLabel = project.project + " · " + text.data;
    });
    preview.append(thumb, badge, title);
    preview.onclick = () => show(key);
    const name = document.createElement("b");
    name.className = "project-name";
    name.textContent = project.project;
    section.querySelector(".evidence > div").prepend(name);
    section.querySelector(".evidence").prepend(preview);
  }
  const translate = () => labels.forEach(update => update());
  new MutationObserver(translate).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});
  for (const link of document.querySelectorAll("[data-project]")) {
    const project = data[link.dataset.project];
    const series = document.createElement("span");
    series.className = "project-series";
    link.closest(".project").querySelector(".project-status").append(series);
    labels.push(() => {
      series.textContent = seriesLabel(project);
      link.ariaLabel = label("Ver capturas", "Screenshots") + " · " + project.project + " · " + series.textContent;
    });
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(link.dataset.project);
    };
  }
  translate();
  open.hidden = false;
  open.onclick = () => show(document.querySelector("#services details[open]")?.id || "secure-cloud-foundation");
  picker.onchange = () => show(picker.value);
  prev.onclick = () => show(picker.value, index - 1);
  next.onclick = () => show(picker.value, index + 1);
  modal.onkeydown = event => {
    if (event.target === picker || event.altKey || event.ctrlKey || event.metaKey) return;
    if (enlarged() && event.key.startsWith("Arrow")) {
      event.preventDefault();
      const directions = {ArrowLeft:[-90,0], ArrowRight:[90,0], ArrowUp:[0,-90], ArrowDown:[0,90]};
      if (directions[event.key]) stage.scrollBy(...directions[event.key]);
      return;
    }
    if (event.key === "ArrowRight") next.click();
    if (event.key === "ArrowLeft") prev.click();
    if (event.key.toLowerCase() === "z") magnify.click();
    if (event.key.toLowerCase() === "f" && !full.hidden) full.click();
  };
  close.onclick = () => modal.close();
  modal.onclose = () => {
    stopMotion();
    drag = null;
    releaseBuffer();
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
