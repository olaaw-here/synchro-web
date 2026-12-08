(() => {
  const teams = Array.from({ length: 6 }, (_, i) => ({
    leader: 'Abygail Evangeline W.', campus: 'UPN “Veteran” Jawa Timur', slots: i % 2 ? '2/4 terisi' : '2/5 terisi',
    competition: i % 2 ? 'Hackathon Nusantara 2027' : 'Hackathon Code the Future', team: 'Tim Haven Sentinel',
    roles: i % 3 === 0 ? ['UI/UX Designer', 'Backend Engineer'] : i % 3 === 1 ? ['Frontend Engineer', 'UI/UX Designer'] : ['Backend Engineer', 'Frontend Engineer'], deadline: 'Batas daftar 18 Nov'
  }));
  const grid = document.getElementById('recruitmentGrid');
  const search = document.getElementById('recruitmentSearch');
  const empty = document.getElementById('recruitmentEmpty');
  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  grid.innerHTML = teams.map((team) => `<article class="recruitment-card"><div class="recruitment-card__person"><img src="images/v106_2501.png" alt="${team.leader}"><div class="recruitment-card__identity"><strong>${team.leader}</strong><small>${team.campus}</small></div><span class="recruitment-card__slots">${team.slots}</span></div><h3>${icon('trophy')}${team.competition}</h3><p class="recruitment-team-name">${team.team}</p><span class="recruitment-card__role-label">Role yang dibutuhkan:</span><div class="recruitment-chips">${team.roles.map((role) => `<span>${role}</span>`).join('')}</div><p class="recruitment-deadline">${icon('calendar')}${team.deadline}</p><div class="recruitment-actions"><button class="recruitment-join" type="button">Ajukan Bergabung</button><button class="recruitment-save" type="button" aria-label="Simpan tim">${icon('bookmark')}</button></div></article>`).join('');

  const app = document.getElementById('app');
  document.getElementById('menuBtn')?.addEventListener('click', () => app.classList.add('is-open'));
  document.getElementById('collapseBtn')?.addEventListener('click', () => app.classList.remove('is-open'));
  document.getElementById('scrim')?.addEventListener('click', () => app.classList.remove('is-open'));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { app.classList.remove('is-open'); closeTeamWizard(); closeApplicationModal(); } });

  search?.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase(); let visible = 0;
    grid.querySelectorAll('.recruitment-card').forEach((card) => { const show = !query || card.textContent.toLowerCase().includes(query); card.hidden = !show; if (show) visible++; });
    empty.hidden = visible > 0;
  });

  grid.addEventListener('click', (event) => {
    const save = event.target.closest('.recruitment-save');
    if (save) save.classList.toggle('is-saved');
    const join = event.target.closest('.recruitment-join');
    if (join) openApplicationModal();
  });

  const applicationModal = document.getElementById('applicationModal');
  function openApplicationModal(){ applicationModal.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeApplicationModal(){ applicationModal.hidden = true; document.body.style.overflow = ''; }
  applicationModal.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeApplicationModal));
  document.getElementById('submitApplication')?.addEventListener('click', (event) => { event.currentTarget.textContent = 'Lamaran Terkirim'; window.setTimeout(closeApplicationModal, 700); });

  const teamWizard = document.getElementById('teamWizardModal');
  function openTeamWizard(){ teamWizard.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeTeamWizard(){ teamWizard.hidden = true; document.body.style.overflow = ''; }
  document.querySelector('.create-team-button')?.addEventListener('click', openTeamWizard);
  teamWizard.querySelectorAll('[data-close-team-wizard]').forEach((el) => el.addEventListener('click', closeTeamWizard));

  let teamWizardStep = 1;
  const teamWizardBody = teamWizard.querySelector('.team-wizard__body');
  const teamWizardHeader = teamWizard.querySelector('.team-wizard__header');
  const teamWizardFooter = teamWizard.querySelector('.team-wizard__footer');
  const teamWizardProgress = teamWizard.querySelector('.team-wizard__progress');

  function renderTeamWizardStep(step) {
    teamWizardStep = step;
    teamWizard.querySelector('.team-wizard__progress-native').value = step;
    teamWizardProgress.querySelectorAll(':scope > div').forEach((item, index) => item.classList.toggle('is-active', index + 1 <= step));

    if (step === 1) {
      teamWizardHeader.querySelector('p').textContent = 'Langkah pertama, tentukan tujuan lomba yang ingin kamu ikuti.';
      teamWizardBody.hidden = false;
      teamWizardBody.innerHTML = `
        <label class="team-wizard__search"><svg class="ico"><use href="#i-search"/></svg><input id="teamCompetitionSearch" type="search" placeholder="Cari nama lomba atau penyelenggara..."></label>
        <button class="team-wizard__filter" type="button">Semua Tingkat⌄</button>
        <div class="team-wizard__competitions" id="teamCompetitions">
          <article class="team-choice is-selected"><input type="radio" name="teamCompetition" value="Hackathon Nusantara 2027" checked><img src="assets/hackathon-nusantara.svg" alt="Poster Hackathon Nusantara 2027"><div><strong>Hackathon Nusantara 2027</strong><span>BRM Fashion UI • 1 Februari 2027</span><small>Tutup 20 Jan 2027 • Tersedia 3 minggu lagi</small></div><mark>●</mark></article>
          <article class="team-choice"><input type="radio" name="teamCompetition" value="Business Case Series 2027"><span class="team-choice__logo team-choice__logo--blue">B</span><div><strong>Business Case Series 2027</strong><span>Himpunan Manajemen ITS • 1 Desember 2027</span><small>Tutup 20 Jan 2027 • 1h 2–4 anggota</small></div><mark>Pilih</mark></article>
          <article class="team-choice"><input type="radio" name="teamCompetition" value="Kompetisi Karya Tulis Ilmiah 2027"><span class="team-choice__logo team-choice__logo--green">K</span><div><strong>Kompetisi Karya Tulis Ilmiah 2027</strong><span>Kementerian Pendidikan • Terverifikasi</span><small>Tutup 5 Feb 2027 • 1m 2–3 anggota</small></div><mark>Pilih</mark></article>
          <article class="team-choice"><input type="radio" name="teamCompetition" value="Olimpiade Algoritma Nasional"><span class="team-choice__logo team-choice__logo--gray"><svg class="ico"><use href="#i-user"/></svg></span><div><strong>Olimpiade Algoritma Nasional</strong><span>Puspresnas • Individu</span><small>Lomba ini bersifat individu, pembuat tim diizinkan.</small></div><mark>Nonaktif</mark></article>
        </div>`;
      teamWizardFooter.innerHTML = '<small>● Pastikan kamu memilih lomba yang sesuai dengan timmu.</small><button class="team-wizard-next" type="button">Lanjutkan <span>›</span></button>';
      bindTeamChoiceEvents();
    } else if (step === 2) {
      teamWizardHeader.querySelector('p').textContent = 'Isi detail tim agar anggota yang relevan dapat menemukanmu.';
      teamWizardBody.innerHTML = `
        <form class="team-detail-form" id="teamDetailForm">
          <label><span>Nama Tim</span><input id="teamName" name="teamName" required value="Tim Haven Sentinel" placeholder="Masukkan nama tim"></label>
          <label><span>Deskripsi Singkat</span><textarea name="teamDescription" rows="3" placeholder="Ceritakan tujuan tim dan keahlian yang dibutuhkan..."></textarea></label>
          <div class="team-detail-row">
            <label><span>Jumlah Anggota</span><select name="teamSize"><option>2 anggota</option><option selected>3 anggota</option><option>4 anggota</option><option>5 anggota</option></select></label>
            <label><span>Batas Waktu</span><select name="deadline"><option>1 minggu</option><option selected>2 minggu</option><option>1 bulan</option></select></label>
          </div>
          <fieldset><legend>Role yang dibutuhkan</legend><div class="team-role-options">
            <label><input type="checkbox" checked value="UI/UX Designer"> UI/UX Designer</label>
            <label><input type="checkbox" checked value="Backend Developer"> Backend Developer</label>
            <label><input type="checkbox" value="Frontend Engineer"> Frontend Engineer</label>
            <label><input type="checkbox" value="Mobile / QA"> Mobile / QA</label>
          </div></fieldset>
        </form>`;
      teamWizardFooter.innerHTML = '<button class="team-wizard-back" type="button"><span>‹</span> Kembali</button><button class="team-wizard-next" type="button">Lanjutkan <span>›</span></button>';
    } else {
      teamWizardHeader.querySelector('p').textContent = 'Tim berhasil dibuat. Atur rekrutmen dan tambahkan anggota dari halaman Tim Saya.';
      teamWizardBody.innerHTML = `
        <div class="team-wizard-success">
          <div class="team-wizard-success__icon">✓</div>
          <h3>Tim Berhasil Dibuat</h3>
          <p>Tim Haven Sentinel sudah siap menerima anggota baru.</p>
          <div class="team-wizard-success__summary">
            <div><span>Kompetisi</span><strong>Hackathon Nusantara 2027</strong></div>
            <div><span>Jumlah Anggota</span><strong>3 orang</strong></div>
          </div>
        </div>`;
      teamWizardFooter.innerHTML = '<small>● Kamu dapat mengubah detail tim dari halaman Tim Saya.</small><button class="team-wizard-next" type="button">Selesai <span>✓</span></button>';
    }
  }

  function bindTeamChoiceEvents(){
    document.querySelectorAll('.team-choice').forEach((choice) => choice.addEventListener('change', () => {
      document.querySelectorAll('.team-choice').forEach((item) => item.classList.remove('is-selected')); choice.classList.add('is-selected');
    }));
    document.getElementById('teamCompetitionSearch')?.addEventListener('input', (event) => {
      const query = event.target.value.trim().toLowerCase();
      document.querySelectorAll('.team-choice').forEach((choice) => { choice.hidden = !choice.textContent.toLowerCase().includes(query); });
    });
  }

  teamWizardFooter.addEventListener('click', (event) => {
    const next = event.target.closest('.team-wizard-next');
    const back = event.target.closest('.team-wizard-back');
    if (back) renderTeamWizardStep(1);
    if (next) {
      if (teamWizardStep === 1) renderTeamWizardStep(2);
      else if (teamWizardStep === 2) {
        const name = teamWizard.querySelector('#teamName')?.value.trim();
        if (!name) { teamWizard.querySelector('#teamName')?.focus(); return; }
        renderTeamWizardStep(3);
      } else closeTeamWizard();
    }
  });

  renderTeamWizardStep(1);
})();
