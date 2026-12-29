(() => {
  const get = selector => document.querySelector(selector);
  const slider = get("#peak");
  const es = document.documentElement.lang === "es";
  const amount = value => "USD " + value.toLocaleString(es ? "es-CL" : "en-US", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2
  });
  const baselineHours = 2 * 24 * 30;
  const rate = .05;
  const baseline = baselineHours * rate;
  const fullTime = 24 * 30 * rate;
  const defaultHours = Number(slider.defaultValue);

  function update(hours) {
    const extra = hours * 30 * rate;
    const cost = baseline + extra;
    const gap = fullTime - extra;
    const duration = hours + (es ? (hours === 1 ? " hora al día" : " horas al día") : (hours === 1 ? " hour a day" : " hours a day"));
    slider.style.setProperty("--fill", (hours - 1) / 23 * 100 + "%");
    slider.setAttribute("aria-valuetext", duration);
    get("output").value = hours + " h";
    get("#scheduled .hours span").textContent = (baselineHours + hours * 30).toLocaleString(es ? "es-CL" : "en-US");
    get("#scheduled .bar i").style.width = cost / (baseline + fullTime) * 100 + "%";
    get("#scheduled .compute b").textContent = amount(cost);
    get("#scheduled .delta").textContent = "+" + amount(extra);
    const difference = get("#difference");
    if (!gap) {
      difference.textContent = es ? "Con 24 horas al día, las dos opciones de tres tareas cuestan lo mismo." : "At 24 hours a day, both three-task options cost the same.";
    } else {
      const saving = document.createElement("strong");
      saving.textContent = amount(gap) + (es ? " menos al mes" : " less per month");
      difference.replaceChildren(
        (es ? "Con " : "At ") + duration + (es ? ", la capacidad programada cuesta " : ", scheduled capacity costs "),
        saving,
        es ? " que mantener tres tareas continuas." : " than running three tasks continuously."
      );
    }
    for (const link of document.querySelectorAll("nav [hreflang]")) {
      const other = link.hreflang;
      link.href = "review-" + other + ".html" + (hours === defaultHours ? "" : "?hours=" + hours);
    }
  }
  const requested = Number(new URLSearchParams(location.search).get("hours"));
  if (Number.isInteger(requested) && requested >= 1 && requested <= 24) slider.value = requested;
  get(".controls").hidden = false;
  slider.oninput = () => update(slider.valueAsNumber);
  get("#reset").onclick = () => {
    slider.value = defaultHours;
    update(defaultHours);
  };
  update(slider.valueAsNumber);
  // Printed reports always explain the four-hour reference case.
  window.addEventListener("beforeprint", () => update(defaultHours));
  window.addEventListener("afterprint", () => update(slider.valueAsNumber));
})();
