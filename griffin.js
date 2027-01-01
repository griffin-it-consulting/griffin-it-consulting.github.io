(() => {
  const find = s => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const dialog = find("dialog");
  const form = find("form");
  const fields = form.elements;
  const languageButtons = document.querySelectorAll("[data-lang]");
  // The comparison and contact form use the same prices and terms as the plan cards.
  const services = document.querySelectorAll("#services details");
  const columns = find(".rate-labels");
  services.forEach((service, index) => {
    const prices = service.querySelector("summary .price");
    prices.replaceChildren();
    service.querySelectorAll(".plans > div").forEach(plan => {
      const name = plan.querySelector("h3 span");
      const price = document.createElement("span");
      price.append(name.cloneNode(true), plan.querySelector("h3 b").cloneNode(true));
      prices.append(price);
      if (index === 0) {
        const column = document.createElement("div");
        column.append(name.cloneNode(true), plan.querySelector("small").cloneNode(true));
        columns.append(column);
      }
    });
  });
  find("#services").classList.add("compare");
  const labels = [...document.querySelectorAll("[data-es]")].map(el => [el, el.textContent]);
  const evidenceLinks = [...document.querySelectorAll("[data-es-url]")].map(el => [el, el.href]);
  const requested = params.get("lang");
  const initial = requested === "es" ? "es" : "en";

  function translate(lang) {
    const es = lang === "es";
    document.documentElement.lang = lang;
    find("#primary-nav").ariaLabel = es ? "Principal" : "Main";
    find("#menu").ariaLabel = es ? "Menú" : "Menu";
    find('meta[name="description"]').content = es
      ? "Consultoría AWS de Emanuel G. Michea. Revisa siete proyectos y sus pruebas, compara servicios desde USD 49 y consulta un informe de ejemplo."
      : "AWS consulting by Emanuel G. Michea. Explore seven projects and their tests, compare services from USD 49 and view a sample report.";
    document.title = "Emanuel G. Michea | " + (es ? "Consultoría AWS" : "AWS Consulting") + " · Griffin IT Consulting";
    for (const [el,en] of labels) el.textContent = es ? el.dataset.es : en;
    for (const term of columns.querySelectorAll("small")) {
      const [days, revisions] = term.textContent.split(" · ");
      const separator = document.createElement("span");
      separator.textContent = " · ";
      term.replaceChildren(days, separator, revisions);
    }
    for (const el of document.querySelectorAll(".project p [data-es]")) formatUSD(el);
    for (const [el,en] of evidenceLinks) el.href = es ? el.dataset.esUrl : en;
    for (const link of document.querySelectorAll("a[data-inquiry]")) {
      const url = new URL(link.href);
      const review = link.closest("details");
      if (review) url.searchParams.set("service", review.id);
      if (link.dataset.plan) url.searchParams.set("plan", link.dataset.plan);
      if (es) url.searchParams.set("lang", "es");
      else url.searchParams.delete("lang");
      link.href = url.href;
    }
    for (const btn of languageButtons) btn.setAttribute("aria-pressed",btn.dataset.lang === lang);
    find("#sample-review").href = "assets/reports/review-" + lang + ".html";
    find("#close").ariaLabel = es ? "Cerrar" : "Close";
    find(".outline").ariaLabel = es ? "Contacto" : "Contact";
  }
  translate(initial);
  for (const btn of languageButtons) btn.onclick = () => {
    translate(btn.dataset.lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", btn.dataset.lang);
    history.replaceState(null, "", url);
  };

  function appointment() {
    find("#schedule").hidden = !fields.meeting.checked;
    fields.availability.disabled = !fields.meeting.checked;
    fields.availability.required = fields.meeting.checked;
  }
  fields.meeting.onchange = appointment;
  const estimate = document.createElement("output");
  estimate.className = "plan-estimate";
  fields.plan.closest(".pair").after(estimate);
  function updateEstimate() {
    const service = document.getElementById(fields.service.value);
    const plan = service?.querySelector('[data-plan="' + fields.plan.value + '"]')?.parentElement;
    const price = plan?.querySelector("h3 b");
    const timing = plan?.querySelector("small");
    const materials = service?.querySelector(".materials span");
    estimate.hidden = !price;
    estimate.replaceChildren();
    if (price) {
      estimate.append(price.textContent + " · " + timing.textContent);
      const note = document.createElement("small");
      const heading = document.createElement("strong");
      heading.textContent = service.querySelector(".materials strong").textContent;
      note.append(heading, materials.textContent);
      estimate.append(note);
    }
  }
  fields.plan.addEventListener("change", updateEstimate);
  fields.service.addEventListener("change", updateEstimate);
  const smallScreen = matchMedia("(max-width: 740px)");
  const scopeToggle = find("#scope-toggle");
  function syncScope() {
    scopeToggle.hidden = !smallScreen.matches;
    const folded = smallScreen.matches && scopeToggle.getAttribute("aria-expanded") === "false";
    find("#scope-exclusions").hidden = find("#scope-session").hidden = folded;
  }
  scopeToggle.onclick = () => {
    scopeToggle.setAttribute("aria-expanded", scopeToggle.getAttribute("aria-expanded") !== "true");
    syncScope();
  };
  smallScreen.addEventListener("change", syncScope);
  syncScope();

  function contact(service, plan, meeting) {
    fields.service.value = service || "General";
    if (!fields.service.value) fields.service.value = "General";
    fields.plan.value = plan || "Undecided";
    fields.meeting.checked = meeting;
    appointment();
    updateEstimate();
    dialog.showModal();
    dialog.scrollTop = 0;
    if (smallScreen.matches) find("#contact-title").focus({preventScroll:true});
  }
  for (const link of document.querySelectorAll("[data-inquiry]")) {
    link.onclick = event => {
      if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const service = link.dataset.plan === "Follow-up" ? find("#services details[open]") : link.closest("details");
      contact(service?.id, link.dataset.plan, link.hasAttribute("data-meeting"));
    };
  }
  find("#close").onclick = () => dialog.close();
  dialog.onclick = event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function setupProjects() {
    const carousel = find(".project-carousel");
    const track = find("#project-track");
    const projects = [...track.children];
    let cards = projects;
    const controls = carousel.querySelector(".project-controls");
    const filters = find(".evidence-filters");
    const metadata = card => window.griffinEvidence[card.querySelector("[data-project]").dataset.project];
    const meter = find(".project-meter");
    const status = find("#project-position");
    const autoplay = find("#project-play");
    const compact = matchMedia("(max-width: 670px), (max-height: 510px) and (pointer: coarse)");
    let first = 0, visible = 1, direction = 1, timer, pending;
    let playing = !reduced.matches, inView = false, hovered = false;

    function labelControls() {
      const es = document.documentElement.lang === "es";
      const end = visible > 1 ? "–" + (first + visible) : "";
      status.setAttribute("aria-live", playing && !compact.matches ? "off" : "polite");
      autoplay.dataset.playing = playing;
      autoplay.title = autoplay.ariaLabel = playing
        ? (es ? "Pausar carrusel" : "Pause carousel")
        : (es ? "Reanudar carrusel" : "Resume carousel");
      const prefix = visible === 1 ? (es ? "Proyecto " : "Project ") : (es ? "Proyectos " : "Projects ");
      const position = prefix + (first + 1) + end + (es ? " de " : " of ") + cards.length;
      status.textContent = position;
    }

    function move(index) {
      const last = cards.length - visible;
      const target = index < 0 ? last : index > last ? 0 : index;
      const left = cards[target].offsetLeft - cards[0].offsetLeft;
      pending = Math.abs(left - track.scrollLeft) > 1 ? target : undefined;
      track.scrollTo({left,
        behavior: reduced.matches ? "instant" : "smooth"});
    }

    function sync() {
      const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
      if (!step) return;
      const count = Math.min(cards.length, Math.max(1, Math.round(track.clientWidth / step)));
      controls.hidden = count === cards.length;
      const start = Math.max(0, Math.min(cards.length - count, Math.round(track.scrollLeft / step)));
      if (visible === count && first === start && status.textContent) return;
      visible = count;
      first = start;
      meter.style.setProperty("--count", cards.length);
      meter.style.setProperty("--visible", visible);
      meter.style.setProperty("--first", first);
      labelControls();
    }

    function schedule() {
      clearTimeout(timer);
      if (compact.matches || !playing || hovered || !inView || document.hidden || find("dialog[open]")) return;
      timer = setTimeout(() => {
        if (first === cards.length - visible) direction = -1;
        if (first === 0) direction = 1;
        move(first + direction);
        schedule();
      }, 6500);
    }
    function stopAutoplay() {
      if (!playing) return;
      playing = false;
      labelControls();
      schedule();
    }
    function stepBy(delta) {
      stopAutoplay();
      move((pending ?? first) + delta);
    }
    find("#project-prev").onclick = () => stepBy(-1);
    find("#project-next").onclick = () => stepBy(1);
    carousel.addEventListener("keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (!["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
      event.preventDefault();
      if (track.contains(event.target) && event.target !== track) track.focus({preventScroll:true});
      const current = pending ?? first;
      const delta = {ArrowLeft:-1, ArrowRight:1, Home:-current, End:cards.length-visible-current};
      stepBy(delta[event.key]);
    });
    autoplay.onclick = () => {
      playing = !playing;
      labelControls();
      schedule();
    };
    carousel.addEventListener("focusin", event => {
      if (event.target !== autoplay) stopAutoplay();
    });
    track.addEventListener("pointerenter", event => {
      hovered = event.pointerType === "mouse";
      schedule();
    });
    track.addEventListener("pointerleave", () => { hovered = false; schedule(); });
    track.addEventListener("pointerdown", stopAutoplay);
    track.addEventListener("wheel", event => {
      if (event.deltaX || event.shiftKey) stopAutoplay();
    }, {passive:true});
    track.addEventListener("scroll", sync, {passive:true});
    track.addEventListener("scrollend", () => { pending = undefined; });
    new ResizeObserver(sync).observe(track);
    new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.45;
      schedule();
    }, {threshold:0.45}).observe(track);
    // Trace each diagram once as it comes into view, including after a swipe.
    const diagrams = new IntersectionObserver(entries => {
      let order = 0;
      for (const entry of entries) {
        const visible = entry.intersectionRatio >= .7;
        if (visible) entry.target.style.setProperty("--start", (120 + 250 * order++) + "ms");
        entry.target.classList.toggle("tracing", visible);
      }
    }, {threshold:.7});
    for (const diagram of track.querySelectorAll(".flow")) diagrams.observe(diagram);
    document.addEventListener("visibilitychange", schedule);
    const modals = new MutationObserver(schedule);
    document.querySelectorAll("dialog").forEach(el => modals.observe(el, {attributeFilter:["open"]}));
    compact.addEventListener("change", () => {
      labelControls();
      schedule();
    });
    reduced.addEventListener("change", stopAutoplay);
    new MutationObserver(labelControls).observe(document.documentElement, {attributeFilter:["lang"]});
    if (filters && window.griffinEvidence) {
      const options = filters.querySelectorAll("button");
      for (const button of options) {
        const scope = button.dataset.scope;
        const matches = projects.filter(card => scope === "all" || metadata(card).local === (scope === "local"));
        button.querySelector("b").textContent = matches.reduce((sum, card) => sum + metadata(card).pictures.length, 0);
        button.onclick = () => {
          stopAutoplay();
          for (const option of options) option.setAttribute("aria-pressed", option === button);
          for (const project of projects) project.hidden = !matches.includes(project);
          cards = matches;
          track.style.setProperty("--matches", cards.length);
          pending = undefined;
          visible = 0;
          track.scrollTo({left:0, behavior:"instant"});
          sync();
        };
      }
      filters.hidden = false;
    }
    sync();
  }
  setupProjects();

  // Preserve older bookmarks and links from the architecture projects.
  const aliases = {
    "case-0":"secure-cloud-foundation","case-1":"devsecops-platform",
    "case-2":"container-platform","case-3":"serverless-saas-platform",
    "case-4":"cloud-security-platform","case-5":"intelligent-finops","case-6":"ai-business-automation",
    especialidades:"services",portafolio:"projects",repositories:"projects","service-directory":"services",
    "sobre-mi":"certificaciones",approach:"services",principles:"services","faq-title":"services",
    "purchase-title":"contacto",contact:"contacto"
  };
  function navigate() {
    const hash = location.hash.slice(1);
    const id = Object.hasOwn(aliases,hash) ? aliases[hash] : hash;
    if (id === "contacto") {
      if (dialog.showModal) contact(null,null,params.get("mode") === "meeting");
      else location.href = "contact.html" + location.search;
      history.replaceState(null,"",location.pathname + location.search);
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    if (target.matches("details")) target.open = true;
    requestAnimationFrame(() => target.scrollIntoView());
  }
  window.addEventListener("hashchange", navigate);
  navigate();

  const menu = find("#menu"), header = find("header");
  function setMenu(state){
    menu.setAttribute("aria-expanded",state);
    header.classList.toggle("menu-open",state);
    menu.querySelector("path").setAttribute("d",state?"M5 5l14 14M5 19 19 5":"M4 8h16M4 16h16");
  }
  smallScreen.addEventListener("change", () => setMenu(false));
  menu.onclick = event => {
    const opening = !header.classList.contains("menu-open");
    setMenu(opening);
    if (opening && event.detail === 0) find("#primary-nav a").focus();
  };
  window.addEventListener("scroll", () => {
    if (header.classList.contains("menu-open")) setMenu(false);
  }, {passive:true});
  document.addEventListener("click",e=>{if(header.classList.contains("menu-open") && !menu.contains(e.target))setMenu(false)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&header.classList.contains("menu-open")){setMenu(false);menu.focus()}});
  // Close the mobile menu when focus moves into the page.
  header.addEventListener("focusout", event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  for (const link of header.querySelectorAll('nav a[href^="#"]')) {
    link.addEventListener("click", () => {
      if (header.classList.contains("menu-open")) {
        setMenu(false);
        const section = find(link.hash);
        section.tabIndex = -1;
        section.focus({preventScroll:true});
      }
    });
  }
  const chapters = [...header.querySelectorAll('nav a[href^="#"]')];
  let currentChapter;
  function markChapter() {
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const active = bottom ? chapters.at(-1) : chapters.findLast(link =>
      find(link.hash).getBoundingClientRect().top <= header.offsetHeight + 80
    );
    if (active === currentChapter) return;
    currentChapter = active;
    for (const link of chapters) {
      if (link === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  document.addEventListener("scroll", markChapter, {passive:true});
  window.addEventListener("resize", markChapter);
  markChapter();
  // Keep the logo fixed. The ribbons and their dust share one animation clock.
  const canvas = find("#landscape");
  const ctx = canvas.getContext("2d");
  let width, height, scale, gold, light, mobile, inView = true;
  let frame = 0, last = 0, elapsed = 0;

  // Paint one soft grain once, then reuse it at different depths.
  const grain = document.createElement("canvas");
  grain.width = grain.height = 32;
  const brush = grain.getContext("2d");
  const glow = brush.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, "#fff6d5");
  glow.addColorStop(.12, "#ffe5a1ed");
  glow.addColorStop(.22, "#ffce6c72");
  glow.addColorStop(.46, "#ffb64123");
  glow.addColorStop(1, "#ffab2900");
  brush.fillStyle = glow;
  brush.fillRect(0, 0, 32, 32);

  // Stable starting positions keep the dust still across reduced-motion redraws.
  const dust = Array.from({length: 240}, (_, i) => {
    const seed = n => (Math.sin((i * 8 + n) * 71.17) * 13857.1 % 1 + 1) % 1;
    return {
      x: seed(1), drift: .017 + .025 * seed(2), phase: seed(3),
      life: 5 + 6 * seed(4), lift: 6 + 56 * seed(5) ** 2,
      strand: .5 + .5 * Math.cos(Math.PI * seed(6)),
      size: 1.6 + 2.8 * seed(7) ** 2, shimmer: seed(8) * 6.28
    };
  });

  function drawDust(time, points) {
    const count = Math.min(dust.length, Math.ceil(width / (mobile ? 9 : 7)));
    for (let i = 0; i < count; i++) {
      const p = dust[i];
      const age = (p.phase + time / p.life) % 1;
      const u = (p.x + time * p.drift) % 1;
      // Interpolate along the live ribbon before adding the upward drift.
      const index = u * (points.length - 1);
      const n = Math.floor(index);
      const a = points[n], b = points[n + 1];
      const start = a[1] + p.strand * a[2];
      const end = b[1] + p.strand * b[2];
      const lift = age * p.lift + 4 * Math.sin(p.shimmer + time * .86);
      const y = start + (end - start) * (index - n) - lift * (mobile ? .42 : 1);
      // Feather the effect away below the copy and at the canvas boundaries.
      const ceiling = mobile ? 19 : Math.max(12, 186 - Math.max(0, u - .56) * 1450);
      const fade = Math.min(1, (y - ceiling) / 14, u * 45, (1 - u) * 45);
      if (fade <= 0) continue;
      const sparkle = (.5 + .5 * Math.sin(p.shimmer + time * 1.8)) ** 4;
      const size = p.size * (mobile ? .76 : 1) * (1 + .14 * sparkle);
      ctx.globalAlpha = fade * Math.sin(Math.PI * age) * (.61 + .39 * sparkle);
      // Keep the luminous core on a physical pixel even for subpixel grains.
      const cx = (Math.floor(width * u * scale) + .5) / scale;
      const cy = (Math.floor(y * scale) + .5) / scale;
      ctx.drawImage(grain, cx - size / 2, cy - size / 2, size, size);
    }
  }

  function resizeTrail() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    mobile = width <= 740;
    scale = Math.min(devicePixelRatio || 1, 2, 3600 / Math.max(1, width));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    gold = ctx.createLinearGradient(0, 0, width, 0);
    for (const [stop, color] of [[0,"#b69966"],[.27,"#735b3e"],[.50,"#907044"],
      [.65,"#e4be7c"],[.79,"#a5814e"],[.95,"#f2d394"],[1,"#ceaa6c"]]) {
      gold.addColorStop(stop, color);
    }
    light = ctx.createLinearGradient(0, 0, width, 0);
    light.addColorStop(0, "#e9c991");
    light.addColorStop(.39, "#987c55");
    light.addColorStop(.75, "#fce1ab");
    light.addColorStop(1, "#ffe8b9");
    drawTrail(reduced.matches ? 0 : elapsed);
  }

  // Catch the light on the existing curves. Each reflection fades beyond
  // the edge of the canvas before returning on the opposite side.
  function gildEdge(time, farEdge) {
    const phase = (time / 24 + (farEdge ? .32 : .68)) % 1;
    const x = width * (1.6 * phase - .3);
    const radius = width * (mobile ? .28 : .21);
    if (x < -radius || x > width + radius) return;
    const gleam = ctx.createLinearGradient(x - radius, 0, x + radius, 0);
    for (const side of [-1, 1]) {
      gleam.addColorStop(.5 + side * .5, "#f3ac4200");
      gleam.addColorStop(.5 + side * .29, "#ffb84625");
      gleam.addColorStop(.5 + side * .13, "#ffc55b80");
      gleam.addColorStop(.5 + side * .045, "#ffd283cb");
    }
    gleam.addColorStop(.5, "#fff1c9");
    ctx.strokeStyle = gleam;
    const strength = (farEdge ? .8 : 1.2) * (mobile ? .72 : 1);
    for (const [size, opacity] of [[56,.013],[39,.022],[26,.031],[15,.048],[8,.074],[3,.12],[1,.40]]) {
      ctx.lineWidth = mobile ? Math.max(1, size * .65) : size;
      ctx.globalAlpha = strength * opacity;
      ctx.stroke();
    }
  }

  function drawTrail(time) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    // A fixed number of samples keeps the curves smooth on tablets and
    // limits drawing work on wide screens.
    const count = mobile ? 72 : 128;
    const rise = mobile ? 0 : Math.min(1, width / 930);
    const floor = mobile ? 20 : 32;
    const { sin, cos } = Math;
    let front;
    for (let layer = 0; layer < 2; layer++) {
      // Interpolate between two independently drifting edges. Crossings fold
      // the ribbon into a narrow line of light without moving the whole layer.
      const points = [];
      const phase = time * (layer ? .32 : .44) + layer * 2.7;
      for (let n = 0; n <= count; n++) {
        const u = n / count;
        const x = u * width;
        const q = Math.min(1, Math.max(0, (u - .45) / .5));
        const right = q * q * (3 - 2 * q) * rise;
        const angle = u * (mobile ? 8.4 : 11.8) - phase;
        const base = floor + right * (layer ? 65 : 91);
        const amp = (mobile ? 12 : 18) + 33 * right;
        const a = base + amp * (sin(angle + .48 * sin(phase * .66)) +
          .54 * cos(1.62 * angle + phase * .48 + .8));
        const b = base + amp * (sin(angle - 1.96 + .34 * cos(phase)) +
          .68 * sin(1.51 * angle + phase * .61 - 1.2));
        points.push([x, height - a, a - b]);
      }
      if (layer === 0) front = points;
      const strands = mobile ? 18 : 32;
      const intensity = layer ? .46 : 1;
      for (let i = 0; i <= strands; i++) {
        const t = i / strands;
        ctx.beginPath();
        for (let n = 0; n <= count; n++) {
          const point = points[n];
          ctx.lineTo(point[0], point[1] + t * point[2]);
        }
        const edge = i === 0 || i === strands;
        ctx.strokeStyle = edge ? light : gold;
        if (edge) {
          // A faint outer glow adds depth while preserving the thin rim.
          for (const [spread, opacity] of [[mobile ? 21 : 26,.012],[16,.028],[8,.045],[3,.068]]) {
            ctx.lineWidth = spread;
            ctx.globalAlpha = intensity * opacity;
            ctx.stroke();
          }
        }
        ctx.globalAlpha = intensity * (edge ? .53 : .13 + .18 * (1 - t) ** 3);
        ctx.lineWidth = edge ? .93 : .7;
        ctx.stroke();
        if (edge && layer === 0) gildEdge(time, i === strands);
      }
    }
    drawDust(time, front);
    ctx.globalAlpha = 1;
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (!last) last = now;
    const delta = now - last;
    if (delta < 1000 / 30 - 1) return;
    last = now;
    elapsed += Math.min(delta, 100) / 1000;
    drawTrail(elapsed);
  }
  function updatePlayback() {
    const play = !reduced.matches && !document.hidden && inView && !find("dialog[open]");
    if (play && !frame) frame = requestAnimationFrame(tick);
    if (!play) {
      cancelAnimationFrame(frame);
      frame = last = 0;
      if (reduced.matches) drawTrail(0);
    }
  }
  resizeTrail();
  new ResizeObserver(resizeTrail).observe(canvas);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    updatePlayback();
  }).observe(canvas);
  const playbackObserver = new MutationObserver(updatePlayback);
  document.querySelectorAll("dialog").forEach(node => playbackObserver.observe(node, {attributeFilter:["open"]}));
  document.querySelectorAll("dialog").forEach(node => node.addEventListener("close", updatePlayback));
  document.addEventListener("visibilitychange", updatePlayback);
  reduced.addEventListener("change", updatePlayback);
  updatePlayback();

  function formatUSD(element) {
    const value=element.textContent;
    const parts=value.split(/(USD\s*[\d.,]*\d|\d[\d.,]*\s*USD)/g);
    if(parts.length<2) return;
    element.replaceChildren(...parts.map((part,i)=>{
      if(i%2===0) return part;
      const amount=document.createElement("span");
      amount.className="usd";
      amount.textContent=part;
      return amount;
    }));
  }
  const caption=document.getElementById('gallery-caption');
  new MutationObserver(()=>{
    if (!caption.querySelector('.usd')) formatUSD(caption);
  }).observe(caption,{childList:true});

})();
