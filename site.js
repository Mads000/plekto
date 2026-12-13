// Plekto-Website: Sprache (DE/EN), weiches Einblenden beim Scrollen.
(() => {
  // Sprache: Deutsch steht im HTML, Englisch in data-en. Wahl wird gemerkt.
  const btn = document.getElementById('lang');
  const els = [...document.querySelectorAll('[data-en]')];
  els.forEach((el) => { el.dataset.de = el.innerHTML; });
  const setLang = (l) => {
    document.documentElement.lang = l;
    els.forEach((el) => { el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.de; });
    if (btn) btn.textContent = l === 'en' ? 'DE' : 'EN';
    try { localStorage.setItem('plekto-site-lang', l); } catch { /* egal */ }
  };
  let saved = null;
  try { saved = localStorage.getItem('plekto-site-lang'); } catch { /* egal */ }
  const start = saved || (/^de\b/i.test(navigator.language || 'de') ? 'de' : 'en');
  if (start === 'en' && els.length) setLang('en');
  btn?.addEventListener('click', () => setLang(document.documentElement.lang === 'en' ? 'de' : 'en'));

  // Einblenden
  const io = 'IntersectionObserver' in window && new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
})();
