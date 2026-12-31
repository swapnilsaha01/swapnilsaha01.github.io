/* Progressive enhancement: navigation is available without JS. */
document.documentElement.classList.add('js-ready');
const button = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
if (button && navigation) {
  const close = () => { navigation.classList.remove('is-open'); button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', 'Open navigation'); };
  button.addEventListener('click', () => {
    const opened = navigation.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(opened));
    button.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') { const wasOpen = navigation.classList.contains('is-open'); close(); if (wasOpen) button.focus(); } });
  window.matchMedia('(min-width: 821px)').addEventListener('change', event => { if (event.matches) close(); });
}
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
/* The HTML CV remains available until a PDF is added. Never expose a missing PDF. */
const availablePDF = async url => {
  if (location.protocol === 'file:') return false;
  try {
    const response = await fetch(url, { method: 'HEAD', credentials: 'same-origin' });
    return response.ok && (response.headers.get('content-type') || '').toLowerCase().includes('application/pdf');
  } catch { return false; }
};
const pdfChecks = new Map();
const checkPDF = url => {
  const absolute = new URL(url, document.baseURI).href;
  if (!pdfChecks.has(absolute)) pdfChecks.set(absolute, availablePDF(absolute));
  return pdfChecks.get(absolute);
};
document.querySelectorAll('[data-cv-link]').forEach(async link => {
  if (await checkPDF(link.dataset.pdf)) { link.href = link.dataset.pdf; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
});
document.querySelectorAll('[data-optional-pdf]').forEach(async link => {
  if (await checkPDF(link.getAttribute('href'))) link.hidden = false;
});
