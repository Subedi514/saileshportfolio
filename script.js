(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('sailesh-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  const paintTheme = () => {
    const light = root.dataset.theme === 'light';
    themeToggle.querySelector('.theme-icon').textContent = light ? '☾' : '☼';
    themeToggle.querySelector('.theme-label').textContent = light ? 'Dark' : 'Light';
    document.querySelector('meta[name="theme-color"]').content = light ? '#f4f3ed' : '#101817';
    themeToggle.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} mode`);
  };
  paintTheme();
  themeToggle.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; localStorage.setItem('sailesh-portfolio-theme', root.dataset.theme); paintTheme(); });

  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuToggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); }));

  document.querySelectorAll('.tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.toggle('active', panel.id === tab.dataset.tab));
  }));

  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const progress = document.getElementById('progress');
  const updateProgress = () => { const max = document.documentElement.scrollHeight - innerHeight; progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`; };
  addEventListener('scroll', updateProgress, { passive: true }); updateProgress();
  document.getElementById('year').textContent = new Date().getFullYear();

  // Highlight the current section in the navigation.
  const sections = [...document.querySelectorAll('main section[id]')];
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => navObserver.observe(section));

  // Original Google Apps Script endpoint from the supplied portfolio.
  const scriptURL = 'https://script.google.com/macros/s/AKfycby38kqhmVsGbkU3I4-LpsdTILzlppNxYl0lADziE1XKi_DbaVKrNy7dGD0ESuk8Za_i/exec';
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true; button.style.opacity = '.65'; status.textContent = 'Sending your message…';
    try {
      const response = await fetch(scriptURL, { method: 'POST', body: new FormData(form) });
      if (!response.ok) throw new Error('Form submission failed');
      status.textContent = 'Thanks! Your message has been submitted.'; form.reset();
    } catch (err) {
      status.textContent = 'Could not send right now. Please email Subedisailesh514@gmail.com directly.';
    } finally { button.disabled = false; button.style.opacity = '1'; }
  });
})();
