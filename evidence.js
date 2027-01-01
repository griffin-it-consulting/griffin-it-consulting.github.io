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
  function screenshotText(photo) {
    const language = lang();
    return [photo.source[language], photo.title[language], photo.result.value + " " + photo.result[language]].join(" · ");
  }
  function setThumbnail(thumb, key, photo) {
    thumb.alt = screenshotText(photo);
    thumb.onerror = () => {
      thumb.onerror = null;
      thumb.src = wide(key, photo);
    };
    thumb.src = "assets/evidence-thumbs/" + key + "/" + previewFile(photo).replace(/\.png$/, ".webp");
  }
  const highResolution = (key, photo) => "assets/evidence-4k/" + key + "/" + previewFile(photo);
  const number = n => String(n).padStart(2, "0");
  const seriesLabel = project => label("Serie AWS ", "AWS series ") + number(project.series) + " / " + number(Object.keys(data).length);
  const enlarged = () => stage.classList.contains("zoomed");
  const selected = () => data[picker.value].pictures[index];
  const phone = matchMedia("(max-width: 790px), (max-height: 510px) and (pointer: coarse)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let generation = 0, outgoing, idleLoad;
  const glide = "cubic-bezier(.33,0,.18,1)";
  function clearSlide() {
    outgoing?.remove();
    outgoing = null;
    stage.classList.remove("changing", "sliding");
  }
  function resetFrame() {
    frame.style.width = frame.style.height = "";
  }
  function dragOffset(px) {
    zoom.style.translate = detail.style.translate = px ? px + "px 0" : "";
  }
  const animations = [];
  const motionButton = gallery("motion");
  function motionState(state) {
    motionButton.dataset.state = state;
    motionButton.hidden = reduced.matches || marker.hidden || enlarged() || !frame.animate || zoom.disabled;
    const actions = {
      pause: label("Pausar zoom", "Pause zoom"),
      play: label("Continuar zoom", "Resume zoom"),
      replay: label("Repetir zoom", "Replay zoom")
    };
    describe(motionButton, actions[state]);
  }
  motionButton.onclick = () => {
    const state = motionButton.dataset.state;
    if (state === "replay") {
      stopMotion();
      present(0);
      return;
    }
    for (const effect of animations) {
      if (state === "pause" && effect.playState === "running") effect.pause();
      if (state === "play" && effect.playState === "paused") effect.play();
    }
    motionState(state === "pause" ? "play" : "pause");
  };
  const share = gallery("share"), notice = gallery("notice");
  let noticeTimer;
  share.onclick = async () => {
    const link = new URL(location.href);
    link.searchParams.set("lang", lang());
    const url = link.href, start = location.href;
    if (phone.matches && navigator.share) {
      try {
        await navigator.share({title:gallery("heading").textContent, url});
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      if (start !== location.href || !modal.open) return;
      notice.textContent = label("Enlace copiado", "Link copied");
      clearTimeout(noticeTimer);
      noticeTimer = setTimeout(() => notice.textContent = "", 2200);
    } catch {
      window.prompt(label("Copia el enlace de esta captura", "Copy this screenshot link"), url);
    }
  };
  function stopMotion() {
    generation++;
    clearTimeout(idleLoad);
    clearSlide();
    resetFrame();
    dragOffset(0);
    for (const effect of animations) effect.cancel();
    animations.length = 0;
    motionState("replay");
  }
  reduced.addEventListener("change", stopMotion);
  window.addEventListener("resize", stopMotion);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopMotion();
  });

  // The source stays at its full resolution. Animate one transform for the
  // image and its annotation so that they remain aligned throughout the pan.
  function focusFrames(photo, w, h) {
    const {width, height, region:[x,y,rw,rh]} = photo;
    const rest = {transform:"translate3d(0px,0px,0) scale(" + w/width + "," + h/height + ")"};
    const clamp = (n, limit) => Math.round(Math.min(limit, Math.max(0, n)));
    const top = clamp((y + rh/2) * height / 100 - h/2, height - h);
    const center = (x + rw/2) * width / 100 - w/2;
    const sweep = Math.max(0, (rw * width / 100 + 24 - w) / 2);
    const at = left => ({
      transform:"translate3d(" + -clamp(left, width-w) + "px," + -top + "px,0) scale(1,1)"
    });
    const start = at(center-sweep), end = at(center+sweep);
    const travel = start.transform === end.transform ? 0 : 2*sweep;
    const hold = travel ? 650 : 2150;
    const pan = travel ? Math.min(5200, 700 + travel * 5) : 0;
    const duration = 1250 + hold + pan + (travel ? hold : 0) + 1100;
    const frames = [
      {...rest, easing:glide},
      {...start, offset:1250/duration}
    ];
    if (travel) frames.push(
      {...start, offset:(1250+hold)/duration, easing:"cubic-bezier(.32,0,.68,1)"},
      {...end, offset:(1250+hold+pan)/duration}
    );
    frames.push({...end, offset:1-1100/duration, easing:glide}, rest);
    return {frames, duration};
  }

  // Hold the current crop while the next PNG decodes, including mid-zoom.
  function captureSlide() {
    if (reduced.matches || !frame.animate || enlarged() || !picture.naturalWidth) return;
    if (outgoing?.isConnected && getComputedStyle(zoom).opacity < .45) return outgoing;
    const bounds = stage.getBoundingClientRect();
    const box = zoom.getBoundingClientRect(), crop = frame.getBoundingClientRect();
    const layer = document.createElement("div"), image = new Image();
    layer.className = "gallery-outgoing";
    layer.setAttribute("aria-hidden", "true");
    const place = (el, rect, parent) => Object.assign(el.style, {
      left:(rect.left-parent.left)+"px", top:(rect.top-parent.top)+"px",
      width:rect.width+"px", height:rect.height+"px"
    });
    place(layer, box, bounds);
    place(image, crop, box);
    image.alt = "";
    image.src = dense.hidden ? picture.src : dense.src;
    layer.append(image);
    return layer;
  }

  function warmNeighbor(direction) {
    if (navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || "")) return;
    const key = picker.value, photo = data[key].pictures[index + (direction || 1)];
    if (!photo) return;
    idleLoad = setTimeout(() => {
      const image = new Image();
      image.fetchPriority = "low";
      image.src = wide(key, photo);
      image.decode().catch(() => {});
    }, 500);
  }

  async function present(direction, layer) {
    if (reduced.matches || !frame.animate || document.hidden) return;
    const ticket = generation;
    if (layer) {
      outgoing = layer;
      stage.append(layer);
      stage.classList.add("changing");
    }
    try { await picture.decode(); } catch {
      if (ticket === generation) clearSlide();
      return;
    }
    if (ticket !== generation) return;
    stage.classList.remove("changing");
    if (!modal.open || enlarged() || drag) return clearSlide();
    if (direction) {
      stage.classList.add("sliding");
      const distance = direction * Math.min(170, stage.clientWidth * .22);
      const shift = x => "translate3d(" + x + "px,0,0)";
      const timing = {duration:440, easing:"cubic-bezier(.22,.68,.24,1)"};
      if (layer) {
        const exit = layer.animate([
          {transform:shift(0), opacity:1}, {transform:shift(-distance), opacity:0}
        ], {...timing, duration:320, fill:"forwards"});
        exit.onfinish = () => { if (ticket === generation) layer.remove(); };
        animations.push(exit);
      }
      const entries = [];
      for (const item of detail.hidden ? [zoom] : [zoom, detail]) {
        entries.push(item.animate([
          {transform:shift(distance), opacity:0},
          {transform:shift(0), opacity:1}
        ], timing));
      }
      animations.push(...entries);
      // Finish the slide before preparing a full-size layer for the zoom.
      try { await entries[0].finished; } catch { return; }
      if (ticket !== generation) return;
      clearSlide();
    }
    warmNeighbor(direction);
    if (marker.hidden) return;
    const photo = selected(), w = zoom.clientWidth, h = zoom.clientHeight;
    const delay = direction ? 120 : 320;
    animations.push(marker.animate([
      {opacity:0}, {opacity:1, backgroundColor:"#f5bf5526", offset:.45},
      {opacity:1, backgroundColor:"transparent"}
    ], {duration:1050, delay, fill:"backwards"}));
    if (!w || !h || (w === photo.width && h === photo.height)) return;
    const {frames, duration} = focusFrames(photo, w, h);
    frame.style.width = photo.width + "px";
    frame.style.height = photo.height + "px";
    const motion = frame.animate(frames, {duration, delay, fill:"both"});
    motionState("pause");
    motion.onfinish = () => {
      if (ticket !== generation) return;
      resetFrame();
      motion.cancel();
      motionState("replay");
    };
    animations.push(motion);
    for (const item of [gallery("preview"), gallery("scale")]) {
      animations.push(item.animate([
        {opacity:1}, {opacity:0, offset:.018}, {opacity:0, offset:.982}, {opacity:1}
      ], {duration, delay}));
    }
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
    motionState("replay");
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
    // A fitted phone image already has enough pixels at 1920 px.
    if (ratio <= 1 || data[picker.value].local || (phone.matches && !enlarged())) {
      dense.hidden = true;
      if (inset.src !== picture.src) inset.src = picture.src;
      return;
    }
    const url = highResolution(picker.value, photo);
    const ready = () => {
      if (!modal.open || selected() !== photo || devicePixelRatio <= 1 || (phone.matches && !enlarged()) ||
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

    motionState(motionButton.dataset.state || "replay");
    // Fit a highlighted line in the detail window, with a minimum readable scale.
    const space = h - zoom.offsetHeight;
    detail.hidden = active || fit >= .86 || space < 165;
    if (!detail.hidden) {
      const pane = inset.parentElement;
      pane.style.height = Math.min(175, space - 60) + "px";
      const offset = (center, size, extent) =>
        Math.min(0, Math.max(extent - size, Math.round(extent / 2 - center * size)));
      const region = selected().region;
      const regionWidth = region ? width * region[2] / 100 : 0;
      const scale = regionWidth ? Math.min(1, Math.max(.55, (pane.clientWidth - 14) / regionWidth)) : 1;
      const dw = Math.round(width * scale), dh = Math.round(height * scale);
      const center = region ? (region[0] + region[2]/2)/100 : focus[0];
      const line = region ? (region[1] + region[3]/2)/100 : focus[1];
      inset.style.width = dw + "px";
      inset.style.height = dh + "px";
      inset.style.left = (regionWidth * scale > pane.clientWidth
        ? Math.min(0, Math.round(8 - region[0] * dw / 100))
        : offset(center, dw, pane.clientWidth)) + "px";
      inset.style.top = offset(line, dh, pane.clientHeight) + "px";
      gallery("detail-label").textContent = label("Detalle del resultado", "Result detail") + " · " + Math.round(100*scale) + "%";
      describe(detail, label("Ampliar el resultado", "Zoom in on result"));
    }
  }
  new ResizeObserver(fitImage).observe(stage);
  // Preserve the point being inspected when rotating the phone.
  let previousSize;
  const rememberSize = new ResizeObserver(() => {
    if (!modal.open) return;
    const w = stage.clientWidth, h = stage.clientHeight;
    if (enlarged() && previousSize?.zoomed) {
      stage.scrollBy((previousSize.w - w)/2, (previousSize.h - h)/2);
    }
    previousSize = {w, h, zoomed:enlarged()};
  });
  rememberSize.observe(stage);
  function setZoom(active, point) {
    const box = frame.getBoundingClientRect();
    stopMotion();
    const {width,height,focus} = selected();
    const x = point ? (point.clientX - box.left) / box.width : focus[0];
    const y = point ? (point.clientY - box.top) / box.height : focus[1];
    previousSize = null;
    stage.classList.toggle("zoomed", active);
    fitImage();
    const region = selected().region;
    const wideLine = phone.matches && !point && region && region[2] * width / 100 > stage.clientWidth;
    const left = wideLine ? region[0] * width / 100 - 12 : x * width - stage.clientWidth / 2;
    stage.scrollLeft = active ? Math.max(0, Math.round(left)) : 0;
    stage.scrollTop = active ? Math.round(y * height - stage.clientHeight / 2) : 0;
  }
  detail.onclick = event => {
    if (event.detail && dragged) return;
    zoom.focus({preventScroll:true});
    setZoom(true);
  };
  gallery("fit").onclick = () => {
    setZoom(false);
    zoom.focus({preventScroll:true});
  };
  modal.addEventListener("cancel", event => {
    if (phone.matches && enlarged()) {
      event.preventDefault();
      gallery("fit").click();
    }
  });
  magnify.onclick = () => setZoom(!enlarged());
  zoom.onclick = event => {
    if (event.detail && dragged) return;
    setZoom(!enlarged(), event.detail ? event : null);
  };

  // Swipe between screenshots, or pan a magnified image with the mouse.
  stage.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary || drag) return;
    for (const animation of animations) if (animation.playState === "running") animation.pause();
    dragged = false;
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY, left:stage.scrollLeft, top:stage.scrollTop};
    if (event.pointerType === "mouse" || !enlarged()) {
      (event.target.closest("button") || stage).setPointerCapture(event.pointerId);
    }
  };
  stage.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (Math.hypot(dx, dy) > 7) dragged = true;
    if (!drag.axis && dragged) drag.axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : "y";
    if (!enlarged() && !reduced.matches && drag.axis === "x") {
      const limit = Math.min(160, stage.clientWidth * .35);
      drag.offset = limit ? limit * Math.tanh(dx / limit) : 0;
      dragOffset(drag.offset);
    }
    if (enlarged() && event.pointerType === "mouse") {
      stage.scrollLeft = drag.left - dx;
      stage.scrollTop = drag.top - dy;
    }
  };
  stage.addEventListener("lostpointercapture", event => {
    if (drag?.id === event.pointerId) endDrag();
  });
  function endDrag(snapBack = true) {
    const offset = drag?.offset;
    if (snapBack && offset) {
      dragOffset(0);
      if (!reduced.matches) {
        for (const item of detail.hidden ? [zoom] : [zoom, detail]) {
          animations.push(item.animate([{translate:offset+"px 0"}, {translate:"0px 0"}],
            {duration:240, easing:"cubic-bezier(.2,.7,.3,1)"}));
        }
      }
    }
    if (motionButton.dataset.state !== "play") {
      for (const animation of animations) if (animation.playState === "paused") animation.play();
    }
    drag = null;
  }
  stage.onpointerup = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    const swipe = !enlarged() && drag.axis !== "y" && Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.3);
    endDrag(!swipe);
    if (swipe) {
      dragged = true;
      (dx < 0 ? next : prev).click();
    }
  };
  stage.onpointercancel = event => {
    if (drag?.id === event.pointerId) endDrag();
  };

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
      setThumbnail(thumb, key, photo);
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

  // Keep the environment chosen in the project carousel across screenshots.
  function openFiltered(key, position) {
    const scope = document.querySelector(".evidence-filters [aria-pressed=true]")?.dataset.scope || "all";
    for (const option of picker.options) {
      option.hidden = option.disabled = scope !== "all" && data[option.value].local !== (scope === "local");
    }
    show(key, position);
  }
  function adjacentSeries(step) {
    const keys = [...picker.options].filter(item => !item.disabled).map(item => item.value);
    return keys[(keys.indexOf(picker.value) + step + keys.length) % keys.length];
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
    const layer = direction && modal.open ? captureSlide() : null;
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
    describe(share, phone.matches && navigator.share
      ? label("Compartir captura", "Share screenshot")
      : label("Copiar enlace de esta captura", "Copy screenshot link"));
    notice.textContent = "";
    describe(formats, label("Descargar captura PNG", "Download screenshot as PNG"));
    gallery("caption").textContent = photo[lang()];
    picture.alt = screenshotText(photo);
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
    activeThumb.scrollIntoView({
      block:"nearest", inline:"nearest", behavior:direction && !reduced.matches ? "smooth" : "instant"
    });
    setZoom(false);
    present(direction, layer);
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
    thumb.loading = "lazy";
    setThumbnail(thumb, key, project.pictures[0]);
    const title = document.createElement("span");
    const text = document.createTextNode("");
    const icon = full.querySelector("svg").cloneNode(true);
    title.append(text, icon);
    const badge = document.createElement("small");
    badge.className = "preview-series";
    labels.push(() => {
      thumb.alt = screenshotText(project.pictures[0]);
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
    const service = document.createElement("a");
    service.className = "related-service";
    service.href = "#" + link.dataset.project;
    labels.push(() => {
      service.textContent = label("Servicio", "Service");
      describe(service, label("Ver servicio y precios", "See service and pricing") + " · " + project.project);
    });
    service.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      byId(link.dataset.project).open = true;
    };
    link.parentElement.append(service);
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
      setThumbnail(thumb, key, photo);
      thumb.style.objectPosition = photo.focus.map(x => x * 100 + "%").join(" ");
      tile.append(thumb);
      const remaining = project.pictures.length - i;
      const more = i === 3 && remaining > 1;
      if (more) {
        const badge = document.createElement("span");
        badge.textContent = "+" + remaining;
        tile.append(badge);
      }
      labels.push(() => {
        thumb.alt = screenshotText(photo);
        describe(tile, project.project + " · " + (more
        ? label("Ver las " + remaining + " capturas restantes", "View " + remaining + " more screenshots")
        : label("Captura ", "Screenshot ") + (i + 1) + " · " + photo.title[lang()]));
      });
      tile.onclick = event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openFiltered(key, i);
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
      openFiltered(link.dataset.project);
    };
  }
  translate();
  open.hidden = false;
  open.onclick = () => {
    const track = byId("project-track");
    const left = track.getBoundingClientRect().left;
    const links = [...track.querySelectorAll(".project:not([hidden]) [data-project]")];
    const first = links.find(link => link.closest(".project").getBoundingClientRect().left >= left - 2);
    openFiltered((first || links[0]).dataset.project);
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
      const [left, top] = directions[event.key];
      stage.scrollBy({left, top, behavior:reduced.matches ? "instant" : "smooth"});
      return;
    }
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") event.preventDefault();
    if (event.key === "ArrowRight") next.click();
    if (event.key === "ArrowLeft") prev.click();
    if (event.key.toLowerCase() === "z") magnify.click();
    if (event.key.toLowerCase() === "f" && !full.hidden) full.click();
  };
  function resetPicker() {
    for (const option of picker.options) option.hidden = option.disabled = false;
  }
  close.onclick = () => {
    resetPicker();
    modal.close();
  };
  modal.onclose = () => {
    if (modal.open) return;
    stopMotion();
    resetSample();
    dense.removeAttribute("src");
    preview.width = preview.height = 0;
    drag = null;
    resetPicker();
    if (enteredFull && document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (!modal.open && location.hash.startsWith("#evidence-"))
      history.replaceState(null, "", location.pathname + location.search + savedHash);
  };
  function route() {
    const match = /^#evidence-([a-z-]+)(?:\/(\d{1,3}))?$/.exec(location.hash);
    if (match && Object.hasOwn(data, match[1])) {
      resetPicker();
      show(match[1], Number(match[2] || 1) - 1);
    }
    else if (modal.open) modal.close();
  }
  window.addEventListener("hashchange", route);
  route();
})();
