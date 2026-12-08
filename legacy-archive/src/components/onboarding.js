(() => {
  const toast = document.getElementById('status-toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  // Page 2: Create Your Account (buat-akun.html)
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    const fullNameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('university-email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const googleBtn = document.getElementById('google-register-btn');
    const legalLinks = Array.from(document.querySelectorAll('.legal-link'));
    const inputs = [fullNameInput, emailInput, passwordInput, confirmPasswordInput].filter(Boolean);

    inputs.forEach((input) => {
      input.addEventListener('input', () => {
        input.classList.remove('is-invalid');
      });
    });

    registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      inputs.forEach((input) => input.classList.remove('is-invalid'));

      const fullName = fullNameInput?.value.trim() || '';
      const email = emailInput?.value.trim() || '';
      const password = passwordInput?.value || '';
      const confirmPassword = confirmPasswordInput?.value || '';

      if (!fullName) {
        fullNameInput?.classList.add('is-invalid');
        fullNameInput?.focus();
        showToast('Nama lengkap wajib diisi.');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailInput?.classList.add('is-invalid');
        emailInput?.focus();
        showToast('Masukkan alamat email universitas yang valid.');
        return;
      }

      if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
        passwordInput?.classList.add('is-invalid');
        passwordInput?.focus();
        showToast('Password minimal 8 karakter dengan kombinasi huruf dan angka.');
        return;
      }

      if (password !== confirmPassword) {
        confirmPasswordInput?.classList.add('is-invalid');
        confirmPasswordInput?.focus();
        showToast('Konfirmasi password tidak cocok.');
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const isOrganizationPage = document.querySelector('.register-card h1')?.textContent.includes('Organisasi');
      const role = isOrganizationPage || params.get('role') === 'organisasi' ? 'organisasi' : 'mahasiswa';
      try {
        sessionStorage.setItem('synchro_name', fullName);
        sessionStorage.setItem('synchro_email', email);
      } catch {
        // ignore storage restrictions
      }
      if (role === 'organisasi') {
        window.location.href = 'verifikasi-organisasi.html?role=organisasi&email=' + encodeURIComponent(email);
      } else {
        window.location.href = 'verifikasi-akun.html?role=mahasiswa&email=' + encodeURIComponent(email);
      }
    });

    googleBtn?.addEventListener('click', () => {
      showToast('Membuka autentikasi Google...');
    });

    legalLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const label = link.dataset.legal || 'Dokumen Legal';
        showToast(`Membuka ${label}...`);
      });
    });
  }

  // Page 3: Verifikasi Akunmu (verifikasi-akun.html)
  const verifyForm = document.getElementById('verify-form');
  if (verifyForm) {
    const otpInputs = Array.from(document.querySelectorAll('.otp-input'));
    const resendBtn = document.getElementById('resend-code-btn');
    const emailDisplay = document.getElementById('verify-email-display');

    const params = new URLSearchParams(window.location.search);
    const emailFromQuery = params.get('email');
    if (emailFromQuery && emailDisplay) {
      emailDisplay.textContent = emailFromQuery;
    }

    otpInputs.forEach((input, index) => {
      input.addEventListener('focus', () => {
        input.select();
      });

      input.addEventListener('input', (event) => {
        const digits = event.target.value.replace(/\D/g, '');
        input.classList.remove('is-invalid');

        if (!digits) {
          event.target.value = '';
          return;
        }

        if (digits.length > 1) {
          digits.split('').forEach((digit, offset) => {
            const target = otpInputs[index + offset];
            if (target) {
              target.value = digit;
              target.classList.remove('is-invalid');
            }
          });
          const nextIndex = Math.min(index + digits.length, otpInputs.length - 1);
          otpInputs[nextIndex].focus();
          return;
        }

        event.target.value = digits;
        if (index < otpInputs.length - 1) {
          otpInputs[index + 1].focus();
        }
      });

      input.addEventListener('keydown', (event) => {
        if (event.key === 'Backspace' && !input.value && index > 0) {
          otpInputs[index - 1].focus();
          otpInputs[index - 1].select();
        } else if (event.key === 'ArrowLeft' && index > 0) {
          event.preventDefault();
          otpInputs[index - 1].focus();
        } else if (event.key === 'ArrowRight' && index < otpInputs.length - 1) {
          event.preventDefault();
          otpInputs[index + 1].focus();
        }
      });

      input.addEventListener('paste', (event) => {
        const pasted = (event.clipboardData || window.clipboardData)
          ?.getData('text')
          .replace(/\D/g, '');
        if (!pasted) return;
        event.preventDefault();
        const chars = pasted.slice(0, otpInputs.length).split('');
        chars.forEach((digit, i) => {
          otpInputs[i].value = digit;
          otpInputs[i].classList.remove('is-invalid');
        });
        const focusIdx = Math.min(chars.length, otpInputs.length - 1);
        otpInputs[focusIdx].focus();
      });
    });

    let resendCooldown = 0;
    let cooldownInterval = null;

    resendBtn?.addEventListener('click', () => {
      if (resendCooldown > 0) return;
      const targetEmail = emailDisplay ? emailDisplay.textContent : 'email Anda';
      showToast(`Kode verifikasi baru telah dikirim ke ${targetEmail}.`);

      resendCooldown = 30;
      resendBtn.disabled = true;
      resendBtn.textContent = `Kirim ulang (${resendCooldown}s)`;

      window.clearInterval(cooldownInterval);
      cooldownInterval = window.setInterval(() => {
        resendCooldown -= 1;
        if (resendCooldown <= 0) {
          window.clearInterval(cooldownInterval);
          resendBtn.disabled = false;
          resendBtn.textContent = 'Kirim ulang kode';
        } else {
          resendBtn.textContent = `Kirim ulang (${resendCooldown}s)`;
        }
      }, 1000);
    });

    verifyForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstEmpty = null;

      otpInputs.forEach((input) => {
        const valid = /^\d$/.test(input.value);
        input.classList.toggle('is-invalid', !valid);
        if (!valid && !firstEmpty) {
          firstEmpty = input;
        }
      });

      if (firstEmpty) {
        firstEmpty.focus();
        showToast('Masukkan seluruh 6 digit kode verifikasi.');
        return;
      }

      const role = params.get('role') === 'organisasi' ? 'organisasi' : 'mahasiswa';
      const email = emailDisplay ? emailDisplay.textContent : '';
      if (document.querySelector('#verify-title')?.textContent.includes('Organisasi')) {
        window.location.href = 'organisasi.html?role=organisasi&email=' + encodeURIComponent(email);
      } else {
        window.location.href = 'lengkapi-profil.html?role=' + encodeURIComponent(role) + '&email=' + encodeURIComponent(email);
      }
    });
  }

  // Page 4: Lengkapi Profil (lengkapi-profil.html)
  const profileForm = document.getElementById('profile-form');
  if (profileForm) {
    const avatarBtn = document.getElementById('avatar-upload-btn');
    const avatarFileInput = document.getElementById('avatar-file-input');
    const avatarCameraIcon = document.getElementById('avatar-camera-icon');
    const avatarPreviewImg = document.getElementById('avatar-preview-img');
    const studyProgramInput = document.getElementById('study-program');
    const cvLinkInput = document.getElementById('cv-link');
    const portfolioLinkInput = document.getElementById('portfolio-link');
    const skipBtn = document.getElementById('profile-skip-btn');

    const profileInputs = [studyProgramInput, cvLinkInput, portfolioLinkInput].filter(Boolean);
    profileInputs.forEach((input) => {
      input.addEventListener('input', () => {
        input.classList.remove('is-invalid');
      });
    });

    avatarBtn?.addEventListener('click', () => {
      avatarFileInput?.click();
    });

    avatarFileInput?.addEventListener('change', (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      if (!['image/jpeg', 'image/png'].includes(file.type)) {
        showToast('Format foto harus JPG atau PNG.');
        avatarFileInput.value = '';
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        showToast('Ukuran foto maksimal 2 MB.');
        avatarFileInput.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        if (avatarPreviewImg && avatarCameraIcon && typeof loadEvent.target?.result === 'string') {
          avatarPreviewImg.src = loadEvent.target.result;
          avatarPreviewImg.hidden = false;
          avatarCameraIcon.hidden = true;
          showToast('Foto profil berhasil dipilih.');
        }
      };
      reader.readAsDataURL(file);
    });

    function isValidHttpUrl(value) {
      try {
        const parsed = new URL(value);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
      } catch {
        return false;
      }
    }

    profileForm.addEventListener('submit', (event) => {
      event.preventDefault();
      profileInputs.forEach((input) => input.classList.remove('is-invalid'));

      const studyProgram = studyProgramInput?.value.trim() || '';
      const cvLink = cvLinkInput?.value.trim() || '';
      const portfolioLink = portfolioLinkInput?.value.trim() || '';

      if (!studyProgram) {
        studyProgramInput?.classList.add('is-invalid');
        studyProgramInput?.focus();
        showToast('Program Studi wajib diisi.');
        return;
      }

      if (cvLink && !isValidHttpUrl(cvLink)) {
        cvLinkInput?.classList.add('is-invalid');
        cvLinkInput?.focus();
        showToast('Masukkan tautan CV yang valid (https://...).');
        return;
      }

      if (portfolioLink && !isValidHttpUrl(portfolioLink)) {
        portfolioLinkInput?.classList.add('is-invalid');
        portfolioLinkInput?.focus();
        showToast('Masukkan tautan portofolio yang valid (https://...).');
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const role = params.get('role') === 'organisasi' ? 'organisasi' : 'mahasiswa';
      const email = params.get('email') || '';
      const universitySelect = document.getElementById('university-select');
      try {
        sessionStorage.setItem('synchro_university', universitySelect?.value || '');
        sessionStorage.setItem('synchro_study_program', studyProgram);
        sessionStorage.setItem(
          'synchro_portfolio_status',
          cvLink || portfolioLink ? 'Terpasang' : 'Belum diisi'
        );
      } catch {
        // ignore storage restrictions
      }
      window.location.href = `spesialisasi.html?role=${encodeURIComponent(role)}&email=${encodeURIComponent(email)}`;
    });

    skipBtn?.addEventListener('click', () => {
      const params = new URLSearchParams(window.location.search);
      const role = params.get('role') === 'organisasi' ? 'organisasi' : 'mahasiswa';
      const email = params.get('email') || '';
      window.location.href = `spesialisasi.html?role=${encodeURIComponent(role)}&email=${encodeURIComponent(email)}`;
    });
  }

  // Page 5: Spesialisasi (spesialisasi.html)
  const specForm = document.getElementById('spec-form');
  if (specForm) {
    const specItems = Array.from(document.querySelectorAll('.spec-item'));
    const specSkipBtn = document.getElementById('spec-skip-btn');

    const params = new URLSearchParams(window.location.search);
    const specsFromQuery = params.get('specs');
    if (specsFromQuery) {
      const chosen = specsFromQuery.split(',').map((s) => s.trim());
      specItems.forEach((item) => {
        const active = chosen.includes(item.dataset.spec || '');
        item.classList.toggle('is-selected', active);
        item.setAttribute('aria-pressed', String(active));
      });
    }

    specItems.forEach((item) => {
      item.addEventListener('click', () => {
        const nextSelected = !item.classList.contains('is-selected');
        item.classList.toggle('is-selected', nextSelected);
        item.setAttribute('aria-pressed', String(nextSelected));
      });
    });

    function goToTagRole(selectedSpecs) {
      const role = params.get('role') === 'organisasi' ? 'organisasi' : 'mahasiswa';
      const email = params.get('email') || '';
      const specsParam = selectedSpecs.join(',');
      window.location.href = `tag-role.html?role=${encodeURIComponent(role)}&email=${encodeURIComponent(email)}&specs=${encodeURIComponent(specsParam)}`;
    }

    specForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const selected = specItems
        .filter((item) => item.classList.contains('is-selected'))
        .map((item) => item.dataset.spec)
        .filter(Boolean);

      if (selected.length === 0) {
        showToast('Pilih minimal satu bidang spesialisasi.');
        return;
      }

      goToTagRole(selected);
    });

    specSkipBtn?.addEventListener('click', () => {
      goToTagRole(['Teknologi', 'Desain']);
    });
  }

  // Page 6: Tag Role (tag-role.html)
  const roleTagForm = document.getElementById('role-tag-form');
  if (roleTagForm) {
    const roleCatalog = {
      Teknologi: [
        'Frontend Engineer',
        'Backend Engineer',
        'Fullstack Developer',
        'Mobile Developer',
        'Data / AI Engineer',
        'DevOps / Cloud',
      ],
      Desain: [
        'UI/UX Designer',
        'Product Designer',
        'UX Researcher',
        'Graphic Designer',
        '3D / Motion',
      ],
      Bisnis: ['Business Strategist', 'Business Analyst', 'Financial Analyst', 'Pitch Deck Lead'],
      Pemasaran: ['Digital Marketer', 'Brand Strategist', 'Social Media Specialist', 'Growth Hacker'],
      Riset: ['Academic Researcher', 'Data Analyst', 'Market Researcher', 'Scientific Writer'],
      Penulisan: ['Copywriter', 'Content Writer', 'Essayist', 'Technical Writer'],
      Multimedia: ['Video Editor', 'Videographer', 'Photographer', 'Sound Designer'],
      Teknik: ['Mechanical Engineer', 'Electrical Engineer', 'IoT Engineer', 'CAD Modeler'],
      Manajemen: ['Project Manager', 'Product Manager', 'Scrum Master', 'Operations Lead'],
      Sains: ['Lab Researcher', 'Biotech Analyst', 'Physics / Math Modeler', 'Chemist'],
      Kesehatan: ['Public Health Analyst', 'Medical Researcher', 'Health Tech Lead', 'Nutritionist'],
      Edukasi: ['Instructional Designer', 'EdTech Developer', 'Curriculum Planner', 'Mentor'],
      'Sosial & Humaniora': ['Social Researcher', 'Policy Analyst', 'Community Organizer', 'Sociologist'],
      'Hukum & Kebijakan': ['Legal Researcher', 'Debater / Moot Court', 'Public Policy Analyst', 'Compliance Lead'],
      'Lingkungan & Keberlanjutan': ['Sustainability Analyst', 'ESG Strategist', 'Environmental Engineer', 'Green Innovator'],
    };

    const defaultSelectedBySpec = {
      Teknologi: 'Frontend Engineer',
      Desain: 'UI/UX Designer',
    };

    const pillsContainer = document.getElementById('selected-spec-pills');
    const sectionsWrap = document.getElementById('role-sections-wrap');
    const changeSpecLink = document.getElementById('change-spec-link');
    const skipRoleBtn = document.getElementById('role-tag-skip-btn');

    const params = new URLSearchParams(window.location.search);
    const role = params.get('role') === 'organisasi' ? 'organisasi' : 'mahasiswa';
    const email = params.get('email') || '';
    const specsParam = params.get('specs');

    const activeSpecs = specsParam
      ? specsParam
          .split(',')
          .map((s) => s.trim())
          .filter((s) => Boolean(roleCatalog[s]))
      : ['Teknologi', 'Desain'];

    if (changeSpecLink) {
      changeSpecLink.href = `spesialisasi.html?role=${encodeURIComponent(role)}&email=${encodeURIComponent(email)}&specs=${encodeURIComponent(activeSpecs.join(','))}`;
    }

    const isDefaultSpecs =
      activeSpecs.length === 2 && activeSpecs[0] === 'Teknologi' && activeSpecs[1] === 'Desain';

    if (!isDefaultSpecs && activeSpecs.length > 0 && pillsContainer && sectionsWrap) {
      pillsContainer.innerHTML = '';
      sectionsWrap.innerHTML = '';

      activeSpecs.forEach((spec) => {
        const pill = document.createElement('span');
        pill.className = 'spec-pill';
        pill.textContent = spec;
        pillsContainer.appendChild(pill);

        const section = document.createElement('section');
        section.className = 'role-section';

        const heading = document.createElement('h2');
        heading.className = 'role-section-heading';
        heading.textContent = spec.toUpperCase();

        const list = document.createElement('div');
        list.className = 'role-tags-list';

        (roleCatalog[spec] || []).forEach((tagName, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          const isSelected = defaultSelectedBySpec[spec]
            ? tagName === defaultSelectedBySpec[spec]
            : idx === 0;
          btn.className = `role-tag-btn${isSelected ? ' is-selected' : ''}`;
          btn.setAttribute('aria-pressed', String(isSelected));
          btn.dataset.roleTag = tagName;
          btn.textContent = tagName;
          list.appendChild(btn);
        });

        section.appendChild(heading);
        section.appendChild(list);
        sectionsWrap.appendChild(section);
      });
    }

    sectionsWrap?.addEventListener('click', (event) => {
      const btn = event.target.closest('.role-tag-btn');
      if (!btn) return;
      const nextSelected = !btn.classList.contains('is-selected');
      btn.classList.toggle('is-selected', nextSelected);
      btn.setAttribute('aria-pressed', String(nextSelected));
    });

    roleTagForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const selectedTags = Array.from(roleTagForm.querySelectorAll('.role-tag-btn.is-selected'))
        .map((btn) => btn.dataset.roleTag)
        .filter(Boolean);

      if (selectedTags.length === 0) {
        showToast('Pilih minimal satu tag role.');
        return;
      }

      window.location.href = `profil-siap.html?specs=${encodeURIComponent(activeSpecs.join(','))}&tags=${encodeURIComponent(selectedTags.join(','))}`;
    });

    skipRoleBtn?.addEventListener('click', () => {
      window.location.href = `profil-siap.html?specs=${encodeURIComponent(activeSpecs.join(','))}`;
    });
  }

  // Page 7: Profilmu Sudah Siap (profil-siap.html)
  const readyFinishBtn = document.getElementById('ready-finish-btn');
  if (readyFinishBtn) {
    const summaryName = document.getElementById('summary-name');
    const summaryAcademic = document.getElementById('summary-academic');
    const summarySpecs = document.getElementById('summary-specs');
    const summaryPortfolioStatus = document.getElementById('summary-portfolio-status');
    const summaryRolePills = document.getElementById('summary-role-pills');

    const params = new URLSearchParams(window.location.search);
    const specsFromQuery = params.get('specs');
    const tagsFromQuery = params.get('tags');

    if (specsFromQuery && summarySpecs) {
      const specList = specsFromQuery
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (specList.length > 0) {
        summarySpecs.textContent = specList.join(', ');
      }
    }

    if (tagsFromQuery && summaryRolePills) {
      const tagList = tagsFromQuery
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      if (tagList.length > 0) {
        summaryRolePills.innerHTML = '';
        tagList.forEach((tag) => {
          const pill = document.createElement('span');
          pill.className = 'summary-role-pill';
          pill.textContent = tag;
          summaryRolePills.appendChild(pill);
        });
      }
    }

    try {
      const storedName = sessionStorage.getItem('synchro_name');
      const storedUniv = sessionStorage.getItem('synchro_university');
      const storedProdi = sessionStorage.getItem('synchro_study_program');
      const storedPortfolio = sessionStorage.getItem('synchro_portfolio_status');

      if (storedName && summaryName) {
        summaryName.textContent = storedName;
      }
      if ((storedProdi || storedUniv) && summaryAcademic) {
        const prodi = storedProdi || 'Informatika';
        const univ = storedUniv || 'UPN “Veteran” Jawa Timur';
        summaryAcademic.textContent = `${prodi} · ${univ}`;
      }
      if (storedPortfolio && summaryPortfolioStatus) {
        summaryPortfolioStatus.textContent = storedPortfolio;
      }
    } catch {
      // ignore storage restrictions
    }

    readyFinishBtn.addEventListener('click', () => {
      window.location.href = 'dashboard.html';
    });
  }
})();
