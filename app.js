// eAbhiSoft Landing Page Interactions
// Theme switcher (Dark / Light), Material 3 Segmented Control, and Scroll Reveal

(() => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');

  // 1. Initialize Theme (saved preference -> system preference -> dark default)
  const savedTheme = localStorage.getItem('eabhisoft-theme');
  const systemPrefersLight =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: light)').matches;
  const initialTheme =
    savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : systemPrefersLight
        ? 'light'
        : 'dark';
  applyTheme(initialTheme);

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeLabel) {
      themeLabel.textContent = theme === 'dark' ? 'Dark' : 'Light';
    }
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(theme === 'light'));
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('eabhisoft-theme', next);
    });
  }

  // 2. Material 3 Segmented Control (Distributed Studio vs Campus Micro-Finance)
  const segButtons = document.querySelectorAll('.seg-btn');
  const panels = {
    studio: document.getElementById('panel-studio'),
    finance: document.getElementById('panel-finance'),
  };

  segButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      segButtons.forEach((b) => {
        const isActive = b.dataset.mode === mode;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      Object.entries(panels).forEach(([key, panel]) => {
        if (panel) panel.classList.toggle('active', key === mode);
      });
    });
  });

  // 3. Smooth Scroll Reveal via IntersectionObserver (respecting reduced motion)
  const revealEls = document.querySelectorAll('.reveal');
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
