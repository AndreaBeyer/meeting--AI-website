const button = document.getElementById('language');
let language = 'fr';
button.addEventListener('click', () => {
  language = language === 'fr' ? 'en' : 'fr';
  document.documentElement.lang = language;
  document.querySelectorAll('[data-fr][data-en]').forEach((element) => {
    element.textContent = element.dataset[language];
  });
  button.textContent = language === 'fr' ? 'EN' : 'FR';
  document.title = language === 'fr' ? 'Meeting AI — Vos réunions, plus claires' : 'Meeting AI — Make meetings clear';
});
