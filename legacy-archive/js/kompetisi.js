(() => {
  const data = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    title: 'HACKATHON 2026',
    poster: ['v106_2624.png','v106_2673.png','v106_2722.png','v106_2771.png','v106_2820.png'][i],
    audience: 'SMA / Sederajat, Mahasiswa, Umum',
    price: 'Gratis',
    mode: 'Online & Offline',
    date: '19 Okt – 15 Nov 2026',
    organizerShort: 'CP',
    organizer: 'Century PKN STAN',
    categories: ['mahasiswa','sma','umum']
  }));
  const grid = document.getElementById('competitionGrid');
  const search = document.getElementById('competitionSearch');
  const empty = document.getElementById('competitionEmpty');
  const tabs = Array.from(document.querySelectorAll('.competition-tab'));
  let activeFilter = 'semua';

  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const card = (c) => `
    <article class="comp-card" data-categories="${c.categories.join(' ')}">
      <div class="comp-card__img"><img src="images/${c.poster}" alt="Poster ${c.title}" loading="lazy" /></div>
      <div class="comp-card__body">
        <h3>${c.title}</h3>
        <ul class="meta">
          <li>${icon('users')}<span>${c.audience}</span></li>
          <li>${icon('dollar')}<span>${c.price}</span></li>
          <li>${icon('pin')}<span>${c.mode}</span></li>
          <li>${icon('calendar')}<span>${c.date}</span></li>
        </ul>
      </div>
      <div class="org"><div class="org__badge">${c.organizerShort}</div><div><small>Diselenggarakan oleh</small><strong>${c.organizer}</strong></div></div>
      <a href="detail-kompetisi.html?id=${c.id}" class="btn btn--detail">Lihat detail</a>
    </article>`;

  function render() {
    grid.innerHTML = data.map(card).join('');
    applyFilters();
  }

  function applyFilters() {
    const query = (search?.value || '').trim().toLowerCase();
    let count = 0;
    grid.querySelectorAll('.comp-card').forEach((el, i) => {
      const item = data[i];
      const matchText = !query || `${item.title} ${item.organizer} ${item.audience}`.toLowerCase().includes(query);
      const matchFilter = activeFilter === 'semua' || item.categories.includes(activeFilter);
      const show = matchText && matchFilter;
      el.hidden = !show;
      if (show) count++;
    });
    empty.hidden = count > 0;
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => {
    tabs.forEach((item) => item.classList.remove('is-active'));
    tab.classList.add('is-active');
    activeFilter = tab.dataset.filter;
    applyFilters();
  }));
  search?.addEventListener('input', applyFilters);
  document.getElementById('filterButton')?.addEventListener('click', () => document.querySelector('.competition-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));

  const app = document.getElementById('app');
  document.getElementById('menuBtn')?.addEventListener('click', () => app.classList.add('is-open'));
  document.getElementById('collapseBtn')?.addEventListener('click', () => app.classList.remove('is-open'));
  document.getElementById('scrim')?.addEventListener('click', () => app.classList.remove('is-open'));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') app.classList.remove('is-open'); });

  render();
})();
