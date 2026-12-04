const root = document.documentElement;
const button = document.getElementById('theme-toggle');
const storedTheme = window.localStorage.getItem('week14-theme');
const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

function applyTheme(theme) {
  root.dataset.theme = theme;
  button.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
  button.title = `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`;
  button.querySelector('span').textContent = theme === 'light' ? '☾' : '☀';
}

applyTheme(storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : systemPrefersLight ? 'light' : 'dark');
button.addEventListener('click', () => {
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  window.localStorage.setItem('week14-theme', theme);
  applyTheme(theme);
});
