// Language switch shared by all pages. English is the text in the HTML;
// each page passes the other languages: { uk: { key: 'text' }, es: {…}, pt: {…}, de: {…} }.
function initLanguages(T) {
  const nodes = [...document.querySelectorAll('[data-t]')];
  const buttons = [...document.querySelectorAll('.langs button')];
  const common = {
    uk: { mailH: 'Напиши нам', pol: 'Політика конфіденційності' },
    es: { mailH: 'Escríbenos', pol: 'Política de privacidad' },
    pt: { mailH: 'Fale com a gente', pol: 'Política de Privacidade' },
    de: { mailH: 'Schreib uns', pol: 'Datenschutzerklärung' },
  };
  const texts = { en: {} };
  for (const n of nodes) texts.en[n.dataset.t] = n.textContent;
  for (const l of Object.keys(common)) texts[l] = { ...texts.en, ...common[l], ...T[l] };

  function setLang(l) {
    document.documentElement.lang = l === 'pt' ? 'pt-BR' : l;
    for (const n of nodes) n.textContent = texts[l][n.dataset.t];
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.l === l));
    for (const a of document.querySelectorAll('.policy')) a.href = 'https://jard-z.github.io/core-guard-privacy/#' + (l === 'de' ? 'en' : l); // no German policy yet
  }
  for (const b of buttons) b.onclick = () => {
    setLang(b.dataset.l);
    try { localStorage.setItem('site.lang', b.dataset.l); } catch { /* storage unavailable */ }
  };
  // Another language opens only if the visitor picked it here before.
  let saved = null;
  try { saved = localStorage.getItem('site.lang'); } catch { /* storage unavailable */ }
  setLang(saved && Object.hasOwn(texts, saved) ? saved : 'en');
}
