(() => {
 const button = document.getElementById('language-toggle');
 const nodes = document.querySelectorAll('[data-en][data-es]');
 const links = document.querySelectorAll('[data-en-href][data-es-href]');
 function apply(es) {
  document.documentElement.lang = es ? 'es' : 'en';
  nodes.forEach(n => n.textContent = es ? n.dataset.es : n.dataset.en);
   links.forEach(a => a.href = es ? a.dataset.esHref : a.dataset.enHref);
  button.textContent = es ? 'English' : 'Español';
  button.setAttribute('aria-pressed', String(es));
  button.setAttribute('aria-label', es ? 'Switch to English' : 'Switch to Spanish');
  try { localStorage.setItem('griffin-services-language', es ? 'es' : 'en'); } catch (_) {}
 }
 let initial = new URLSearchParams(location.search).get('lang');
 if (!initial) { try { initial = localStorage.getItem('griffin-services-language'); } catch (_) {} }
 apply(initial === 'es');
 button.addEventListener('click', () => apply(document.documentElement.lang !== 'es'));
})();
