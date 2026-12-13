(() => {
  const storageKey = 'learn-with-ajinkya-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch {
    // The system preference still applies when storage is unavailable.
  }

  function applyTheme() {
    root.dataset.theme = preference || (systemTheme.matches ? 'dark' : 'light');
  }

  applyTheme();
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('themeToggle');

    function syncButton() {
      const dark = root.dataset.theme === 'dark';
      button.setAttribute('aria-pressed', String(dark));
      button.firstElementChild.textContent = dark ? '☀' : '☾';
    }

    button.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the chosen theme for this page.
      }
      applyTheme();
      syncButton();
    });

    systemTheme.addEventListener('change', () => {
      applyTheme();
      syncButton();
    });

    syncButton();
    button.hidden = false;
  });
})();
