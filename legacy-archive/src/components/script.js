// Data contoh (sesuai konten di Figma). Ganti dengan data dari API bila sudah tersedia.
const competitions = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  title: "HACKATHON 2026",
  poster: "images/v106_2624.png",
  audience: "SMA / Sederajat, Mahasiswa, Umum",
  price: "Gratis",
  mode: "Online & Offline",
  date: "19 Okt – 15 Nov 2026",
  organizerShort: "CP",
  organizer: "Century PKN STAN",
}));

const teams = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  leader: "Abygail Evangeline W.",
  campus: "UPN “Veteran” Jawa Timur",
  slots: "2/4 terisi",
  competition: "Hackathon Code the Future",
  team: "Tim Haven Sentinel",
  roles: ["UI/UX Designer", "Backend Engineer"],
  deadline: "Batas daftar 18 Nov",
}));

const icon = (id, cls = "") => `<svg class="ico ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function competitionCard(c) {
  return `
  <article class="comp-card" data-search="${esc((c.title + " " + c.organizer + " " + c.audience).toLowerCase())}">
    <div class="comp-card__img"><img src="${c.poster}" alt="Poster ${esc(c.title)}" loading="lazy" /></div>
    <div class="comp-card__body">
      <h3>${esc(c.title)}</h3>
      <ul class="meta">
        <li>${icon("users")}<span>${esc(c.audience)}</span></li>
        <li>${icon("dollar")}<span>${esc(c.price)}</span></li>
        <li>${icon("pin")}<span>${esc(c.mode)}</span></li>
        <li>${icon("calendar")}<span>${esc(c.date)}</span></li>
      </ul>
    </div>
    <div class="org">
      <div class="org__badge">${esc(c.organizerShort)}</div>
      <div><small>Diselenggarakan oleh</small><strong>${esc(c.organizer)}</strong></div>
    </div>
    <a href="detail-kompetisi.html?id=${c.id}" class="btn btn--detail">Lihat detail</a>
  </article>`;
}

function teamCard(t) {
  return `
  <article class="team-card" data-search="${esc((t.competition + " " + t.team + " " + t.leader + " " + t.roles.join(" ")).toLowerCase())}">
    <div class="team-card__head">
      <div class="person">
        <div class="avatar"><img src="images/v106_2501.png" alt="Foto profil ${esc(t.leader)}" /></div>
        <div><b>${esc(t.leader)}</b><span>${esc(t.campus)}</span></div>
      </div>
      <div class="slots">${esc(t.slots)}</div>
    </div>
    <div>
      <div class="team-card__title">${icon("trophy")}<span>${esc(t.competition)}</span></div>
      <p class="team-card__name">${esc(t.team)}</p>
    </div>
    <div class="team-sec">
      <span>Role yang dibutuhkan :</span>
      <div class="chips">${t.roles.map((r) => `<span class="chip">${esc(r)}</span>`).join("")}</div>
    </div>
    <div class="deadline">${icon("calendar")}<span>${esc(t.deadline)}</span></div>
    <div class="team-card__foot">
      <button class="btn btn--join" type="button">Ajukan Bergabung</button>
      <button class="btn--save" type="button" aria-pressed="false" aria-label="Simpan rekrutmen tim">${icon("bookmark")}</button>
    </div>
  </article>`;
}

const compRow = document.getElementById("compRow");
const teamGrid = document.getElementById("teamGrid");
compRow.innerHTML = competitions.map(competitionCard).join("");
teamGrid.innerHTML = teams.map(teamCard).join("");

// Tombol "Ajukan Bergabung" & simpan (bookmark)
teamGrid.addEventListener("click", (e) => {
  const save = e.target.closest(".btn--save");
  if (save) {
    const on = save.classList.toggle("is-saved");
    save.setAttribute("aria-pressed", on);
    return;
  }
  const join = e.target.closest(".btn--join");
  if (join) {
    window.location.href = "rekrutmen.html";
  }
});

// Pencarian
const searchInput = document.getElementById("searchInput");
const emptyMsg = document.getElementById("emptyMsg");
searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  let visibleTeams = 0;
  document.querySelectorAll(".comp-card").forEach((el) => { el.hidden = q && !el.dataset.search.includes(q); });
  document.querySelectorAll(".team-card").forEach((el) => {
    const show = !q || el.dataset.search.includes(q);
    el.hidden = !show;
    if (show) visibleTeams++;
  });
  emptyMsg.hidden = visibleTeams > 0;
});

// Sidebar (mobile) + tombol collapse
const app = document.getElementById("app");
const collapseBtn = document.getElementById("collapseBtn");
const setOpen = (open) => app.classList.toggle("is-open", open);
const setCollapsed = (collapsed) => {
  app.classList.toggle("is-collapsed", collapsed);
  collapseBtn.setAttribute("aria-expanded", String(!collapsed));
  collapseBtn.querySelector("span").textContent = collapsed ? "››" : "‹‹";
};
document.getElementById("menuBtn").addEventListener("click", () => setOpen(true));
collapseBtn.addEventListener("click", () => {
  if (window.matchMedia("(max-width: 1023px)").matches) {
    setOpen(false);
  } else {
    setCollapsed(!app.classList.contains("is-collapsed"));
  }
});
document.getElementById("scrim").addEventListener("click", () => setOpen(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
document.querySelectorAll(".nav__link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav__link").forEach((l) => { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
    setOpen(false);
  });
});

// Hitung naik angka statistik saat terlihat
const counters = document.querySelectorAll("[data-count]");
const animate = (el) => {
  const target = +el.dataset.count, suffix = el.dataset.suffix || "", start = performance.now(), dur = 900;
  const tick = (now) => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { animate(en.target); io.unobserve(en.target); } }), { threshold: .6 });
  counters.forEach((c) => io.observe(c));
}
