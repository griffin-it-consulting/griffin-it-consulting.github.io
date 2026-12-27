(() => {
  const find = s => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const dialog = find("dialog");
  const form = find("form");
  const fields = form.elements;
  const languageButtons = document.querySelectorAll("[data-lang]");
  const labels = [...document.querySelectorAll("[data-es]")].map(el => [el, el.textContent]);
  const evidenceLinks = [...document.querySelectorAll("[data-es-url]")].map(el => [el, el.href]);
  const requested = params.get("lang");
  const initial = ["es","en"].includes(requested) ? requested : navigator.language.startsWith("es") ? "es" : "en";

  function translate(lang) {
    const es = lang === "es";
    document.documentElement.lang = lang;
    document.title = "Emanuel G.Michea | " + (es ? "Consultoría AWS" : "AWS Consulting") + " · Griffin IT Consulting";
    for (const [el,en] of labels) el.textContent = es ? el.dataset.es : en;
    for (const el of document.querySelectorAll(".project p [data-es]")) formatUSD(el);
    for (const [el,en] of evidenceLinks) el.href = es ? el.dataset.esUrl : en;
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
  function contact(service, plan, meeting) {
    fields.service.value = service || "General";
    if (!fields.service.value) fields.service.value = "General";
    fields.plan.value = plan || "Undecided";
    fields.meeting.checked = meeting;
    appointment();
    dialog.showModal();
  }
  for (const link of document.querySelectorAll("[data-inquiry]")) {
    link.onclick = event => {
      if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      contact(link.closest("details")?.id, link.dataset.plan, link.hasAttribute("data-meeting"));
    };
  }
  find("#close").onclick = () => dialog.close();
  dialog.onclick = event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  };

  const expandProjects = find("#expand-projects");
  const moreProjects = find("#more-projects");
  expandProjects.hidden = false;
  expandProjects.onclick = () => {
    moreProjects.hidden = !moreProjects.hidden;
    expandProjects.setAttribute("aria-expanded", !moreProjects.hidden);
    if (moreProjects.hidden) expandProjects.scrollIntoView({block:"nearest"});
    else moreProjects.querySelector("a").focus({preventScroll:true});
  };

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
  menu.onclick=()=>setMenu(!header.classList.contains("menu-open"));
  document.addEventListener("click",e=>{if(header.classList.contains("menu-open") && !menu.contains(e.target))setMenu(false)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&header.classList.contains("menu-open")){setMenu(false);menu.focus()}});
  // Keep the logo fixed. The ribbons and their dust share one animation clock.
  const canvas = find("#landscape");
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let width, height, scale, mobile, inView = true;
  let frame = 0, last = 0, elapsed = 0;

  // Paint one soft grain once, then reuse it at different depths.
  const grain = document.createElement("canvas");
  grain.width = grain.height = 32;
  const brush = grain.getContext("2d");
  const glow = brush.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, "#fffce9");
  glow.addColorStop(.12, "#ffe487fa");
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
    ctx.globalCompositeOperation = "lighter";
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
      // Flicker independently as the grains turn, keeping their footprint fixed.
      const glint = (.5 + .5 * Math.cos(time * (1.4 + p.strand) + p.shimmer * 3)) ** 8;
      const brightness = .78 + .18 * sparkle + .32 * glint;
      ctx.globalAlpha = fade * Math.min(1, Math.sin(Math.PI * age) ** .68 * brightness);
      // Keep the luminous core on a physical pixel even for subpixel grains.
      const cx = (Math.floor(width * u * scale) + .5) / scale;
      const cy = (Math.floor(y * scale) + .5) / scale;
      ctx.drawImage(grain, cx - size / 2, cy - size / 2, size, size);
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function resizeTrail() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    mobile = width <= 740;
    scale = Math.min(devicePixelRatio || 1, 2, 3600 / Math.max(1, width));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    drawTrail(reduced.matches ? 0 : elapsed);
  }

  // Use the local slope to slide narrow reflections across the turning gold.
  // Sample the two rims and the middle, reusing the finish across fine strands.
  function goldFinish(points, t) {
    const finish = ctx.createLinearGradient(0, 0, width, 0);
    const last = points.length - 1;
    for (let i = 0; i <= last; i += 2) {
      const a = points[Math.max(0, i - 1)], b = points[Math.min(last, i + 1)];
      const slope = (b[1] - a[1] + t * (b[2] - a[2])) / (b[0] - a[0]);
      const tilt = Math.atan(slope) + (t - .5) * .28;
      const warm = Math.exp(-5 * (tilt + .12) ** 2);
      const specular = Math.exp(-95 * (tilt + .21) ** 2) + .72 * Math.exp(-48 * (tilt - .51) ** 2);
      const r = Math.min(255, Math.round(183 + 67 * warm + 45 * specular));
      const g = Math.round(118 + 82 * warm + 41 * specular);
      const blue = Math.round(34 + 57 * warm + 92 * specular);
      const opacity = mobile ? 1 : .7 + .3 * Math.min(1, i / last * 1.45);
      finish.addColorStop(i / last, `rgba(${r},${g},${blue},${opacity})`);
    }
    return finish;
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
      gleam.addColorStop(.5 + side * .045, "#ffda74eb");
    }
    gleam.addColorStop(.5, "#fff9d8");
    ctx.strokeStyle = gleam;
    const strength = (farEdge ? .84 : 1.2) * (mobile ? .76 : 1);
    for (const [size, opacity] of [[44,.016],[28,.026],[15,.044],[8,.07],[3,.12],[1,.40]]) {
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
      const near = goldFinish(points, 0), far = goldFinish(points, 1);
      const gold = goldFinish(points, .5);
      // A transparent wash connects the individual filaments across each fold.
      ctx.beginPath();
      for (const [x, y] of points) ctx.lineTo(x, y);
      for (let j = count; j >= 0; j--) {
        const [x, y, span] = points[j];
        ctx.lineTo(x, y + span);
      }
      ctx.fillStyle = gold;
      ctx.globalAlpha = layer ? .026 : .055;
      ctx.fill();
      const strands = mobile ? 18 : 32;
      const intensity = (layer ? .48 : 1) * (mobile ? .84 : 1);
      for (let i = 0; i <= strands; i++) {
        const t = i / strands;
        ctx.beginPath();
        for (let n = 0; n <= count; n++) {
          const point = points[n];
          ctx.lineTo(point[0], point[1] + t * point[2]);
        }
        const edge = i === 0 || i === strands;
        ctx.strokeStyle = i === 0 ? near : i === strands ? far : gold;
        if (edge) {
          for (const spread of [16, 7, 3]) {
            ctx.lineWidth = spread;
            ctx.globalAlpha = intensity * .096 / Math.sqrt(spread);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = intensity * (edge ? .76 : .19 + .24 * (1 - t) ** 3);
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
    const play = !reduced.matches && !document.hidden && inView;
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
