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
  const canvas=find("#landscape");
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    const d=Math.min(2,window.devicePixelRatio||1);
    canvas.width=w*d;canvas.height=h*d;
    const c=canvas.getContext('2d');
    c.scale(d,d);
    const sm=w<=740;
    const ink=c.createLinearGradient(0,0,w,0);
    for(const [t,color] of [[0,'#d2b375'],[.28,'#695639'],[.54,'#caa567'],[.75,'#8b7758'],[.93,'#e9c68b'],[1,'#a88955']])ink.addColorStop(t,color);
    c.strokeStyle=ink;
    const points=[];
    for(let i=0;i<43;i++){
      const part=i/42;
      c.beginPath();
      for(let x=0;x<=w+3;x+=3){
        const u=x/w;
        const contour=18+19*Math.cos(u*11-1-part*2)+12*Math.sin(u*19+part*5)+part*28;
        const slope=(115+part*74)*Math.exp(-Math.pow((u-.99+part*.08)/.127,2)) + (48+45*part)*Math.exp(-Math.pow((u-.66-part*.059)/.1,2));
        const y=h-(sm ? .46 : 1)*(contour+slope*(sm ? .34 : 1)-32*part-9);
        c.lineTo(x,y);
        if(i%9===3 && (x/3+i*53)%97===0 && u>.46)points.push([x,y]);
      }
      c.globalAlpha=i%8===0 ? .47 : .22;
      c.lineWidth=i%8===0 ? .9 : .65;
      c.stroke();
    }
    for(const [x,y] of points){
      c.beginPath();c.arc(x,y,1.6,0,Math.PI*2);
      c.fillStyle="#e2be83";c.shadowColor="#ffd497";c.shadowBlur=6;c.globalAlpha=.81;c.fill();
    }
  }
  new ResizeObserver(draw).observe(canvas);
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
