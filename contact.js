(() => {
  "use strict";

  const form = document.getElementById("inquiry-form");
  const status = document.getElementById("status");
  const meeting = document.getElementById("meeting-fields");
  const field = form.elements;
  const params = new URLSearchParams(location.search);
  const say = (en, es) => document.documentElement.lang === "es" ? es : en;

  // Links from the price list arrive with the service, package and price.
  const choose = (select, value) => {
    if (value && [...select.options].some(option => option.value === value)) select.value = value;
  };
  choose(field.service, params.get("service"));
  choose(field.package, params.get("package"));
  const price = Number(params.get("usd"));
  if (price > 0) choose(field.budget, price < 150 ? "USD 49–149" : price < 400 ? "USD 150–399" : "USD 400+");
  if (params.get("mode") === "meeting") field.mode.value = "meeting";
  try { field.zone.value = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch { /* The visitor can type it. */ }

  function updateMode() {
    const active = field.mode.value === "meeting";
    meeting.hidden = !active;
    for (const name of ["meetingDate", "meetingTime", "zone"]) field[name].required = active;
  }
  for (const option of form.querySelectorAll('[name="mode"]')) option.addEventListener("change", updateMode);
  updateMode();

  form.addEventListener("submit", () => {
    status.textContent = say("Sending inquiry…", "Enviando consulta…");
  });
  // Clear the message when the browser restores this page with the back button.
  addEventListener("pageshow", () => { status.textContent = ""; });
  document.addEventListener("griffin:language", () => { status.textContent = ""; });

  function draft() {
    const data = new FormData(form);
    const chosen = select => select.selectedOptions[0].text;
    const isMeeting = data.get("mode") === "meeting";
    const subject = (isMeeting ? say("Meeting request", "Solicitud de reunión") : say("Project inquiry", "Consulta de proyecto")) + " | " + chosen(field.service);
    const lines = [
      say("Hello Griffin IT Consulting,", "Hola Griffin IT Consulting,"), "",
      say("Name: ", "Nombre: ") + data.get("name"),
      say("Company: ", "Empresa: ") + data.get("company"),
      say("Email: ", "Correo: ") + data.get("email"),
      say("Service: ", "Servicio: ") + chosen(field.service),
      say("Package: ", "Paquete: ") + chosen(field.package),
      say("Budget: ", "Presupuesto: ") + chosen(field.budget),
      say("Target date: ", "Fecha objetivo: ") + (data.get("target") || say("To be confirmed", "Por definir"))
    ];
    if (isMeeting) lines.push(say("Proposed meeting: ", "Horario propuesto: ") + [data.get("meetingDate"), data.get("meetingTime"), data.get("zone")].join(" "));
    lines.push("", say("Goals:", "Objetivos:"), data.get("goals"), "", say("Thank you.", "Gracias."));
    return "To: emanuelgm1998@gmail.com\nSubject: " + subject + "\n\n" + lines.join("\n");
  }
  document.getElementById("copy-draft").addEventListener("click", async () => {
    // Consent is only needed to send through FormSubmit, not to copy a draft.
    field.consent.required = false;
    const valid = form.reportValidity();
    field.consent.required = true;
    if (!valid) return;
    try {
      await navigator.clipboard.writeText(draft());
      status.textContent = say("Draft copied. Paste it into your email app.", "Borrador copiado. Pégalo en tu correo.");
    } catch {
      status.textContent = say("The browser blocked copying. Write to emanuelgm1998@gmail.com.", "El navegador bloqueó la copia. Escribe a emanuelgm1998@gmail.com.");
    }
  });

  const booking = document.getElementById("booking-link");
  try {
    const url = new URL(window.GriffinContactSettings?.bookingUrl || "");
    if (url.protocol === "https:") { booking.href = url.href; booking.hidden = false; }
  } catch { /* No booking calendar has been configured. */ }
})();
