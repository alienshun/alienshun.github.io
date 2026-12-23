(function () {
  'use strict';

  const MOUNT_ID = 'mount-life';
  const ROOT_ID = 'life';

  const LIFE_CONTENT = {
    zh: {
      heading: '人生',
      subtitle: '一些喜欢的声音与影像。',
      sections: [
        {
          title: '音乐',
          items: ['周杰伦']
        },
        {
          title: '电影',
          items: ['《星际穿越》', '《信条》']
        }
      ]
    },
    en: {
      heading: 'Life',
      subtitle: 'A few favorite sounds and films.',
      sections: [
        {
          title: 'Music',
          items: ['Jay Chou']
        },
        {
          title: 'Movies',
          items: ['<em>Interstellar</em>', '<em>Tenet</em>']
        }
      ]
    }
  };

  function getCurrentLang(hint) {
    const raw =
      hint ||
      (document.body && document.body.getAttribute('data-lang')) ||
      (window.SiteLang && typeof window.SiteLang.getLang === 'function' ? window.SiteLang.getLang() : '');
    return String(raw).toLowerCase() === 'zh' ? 'zh' : 'en';
  }

  function buildLifeInnerHTML(lang) {
    const data = LIFE_CONTENT[lang] || LIFE_CONTENT.en;
    const sectionsHTML = data.sections
      .map((sec) => {
        const itemsHTML = sec.items.map((item) => `<li>${item}</li>`).join('');
        return `
          <div class="section">
            <h2>${sec.title}</h2>
            <ul>${itemsHTML}</ul>
          </div>
        `;
      })
      .join('');

    return `
      <div class="life-heading">${data.heading}</div>
      <p style="text-align:center;color:var(--muted);margin:-10px 0 24px;">${data.subtitle}</p>
      ${sectionsHTML}
    `;
  }

  function updateLifeLanguage(hint) {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;
    const container = root.querySelector('.container');
    if (!container) return;

    const lang = getCurrentLang(hint);
    container.innerHTML = buildLifeInnerHTML(lang);
    root.dataset.renderedLang = lang;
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
          <button id="toggle-btn-life">
            <span><i class="fas fa-sun"></i></span>
          </button>
          <div id="clock-life">GMT+8 00:00</div>

          <div class="container">
            ${buildLifeInnerHTML(lang)}
          </div>

          <a href="#" class="back-btn" id="life-back-btn">
            <i class="fas fa-arrow-left"></i>
          </a>
        </div>
      `);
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