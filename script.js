(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const root = document.documentElement;
  const toggle = byId("langToggle");
  const header = byId("header");
  const menu = byId("menuToggle");
  const nav = byId("nav");
  const feedback = byId("feedback");
  const say = (en, es) => root.lang === "es" ? es : en;

  // The HTML is written in English. Spanish lives in data-es attributes:
  // data-es replaces the text and data-es-<attribute> replaces that attribute.
  const translations = [];
  for (const attr of ["text", "aria-label", "alt", "href", "content", "placeholder"]) {
    const key = attr === "text" ? "data-es" : "data-es-" + attr;
    for (const node of document.querySelectorAll("[" + key + "]")) {
      const en = attr === "text" ? node.textContent : node.getAttribute(attr);
      const es = node.getAttribute(key);
      translations.push(language => {
        const value = language === "es" ? es : en;
        if (attr === "text") node.textContent = value;
        else node.setAttribute(attr, value);
      });
    }
  }
  const pageLinks = [...document.querySelectorAll("a[href]")]
    .filter(link => /^(\.\/|services\.html|contact\.html)/.test(link.getAttribute("href")));

  function setLanguage(language) {
    root.lang = language;
    translations.forEach(translate => translate(language));
    for (const link of pageLinks) {
      const url = new URL(link.getAttribute("href"), document.baseURI);
      url.searchParams.set("lang", language);
      link.setAttribute("href", url.href);
    }
    if (toggle) {
      toggle.hidden = false;
      toggle.lang = language === "es" ? "en" : "es";
      toggle.querySelector("span").textContent = say("Español", "English");
      toggle.setAttribute("aria-label", say("Español: cambiar a español", "English: switch to English"));
    }
    if (feedback) feedback.textContent = "";
    if (menu) setMenu(false);
    document.dispatchEvent(new CustomEvent("griffin:language", { detail: language }));
  }

  function setMenu(open) {
    header.classList.toggle("nav-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? say("Close menu", "Cerrar menú") : say("Open menu", "Abrir menú"));
  }

  // The inline script in <head> has already chosen the language.
  setLanguage(root.lang === "es" ? "es" : "en");
  root.classList.remove("translating");
  toggle?.addEventListener("click", () => {
    const language = root.lang === "es" ? "en" : "es";
    try { localStorage.setItem("griffin-language", language); } catch { /* Storage is optional. */ }
    setLanguage(language);
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(null, "", url);
  });

  if (header && menu) {
    menu.hidden = false;
    header.classList.add("enhanced");
    menu.addEventListener("click", () => {
      const opening = !header.classList.contains("nav-open");
      setMenu(opening);
      if (opening) nav.querySelector("a").focus();
    });
    nav.addEventListener("click", event => {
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

    // Mark the section being read on the home page.
    const links = [...nav.querySelectorAll('a[href^="#"]:not(.mobile-contact)')];
    if (links.length) {
      const sections = links.map(link => document.querySelector(link.hash));
      const mark = () => {
        let active = -1;
        sections.forEach((section, i) => {
          const box = section.getBoundingClientRect();
          if (box.top <= innerHeight * .4 && box.bottom > innerHeight * .2) active = i;
        });
        links.forEach((link, i) => {
          if (i === active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      };
      mark();
      addEventListener("scroll", mark, { passive: true });
      addEventListener("resize", mark);
    }
  }

  // Sample report: two tasks run all day and a third runs during the peak.
  const hours = byId("hours");
  if (hours) {
    const RATE = 0.05, DAYS = 30, BASE = 2 * 24 * DAYS * RATE, FULL = 24 * DAYS * RATE;
    const money = value => {
      const digits = Number.isInteger(value) ? 0 : 2;
      const number = value.toLocaleString(say("en-US", "es-CL"), { minimumFractionDigits: digits, maximumFractionDigits: digits });
      return say("$" + number, "USD " + number);
    };
    const update = () => {
      const h = Number(hours.value), extra = h * DAYS * RATE;
      hours.style.setProperty("--at", ((h - 1) / 23 * 100).toFixed(2) + "%");
      hours.setAttribute("aria-valuetext", h === 1 ? say("1 hour a day", "1 hora al día") : say(h + " hours a day", h + " horas al día"));
      byId("hours-out").textContent = h + " h";
      byId("cost-base").textContent = money(BASE);
      byId("cost-peak").textContent = money(BASE + extra);
      byId("cost-full").textContent = money(BASE + FULL);
      byId("diff-peak").textContent = "+" + money(extra);
      byId("diff-full").textContent = "+" + money(FULL);
      byId("bar-peak").style.width = extra / (BASE + FULL) * 100 + "%";
      byId("verdict").textContent = h === 24
        ? say(`If the peak lasts all day, a schedule saves nothing. The third task stays on for ${money(FULL)} more a month.`,
              `Si el pico dura todo el día, programarla no ahorra nada. La tercera tarea queda fija por ${money(FULL)} más al mes.`)
        : say(`Test the third task in staging for ${h} h a day. It costs ${money(FULL - extra)} less a month than running it all day.`,
              `Probar la tercera tarea en preproducción ${h} h al día. Cuesta ${money(FULL - extra)} menos al mes que tenerla siempre encendida.`);
    };
    hours.addEventListener("input", update);
    // Stamp the report again when the visitor settles on new figures.
    hours.addEventListener("change", () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      document.querySelector(".seal").animate?.([{ transform: "scale(1.45) rotate(-9deg)" }, { transform: "none" }], { duration: 340, easing: "cubic-bezier(.2,.9,.3,1)" });
    });
    document.addEventListener("griffin:language", update);
    update();
  }

  // Projects: every panel stays visible when scripts are unavailable.
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const picker = byId("project-select");
  if (tabs.length) {
    const tablist = tabs[0].parentElement;
    const explorer = tablist.parentElement;
    const compact = matchMedia("(max-width: 900px)");
    const panels = tabs.map(tab => byId(tab.getAttribute("aria-controls")));
    explorer.classList.add("enhanced-tabs");
    for (const tab of tabs) picker.add(new Option(tab.textContent, tab.getAttribute("aria-controls")));

    const select = (index, updateLink = false) => {
      picker.selectedIndex = index;
      tabs.forEach((tab, i) => {
        tab.tabIndex = i === index ? 0 : -1;
        tab.setAttribute("aria-selected", String(i === index));
        panels[i].hidden = i !== index;
      });
      if (updateLink) history.replaceState(null, "", "#" + panels[index].id);
    };
    const arrange = () => {
      tablist.hidden = compact.matches;
      picker.parentElement.hidden = !compact.matches;
      panels.forEach((panel, i) => {
        const heading = panel.querySelector("h3");
        heading.id = panel.id + "-title";
        panel.setAttribute("role", compact.matches ? "region" : "tabpanel");
        panel.setAttribute("aria-labelledby", compact.matches ? heading.id : tabs[i].id);
      });
    };
    const openFromLink = () => {
      const index = panels.findIndex(panel => "#" + panel.id === location.hash);
      if (index < 0) return;
      select(index);
      explorer.scrollIntoView({ block: "start", behavior: "instant" });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i, true));
      tab.addEventListener("keydown", event => {
        const move = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: tabs.length - 1 };
        if (!Object.hasOwn(move, event.key)) return;
        event.preventDefault();
        const index = (move[event.key] + tabs.length) % tabs.length;
        select(index, true);
        tabs[index].focus({ preventScroll: true });
      });
    });
    picker.addEventListener("change", () => select(picker.selectedIndex, true));
    compact.addEventListener("change", arrange);
    addEventListener("hashchange", openFromLink);
    document.addEventListener("griffin:language", () => {
      tabs.forEach((tab, i) => { picker.options[i].textContent = tab.textContent; });
    });
    arrange();
    select(Math.max(0, tabs.findIndex(tab => tab.hasAttribute("data-first"))));
    openFromLink();
  }

  const viewer = byId("viewer");
  if (viewer?.showModal) {
    const large = new Image();
    for (const link of document.querySelectorAll(".zoom")) {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        large.src = link.href;
        large.alt = link.querySelector("img").alt;
        byId("original").href = link.href;
        byId("caption").textContent = large.alt;
        viewer.append(large);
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
        feedback.textContent = say("Email copied", "Correo copiado");
      } catch {
        getSelection().selectAllChildren(email);
        feedback.textContent = say("Copy the selected address.", "Copia la dirección seleccionada.");
      }
    });
  }
})();
