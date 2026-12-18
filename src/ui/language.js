import { $, $$ } from './dom.js';
import { language, setLanguage, t } from '../i18n.js';

export function bindLanguage(app) {
  const button = $('#language');
  const labels = $$('[data-de]').map(node => [node, node.textContent]);
  const key = 'squeak-launch.language';
  try {
    setLanguage(localStorage.getItem(key));
  } catch { /* Storage is optional. */ }

  function render() {
    // Localize only the untouched blank template. Imported levels always have cells.
    const draft = app.editor;
    if (!draft.dirty && draft.cells.size === 0 && draft.revision === 0) {
      draft.name = t('My Level');
    }
    document.documentElement.lang = language;
    document.title = t('Squeak Launch — a mouse-routing puzzle', 'Squeak Launch — ein Mäuse-Labyrinth');
    button.title = t('Deutsch', 'English');
    button.setAttribute('aria-label', t('Switch to German', 'Auf Englisch umschalten'));
    for (const [node, english] of labels) node.textContent = t(english, node.dataset.de);
    for (const list of $$('.help ul')) list.hidden = list.lang !== language;
    $('#saved-count').title = t('Saved mice / total mice', 'Gerettete Mäuse / alle Mäuse');
    $('[data-for="mouse"]').ariaLabel = t('Mouse initial direction', 'Startrichtung der Maus');
    $('[data-for="cat"]').ariaLabel = t('Cat initial direction', 'Startrichtung der Katze');
  }

  button.addEventListener('click', (event) => {
    setLanguage(language === 'en' ? 'de' : 'en');
    try {
      localStorage.setItem(key, language);
    } catch { /* The switch still works for this visit. */ }
    render();
    app.refresh();
    $('#toast').textContent = '';
    if (event.detail > 0) button.blur();
  });
  render();
}
