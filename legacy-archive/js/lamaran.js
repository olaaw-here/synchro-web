(() => {
  const applications = [
    { team:'TechnoVibe', status:'pending', competition:'Hackathon Kampus Nusantara 2027', campus:'Universitas Brawijaya', role:'UI/UX Designer', slots:'92% cocok' },
    { team:'TechnoVibe', status:'pending', competition:'Hackathon Kampus Nusantara 2027', campus:'Universitas Brawijaya', role:'Frontend Engineer', slots:'88% cocok' },
    { team:'TechnoVibe', status:'accepted', competition:'Hackathon Kampus Nusantara 2027', campus:'Universitas Brawijaya', role:'Backend Engineer', slots:'94% cocok' },
    { team:'TechnoVibe', status:'rejected', competition:'Hackathon Kampus Nusantara 2027', campus:'Universitas Brawijaya', role:'UI/UX Designer', slots:'71% cocok' }
  ];

  const statusLabel = { pending:'Menunggu', accepted:'Diterima', rejected:'Ditolak' };
  const list = document.getElementById('applicationList');
  const search = document.getElementById('applicationSearch');
  const empty = document.getElementById('applicationEmpty');
  let activeStatus = 'all';

  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const render = () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    list.innerHTML = applications.map((item) => {
      const matchesStatus = activeStatus === 'all' || item.status === activeStatus;
      const matchesSearch = !query || `${item.team} ${item.competition} ${item.campus} ${item.role}`.toLowerCase().includes(query);
      if (!matchesStatus || !matchesSearch) return '';
      visible++;
      return `<article class="application-card">
        <div class="application-card__logo">↗</div>
        <div class="application-card__body"><h3>${item.team}</h3><p>Ketua: Abygail Evangeline W.</p><p>${icon('trophy')}${item.competition}</p><p>${icon('grad')}${item.campus}</p><div class="application-card__role">Melamar UI/UX Design <span>${item.slots}</span></div></div>
        <div class="application-card__side"><span class="application-status application-status--${item.status}">${statusLabel[item.status]}</span><div class="application-actions"><button class="application-detail" type="button">Detail Tim ↗</button><button class="application-withdraw" type="button">Batalkan Lamaran</button></div></div>
      </article>`;
    }).join('');
    empty.hidden = visible > 0;
  };

  document.querySelectorAll('.application-tab').forEach((tab) => tab.addEventListener('click', () => {
    document.querySelectorAll('.application-tab').forEach((item) => item.classList.remove('is-active'));
    tab.classList.add('is-active');
    activeStatus = tab.dataset.status;
    render();
  }));
  search.addEventListener('input', render);

  list.addEventListener('click', (event) => {
    const withdraw = event.target.closest('.application-withdraw');
    if (withdraw) {
      const card = withdraw.closest('.application-card');
      card.querySelector('.application-status').textContent = 'Dibatalkan';
      withdraw.textContent = 'Lamaran dibatalkan';
      withdraw.disabled = true;
    }
  });

  const app = document.getElementById('app');
  document.getElementById('menuBtn').addEventListener('click', () => app.classList.add('is-open'));
  document.getElementById('collapseBtn').addEventListener('click', () => app.classList.remove('is-open'));
  document.getElementById('scrim').addEventListener('click', () => app.classList.remove('is-open'));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') app.classList.remove('is-open'); });
  render();
})();
