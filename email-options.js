(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'contact-picker';
  dialog.setAttribute('aria-labelledby','contact-picker-title');
  dialog.innerHTML = `<div class="contact-picker-inner">
    <button class="picker-close" type="button" aria-label="Close">×</button>
    <p class="picker-kicker">GRIFFIN IT CONSULTING</p>
    <h2 id="contact-picker-title"></h2><p class="picker-description"></p>
    <div class="picker-options"></div>
    <div class="picker-copy"><span>emanuelgm1998@gmail.com</span><button type="button" class="copy-address"></button></div>
    <p class="picker-status" role="status"></p>
  </div>`;
  document.body.append(dialog);
  const style = document.createElement('style');
  style.textContent = `
  .contact-picker{color-scheme:dark;background:#0c1420;color:#f4f6f9;border:1px solid #35445a;border-radius:16px;width:min(440px,calc(100% - 32px));max-height:calc(100% - 32px);padding:0;box-shadow:0 24px 90px #0008;font:16px/1.5 system-ui,sans-serif}
  .contact-picker::backdrop{background:#050910bb}
  .contact-picker-inner{padding:28px;position:relative}
  .contact-picker h2{font:650 25px/1.2 system-ui,sans-serif;margin:8px 0 10px;color:#f4f6f9}
  .contact-picker p{color:#b7c4d5;margin:0}
  .contact-picker .picker-kicker{color:#e6bd77;font-size:11px;font-weight:700;letter-spacing:.15em}
  .contact-picker .picker-close{position:absolute;right:15px;top:12px;background:transparent;color:#b7c4d5;border:0;font-size:25px;cursor:pointer}
  .picker-options{display:grid;gap:8px;margin:20px 0}
  .picker-options a{display:block;padding:10px 14px;border:1px solid #35445a;border-radius:8px;color:#f4f6f9;background:#111c2e;text-decoration:none;font-weight:600}
  .picker-options a:hover,.picker-options a:focus-visible{border-color:#e6bd77;color:#e6bd77}
  .picker-copy{border-top:1px solid #35445a;padding-top:14px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:13px;color:#b7c4d5}
  .copy-address{background:none;border:1px solid #52627a;border-radius:6px;padding:6px 9px;color:#e6bd77;cursor:pointer}
  .picker-status{font-size:13px;min-height:1.5em;margin-top:8px!important}
  `;
  document.head.append(style);
  const opts = dialog.querySelector('.picker-options');
  const close = dialog.querySelector('.picker-close');
  const copy = dialog.querySelector('.copy-address');
  const status = dialog.querySelector('.picker-status');
  let trigger, es;
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { if(trigger) trigger.focus(); });
  dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('emanuelgm1998@gmail.com'); status.textContent = es ? 'Dirección copiada.' : 'Email address copied.'; }
    catch (_) { status.textContent = 'emanuelgm1998@gmail.com'; }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const raw = a.getAttribute('href');
    let to, subject = '', body = '';
    try {
      if (raw.toLowerCase().startsWith('mailto:')) {
        const u = new URL(raw);
        to = decodeURIComponent(u.pathname);
        subject = u.searchParams.get('subject') || '';
        body = u.searchParams.get('body') || '';
      } else {
        const u = new URL(raw,location.href);
        if (u.hostname !== 'mail.google.com') return;
        to = u.searchParams.get('to');
        subject = u.searchParams.get('su') || '';
        body = u.searchParams.get('body') || '';
      }
      if (!to || to.toLowerCase() !== 'emanuelgm1998@gmail.com') return;
    } catch (_) { return; }
    if (!dialog.showModal) return;
    e.preventDefault(); trigger = a; es = document.documentElement.lang === 'es';
    if (!subject) subject = es ? 'Consulta de proyecto | Griffin IT Consulting' : 'Project inquiry | Griffin IT Consulting';
    if (!body) body = es ? 'Hola Griffin IT Consulting,\n\nMe gustaría conversar sobre un proyecto.\n\nEmpresa / nombre:\nServicio de interés:\nObjetivo:\nFecha objetivo:\n\nGracias.' : 'Hello Griffin IT Consulting,\n\nI would like to discuss a project.\n\nCompany / name:\nService of interest:\nObjective:\nTarget date:\n\nThank you.';
    dialog.querySelector('h2').textContent = es ? 'Elige tu correo' : 'Choose your email app';
    dialog.querySelector('.picker-description').textContent = es ? 'Abre un borrador con tu consulta preparada.' : 'Open a draft with your inquiry ready to edit.';
    close.setAttribute('aria-label',es ? 'Cerrar' : 'Close');
    copy.textContent = es ? 'Copiar correo' : 'Copy email';
    status.textContent = '';
    const query = obj => new URLSearchParams(obj).toString();
    const providers = [
      ['Gmail','https://mail.google.com/mail/?'+query({view:'cm',fs:'1',to,su:subject,body})],
      ['Outlook','https://outlook.live.com/mail/0/deeplink/compose?'+query({to,subject,body})],
      ['Yahoo Mail','https://compose.mail.yahoo.com/?'+query({to,subject,body})],
      [es ? 'Aplicación predeterminada' : 'Default email app','mailto:'+to+'?'+query({subject,body})]
    ];
    opts.replaceChildren();
    providers.forEach(([name,url]) => {
      const link = document.createElement('a'); link.textContent = name; link.href = url;
      if (!url.startsWith('mailto:')) { link.target='_blank'; link.rel='noopener'; }
      link.addEventListener('click', () => dialog.close());
      opts.append(link);
    });
    dialog.showModal();
  });
})();
