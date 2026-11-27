// Theme toggle, phone menu and the nav underline for the section in view.
const yr = document.getElementById('yr');
if (yr) yr.textContent = String(new Date().getFullYear());

/* light / dark toggle */
const themeBtn = document.getElementById('themeBtn') as HTMLButtonElement;
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
function isDark(){
  const t = document.documentElement.dataset.theme;
  return t ? t === 'dark' : darkQuery.matches;
}
function updateThemeLabel(){
  const label = isDark() ? 'Light background' : 'Dark background';
  themeBtn.setAttribute('aria-label', label);
  themeBtn.title = label;
}
themeBtn.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
  updateThemeLabel();
});
darkQuery.addEventListener('change', updateThemeLabel);
updateThemeLabel();

/* phone menu */
const menuBtn = document.getElementById('menuBtn') as HTMLButtonElement;
const mnav = document.getElementById('mnav') as HTMLElement;
function setMenu(open: boolean){
  mnav.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(mnav.hidden));
mnav.addEventListener('click', e => { if ((e.target as Element).closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!mnav.hidden) { setMenu(false); menuBtn.focus(); }
});
window.matchMedia('(min-width:701px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

/* underline the section you're in */
const links = document.querySelectorAll('.top-right nav a');
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
