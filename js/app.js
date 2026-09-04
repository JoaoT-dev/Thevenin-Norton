document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeToggle = document.querySelector('.theme-toggle');
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  const progressValue = document.getElementById('progress-value');
  const progressFill = document.getElementById('progress-fill');
  const rlSlider = document.getElementById('rl-slider');
  const rlValue = document.getElementById('rl-value');
  const powerOutput = document.getElementById('power-output');
  const pmaxInline = document.getElementById('pmax-inline');

  const storedTheme = localStorage.getItem('thevenin-theme');
  if (storedTheme === 'dark') {
    body.setAttribute('data-theme', 'dark');
    if (themeToggle) {
      themeToggle.innerHTML = '<span class="theme-icon">🌙</span>';
    }
  }

  const storedProgress = Number(localStorage.getItem('thevenin-progress') ?? '48');
  const progress = Number.isFinite(storedProgress) ? Math.min(100, Math.max(0, storedProgress)) : 48;

  if (progressValue && progressFill) {
    progressValue.textContent = `${Math.round(progress)}%`;
    progressFill.style.width = `${progress}%`;
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = body.getAttribute('data-theme') === 'dark';
      const nextTheme = isDark ? 'light' : 'dark';
      body.setAttribute('data-theme', nextTheme);
      localStorage.setItem('thevenin-theme', nextTheme);
      themeToggle.innerHTML = nextTheme === 'dark'
        ? '<span class="theme-icon">🌙</span>'
        : '<span class="theme-icon">☀️</span>';
    });
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (rlSlider && rlValue && powerOutput && pmaxInline) {
    const updatePowerDemo = () => {
      const vth = 12;
      const rth = 2000;
      const rl = Number(rlSlider.value);
      const il = calculateLoadCurrent(vth, rth, rl);
      const vl = calculateLoadVoltage(il, rl);
      const pl = calculateLoadPower(il, rl);
      const pMax = calculateMaximumPower(vth, rth);

      rlValue.textContent = `${formatNumber(rl, 0)} Ω`;
      pmaxInline.textContent = `${formatNumber(pMax, 2)} W`;
      powerOutput.textContent = `IL = ${formatNumber(il * 1000, 2)} mA, VL = ${formatNumber(vl, 2)} V, PL = ${formatNumber(pl * 1000, 2)} mW`;
    };

    rlSlider.addEventListener('input', updatePowerDemo);
    updatePowerDemo();
  }

  document.querySelectorAll('[data-progress]').forEach((item) => {
    item.addEventListener('click', () => {
      const addedProgress = Number(item.dataset.progress) || 0;
      const current = Number(localStorage.getItem('thevenin-progress') ?? '48');
      const next = Math.min(100, Math.max(0, current + addedProgress));
      localStorage.setItem('thevenin-progress', String(next));

      if (progressValue && progressFill) {
        progressValue.textContent = `${Math.round(next)}%`;
        progressFill.style.width = `${next}%`;
      }
    });
  });
});
