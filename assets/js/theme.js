const button = document.getElementById('theme-toggle');
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === 'dark';
  button.textContent = dark ? '☀' : '◐';
  const label = dark ? button.dataset.labelLight : button.dataset.labelDark;
  button.setAttribute('aria-label', label || (dark ? 'Switch to light theme' : 'Switch to dark theme'));
  button.title = button.getAttribute('aria-label');
}
if (button) {
  updateThemeButton();
  button.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (_) {}
    updateThemeButton();
  });
}
