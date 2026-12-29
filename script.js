const themeToggle = document.querySelector('#theme-toggle');
const printButton = document.querySelector('#print-cv');

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeToggle.textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
});

printButton.addEventListener('click', () => window.print());
document.querySelector('#year').textContent = new Date().getFullYear();
