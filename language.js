const languageButton = document.querySelector('.language');

function setLanguage(language) {
  const isChinese = language === 'zh-Hans';
  document.documentElement.lang = language;
  document.title = isChinese ? 'LessonDocket | 课程记录与账单' : 'LessonDocket | Lesson records and billing';
  languageButton.textContent = isChinese ? 'EN' : '简中';
  languageButton.setAttribute('aria-label', isChinese ? '切换到英文' : 'Switch to Simplified Chinese');
  document.querySelector('nav').setAttribute('aria-label', isChinese ? '主导航' : 'Main navigation');
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem('lessondocket-language');
} catch {
  savedLanguage = null;
}
setLanguage(savedLanguage === 'zh-Hans' || savedLanguage === 'en'
  ? savedLanguage
  : (navigator.language.startsWith('zh') ? 'zh-Hans' : 'en'));
languageButton.hidden = false;
languageButton.addEventListener('click', () => {
  const language = document.documentElement.lang === 'en' ? 'zh-Hans' : 'en';
  setLanguage(language);
  try {
    localStorage.setItem('lessondocket-language', language);
  } catch {
    // Language still changes for this visit.
  }
});
