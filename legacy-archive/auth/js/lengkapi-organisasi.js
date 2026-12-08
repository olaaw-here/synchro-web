(() => {
  const toast = document.getElementById('status-toast');
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => { toast.hidden = true; }, 2600);
  };

  const logoInput = document.getElementById('organization-logo');
  const logoPreview = document.getElementById('organization-logo-preview');
  logoInput?.addEventListener('change', () => {
    const file = logoInput.files?.[0];
    if (!file) return;
    if (!['image/png','image/jpeg'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      showToast('Logo harus JPG/PNG maksimal 2 MB.');
      logoInput.value = '';
      return;
    }
    logoPreview.src = URL.createObjectURL(file);
  });

  const documentInput = document.getElementById('organization-document-file');
  const documentName = document.getElementById('organization-document-name');
  documentInput?.addEventListener('change', () => {
    const file = documentInput.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Dokumen maksimal 5 MB.');
      documentInput.value = '';
      return;
    }
    documentName.textContent = file.name;
  });

  document.getElementById('organization-back')?.addEventListener('click', () => history.back());
  document.getElementById('organization-profile-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('organization-name');
    if (!name.value.trim()) {
      name.classList.add('is-invalid');
      name.focus();
      showToast('Nama organisasi wajib diisi.');
      return;
    }
    showToast('Profil organisasi tersimpan.');
    const orgName = name.value.trim();
    const orgType = document.getElementById('organization-type').value;
    window.setTimeout(() => {
      window.location.href = 'menunggu-verifikasi-organisasi.html?name=' + encodeURIComponent(orgName) + '&type=' + encodeURIComponent(orgType);
    }, 700);
  });
})();
