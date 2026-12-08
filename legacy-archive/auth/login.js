const form = document.getElementById("loginForm");
const btn = document.getElementById("loginBtn");
const fields = [
  { input: document.getElementById("username"), err: document.getElementById("usernameErr"), msg: "Username wajib diisi." },
  { input: document.getElementById("password"), err: document.getElementById("passwordErr"), msg: "Password wajib diisi." },
];

function showError(f, message) {
  f.err.textContent = message;
  f.err.hidden = !message;
  f.input.classList.toggle("is-invalid", !!message);
  f.input.setAttribute("aria-invalid", message ? "true" : "false");
}

function validate(f) {
  const v = f.input.value.trim();
  let message = "";
  if (!v) message = f.msg;
  else if (f.input.type === "password" && v.length < 6) message = "Password minimal 6 karakter.";
  showError(f, message);
  return !message;
}

fields.forEach((f) => {
  f.input.addEventListener("blur", () => f.input.value && validate(f));
  f.input.addEventListener("input", () => f.input.classList.contains("is-invalid") && validate(f));
});

function toast(text) {
  document.querySelector(".toast")?.remove();
  const t = Object.assign(document.createElement("div"), { className: "toast", textContent: text, role: "status" });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = fields.map(validate);
  if (results.includes(false)) { fields[results.indexOf(false)].input.focus(); return; }
  btn.disabled = true;
  btn.textContent = "Memproses...";
  // TODO: ganti dengan request login ke backend Anda
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = "Login";
    window.location.href = "../dashboard.html";
  }, 700);
});

document.getElementById("googleBtn").addEventListener("click", () => toast("Login dengan Google belum dihubungkan."));
