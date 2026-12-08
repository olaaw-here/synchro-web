(() => {
  const app = document.getElementById('app');
  document.getElementById('menuBtn')?.addEventListener('click', () => app.classList.add('is-open'));
  document.getElementById('collapseBtn')?.addEventListener('click', () => app.classList.remove('is-open'));
  document.getElementById('scrim')?.addEventListener('click', () => app.classList.remove('is-open'));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') app.classList.remove('is-open'); });

  const form = document.getElementById('profileForm');
  const avatarInput = document.getElementById('avatarInput');
  const avatar = document.getElementById('profileAvatar');
  avatarInput?.addEventListener('change', () => {
    const file = avatarInput.files?.[0];
    if (file && file.size <= 2 * 1024 * 1024) avatar.src = URL.createObjectURL(file);
  });
  document.getElementById('removePhoto')?.addEventListener('click', () => { avatar.src = '../../public/assets/avatar-abygail.png'; });

  document.getElementById('roleChips')?.addEventListener('click', (event) => {
    const chip = event.target.closest('button');
    if (chip) chip.remove();
  });
  document.getElementById('addRole')?.addEventListener('click', () => {
    const input = document.getElementById('roleInput');
    const role = input.value.trim();
    if (!role) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.role = role;
    button.innerHTML = `${role} <span>×</span>`;
    document.getElementById('roleChips').appendChild(button);
    input.value = '';
  });

  document.getElementById('resetProfile')?.addEventListener('click', () => form.reset());
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = document.getElementById('saveProfile');
    button.textContent = 'Perubahan Disimpan';
    window.setTimeout(() => { button.textContent = 'Simpan Perubahan'; }, 1500);
  });
})();
