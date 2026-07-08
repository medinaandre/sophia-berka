// =========================
// CONFIGURAÇÃO i18n
// =========================

const languageButtons = document.querySelectorAll('.language-button');

let currentLanguage = 'pt';

// =========================
// TROCA DE IDIOMA
// =========================

async function changeLanguage(language) {

  currentLanguage = language;

  // REMOVE ACTIVE
  languageButtons.forEach(button => {
    button.classList.remove('active');
  });

  // ADD ACTIVE
  document
    .querySelector(`[data-lang="${language}"]`)
    .classList.add('active');

  // FUTURA INTEGRAÇÃO JSON
  try {

    const response = await fetch(`./locales/${language}.json`);

    const translations = await response.json();

    applyTranslations(translations);

  } catch (error) {

    console.log(
      `Arquivo de tradução (${language}.json) ainda não criado.`
    );

  }

}

// =========================
// APLICA TRADUÇÕES
// =========================

function applyTranslations(translations) {

  const elements = document.querySelectorAll('[data-i18n]');

  elements.forEach(element => {

    const key = element.getAttribute('data-i18n');

    const keys = key.split('.');

    let value = translations;

    keys.forEach(k => {
      value = value?.[k];
    });

    if (value) {

      element.innerHTML = value.replace(/\n/g, '<br>');

    }

  });

}

// =========================
// EVENTOS
// =========================

languageButtons.forEach(button => {

  button.addEventListener('click', () => {

    const language = button.dataset.lang;

    changeLanguage(language);

  });

});

// =========================
// IDIOMA INICIAL
// =========================

changeLanguage(currentLanguage);


// =========================
// PERGUNTAS FREQUENTES
// =========================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // fecha todos
    faqItems.forEach((faq) => {
      faq.classList.remove('active');
    });

    // se não estava aberto, abre
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// =========================
// SLIDE DEPOIMENTOS
// =========================

const slider = document.querySelector('.testimonials-slider');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

  const scrollAmount = 380;

  nextBtn.addEventListener('click', () => {
    slider.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  });

  prevBtn.addEventListener('click', () => {
    slider.scrollBy({
      left: -scrollAmount,
      behavior: 'smooth'
    });
  });