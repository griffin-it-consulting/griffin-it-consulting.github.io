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

  const formats = gallery("formats");
  const detail = gallery("detail"), inset = gallery("crop");
  const advance = gallery("continue");
  const frame = gallery("frame");
  const marker = gallery("marker"), highlight = gallery("highlight");
  const previewFile = photo => photo.previewFile || photo.file;
  const wide = (key, photo) => "assets/evidence-1920/" + key + "/" + previewFile(photo);
  const highResolution = (key, photo) => "assets/evidence-4k/" + key + "/" + previewFile(photo);
  const number = n => String(n).padStart(2, "0");
  const seriesLabel = project => label("Serie AWS ", "AWS series ") + number(project.series) + " / " + number(Object.keys(data).length);
  const enlarged = () => stage.classList.contains("zoomed");
  const selected = () => data[picker.value].pictures[index];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let generation = 0;
  const animations = [];
  function stopMotion() {
    generation++;
    for (const effect of animations) effect.cancel();
    animations.length = 0;
  }
  reduced.addEventListener("change", stopMotion);
  window.addEventListener("resize", stopMotion);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopMotion();
  });

  // Pan inside the viewport without scaling beyond the 1920 px preview.
  function focusFrames(photo, w, h) {
    const {width, height, region:[x,y,rw,rh]} = photo;
    const glide = "cubic-bezier(.35,0,.18,1)";
    const rest = {width:w+"px", height:h+"px", left:"0px", top:"0px"};
    const clamp = (n, limit) => Math.round(Math.min(limit, Math.max(0, n)));
    const top = clamp((y + rh/2) * height / 100 - h/2, height - h);
    const center = (x + rw/2) * width / 100 - w/2;
    const sweep = Math.max(0, (rw * width / 100 + 16 - w) / 2);
    const at = left => ({
      width:width+"px", height:height+"px", top:-top+"px",
      left:-clamp(left, width - w)+"px"
    });
    return [
      {...rest, easing:glide},
      {...at(center-sweep), offset:.22},
      {...at(center-sweep), offset:.31, easing:"ease-in-out"},
      {...at(center+sweep), offset:.68},
      {...at(center+sweep), offset:.8, easing:glide},
      rest
    ];
  }

  async function present(direction) {
    if (reduced.matches || !frame.animate || document.hidden) return;
    const ticket = generation;
    try { await picture.decode(); } catch { return; }
    if (ticket !== generation || !modal.open || enlarged() || drag) return;
    if (direction) {
      for (const item of detail.hidden ? [zoom] : [zoom, detail]) {
        animations.push(item.animate([
          {transform:"translateX(" + direction * 42 + "%)", opacity:0},
          {transform:"translateX(0)", opacity:1}
        ], {duration:420, easing:"cubic-bezier(.16,.78,.22,1)"}));
      }
    }
    if (marker.hidden) return;
    const photo = selected(), w = zoom.clientWidth, h = zoom.clientHeight;
    const delay = direction ? 480 : 360;
    animations.push(marker.animate([
      {opacity:0}, {opacity:1, backgroundColor:"#f5bf5526", offset:.45},
      {opacity:1, backgroundColor:"transparent"}
    ], {duration:1050, delay, fill:"backwards"}));
    if (!w || !h || (w === photo.width && h === photo.height)) return;
    const duration = Math.min(7800, 4100 + Math.max(0, photo.width * photo.region[2] / 100 - w) * 4);
    animations.push(frame.animate(focusFrames(photo, w, h), {duration, delay}));
    animations.push(gallery("preview").animate([{opacity:0},{opacity:0}], {duration, delay}));
    animations.push(gallery("scale").animate([{opacity:0},{opacity:0}], {duration, delay}));
  }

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
    stopMotion();
    marker.hidden = !marker.hidden;
    highlight.setAttribute("aria-pressed", !marker.hidden);
    if (!marker.hidden) present(0);
  };

  formats.onchange = () => {
    const key = picker.value, photo = selected(), format = formats.value;
    formats.value = "";
    if (!format || (format === "4k" && data[key].local)) return;
    const link = document.createElement("a");
    link.href = {
      original: path(key, photo),
      "1920": wide(key, photo),
      "full-hd": "assets/evidence-full-hd/" + key + "/" + previewFile(photo),
      "4k": highResolution(key, photo)
    }[format];
    link.download = key + "-" + format + "-" + (format === "original" ? photo.file : previewFile(photo));
    link.click();
  };

  // Keep the original as the fallback. Only the active screenshot needs a dense layer.
  const dense = gallery("dense"), preview = gallery("preview");
  let sampleId = 0, sampleKey = "";
  function resetSample() {
    sampleId++;
    sampleKey = "";
    preview.hidden = true;
  }
  function setSource(key, photo) {
    resetSample();
    dense.hidden = true;
    dense.removeAttribute("src");
    inset.style.width = photo.width + "px";
    inset.style.height = photo.height + "px";
    gallery("original").href = path(key, photo);
    picture.onerror = () => {
      picture.onerror = null;
      inset.src = picture.src = path(key, photo);
    };
    inset.src = picture.src = wide(key, photo);
  }

  function updateDensity(photo, ratio) {
    if (ratio <= 1 || data[picker.value].local) {
      dense.hidden = true;
      if (inset.src !== picture.src) inset.src = picture.src;
      return;
    }
    const url = highResolution(picker.value, photo);
    const ready = () => {
      if (!modal.open || selected() !== photo || devicePixelRatio <= 1 ||
          dense.getAttribute("src") !== url || !dense.naturalWidth) return;
      dense.hidden = false;
      if (inset.src !== dense.src) inset.src = dense.src;
    };
    dense.onload = ready;
    if (dense.getAttribute("src") !== url) dense.src = url;
    else if (dense.complete) ready();
  }

  // Sample once at the physical size of the fitted view. Never zoom this reduced bitmap.
  async function sampleFit(photo) {
    const ratio = window.devicePixelRatio || 1;
    updateDensity(photo, ratio);
    const w = Math.round(zoom.clientWidth * ratio), h = Math.round(zoom.clientHeight * ratio);
    const key = [picture.src, w, h].join("|");
    if (sampleKey === key) return;
    resetSample();
    if (!window.createImageBitmap || !w || !h || w >= photo.width || h >= photo.height) return;
    const ticket = sampleId;
    sampleKey = key;
    let bitmap;
    try {
      await picture.decode();
      if (ticket !== sampleId) return;
      bitmap = await createImageBitmap(picture, {
        resizeWidth:w, resizeHeight:h, resizeQuality:"high"
      });
      if (ticket !== sampleId || bitmap.width !== w || bitmap.height !== h) return;
      preview.width = w;
      preview.height = h;
      preview.getContext("2d").drawImage(bitmap, 0, 0);
      preview.hidden = false;
    } catch {
      // Unsupported resampling or interrupted decoding leaves the PNG visible.
      if (ticket === sampleId) resetSample();
    } finally {
      bitmap?.close();
    }
  }
  window.addEventListener("resize", () => { if (modal.open) sampleFit(selected()); });
  function fitImage() {
    if (!modal.open) return;
    const {width, height, focus} = selected();
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const fit = Math.min(1, w / width, h / height);
    if (fit === 1) stage.classList.remove("zoomed");
    const active = enlarged();
    const scale = active ? 1 : fit;
    const available = fit < 1;
    zoom.style.width = Math.floor(width * scale) + "px";
    zoom.style.height = Math.floor(height * scale) + "px";
    magnify.disabled = zoom.disabled = !available;
    const action = active ? label("Ajustar a la pantalla", "Fit to screen")
      : label("Ver a 1920 px", "View at 1920 px") + " · 100%";
    describe(magnify, action);
    zoom.ariaLabel = action;
    magnify.setAttribute("aria-pressed", active);
    sampleFit(selected());
    gallery("scale").textContent = Math.round(scale * 100) + "%";

    // When space permits, show an unscaled portion below the full image.
    const space = h - zoom.offsetHeight;
    detail.hidden = active || fit >= .86 || space < 165;
    if (!detail.hidden) {
      const pane = inset.parentElement;
      pane.style.height = Math.min(175, space - 60) + "px";
      const offset = (center, size, extent) =>
        Math.min(0, Math.max(extent - size, Math.round(extent / 2 - center * size)));
      const region = selected().region;
      // Center short rows. For long logs retain the curated start of the line.
      const center = region && width * region[2] / 100 <= pane.clientWidth * 1.05
        ? (region[0] + region[2] / 2) / 100 : focus[0];
      // Keep the start of wide terminal lines visible in narrow detail panes.
      const left = region && region[0] < 5 && width * region[2] / 100 > pane.clientWidth
        ? 0 : offset(center, width, pane.clientWidth);
      inset.style.left = left + 'px';
      inset.style.top = offset(focus[1], height, pane.clientHeight) + "px";
    }
  }
  new ResizeObserver(fitImage).observe(stage);
  function setZoom(active, point) {
    stopMotion();
    const {width,height,focus} = selected();
    const box = frame.getBoundingClientRect();
    const x = point ? (point.clientX - box.left) / box.width : focus[0];
    const y = point ? (point.clientY - box.top) / box.height : focus[1];
    stage.classList.toggle("zoomed", active);
    fitImage();
    stage.scrollLeft = active ? Math.round(x * width - stage.clientWidth / 2) : 0;
    stage.scrollTop = active ? Math.round(y * height - stage.clientHeight / 2) : 0;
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
    for (const animation of animations) if (animation.playState === "running") animation.pause();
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
    for (const animation of animations) if (animation.playState === "paused") animation.play();
    drag = null;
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
      thumb.src = photo.previewFile ? wide(key, photo) : path(key, photo);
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
    const previous = data[strip.dataset.key];
    direction ??= modal.open && previous
      ? Math.sign(data[key].series - previous.series || position - index) : 0;
    const project = data[key], count = project.pictures.length;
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
    gallery("original").title = "PNG · " + photo.originalSize.join(" × ");
    formats.value = "";
    gallery("4k").disabled = gallery("4k").hidden = !!project.local;
    describe(formats, label("Descargar captura PNG", "Download screenshot as PNG"));
    gallery("caption").textContent = photo[lang()];
    picture.alt = [photo.source[lang()], photo.title[lang()], photo.result.value + " " + photo.result[lang()]].join(" · ");
    setSource(key, photo);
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
    present(direction);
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
    thumb.src = wide(key, project.pictures[0]);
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
    const card = link.closest(".project");
    card.querySelector(".project-status").append(series);
    const shots = document.createElement("div");
    shots.className = "project-shots";
    const key = link.dataset.project;
    project.pictures.slice(0, 4).forEach((photo, i) => {
      const tile = document.createElement("a");
      tile.href = link.hash + (i ? "/" + (i + 1) : "");
      tile.setAttribute("aria-haspopup", "dialog");
      const thumb = new Image();
      thumb.loading = "lazy";
      thumb.decoding = "async";
      thumb.alt = "";
      thumb.src = photo.previewFile ? wide(key, photo) : path(key, photo);
      thumb.style.objectPosition = photo.focus.map(x => x * 100 + "%").join(" ");
      tile.append(thumb);
      const remaining = project.pictures.length - i;
      const more = i === 3 && remaining > 1;
      if (more) {
        const badge = document.createElement("span");
        badge.textContent = "+" + remaining;
        tile.append(badge);
      }
      labels.push(() => describe(tile, project.project + " · " + (more
        ? label("Ver las " + remaining + " capturas restantes", "View " + remaining + " more screenshots")
        : label("Captura ", "Screenshot ") + (i + 1) + " · " + photo.title[lang()])));
      tile.onclick = event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        show(key, i);
      };
      shots.append(tile);
    });
    link.parentElement.append(shots);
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
  translate();
  open.hidden = false;
  open.onclick = () => {
    const track = byId("project-track");
    const left = track.getBoundingClientRect().left;
    const links = [...track.querySelectorAll(".project:not([hidden]) [data-project]")];
    const first = links.find(link => link.closest(".project").getBoundingClientRect().left >= left - 2);
    show((first || links[0]).dataset.project);
  };
  picker.onchange = () => show(picker.value);
  prev.onclick = () => stepBy(-1);
  next.onclick = () => stepBy(1);
  advance.onclick = () => {
    next.focus({preventScroll:true});
    stepBy(1);
  };
  modal.onkeydown = event => {
    if (event.target === picker || event.target === formats || event.altKey || event.ctrlKey || event.metaKey) return;
    if (enlarged() && event.key.startsWith("Arrow")) {
      event.preventDefault();
      const directions = {ArrowLeft:[-90,0], ArrowRight:[90,0], ArrowUp:[0,-90], ArrowDown:[0,90]};
      if (directions[event.key]) stage.scrollBy(...directions[event.key]);
      return;
    }
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") event.preventDefault();
    if (event.key === "ArrowRight") next.click();
    if (event.key === "ArrowLeft") prev.click();
    if (event.key.toLowerCase() === "z") magnify.click();
    if (event.key.toLowerCase() === "f" && !full.hidden) full.click();
  };
  close.onclick = () => modal.close();
  modal.onclose = () => {
    stopMotion();
    resetSample();
    dense.removeAttribute("src");
    preview.width = preview.height = 0;
    drag = null;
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
