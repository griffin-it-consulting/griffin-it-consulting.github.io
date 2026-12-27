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

  // Fine contour lines beneath the original flat Griffin mark.
  const canvas = find("#landscape");
  function draw() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const ctx = canvas.getContext("2d");
    ctx.scale(ratio,ratio);
    const small = width < 681;
    const scale = small ? 0.32 : Math.min(1.2,width/1330);
    const glow = ctx.createLinearGradient(0,0,width,0);
    glow.addColorStop(0,"#b7833f");
    glow.addColorStop(.28,"#765b41");
    glow.addColorStop(.63,"#d09648");
    glow.addColorStop(.83,"#f7c570");
    glow.addColorStop(1,"#dea552");
    ctx.strokeStyle = glow;
    for (let i=0;i<62;i++) {
      const t=i/61;
      ctx.beginPath();
      for (let x=0;x<=width+4;x+=4) {
        const u=x/width;
        const ramp=Math.pow(u,2);
        const wave= Math.sin(u*11+1-t*3.3)*28 + Math.sin(u*19+1+t*2.8)*15
          + ramp*(132 + 77*Math.sin(12*u+1.6+t*3.5) + 22*Math.sin(26*u+1+t*3));
        const y=height-scale*(41+wave-t*164);
        ctx.lineTo(x,y);
      }
      ctx.lineWidth=i%15===0 ? 1 : .65;
      ctx.globalAlpha=(i%15===0 ? .63 : .37)*(1-t*.76);
      ctx.stroke();
    }
  }
  new ResizeObserver(draw).observe(canvas);
})();
