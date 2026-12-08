(() => {
  const app = document.getElementById('app');
  document.getElementById('menuBtn')?.addEventListener('click', () => app.classList.add('is-open'));
  document.getElementById('collapseBtn')?.addEventListener('click', () => app.classList.remove('is-open'));
  document.getElementById('scrim')?.addEventListener('click', () => app.classList.remove('is-open'));

  document.querySelectorAll('.team-tab').forEach((tab) => tab.addEventListener('click', () => {
    document.querySelectorAll('.team-tab').forEach((item) => item.classList.remove('is-active'));
    tab.classList.add('is-active');
  }));

  document.querySelectorAll('.applicant-tabs button').forEach((tab) => tab.addEventListener('click', () => {
    document.querySelectorAll('.applicant-tabs button').forEach((item) => item.classList.remove('is-active'));
    tab.classList.add('is-active');
  }));

  document.querySelectorAll('.accept-applicant, .reject-applicant').forEach((button) => button.addEventListener('click', () => {
    const card = button.closest('.applicant-card');
    const status = card.querySelector('.applicant-name span');
    status.textContent = button.classList.contains('accept-applicant') ? 'Diterima' : 'Ditolak';
    status.style.background = button.classList.contains('accept-applicant') ? '#eaf7ee' : '#fdebe8';
  }));

  document.querySelector('.recruit-switch input')?.addEventListener('change', (event) => {
    const label = event.target.closest('.recruit-switch');
    label.lastElementChild.style.background = event.target.checked ? '#ff7434' : '#bcbcbc';
  });
})();
