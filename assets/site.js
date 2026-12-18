(() => {
  const langBtn = document.querySelector('.lang-toggle');
  let lang = 'en';

  function applyLanguage(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title = lang === 'en' ? 'Guojun Xu | Academic Homepage' : '许国骏 | 个人学术主页';
    document.querySelectorAll('[data-en]').forEach((el) => {
      const value = el.dataset[lang];
      if (value !== undefined) {
        el.textContent = value;
      }
    });
    if (langBtn) {
      langBtn.querySelectorAll('span').forEach((span, idx) => {
        span.classList.toggle('active', (lang === 'en' && idx === 0) || (lang === 'zh' && idx === 1));
      });
    }
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLanguage(lang === 'en' ? 'zh' : 'en');
    });
  }

  // Publication category filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const pubItems = document.querySelectorAll('.pub-item');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
      pubItems.forEach((item) => {
        const show = target === 'all' || item.dataset.type === target;
        item.hidden = !show;
      });
    });
  });

  // BibTeX toggle & copy
  document.querySelectorAll('.bib-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.pub-content');
      const panel = card ? card.querySelector('.bib-panel') : null;
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });

  document.querySelectorAll('.bib-copy').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const panel = btn.closest('.bib-panel');
      const code = panel ? panel.querySelector('code') : null;
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        btn.textContent = lang === 'en' ? 'Copied!' : '已复制';
        setTimeout(() => {
          btn.textContent = btn.dataset[lang] || 'Copy';
        }, 1600);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  });

  // Active nav highlight on scroll
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function updateActiveNav() {
    if (!sections.length) return;
    if (window.scrollY < 100) {
      navLinks.forEach((a, i) => a.classList.toggle('active', i === 0));
      return;
    }
    let currentId = '#' + sections[0].id;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 140) {
        currentId = '#' + sec.id;
      }
    }
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === currentId));
  }

  updateActiveNav();
  window.addEventListener('scroll', updateActiveNav, { passive: true });
})();
