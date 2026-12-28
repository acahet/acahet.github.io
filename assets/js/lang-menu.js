const menu = document.querySelector('.lang-menu');
if (menu) {
  const summary = menu.querySelector('summary');
  const close = (refocus) => { menu.open = false; if (refocus) summary.focus(); };
  menu.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { e.preventDefault(); close(true); } });
  document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) close(false); });
  menu.addEventListener('focusout', (e) => { if (menu.open && e.relatedTarget && !menu.contains(e.relatedTarget)) close(false); });
}
