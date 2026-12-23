(function () {
  'use strict';

  const MOUNT_ID = 'mount-life';
  const ROOT_ID = 'life';

  const FALLBACK_CONTENT = {
    heading: 'Life',
    subtitle: '',
    sections: []
  };

  function getCurrentLang(hint) {
    const raw =
      hint ||
      (document.body && document.body.getAttribute('data-lang')) ||
      (window.SiteLang && typeof window.SiteLang.getLang === 'function' ? window.SiteLang.getLang() : '');
    return String(raw).toLowerCase() === 'zh' ? 'zh' : 'en';
  }

  function getLifeContent(lang) {
    if (lang === 'zh' && window.LIFE_CONTENT_ZH) {
      return window.LIFE_CONTENT_ZH;
    }

    if (window.LIFE_CONTENT_EN) {
      return window.LIFE_CONTENT_EN;
    }

    return FALLBACK_CONTENT;
  }

  function buildLifeInnerHTML(lang) {
    const data = getLifeContent(lang);
    const sections = Array.isArray(data.sections) ? data.sections : [];
    const sectionsHTML = sections
      .map((sec) => {
        const items = Array.isArray(sec.items) ? sec.items : [];
        const itemsHTML = items.map((item) => `<li>${item}</li>`).join('');
        return `
          <div class="section">
            <h2>${sec.title}</h2>
            <ul>${itemsHTML}</ul>
          </div>
        `;
      })
      .join('');

    const subtitleHTML = data.subtitle
      ? `<p class="life-subtitle">${data.subtitle}</p>`
      : '';

    return `
      <div class="life-heading">${data.heading}</div>
      ${subtitleHTML}
      ${sectionsHTML}
    `;
  }

  function refreshCursor(root) {
    if (root && window.CustomCursorAPI && typeof window.CustomCursorAPI.refresh === 'function') {
      window.CustomCursorAPI.refresh(root);
    }
  }

  function updateLifeLanguage(hint) {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;
    const container = root.querySelector('.container');
    if (!container) return;

    const lang = getCurrentLang(hint);
    container.innerHTML = buildLifeInnerHTML(lang);
    root.dataset.renderedLang = lang;
    refreshCursor(root);
  }

  function getMount() {
    return document.getElementById(MOUNT_ID) || document.body;
  }

  function renderLifePage() {
    const mount = getMount();
    let root = document.getElementById(ROOT_ID);

    if (!root) {
      const lang = getCurrentLang();
      mount.insertAdjacentHTML('beforeend', `
        <div id="life" data-rendered-lang="${lang}">
          <div class="container">
            ${buildLifeInnerHTML(lang)}
          </div>
        </div>
      `);
      refreshCursor(document.getElementById(ROOT_ID));
      return;
    }

    updateLifeLanguage();
  }

  function bindLangListener() {
    if (window.__lifeLangListenerBound) return;
    window.__lifeLangListenerBound = true;

    window.addEventListener('site:langchange', (evt) => {
      const lang = evt && evt.detail ? evt.detail.lang : '';
      updateLifeLanguage(lang);
    });
  }

  function init() {
    renderLifePage();
    bindLangListener();
  }

  window.Life = {
    init,
    renderLifePage
  };

  if (window.SitePages && typeof window.SitePages.register === 'function') {
    window.SitePages.register('life', {
      init() {
        init();
      },
      refresh() {
        init();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
