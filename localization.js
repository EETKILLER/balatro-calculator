const languageSelect = document.getElementById('languageSelect');
const savedLanguage = localStorage.getItem('balatro-calculator-language');
let calculatorLanguage = savedLanguage === 'en' || savedLanguage === 'zh-CN'
  ? savedLanguage
  : preferredLanguage();

function preferredLanguage() {
  for (const language of navigator.languages) {
    if (/^en(?:-|$)/i.test(language)) return 'en';
    if (/^zh(?:$|-(?:Hans|CN|SG)(?:-|$))/i.test(language)) return 'zh-CN';
  }
  return 'en';
}

const modifierLabels = Array.from(document.querySelectorAll('.modifierName .descContent'), name => {
  const description = name.closest('.tooltiptext').querySelector('.desc .descContent');
  return { name, description, englishName: name.textContent, englishDescription: description.innerHTML };
});

function translate(text) {
  return calculatorLanguage === 'zh-CN' ? zhCN[text] ?? text : text;
}

function levelLabel(level) {
  return calculatorLanguage === 'zh-CN' ? `${level} 级` : `lvl.${level}`;
}

function localizePage() {
  document.documentElement.lang = calculatorLanguage;
  document.title = translate('Balatro Calculator');
  languageSelect.value = calculatorLanguage;
  languageSelect.setAttribute('aria-label', translate('Language'));

  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.dataset.i18n ||= element.textContent;
    element.textContent = translate(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll('[data-i18n-title]')) {
    element.title = translate(element.dataset.i18nTitle);
  }
  document.getElementById('SearchVal').placeholder = translate('Joker Name');

  for (const { name, description, englishName, englishDescription } of modifierLabels) {
    name.textContent = translate(englishName);
    description.innerHTML = calculatorLanguage === 'zh-CN' ? zhModifiers[englishName]() : englishDescription;
  }
}
