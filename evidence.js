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
  const detail = gallery("detail"), inset = gallery("crop");
  const advance = gallery("continue");
  const frame = gallery("frame"), focusBox = gallery("focus");
  const marker = gallery("marker"), highlight = gallery("highlight");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const maxZoom = 3;
  const highResolution = (key, photo) => "assets/evidence-4k/" + key + "/" + photo.file;
  const number = n => String(n).padStart(2, "0");
  const seriesLabel = project => label("Serie AWS ", "AWS series ") + number(project.series) + " / " + number(Object.keys(data).length);
  const enlarged = () => stage.classList.contains("zoomed");
  const selected = () => data[picker.value].pictures[index];
  const focusScale = ({width, detailWidth, region}) =>
    Math.min(1.55, .96 * 100 / region[2], Math.max(1.16, .55 * width / detailWidth));

  // The annotation is a separate layer. It never enters the original or the PNG export.
  function showResult(photo) {
    const {result} = photo;
    gallery("source").textContent = photo.source[lang()];
    gallery("value").textContent = result.value;
    gallery("measure").textContent = result[lang()];
    highlight.hidden = !photo.region;
    marker.hidden = !photo.region || highlight.getAttribute("aria-pressed") !== "true";
    if (!photo.region) return;
    const [left,top,width,height] = photo.region;
    marker.style.left = left + "%";
    marker.style.top = top + "%";
    marker.style.width = width + "%";
    marker.style.height = height + "%";
    highlight.title = label("Resaltar resultado en la captura", "Highlight result in screenshot");
  }
  highlight.onclick = () => {
    marker.hidden = !marker.hidden;
    highlight.setAttribute("aria-pressed", !marker.hidden);
    if (!marker.hidden && enlarged()) setZoom(false);
  };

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
      const animation = element.animate(frames, {duration, delay, easing, fill:"backwards"});
      effects.push(animation);
      return animation;
    }
    if (detail.hidden && selected().region) {
      // Keep the frame filled even when the focal point is near an edge.
      const {region:[x,y,w,h]} = selected();
      const scale = focusScale(selected());
      renderForScreen(scale);
      const shift = (center, axis) => 100 * Math.max(1 - scale, Math.min(0, axis - scale * center));
      const target = "translate(" + shift((x+w/2)/100, .5) + "%," + shift((y+h/2)/100, .47) + "%) scale(" + scale + ")";
      const rest = "translate(0%,0%) scale(1)";
      const pan = animate(frame, [
        {transform:rest, easing:glide},
        {transform:target, offset:.32},
        {transform:target, offset:.72, easing:glide},
        {transform:rest}
      ], 4350, 300, "linear");
      pan.onfinish = () => {
        if (current === selection) renderForScreen();
      };
    } else if (!detail.hidden) {
      // Expand the exact crop from its position in the overview into the reading pane.
      const pane = inset.parentElement;
      const source = focusBox.getBoundingClientRect(), end = pane.getBoundingClientRect();
      const dx = source.x + source.width / 2 - end.x - end.width / 2;
      const dy = source.y + source.height / 2 - end.y - end.height / 2;
      const from = "translate(" + dx + "px," + dy + "px) scale(" + source.width / end.width + ")";
      animate(pane, [{transform:from, opacity:0},{opacity:1, offset:.3},{transform:"none", opacity:1}], 780, 470, glide);
      animate(detail.firstElementChild, [{opacity:0},{opacity:1}], 350, 740);
    }
    const offset = direction ? (direction * 22) + "px,0" : "0,10px";
    animate(zoom, [{opacity:.3, transform:"translate(" + offset + ")"},{opacity:1, transform:"none"}], 390);
    if (!marker.hidden) animate(marker, [{opacity:0},{opacity:1}], 380, 260);
    for (const [i, id] of ["heading","value","measure","caption"].entries()) {
      animate(gallery(id), [{opacity:.25, transform:"translateY(5px)"},{opacity:1, transform:"none"}], 320, 40 + 32*i);
    }
  }

  // Always sample the original, including when a higher density is requested later.
  function draw(canvas, width, height, sx, sy, sw, sh) {
    if (!picture.complete || !picture.naturalWidth) return false;
    const key = [picture.src, width, height, sx, sy, sw, sh].join("|");
    if (canvas.dataset.sample === key) return true;
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return false;
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.drawImage(picture, sx, sy, sw, sh, 0, 0, width, height);
    canvas.dataset.sample = key;
    return true;
  }
  function renderForScreen(peak = 1) {
    const key = picker.value;
    if (data[key].local || !modal.open) return;
    const density = peak * zoom.clientWidth * devicePixelRatio / selected().width;
    if (enlarged() || density > 1.15) {
      const src = highResolution(key, selected());
      if (hd.getAttribute("src") !== src) hd.src = src;
    }
  }
  hd.onload = () => {
    hd.hidden = !modal.open || hd.getAttribute("src") !== highResolution(picker.value, selected());
  };
  hd.onerror = () => { hd.hidden = true; };
  function releaseBuffer() {
    hd.hidden = true;
    hd.removeAttribute("src");
    inset.width = inset.height = 0;
    delete inset.dataset.sample;
  }
  download.onclick = () => {
    const key = picker.value, photo = selected();
    const local = data[key].local;
    const link = document.createElement("a");
    link.href = local ? path(key, photo) : highResolution(key, photo);
    link.download = key + "-" + (local ? "" : "4k-") + photo.file;
    link.click();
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
    renderForScreen();
    const space = stage.clientHeight - height * ratio;
    detail.hidden = !selected().region || space < 156 || ratio >= (width / height > 2.2 ? .9 : .7);
    focusBox.hidden = detail.hidden || reduced.matches;
    if (!detail.hidden) {
      const pane = inset.parentElement;
      pane.style.height = Math.floor(Math.min(172, space - 62)) + "px";
      const scale = Math.min(1.4, pane.clientWidth / detailWidth);
      const w = Math.round(width * scale), h = Math.round(height * scale);
      const offset = (center,size,frame) => Math.max(frame-size, Math.min(0, Math.round(frame/2-center*size)));
      const left = offset(focus[0],w,pane.clientWidth), top = offset(focus[1],h,pane.clientHeight);
      // Draw only the visible crop at screen density, without a second full-size bitmap.
      const dpr = Math.min(maxZoom, Math.max(2, devicePixelRatio));
      draw(inset, Math.round(pane.clientWidth * dpr), Math.round(pane.clientHeight * dpr),
        -left * width / w, -top * height / h, pane.clientWidth * width / w, pane.clientHeight * height / h);
      focusBox.style.left = -100 * left / w + "%";
      focusBox.style.top = -100 * top / h + "%";
      focusBox.style.width = 100 * pane.clientWidth / w + "%";
      focusBox.style.height = 100 * pane.clientHeight / h + "%";
    }
  }
  new ResizeObserver(fitImage).observe(stage);
  picture.onload = () => {
    if (!modal.open) return;
    if (enlarged()) renderForScreen();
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
      const scale = Math.min(maxZoom, Math.max(1.5, 2.5 * zoom.clientWidth / width));
      zoom.style.width = Math.round(width * scale) + "px";
      zoom.style.height = Math.round(height * scale) + "px";
      renderForScreen();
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
      thumb.loading = "lazy";
      thumb.src = path(key, photo);
      thumb.alt = "";
      const tag = document.createElement("span");
      tag.textContent = photo.thumb[lang()];
      tag.dataset.title = photo.title[lang()];
      tag.dataset.number = number(i+1);
      button.append(thumb, tag);
      describe(button, number(i + 1) + " · " + photo.title[lang()]);
      button.onclick = () => show(key, i);
      strip.append(button);
    });
  }

  // Use the numbered series order in the picker, independently of the home carousel.
  function adjacentSeries(step) {
    const count = picker.options.length;
    return picker.options[(picker.selectedIndex + step + count) % count].value;
  }
  function updateNavigation(count) {
    const first = index === 0, last = index === count - 1;
    const before = data[adjacentSeries(-1)], after = data[adjacentSeries(1)];
    const title = after.series === 1
      ? label("Volver a la serie 01", "Back to series 01")
      : label("Siguiente serie ", "Next series ") + number(after.series);
    const destination = title + " · " + after.project;
    prev.classList.toggle("changes-series", first);
    next.classList.toggle("changes-series", last);
    describe(prev, first
      ? label("Serie anterior ", "Previous series ") + number(before.series) + " · " + before.project
      : label("Captura anterior", "Previous screenshot"));
    describe(next, last ? destination : label("Captura siguiente", "Next screenshot"));
    advance.hidden = !last;
    gallery("continue-label").textContent = title;
    gallery("continue-name").textContent = after.project;
    describe(advance, destination);
  }
  function stepBy(step) {
    const key = picker.value, position = index + step;
    if (position >= 0 && position < data[key].pictures.length) {
      show(key, position, step);
      return;
    }
    const target = adjacentSeries(step);
    show(target, step > 0 ? 0 : data[target].pictures.length - 1, step);
  }

  function show(key, position = 0, direction) {
    const project = data[key], count = project.pictures.length;
    direction ??= modal.open && strip.dataset.key === key ? Math.sign(position - index) : 0;
    index = Math.min(count - 1, Math.max(0, position));
    const photo = project.pictures[index];
    picker.value = key;
    picker.ariaLabel = label("Proyecto", "Project");
    describe(close, label("Cerrar", "Close"));
    updateNavigation(count);
    fullscreenLabel();
    modal.dataset.scope = project.local ? "local" : key === "intelligent-finops" ? "partial" : "aws";
    showResult(photo);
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
    download.querySelector("span").textContent = project.local ? "PNG" : "PNG 4K";
    describe(download, project.local
      ? label("Descargar PNG original", "Download original PNG")
      : label("Descargar ampliación 4K", "Download 4K enlargement") +
        " · 3840 × " + Math.round(3840 * photo.height / photo.width));
    releaseBuffer();
    gallery("caption").textContent = photo[lang()];
    picture.alt = [photo.source[lang()], photo.title[lang()], photo.result.value + " " + photo.result[lang()]].join(" · ");
    picture.src = gallery("original").href = path(key, photo);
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
    const activeThumb = strip.children[index];
    activeThumb.scrollIntoView({block:"nearest", inline:"nearest", behavior:"instant"});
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
      const count = project.pictures.length;
      link.querySelector("span").textContent = label(count + " capturas", count + " screenshots");
      link.ariaLabel = link.querySelector("span").textContent + " · " + project.project + " · " + series.textContent;
    });
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(link.dataset.project);
    };
  }
  for (const link of document.querySelectorAll(".evidence-list a")) {
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(link.hash.slice("#evidence-".length));
    };
  }
  translate();
  open.hidden = false;
  open.onclick = () => show(document.querySelector("#services details[open]")?.id || "secure-cloud-foundation");
  picker.onchange = () => show(picker.value);
  prev.onclick = () => stepBy(-1);
  next.onclick = () => stepBy(1);
  advance.onclick = () => {
    next.focus({preventScroll:true});
    stepBy(1);
  };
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
