(() => {
  const form = document.getElementById('inquiry-form');
  const status = document.getElementById('status');
  const params = new URLSearchParams(location.search);
  const meeting = document.getElementById('meeting-fields');
  const toggle = document.getElementById('language');
  let lang = params.get('lang') === 'es' ? 'es' : 'en';
  try { form.elements.zone.value = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (_) {}

  if (params.get('mode') === 'meeting') form.elements.mode.value = 'meeting';
  const services = new Map([
    ['intelligent-finops','Cloud costs'], ['secure-cloud-foundation','AWS Terraform'],
    ['devsecops-platform','GitHub Actions'], ['container-platform','ECS Fargate'],
    ['serverless-saas-platform','Serverless SaaS'], ['cloud-security-platform','Cloud security'],
    ['ai-business-automation','Business automation']
  ]);
  const service = services.get(params.get('service')) || params.get('service');
  const plan = params.get('plan');
  if (Array.from(form.elements.plan.options).some(o => o.value === plan)) form.elements.plan.value = plan;
  if (service && Array.from(form.elements.service.options).some(o => o.value === service)) form.elements.service.value = service;
  function language() {
    const es = lang === 'es';
    document.documentElement.lang = lang;
    document.title = (es ? 'Contacto' : 'Contact') + ' | Emanuel G. Michea · Griffin IT Consulting';
    document.querySelectorAll('.brand, .back').forEach(a => a.href = es ? './?lang=es' : './');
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
    const choice = form.elements.plan.selectedOptions[0].textContent;
    const lines = es ? ['Hola Emanuel,','','Nombre: '+f.get('name'),'Empresa: '+f.get('company'),'Correo: '+f.get('email'),'Servicio: '+f.get('service'),'Plan: '+choice,'Fecha objetivo: '+(f.get('target') || 'Por definir')] :
      ['Hello Emanuel,','','Name: '+f.get('name'),'Company: '+f.get('company'),'Email: '+f.get('email'),'Service: '+f.get('service'),'Plan: '+choice,'Target date: '+(f.get('target') || 'To be confirmed')];
    if (f.get('budget')) lines.push((es ? 'Presupuesto: ' : 'Budget: ') + f.get('budget'));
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
