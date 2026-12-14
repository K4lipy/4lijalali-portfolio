const switcher = document.getElementById('langSwitch');
let language = 'fa';
function setLanguage(next) {
  language = next;
  const isEnglish = next === 'en';
  document.documentElement.lang = isEnglish ? 'en' : 'fa';
  document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
  document.body.classList.toggle('en', isEnglish);
  document.querySelectorAll('[data-fa][data-en]').forEach((el) => {
    el.innerHTML = isEnglish ? el.dataset.en : el.dataset.fa;
  });
  switcher.textContent = isEnglish ? 'FA' : 'EN';
}
switcher.addEventListener('click', () => setLanguage(language === 'fa' ? 'en' : 'fa'));
document.getElementById('year').textContent = new Date().getFullYear();
