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
 }
 // English is the main language. Spanish opens only with ?lang=es, as on the other pages.
 apply(new URLSearchParams(location.search).get('lang') === 'es');
 button.addEventListener('click', () => {
  const es = document.documentElement.lang !== 'es', url = new URL(location.href);
  apply(es);
  if (es) url.searchParams.set('lang', 'es'); else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
 });
})();
