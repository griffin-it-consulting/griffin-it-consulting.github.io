(() => {
  const form = document.getElementById('inquiry-form');
  const status = document.getElementById('status');
  const params = new URLSearchParams(location.search);
  const meeting = document.getElementById('meeting-fields');
  const toggle = document.getElementById('language');
  let lang = params.get('lang') === 'es' ? 'es' : 'en';
  try { form.elements.zone.value = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_) {}

  if (params.get('mode') === 'meeting') form.elements.mode.value = 'meeting';
  const service = params.get('service');
  if (service && Array.from(form.elements.service.options).some(o => o.value === service)) form.elements.service.value = service;
  function language() {
    const es = lang === 'es';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en][data-es]').forEach(n => n.textContent = es ? n.dataset.es : n.dataset.en);
    toggle.textContent = es ? 'English' : 'Español';
    toggle.setAttribute('aria-label', es ? 'Switch to English' : 'Cambiar a español');
    form.elements.goals.placeholder = es ? 'Describe la decisión o el resultado que necesitas.' : 'Describe the decision or outcome you need.';
    document.getElementById('sample-link').href = 'assets/reports/review-' + lang + '.html';
    const links = document.querySelectorAll('aside a[href^="services.html"]');
    links.forEach(a => a.href = 'services.html' + (es ? '?lang=es' : ''));
    status.textContent = '';
  }
  function mode() {
    const active = form.elements.mode.value === 'meeting';
    meeting.hidden = !active;
    ['meetingDate','meetingTime','zone'].forEach(n => form.elements[n].required = active);
  }
  toggle.addEventListener('click', () => {
    lang = lang === 'es' ? 'en' : 'es'; language();
    const url = new URL(location.href);
    if (lang === 'es') url.searchParams.set('lang','es'); else url.searchParams.delete('lang');
    history.replaceState(null,'',url);
  });
  form.querySelectorAll('[name="mode"]').forEach(n => n.addEventListener('change', mode));
  function draft() {
    const f = new FormData(form), es = lang === 'es', isMeeting = f.get('mode') === 'meeting';
    const subject = (isMeeting ? (es ? 'Solicitud de reunión' : 'Meeting request') : (es ? 'Consulta de proyecto' : 'Project inquiry')) + ' | ' + f.get('service');
    const lines = es ? ['Hola Griffin IT Consulting,','','Nombre: '+f.get('name'),'Empresa: '+f.get('company'),'Correo: '+f.get('email'),'Servicio: '+f.get('service'),'Presupuesto: '+(f.get('budget') || 'Por conversar'),'Fecha objetivo: '+(f.get('target') || 'Por definir')] :
      ['Hello Griffin IT Consulting,','','Name: '+f.get('name'),'Company: '+f.get('company'),'Email: '+f.get('email'),'Service: '+f.get('service'),'Budget: '+(f.get('budget') || 'To discuss'),'Target date: '+(f.get('target') || 'To be confirmed')];
    if (isMeeting) lines.push((es ? 'Horario propuesto: ' : 'Proposed meeting: ') + f.get('meetingDate') + ' ' + f.get('meetingTime') + ' ' + f.get('zone'));
    lines.push('',es ? 'Objetivos:' : 'Goals:',f.get('goals'),'',es ? 'Gracias.' : 'Thank you.');
    return {subject,body:lines.join(String.fromCharCode(10))};
  }
  form.addEventListener('submit', e => {
    if (!form.reportValidity()) { e.preventDefault(); return; }
    status.textContent = lang === 'es' ? 'Enviando consulta…' : 'Sending inquiry…';
  });
  const booking = document.getElementById('booking-link');
  const bookingUrl = window.GriffinContactSettings?.bookingUrl || '';
  try {
    const url = new URL(bookingUrl);
    if (url.protocol === 'https:') { booking.href = url.href; booking.hidden = false; }
  } catch (_) {}
  document.getElementById('copy-draft').addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const d = draft(), nl = String.fromCharCode(10), text = 'To: emanuelgm1998@gmail.com' + nl + 'Subject: ' + d.subject + nl + nl + d.body;
    try { await navigator.clipboard.writeText(text); status.textContent = lang === 'es' ? 'Borrador copiado.' : 'Draft copied.'; }
    catch (_) { status.textContent = lang === 'es' ? 'No se pudo copiar. Usa Preparar correo.' : 'Copy failed. Use Prepare email.'; }
  });
  language(); mode();
})();