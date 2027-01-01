(() => {
  const data = window.griffinEvidence;
  const byId = (id) => document.getElementById(id),
    modal = byId("gallery"),
    open = byId("show-evidence");
  if (!data || !modal?.showModal) return;
  // Isolate gallery layout and controls from the page navigation and contact form.
  const ui = byId("gallery-host").attachShadow({ mode: "open" });
  ui.append(byId("gallery-template").content);
  const $ = (id) => ui.getElementById(id);
  const lang = () => document.documentElement.lang;
  const label = (es, en) => (lang() === "es" ? es : en);
  const describe = (el, text) => {
    el.title = text;
    el.setAttribute("aria-label", text);
  };
  const number = (n) => String(n).padStart(2, "0");
  const seriesLabel = (project) =>
    label("Serie AWS ", "AWS series ") + number(project.series) + " / " + number(projects.length);
  const previewFile = (photo) => photo.previewFile || photo.file;
  const asset = (folder, key, photo) => "assets/" + folder + "/" + key + "/" + previewFile(photo);
  const thumbnail = (key, photo) => asset("evidence-thumbs", key, photo).replace(/\.png$/, ".webp");
  const screenshotText = (p) =>
    [p.source[lang()], p.title[lang()], p.metric, p.heading[lang()]].filter(Boolean).join(" · ");
  function setThumbnail(img, key, photo) {
    img.alt = screenshotText(photo);
    img.onerror = () => {
      img.onerror = null;
      img.src = asset("evidence-1920", key, photo);
    };
    img.src = thumbnail(key, photo);
  }
  // Keep the diagram separate from numbered screenshots and original link IDs.
  const projects = Object.entries(data)
    .sort((a, b) => a[1].series - b[1].series)
    .map(([key, d]) => {
      const slides = d.pictures.map((p) => ({
        ...p,
        alt: p.title,
        label: p.thumb,
        thumbnail: thumbnail(key, p),
        src: asset("evidence-1920", key, p),
        original: "assets/evidence/" + key + "/" + p.file,
      }));
      const stage = { en: "Architecture", es: "Arquitectura" };
      slides.splice(1, 0, {
        ...d.architecture,
        id: 0,
        metric: "",
        alt: d.architecture.heading,
        label: stage,
        stage,
        source: { en: "Architecture diagram", es: "Diagrama de arquitectura" },
        src: {
          en: "assets/architecture/" + key + "-en.svg",
          es: "assets/architecture/" + key + "-es.svg",
        },
      });
      return {
        key,
        name: d.project,
        slides,
        run: d.run,
        local: d.local,
        partial: key === "intelligent-finops",
      };
    });
  let pi = 0,
    at = 0,
    savedHash = "",
    activeHash = "",
    scope = "all";
  const t = (en, es) => label(es, en),
    current = () => projects[pi],
    slide = () => current().slides[at],
    src = (s) => (s.id ? s.src : s.src[lang()]);
  const allowed = (p) => scope === "all" || p.local === (scope === "local");
  function adjacent(delta) {
    let n = pi;
    do {
      n = (n + delta + projects.length) % projects.length;
    } while (!allowed(projects[n]));
    return n;
  }
  const share = $("share"),
    notice = $("notice"),
    phone = matchMedia("(max-width:790px)");

  const glyphs = {
    box: "M12 2 2.8 7.1v9.8L12 22l9.2-5.1V7.1L12 2Zm0 20V12L2.8 7.1M12 12l9.2-4.9M7.4 4.55l9.2 5.1",
    down: "m6 9 6 6 6-6",
    right: "m9 6 6 6-6 6",
    left: "m15 6-6 6 6 6",
    arrow: "M3 12h18m-7-7 7 7-7 7",
    upRight: "M5 19 19 5M6 5h13v13",
    close: "M6 6l12 12M6 18 18 6",
    more: "M5 12h.1M12 12h.1M19 12h.1",
    check: "m4 12 5 5L20 6",
    terminal: "M3 4h18v16H3zM7 9l3 3-3 3m6 0h4",
    zoom: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6M7 10h6m-3 3V7",
    plus: "M5 12h14m-7 7V5",
    minus: "M5 12h14",
    fit: "M3 9V3h6M15 3h6v6m0 6v6h-6m-6 0H3v-6",
    map: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4m-6 4v-4h12v4",
  };
  const ico = (name) =>
    '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="' +
    (name === "more" ? 3.7 : 1.75) +
    '" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    glyphs[name] +
    '"/></svg>';
  function icon(id, name, label) {
    $(id).innerHTML = ico(name);
    $(id).title = label;
    $(id).setAttribute("aria-label", label);
  }
  function hideMenus() {
    for (const [id, btn] of [
      ["options", "more"],
      ["list", "project"],
    ]) {
      $(id).hidden = true;
      $("downloads").open = false;
      $(btn).setAttribute("aria-expanded", "false");
    }
  }
  function toggle(id, btn) {
    const show = $(id).hidden;
    hideMenus();
    $(id).hidden = !show;
    $(btn).setAttribute("aria-expanded", String(show));
    if (show) $(id).firstElementChild.focus();
  }
  $("more").onclick = () => toggle("options", "more");
  $("project").onclick = () => toggle("list", "project");
  ui.addEventListener("click", (e) => {
    if (!e.target.closest("#more,#project,.pop") || e.target.closest(".pop a")) hideMenus();
  });
  ui.addEventListener("focusin", (e) => {
    if (!e.target.closest("header")) hideMenus();
  });
  function openProject(n, index = 0) {
    pi = n;
    at = index;
    const d = current();
    hideMenus();
    if (!modal.open) {
      savedHash = location.hash.startsWith("#evidence-") ? "#projects" : location.hash;
      modal.showModal();
      $("project").focus({ preventScroll: true });
    }
    modal.setAttribute("aria-label", d.name);

    $("project").innerHTML = ico("box") + "<span>" + d.name + "</span>" + ico("down");
    $("project").title = t("Switch project", "Cambiar de proyecto");
    $("list").replaceChildren();
    projects.forEach((p, i) => {
      if (!allowed(p)) return;
      let b = document.createElement("button");
      b.innerHTML = p.name + (i === pi ? ico("check") : "");
      b.setAttribute("aria-current", String(i === pi));
      b.onclick = () => {
        openProject(i);
        $("project").focus();
      };
      $("list").append(b);
    });
    icon("more", "more", t("Links and language", "Enlaces e idioma"));
    icon("close", "close", t("Close", "Cerrar"));
    icon("back", "left", t("Previous", "Anterior"));
    icon("next", "right", t("Next", "Siguiente"));
    icon("plus", "plus", t("Zoom in", "Acercar"));
    icon("minus", "minus", t("Zoom out", "Alejar"));
    icon("fit", "fit", t("Fit image", "Ver imagen completa"));
    icon("exit", "close", t("Close zoom", "Cerrar ampliación"));
    $("language").innerHTML = t("Español", "English") + "<b>" + t("ES", "EN") + "</b>";
    $("original").innerHTML = "Original" + ico("upRight");
    $("readme").innerHTML = "README" + ico("upRight");
    $("ci").innerHTML = "GitHub Actions" + ico("upRight");
    $("ci").href = d.run;
    $("caption").textContent = t("Project walkthrough", "Recorrido del proyecto");
    $("rail").setAttribute("aria-label", $("caption").textContent);
    $("expand").innerHTML = ico("zoom") + t("Zoom in", "Ampliar");
    $("zoom").setAttribute("aria-label", t("Image viewer", "Visor de imágenes"));
    $("rail").replaceChildren();
    d.slides.forEach((s, i) => {
      let b = document.createElement("button");
      b.className = "thumb";
      let image = new Image();
      image.alt = "";
      image.src = s.id ? s.thumbnail : src(s);
      image.onerror = () => {
        image.onerror = null;
        image.src = src(s);
      };
      b.append(image);
      let title = document.createElement("span");
      title.innerHTML =
        (s.id ? "<b>" + String(i || 1).padStart(2, "0") + "</b>" : ico("map")) + s.label[lang()];
      b.append(title);
      b.onclick = () => go(i);
      $("rail").append(b);
    });
    go(at, false);
    modal.scrollTop = 0;
  }
  function go(i, smooth = true) {
    const d = current();
    if (i < 0 || i >= d.slides.length) {
      const n = adjacent(i < 0 ? -1 : 1);
      openProject(n, i < 0 ? projects[n].slides.length - 1 : 0);
      return;
    }
    stopFocus();
    at = i;
    pendingFocus = true;
    $("motion").hidden = true;
    hideMenus();
    const s = slide(),
      last = i === d.slides.length - 1;
    $("count").innerHTML = s.id ? (i || 1) + " <span>/ " + (d.slides.length - 1) + "</span>" : ico("map");
    $("count").setAttribute("aria-label", s.id ? $("count").textContent : s.label[lang()]);
    $("scope").className = d.local ? "local" : d.partial ? "partial" : "";
    $("scope").textContent = d.local ? "Local" : d.partial ? t("AWS · Partial", "AWS · Parcial") : "AWS";
    $("phase").textContent = s.stage[lang()];
    $("metric").hidden = !s.metric;
    $("metric").textContent = s.metric;
    $("metric").className = s.metric.length > 5 ? "long" : "";
    $("headline").textContent = s.heading[lang()];
    $("copy").textContent = s.text[lang()];
    $("source").innerHTML =
      ico(!s.id ? "map" : /Shell|Terraform/.test(s.source.en) ? "terminal" : "box") + s.source[lang()];
    $("picture").classList.remove("ready");
    $("shot").classList.add("loading");
    $("picture").src = src(s);
    $("picture").alt = s.alt[lang()];
    $("shot").setAttribute("aria-label", t("Enlarge", "Ampliar") + " · " + s.alt[lang()]);
    $("nextStep").innerHTML =
      (last
        ? t("Next project", "Siguiente proyecto")
        : i === 0
          ? t("View architecture", "Ver arquitectura")
          : t("Next", "Siguiente") + " · " + d.slides[i + 1].label[lang()]) + ico("arrow");
    const repo = "https://github.com/griffin-it-consulting/aws-" + d.key + "/blob/main/";
    $("original").href = s.id ? s.original : src(s);
    $("readme").href =
      repo +
      t("README.md#", "README.es.md#") +
      (!s.id
        ? t("architecture", "arquitectura")
        : d.local
          ? t("tested-locally", "probada-en-local")
          : t("tested-in-aws", "probada-en-aws"));
    updateLinks(s, d);
    [...$("rail").children].forEach((b, k) => b.setAttribute("aria-current", String(i === k)));
    const b = $("rail").children[i],
      rail = $("rail");
    const shift =
      b.getBoundingClientRect().left -
      rail.getBoundingClientRect().left -
      (rail.clientWidth - b.clientWidth) / 2;
    rail.scrollBy({
      left: shift,
      behavior: smooth && !reduced.matches ? "smooth" : "instant",
    });
    if ($("picture").complete) frame();
    if (smooth) modal.scrollTo({ top: 0, behavior: "instant" });
  }
  function updateLinks(s, d) {
    const suffix = s.id ? (at ? "/" + s.id : "") : "/architecture";
    activeHash = "#evidence-" + d.key + suffix;
    history.replaceState(null, "", activeHash);
    notice.textContent = "";
    $("downloads").hidden = !s.id;
    $("downloads").querySelector("summary").textContent = t("Download PNG", "Descargar PNG");
    $("uhd").hidden = d.local;
    if (s.id) {
      $("raw").href = s.original;
      $("raw").textContent = "Original" + " · " + s.originalSize.join(" × ");
      $("wide").href = s.src;
      $("hd").href = asset("evidence-full-hd", d.key, s);
      if (!d.local) $("uhd").href = asset("evidence-4k", d.key, s);
    }
    share.textContent =
      phone.matches && navigator.share ? t("Share", "Compartir") : t("Copy link", "Copiar enlace");
    $("fullscreen").hidden = !document.fullscreenEnabled;
    fullLabel();
    describe($("back"), at ? t("Previous", "Anterior") : projects[adjacent(-1)].name);
    describe($("next"), at === d.slides.length - 1 ? projects[adjacent(1)].name : t("Next", "Siguiente"));
  }
  function fullLabel() {
    $("fullscreen").textContent = document.fullscreenElement
      ? t("Exit full screen", "Salir de pantalla completa")
      : t("Full screen", "Pantalla completa");
  }
  document.addEventListener("fullscreenchange", fullLabel);
  // Fullscreen uses the inner viewer because a modal dialog cannot itself enter fullscreen.
  $("fullscreen").onclick = async () => {
    hideMenus();
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await $("viewer").requestFullscreen();
    } catch {
      notice.textContent = t("Full screen unavailable", "Pantalla completa no disponible");
    }
  };
  $("close").onclick = () => modal.close();
  $("back").onclick = () => go(at - 1);
  $("next").onclick = $("nextStep").onclick = () => go(at + 1);
  $("language").onclick = () => {
    document.querySelector('[data-lang="' + t("es", "en") + '"]').click();
    openProject(pi, at);
    $("more").focus();
  };
  $("picture").onerror = () => {
    const p = $("picture");
    if (slide().id && p.getAttribute("src") !== slide().original) {
      p.src = slide().original;
      return;
    }
    $("shot").classList.remove("loading");
    notice.textContent = t("Image unavailable", "Imagen no disponible");
  };

  const bound = (x, min, max) => Math.min(max, Math.max(min, x));
  function place(el, x, y, w, h) {
    Object.assign(el.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
  }
  const capture = $("capture"), motion = $("motion");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const transform = (x, y, scale) => `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  let pendingFocus = false, animation = null, restScale = 1;

  function canFocus() {
    const s = slide();
    return s.id && s.region && s.source.en !== "Local report" && capture.animate && !reduced.matches;
  }
  function motionLabel() {
    motion.hidden = !canFocus() || !$("picture").classList.contains("ready");
    motion.textContent = !animation
      ? t("Replay zoom", "Repetir zoom")
      : animation.playState === "paused"
        ? t("Resume zoom", "Continuar zoom")
        : t("Pause zoom", "Pausar zoom");
  }
  function stopFocus() {
    pendingFocus = false;
    animation?.cancel();
    animation = null;
    $("expand").hidden = false;
    motionLabel();
  }
  motion.onclick = () => {
    hideMenus();
    $("more").focus({ preventScroll: true });
    if (!animation) {
      pendingFocus = true;
      frame();
    } else {
      if (animation.playState === "paused") animation.play();
      else animation.pause();
      motionLabel();
    }
  };
  reduced.addEventListener("change", stopFocus);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopFocus();
  });

  // Move the source image and its highlight together. For a long output line,
  // read from the first column to the last before returning to the resting crop.
  function focusResult(w, h, W, H, x, y, a, b) {
    const scale = Math.max(restScale, Math.min(Math.max(1, restScale * 1.36), (h - 24) / b, 3.5 * w / a));
    const top = bound(h / 2 - (y + b / 2) * scale, Math.min(0, h - H * scale), 0);
    const center = w / 2 - (x + a / 2) * scale;
    const overflow = Math.max(0, (a * scale - w + 32) / 2);
    const start = bound(center + overflow, w - W * scale, 0);
    const end = bound(center - overflow, w - W * scale, 0);
    // The whole image remains tappable when the badge would cover the result.
    const badge = $("expand");
    const intersects = badge.classList.contains("above")
      ? top + y * scale < 64
      : top + (y + b) * scale > h - 64;
    badge.hidden = intersects && start + (x + a) * scale > w - 132;
    const pan = start - end > 1 ? Math.min(4800, 800 + (start - end) * 4) : 0;
    const hold = pan ? 800 : 2100;
    const duration = 1200 + hold + pan + (pan ? 1450 : 0) + 1050;
    const ease = "cubic-bezier(.33,0,.18,1)";
    const rest = capture.style.transform;
    const frames = [
      { transform: rest, easing: ease },
      { transform: transform(start, top, scale), offset: 1200 / duration },
    ];
    if (pan) frames.push(
      { transform: transform(start, top, scale), offset: (1200 + hold) / duration, easing: "ease-in-out" },
      { transform: transform(end, top, scale), offset: (1200 + hold + pan) / duration },
    );
    frames.push(
      { transform: transform(end, top, scale), offset: 1 - 1050 / duration, easing: ease },
      { transform: rest },
    );
    const effect = capture.animate(frames, { duration, delay: 320 });
    animation = effect;
    effect.onfinish = () => {
      if (animation === effect) stopFocus();
    };
  }
  function frame() {
    let p = $("picture"),
      s = slide(),
      box = $("shot"),
      w = box.clientWidth,
      h = box.clientHeight,
      W = p.naturalWidth,
      H = p.naturalHeight;
    if (!modal.open || !W || !w || !h || !p.complete || !ui.querySelector("link").sheet) return;
    p.classList.add("ready");
    $("shot").classList.remove("loading");
    let [x, y, a, b] = (s.region || [0, 0, 100, 100]).map((v, k) => (v * (k % 2 ? H : W)) / 100);
    let scale = Math.min(w / W, h / H);
    if (s.id)
      scale = Math.max(
        scale,
        Math.min(w / (a + W * 0.055), h / (b + H * 0.12), w / (W * (w < 560 ? 0.37 : 0.5)), 1.35),
      );
    let left =
      scale * W < w ? (w - W * scale) / 2 : bound(w * 0.5 - (x + a * 0.5) * scale, w - W * scale, 0);
    let top =
      scale * H < h ? (h - H * scale) / 2 : bound(h * 0.48 - (y + b * 0.5) * scale, h - H * scale, 0);
    // Leave the CloudShell heading visible above the highlighted output.
    if (at === 0 && current().key === "secure-cloud-foundation") top = bound(-H * 0.081 * scale, h - H * scale, 0);
    if (at === 0 && current().key === "devsecops-platform" && top < 0) top = bound(-H * 0.103 * scale, h - H * scale, 0);
    const rest = transform(left, top, scale);
    if (animation && rest !== capture.dataset.rest) stopFocus();
    capture.dataset.rest = rest;
    restScale = scale;
    capture.style.width = W + "px";
    capture.style.height = H + "px";
    capture.style.transform = rest;
    $("mark").hidden = !s.id;
    $("expand").classList.toggle("small", !s.id);
    $("expand").classList.toggle(
      "above",
      !!s.id && top + (y + b) * scale > h - 65 && left + (x + a) * scale > w - 132,
    );
    const pad = Math.min(2, 2 / scale);
    $("mark").style.setProperty("--outline", Math.min(2, 1 / scale) + "px");
    place($("mark"), x - pad, y - pad, a + 2 * pad, b + 2 * pad);
    if (pendingFocus && canFocus() && !zoom.open && !document.hidden) {
      focusResult(w, h, W, H, x, y, a, b);
    }
    pendingFocus = false;
    motionLabel();
  }
  ui.querySelector("link").addEventListener("load", frame);
  $("picture").onload = frame;
  new ResizeObserver(frame).observe($("shot"));
  let start = null,
    swiped = false;
  $("shot").onpointerdown = (e) => {
    swiped = false;
    start = [e.clientX, e.clientY];
  };
  $("shot").onpointercancel = () => (start = null);
  $("shot").onpointerup = (e) => {
    if (!start) return;
    let delta = e.clientX - start[0];
    if (Math.abs(delta) > 44 && Math.abs(delta) > Math.abs(e.clientY - start[1]) * 1.3) {
      swiped = true;
      go(at + (delta < 0 ? 1 : -1));
    }
    start = null;
  };
  let z = 1,
    minimum = 1,
    px = 0,
    py = 0,
    drag;
  const pan = $("pan"),
    large = $("large"),
    zoom = $("zoom");
  function draw() {
    let w = large.naturalWidth * z,
      h = large.naturalHeight * z;
    px = w < pan.clientWidth ? (pan.clientWidth - w) / 2 : bound(px, pan.clientWidth - w, 0);
    py = h < pan.clientHeight ? (pan.clientHeight - h) / 2 : bound(py, pan.clientHeight - h, 0);
    place(large, px, py, w, h);
    $("percent").textContent = Math.round(z * 100) + "%";
    $("minus").disabled = z <= minimum;
    $("plus").disabled = z >= 5;
  }
  function initZoom(fit) {
    if (!large.naturalWidth || !zoom.open) return;
    minimum = Math.min(pan.clientWidth / large.naturalWidth, pan.clientHeight / large.naturalHeight);
    z = fit
      ? minimum
      : Math.max(1, minimum * 1.65, restScale * 1.6);
    let [x, y, w, h] = slide().region || [0, 0, 100, 100];
    if (at === 0 && current().key === "devsecops-platform" && pan.clientWidth < 1150 * z) {
      x = 45;
      w = 15;
    }
    if (at === 0 && current().key === "secure-cloud-foundation" && pan.clientWidth < 650 * z) {
      x = 17;
      w = 17;
    }
    px = pan.clientWidth / 2 - ((x + w / 2) * large.naturalWidth * z) / 100;
    py = pan.clientHeight / 2 - ((y + h / 2) * large.naturalHeight * z) / 100;
    draw();
  }
  function rescale(factor, x = pan.clientWidth / 2, y = pan.clientHeight / 2) {
    let next = bound(z * factor, minimum, 5);
    px = x - ((x - px) * next) / z;
    py = y - ((y - py) * next) / z;
    z = next;
    draw();
  }
  $("shot").onclick = (e) => {
    if (!$("picture").classList.contains("ready")) return;
    if (swiped && e.detail) {
      swiped = false;
      return;
    }
    stopFocus();
    large.alt = $("picture").alt;
    large.onload = () => initZoom(false);
    large.src = $("picture").src;
    zoom.showModal();
    if (large.complete) initZoom(false);
    $("exit").focus();
  };
  zoom.onclose = () => {
    drag = null;
  };
  $("exit").onclick = () => zoom.close();
  $("fit").onclick = () => initZoom(true);
  $("plus").onclick = () => rescale(1.33);
  $("minus").onclick = () => rescale(1 / 1.33);
  pan.onpointerdown = (e) => {
    pan.setPointerCapture(e.pointerId);
    drag = [e.clientX - px, e.clientY - py];
  };
  pan.onpointermove = (e) => {
    if (drag) {
      px = e.clientX - drag[0];
      py = e.clientY - drag[1];
      draw();
    }
  };
  pan.onpointerup = pan.onpointercancel = () => (drag = null);
  pan.onwheel = (e) => {
    e.preventDefault();
    rescale(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX, e.clientY);
  };
  window.addEventListener("resize", () => {
    if (zoom.open) initZoom(true);
  });
  ui.addEventListener("keydown", (e) => {
    if (!modal.open || e.ctrlKey || e.metaKey || e.altKey) return;
    if (zoom.open) {
      const delta = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[
        e.key
      ];
      if (delta) {
        e.preventDefault();
        px += delta[0];
        py += delta[1];
        draw();
      }
      if (e.key === "+" || e.key === "=") rescale(1.33);
      if (e.key === "-") rescale(1 / 1.33);
      return;
    }
    if (!$("options").hidden || !$("list").hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        const button = $("options").hidden ? "project" : "more";
        hideMenus();
        $(button).focus();
      }
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      modal.close();
      return;
    }
    if (e.key === "z") $("shot").click();
    if (e.key === "f" && !$("fullscreen").hidden) $("fullscreen").click();
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(at + (e.key === "ArrowRight" ? 1 : -1));
      if (e.target.closest?.(".thumb")) $("rail").children[at].focus({ preventScroll: true });
    }
  });

  let noticeTimer;
  share.onclick = async () => {
    hideMenus();
    const link = new URL(location.href);
    link.searchParams.set("lang", lang());
    const url = link.href,
      start = location.href;
    if (phone.matches && navigator.share) {
      try {
        await navigator.share({ title: $("headline").textContent, url });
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
      noticeTimer = setTimeout(() => (notice.textContent = ""), 2200);
    } catch {
      window.prompt(label("Copia el enlace de esta captura", "Copy this screenshot link"), url);
    }
  };

  const labels = [];
  for (const section of document.querySelectorAll("#services details")) {
    const key = section.id,
      project = data[key];
    if (!project) continue;

    const preview = document.createElement("button");
    preview.className = "evidence-preview";
    preview.setAttribute("aria-haspopup", "dialog");
    const thumb = new Image();
    thumb.loading = "lazy";
    setThumbnail(thumb, key, project.pictures[0]);
    const title = document.createElement("span");
    const text = document.createTextNode("");
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.innerHTML = '<path d="' + glyphs.fit + '"/>';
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
  const translate = () => labels.forEach((update) => update());
  new MutationObserver(translate).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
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
      describe(
        service,
        label("Ver servicio y precios", "See service and pricing") + " · " + project.project,
      );
    });
    service.onclick = (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      byId(link.dataset.project).open = true;
    };
    link.parentElement.append(service);
    const shots = document.createElement("div");
    shots.className = "project-shots";
    const key = link.dataset.project;
    project.pictures.slice(0, 4).forEach((photo, i) => {
      const tile = document.createElement("a");
      tile.href = link.hash + (i ? "/" + photo.id : "");
      tile.setAttribute("aria-haspopup", "dialog");
      const thumb = new Image();
      thumb.loading = "lazy";
      thumb.decoding = "async";
      setThumbnail(thumb, key, photo);
      thumb.style.objectPosition = photo.focus.map((x) => x * 100 + "%").join(" ");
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
        describe(
          tile,
          project.project +
            " · " +
            (more
              ? label(
                  "Ver las " + remaining + " capturas restantes",
                  "View " + remaining + " more screenshots",
                )
              : label("Captura ", "Screenshot ") + (i + 1) + " · " + photo.title[lang()]),
        );
      });
      tile.onclick = (event) => {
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
      link.ariaLabel =
        link.querySelector("span").textContent + " · " + project.project + " · " + series.textContent;
    });
    link.onclick = (event) => {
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
    const first = links.find((link) => link.closest(".project").getBoundingClientRect().left >= left - 2);
    openFiltered((first || links[0]).dataset.project);
  };

  function show(key, position = 0, filter = "all") {
    scope = filter;
    const n = projects.findIndex((p) => p.key === key);
    openProject(n, position ? position + 1 : 0);
  }
  function openFiltered(key, position = 0) {
    const filter =
      document.querySelector(".evidence-filters [aria-pressed=true]")?.dataset.scope || "all";
    show(key, position, filter);
  }
  modal.onclose = () => {
    if (modal.open) return;
    stopFocus();
    if (zoom.open) zoom.close();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    hideMenus();
    // A new deep link may arrive before the previous dialog's close event.
    if (location.hash === activeHash)
      history.replaceState(null, "", location.pathname + location.search + savedHash);
  };
  function route() {
    const match = /^#evidence-([a-z-]+)(?:\/(architecture|\d{1,3}))?$/.exec(location.hash);
    if (!match || !Object.hasOwn(data, match[1])) {
      if (modal.open) modal.close();
      return;
    }
    const n = projects.findIndex((p) => p.key === match[1]);
    const id = match[2] === "architecture" ? 0 : Number(match[2]);
    const pos = match[2] ? projects[n].slides.findIndex((s) => s.id === id) : 0;
    scope = "all";
    openProject(n, Math.max(0, pos));
  }
  window.addEventListener("hashchange", route);
  route();
})();
