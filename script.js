(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const root = document.documentElement;
  const toggle = byId("langToggle");
  const header = byId("header");
  const menu = byId("menuToggle");
  const nav = byId("nav");
  const feedback = byId("feedback");

  // Use the same translated labels and stable case IDs in both controls.
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const picker = byId("project-select");
  for (const tab of tabs) {
    const option = new Option(tab.textContent, tab.getAttribute("aria-controls"));
    option.dataset.es = tab.dataset.es;
    picker.add(option);
  }

  // Keep the English source intact when switching languages repeatedly.
  const translations = [];
  for (const attr of ["text", "aria-label", "alt", "href"]) {
    const key = attr === "text" ? "data-es" : "data-es-" + attr;
    for (const node of document.querySelectorAll("[" + key + "]")) {
      const en = attr === "text" ? node.textContent : node.getAttribute(attr);
      const es = node.getAttribute(key);
      translations.push(english => {
        const value = english ? en : es;
        if (attr === "text") node.textContent = value;
        else node.setAttribute(attr, value);
      });
    }
  }

  const enTitle = document.title;
  const enDescription = document.querySelector('meta[name="description"]')?.content;
  function setLanguage(language) {
    const english = language === "en";
    root.lang = language;
    translations.forEach(translate => translate(english));
    toggle.hidden = false;
    toggle.lang = english ? "es" : "en";
    toggle.querySelector("span").textContent = english ? "Español" : "English";
    const action = english ? "Cambiar a español" : "Switch to English";
    toggle.setAttribute("aria-label", toggle.textContent.trim() + " — " + action);
    if (feedback) feedback.textContent = "";
    if (menu) setMenu(false);
    if (!enDescription) return;
    document.title = english ? enTitle : "Griffin IT Consulting | Revisión independiente de infraestructura AWS";
    const description = english ? enDescription
      : "Compara costos, permisos y alternativas de despliegue antes de aprobar un cambio en AWS. Recibe un informe para ingeniería y finanzas.";
    for (const tag of document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')) tag.content = description;
    for (const tag of document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')) tag.content = document.title;
    document.querySelector('meta[property="og:locale"]').content = english ? "en_US" : "es_CL";
  }
  const requestedLanguage = new URLSearchParams(location.search).get("lang");
  setLanguage(requestedLanguage === "es" ? "es" : "en");
  toggle.addEventListener("click", () => {
    setLanguage(root.lang === "en" ? "es" : "en");
    const url = new URL(location.href);
    if (root.lang === "es") url.searchParams.set("lang", "es");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  });

  function setMenu(open) {
    header.classList.toggle("nav-open", open);
    menu.setAttribute("aria-expanded", String(open));
    const label = root.lang === "en"
      ? (open ? "Close menu" : "Open menu")
      : (open ? "Cerrar menú" : "Abrir menú");
    menu.setAttribute("aria-label", label);
  }
  if (header) {
    menu.hidden = false;
    header.classList.add("enhanced");
    menu.addEventListener("click", () => {
      const opening = !header.classList.contains("nav-open");
      setMenu(opening);
      if (opening) nav.querySelector("a").focus();
    });
    header.addEventListener("click", event => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && header.classList.contains("nav-open")) {
        setMenu(false);
        menu.focus();
      }
    });
    for (const name of ["click", "focusin"]) {
      document.addEventListener(name, event => {
        if (header.classList.contains("nav-open") && !header.contains(event.target)) setMenu(false);
      });
    }
    const links = [...nav.querySelectorAll("a")];
    const sections = links.map(a => document.querySelector(a.hash));
    const updateNavigation = () => {
      const atEnd = Math.ceil(scrollY + innerHeight) >= root.scrollHeight - 2;
      let active = -1;
      sections.forEach((section, i) => {
        if (atEnd || section.getBoundingClientRect().top <= innerHeight * 0.35) active = i;
      });
      links.forEach((link, i) => {
        if (active === i) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    updateNavigation();
    window.addEventListener("scroll", updateNavigation, {passive: true});
    window.matchMedia("(max-width: 960px)").addEventListener("change", () => setMenu(false));
    window.addEventListener("resize", updateNavigation);
  }

  // All projects are visible in the HTML if scripts are unavailable.
  function selectProject(index, updateLink = false) {
    picker.selectedIndex = index;
    tabs.forEach((tab, i) => {
      const panel = byId(tab.getAttribute("aria-controls"));
      const active = i === index;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute("aria-selected", String(active));
      panel.hidden = !active;
    });
    if (updateLink) {
      history.replaceState(null, "", "#" + tabs[index].getAttribute("aria-controls"));
    }
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectProject(i, true));
    tab.addEventListener("keydown", event => {
      const keys = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: tabs.length - 1 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      const index = (keys[event.key] + tabs.length) % tabs.length;
      selectProject(index, true);
      tabs[index].focus({ preventScroll: true });
    });
  });
  if (tabs.length) {
    const tablist = tabs[0].parentElement;
    const compact = window.matchMedia("(max-width: 960px)");
    function updateControls() {
      tablist.hidden = compact.matches;
      picker.parentElement.hidden = !compact.matches;
      tabs.forEach(tab => {
        const panel = byId(tab.getAttribute("aria-controls"));
        const heading = panel.querySelector("h3");
        heading.id = panel.id + "-title";
        panel.setAttribute("role", compact.matches ? "region" : "tabpanel");
        panel.setAttribute("aria-labelledby", compact.matches ? heading.id : tab.id);
        if (compact.matches) panel.removeAttribute("tabindex");
        else panel.tabIndex = 0;
      });
    }
    updateControls();
    compact.addEventListener("change", updateControls);
    picker.addEventListener("change", () => selectProject(picker.selectedIndex, true));
    function openCase() {
      const index = tabs.findIndex(tab => "#" + tab.getAttribute("aria-controls") === location.hash);
      if (index < 0) return;
      const explorer = byId("project-explorer");
      if (explorer) explorer.open = true;
      selectProject(index);
      const control = compact.matches ? picker : tabs[index];
      control.focus({ preventScroll: true });
      control.parentElement.scrollIntoView({ block: "start" });
    }
    selectProject(0);
    openCase();
    window.addEventListener("hashchange", openCase);
    for (const link of document.querySelectorAll(".services a")) {
      link.addEventListener("click", event => {
        if (location.hash === link.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
          event.preventDefault();
          openCase();
        }
      });
    }
  }

  const viewer = byId("viewer");
  if (viewer?.showModal) {
    const large = new Image();
    for (const link of document.querySelectorAll(".zoom")) {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        large.src = link.href;
        byId("original").href = link.href;
        viewer.append(large);
        large.alt = link.querySelector("img").alt;
        byId("caption").textContent = link.nextElementSibling.textContent;
        viewer.showModal();
      });
    }
    viewer.querySelector("button").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", event => {
      if (event.target === viewer) viewer.close();
    });
  }

  const copy = byId("copy");
  if (copy && navigator.clipboard?.writeText) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      const email = byId("email");
      try {
        await navigator.clipboard.writeText(email.textContent);
        feedback.textContent = root.lang === "en" ? "Email copied" : "Correo copiado";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(email);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        feedback.textContent = root.lang === "en"
          ? "Copy the selected address manually."
          : "Copia manualmente la dirección seleccionada.";
      }
    });
  }
})();
