const competitions = [
  { id: 1, title: "Hackathon Kampus Nusantara 2027", org: "BEM Fakultas Ilmu Komputer", poster: "assets/poster-hackathon-kampus-nusantara-2027.png", status: "aktif", label: "Aktif", date: "20 Jan 2027" },
  { id: 2, title: "Business Case Series 2027", org: "Himpunan Manajemen", poster: "assets/poster-business-case-series-2027.png", status: "segera", label: "Segera Berakhir", date: "28 Jan 2027" },
  { id: 3, title: "Kompetisi Karya Tulis Ilmiah 2027", org: "Kementerian Pendidikan", poster: "assets/poster-kompetisi-karya-tulis-ilmiah-2027.png", status: "draft", label: "Draft", date: "05 Feb 2027" },
];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;

const rowsEl = document.getElementById("compRows");

function toast(text) {
  document.querySelector(".toast")?.remove();
  const t = Object.assign(document.createElement("div"), { className: "toast", textContent: text, role: "status" });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2400);
}

function render() {
  rowsEl.innerHTML = competitions.map((c) => `
    <article class="row" data-id="${c.id}">
      <div class="row__main">
        <div class="row__poster"><img src="${c.poster}" alt="Poster ${esc(c.title)}" loading="lazy" /></div>
        <div class="row__info"><b>${esc(c.title)}</b><span>${esc(c.org)}</span></div>
      </div>
      <div class="row__side">
        <span class="badge badge--${c.status}">${esc(c.label)}</span>
        <span class="row__date">${icon("calendar")}${esc(c.date)}</span>
        <button class="opt" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Opsi ${esc(c.title)}">${icon("more")}</button>
      </div>
    </article>`).join("");
}
render();

// Menu opsi per kompetisi
function closeMenus() {
  document.querySelectorAll(".menu").forEach((m) => m.remove());
  document.querySelectorAll(".opt[aria-expanded='true']").forEach((b) => b.setAttribute("aria-expanded", "false"));
}

rowsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".opt");
  const item = e.target.closest(".menu button");
  const row = e.target.closest(".row");

  if (item) {
    const c = competitions.find((x) => x.id === +row.dataset.id);
    const action = item.dataset.action;
    if (action === "hapus") {
      if (confirm(`Hapus "${c.title}"?`)) { competitions.splice(competitions.indexOf(c), 1); render(); toast("Kompetisi dihapus."); }
    } else {
      toast(`${item.textContent}: ${c.title}`);
    }
    closeMenus();
    return;
  }
  if (!btn) return;
  const open = btn.getAttribute("aria-expanded") === "true";
  closeMenus();
  if (open) return;
  btn.setAttribute("aria-expanded", "true");
  row.insertAdjacentHTML("beforeend", `
    <div class="menu" role="menu">
      <button role="menuitem" data-action="lihat">Lihat detail</button>
      <button role="menuitem" data-action="edit">Edit</button>
      <button role="menuitem" data-action="hapus" class="danger">Hapus</button>
    </div>`);
});
document.addEventListener("click", (e) => { if (!e.target.closest(".row")) closeMenus(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeMenus(); setOpen(false); } });

// Tombol "Publikasikan Lomba"
document.querySelectorAll("#publishBtn, [data-publish]").forEach((b) =>
  b.addEventListener("click", (e) => { e.preventDefault(); toast("Form publikasi lomba belum dihubungkan."); }));

// Sidebar mobile
const app = document.getElementById("app");
function setOpen(open) { app.classList.toggle("is-open", open); }
document.getElementById("menuBtn").addEventListener("click", () => setOpen(true));
document.getElementById("collapseBtn").addEventListener("click", () => setOpen(false));
document.getElementById("scrim").addEventListener("click", () => setOpen(false));

// Hitung naik angka metrik
const animate = (el) => {
  const target = +el.dataset.count, start = performance.now(), dur = 800;
  const tick = (now) => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { animate(en.target); io.unobserve(en.target); } }), { threshold: .6 });
  document.querySelectorAll("[data-count]").forEach((c) => io.observe(c));
}
