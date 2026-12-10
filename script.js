(() => {
  'use strict';
  const toggle = document.querySelector('.language-switch');
  const translated = [...document.querySelectorAll('[data-zh]')].map(element => ({
    element, en: element.innerHTML, zh: element.dataset.zh
  }));
  const metadata = {
    en: {title: 'Guiliang Zheng — A personal history', description: 'The personal website of Guiliang Zheng. A journey through mechanical engineering, electric vehicles, aerospace, robotics, and research.'},
    zh: {title: 'Guiliang Zheng — 个人经历', description: 'Guiliang Zheng 的个人网站，记录机械工程、电动汽车、航天、机器人与研究的经历。'}
  };
  let language = 'en';
  const setLanguage = (next, persist = true) => {
    language = next === 'zh' ? 'zh' : 'en';
    translated.forEach(({element, en, zh}) => { element.innerHTML = language === 'zh' ? zh : en; });
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.title = metadata[language].title;
    document.querySelector('meta[name="description"]').content = metadata[language].description;
    toggle.textContent = language === 'zh' ? 'EN' : '中文';
    toggle.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : 'Switch to Chinese');
    document.querySelector('nav').setAttribute('aria-label', language === 'zh' ? '主导航' : 'Main navigation');
    document.querySelector('.wordmark').setAttribute('aria-label', language === 'zh' ? 'Guiliang Zheng，首页' : 'Guiliang Zheng, home');
    document.querySelector('.portrait-frame img').alt = language === 'zh' ? 'Guiliang Zheng 的个人照片' : 'Portrait of Guiliang Zheng';
    document.querySelector('.robotics-art').setAttribute('aria-label', language === 'zh' ? '感知、规划、执行与反馈的机器人流程概念示意图' : 'Concept illustration of sensing, planning, acting, and observing in a robotics workflow');
    document.querySelector('.control-art').setAttribute('aria-label', language === 'zh' ? '目标与反馈曲线的概念示意，并非实测数据' : 'Conceptual target and feedback curves, not measured test results');
    if (persist) { try { localStorage.setItem('guiliang-site-language', language); } catch (_) { /* Storage can be unavailable in private browsers. */ } }
  };
  let saved = 'en';
  try { saved = localStorage.getItem('guiliang-site-language') || 'en'; } catch (_) { /* Keep the English default. */ }
  setLanguage(saved, false);
  toggle.hidden = false;
  toggle.addEventListener('click', () => setLanguage(language === 'en' ? 'zh' : 'en'));
  document.getElementById('year').textContent = new Date().getFullYear();

  const navLinks = [...document.querySelectorAll('nav a')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const visible = new Map();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => visible.set(entry.target.id, entry.isIntersecting));
      const active = sections.find(section => visible.get(section.id));
      navLinks.forEach(link => {
        if (active && link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, {rootMargin: '-15% 0px -40% 0px', threshold: 0});
    sections.forEach(section => observer.observe(section));
  }
})();
