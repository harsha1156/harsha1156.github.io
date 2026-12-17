// Footer year updates automatically
document.getElementById('year').textContent = new Date().getFullYear();

const root = document.documentElement;
const themeButton = document.getElementById('theme-btn');
const menuToggle = document.getElementById('menu-toggle');

// Apply a theme and update the button text
function setTheme(theme) {
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    themeButton.textContent = 'Light mode';
  } else {
    root.removeAttribute('data-theme');
    themeButton.textContent = 'Dark mode';
  }
}

// Load the saved theme (storage can be blocked, so wrap it in try/catch)
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved === 'dark' ? 'dark' : 'light');

// Toggle the theme when the button is clicked
themeButton.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Close the mobile menu after choosing a link
document.querySelectorAll('.nav ul a').forEach((link) => {
  link.addEventListener('click', () => { menuToggle.checked = false; });
});
