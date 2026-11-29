// troca de idioma PT / EN
const cvFiles = {
  pt: 'Gabrielle_Cunha_QA_CV_PT.pdf',
  en: 'Gabrielle_Cunha_QA_CV_EN.pdf'
};

function setLang(lang) {
  document.querySelectorAll('[data-pt]').forEach(el => {
    const text = el.getAttribute('data-' + lang);
    if (text) el.textContent = text;
  });

  document.getElementById('cv-link').href = cvFiles[lang];
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.getElementById('btn-pt').setAttribute('aria-pressed', lang === 'pt');
  document.getElementById('btn-en').setAttribute('aria-pressed', lang === 'en');

  try { localStorage.setItem('lang', lang); } catch (e) {}
}

document.getElementById('btn-pt').addEventListener('click', () => setLang('pt'));
document.getElementById('btn-en').addEventListener('click', () => setLang('en'));

// abre no idioma que a pessoa escolheu da última vez
let saved = null;
try { saved = localStorage.getItem('lang'); } catch (e) {}
if (saved === 'en') setLang('en');
