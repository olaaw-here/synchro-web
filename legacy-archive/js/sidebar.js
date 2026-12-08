(() => {
  const app = document.getElementById('app');
  const collapseBtn = document.getElementById('collapseBtn');
  const menuBtn = document.getElementById('menuBtn');
  const scrim = document.getElementById('scrim');
  if (!app || !collapseBtn) return;

  const setOpen = (open) => app.classList.toggle('is-open', open);
  const setCollapsed = (collapsed) => {
    app.classList.toggle('is-collapsed', collapsed);
    collapseBtn.setAttribute('aria-expanded', String(!collapsed));
    const label = collapseBtn.querySelector('span');
    if (label) label.textContent = collapsed ? '››' : '‹‹';
  };

  menuBtn?.addEventListener('click', () => setOpen(true));
  scrim?.addEventListener('click', () => setOpen(false));
  collapseBtn.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 1023px)').matches) {
      setOpen(false);
    } else {
      setCollapsed(!app.classList.contains('is-collapsed'));
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
})();
