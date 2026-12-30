const root = document.documentElement;
const $ = (id) => document.getElementById(id);

// Theme: follows the system until the visitor picks one.
const themeButton = $('theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');

function savedTheme() {
  try { return localStorage.getItem('sumb-theme'); } catch { return null; }
}

function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
}

themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('sumb-theme', theme); } catch {}
  setTheme(theme);
});
systemDark.addEventListener('change', (event) => {
  if (!savedTheme()) setTheme(event.matches ? 'dark' : 'light');
});

// The nav becomes a pill once the page scrolls.
const onScroll = () => $('nav').classList.toggle('stuck', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });

// Copy the install command.
$('copy').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText($('cmd').textContent);
    button.textContent = 'Copied';
  } catch {
    getSelection().selectAllChildren($('cmd'));
    button.textContent = 'Press ⌘C';
  }
  setTimeout(() => { button.textContent = 'Copy'; }, 1800);
});

setTheme(root.dataset.theme);
onScroll();
