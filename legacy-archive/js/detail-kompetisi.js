y(() => {
  const posters = ['v106_2624.png','v106_2673.png','v106_2722.png','v106_2771.png','v106_2820.png'];
  const id = Math.max(1, Math.min(5, Number(new URLSearchParams(location.search).get('id')) || 1));
  const poster = posters[id - 1];
  const detailPoster = document.getElementById('detailPoster');
  if (id > 1) {
    detailPoster.src = `images/${poster}`;
  }
  detailPoster.alt = 'Poster Hackathon Nusantara 2027';

  const app = document.getElementById('app');
  document.getElementById('menuBtn')?.addEventListener('click', () => app.classList.add('is-open'));
  document.getElementById('collapseBtn')?.addEventListener('click', () => app.classList.remove('is-open'));
  document.getElementById('scrim')?.addEventListener('click', () => app.classList.remove('is-open'));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') app.classList.remove('is-open'); });

  const register = document.getElementById('registerButton');
  register?.addEventListener('click', () => {
    const registered = register.classList.toggle('is-registered');
    register.innerHTML = registered ? 'Pendaftaran tercatat <span>✓</span>' : 'Daftar Sekarang <span>→</span>';
  });
  document.getElementById('saveDetail')?.addEventListener('click', (event) => event.currentTarget.classList.toggle('is-saved'));
  document.querySelectorAll('.detail-team-actions button:first-child').forEach((button) => button.addEventListener('click', () => { button.textContent = button.textContent === 'Lamaran terkirim' ? '' : 'Lamaran terkirim'; }));
  document.querySelectorAll('.detail-team-actions button:last-child').forEach((button) => button.addEventListener('click', () => button.classList.toggle('is-saved')));
})();
