## Hasil Audit Tahap 1: Frontend Synchro

Belum ada kode yang diubah. Saya mengekstrak zip ke folder kerja sementara dan hanya membaca isinya. Semua angka di bawah berasal dari inspeksi file, bukan dari menjalankan atau merender halaman.

### 0. Temuan penting yang perlu keputusan Anda

1. **Struktur zip berantakan.** Halaman yang sama ada di 3 lokasi (`auth/`, `src/pages/`, `public/`). Isinya hampir identik, hanya path relatif yang berbeda.
2. **Halaman di `src/pages/` tidak bisa dibuka dari lokasinya sekarang.** Contohnya `kompetisi.html` memanggil `style.css`, `css/kompetisi.css`, `js/sidebar.js` dan `images/...`, padahal file-file itu tidak ada di `src/pages/`. Hanya `profil.html` yang path-nya (`../../`) cocok dengan struktur sekarang.
3. **File `frontend_blueprints` tidak ada di zip.** Yang ada hanya `docs/FRONTEND_VARIABLES.md` dan `docs/FRONTEND_PLAN.md`. Dokumen yang dirujuk keduanya juga tidak ada: `DATABASE.md`, `API_CONTRACT.md`, `DESIGN.md`, `BUSINESS_RULES.md`, `ROADMAP.md`, `.env.example`, `src/AGENTS.md`, dan lainnya.
4. **Ada beberapa ketidaksesuaian antara UI Figma dan dokumen** (bagian 6). Saya hanya mencatatnya dan tidak memutuskan mana yang benar.
5. **Alur organisasi di HTML tidak tersambung penuh** (bagian 5).
6. **Bug di aset lama:** `js/detail-kompetisi.js` diawali `y(() => {` (typo, seharusnya `(() => {`), sehingga JS halaman itu tidak akan berjalan. Delapan aset yang dirujuk `organisasi.html` dan `organisasi.js` tidak ada di zip.

### 1. Inventaris halaman HTML

Ada 30 file HTML, yaitu 20 layar unik ditambah 1 redirect (`auth/index.html`).

| Grup                       | Layar                                                                                                                           | Lokasi sumber yang paling baru      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Auth/onboarding mahasiswa  | login, buat-akun, verifikasi-akun, lengkapi-profil, spesialisasi, tag-role, profil-siap                                         | `auth/`                             |
| Auth/onboarding organisasi | buat-akun-organisasi, verifikasi-organisasi, lengkapi-profil-organisasi, menunggu-verifikasi-organisasi, profil-organisasi-siap | `auth/`                             |
| Dashboard mahasiswa        | dashboard, kompetisi, detail-kompetisi, rekrutmen, tim-saya, lamaran, profil                                                    | `src/pages/` (satu-satunya salinan) |
| Dashboard organisasi       | organisasi                                                                                                                      | `src/pages/` (satu-satunya salinan) |
| Redirect                   | `auth/index.html` (menuju `login.html`)                                                                                         | `auth/`                             |

**Salinan kembar:**

- 7 halaman ada di `auth/` dan `src/pages/`: buat-akun, buat-akun-organisasi, lengkapi-profil, login, spesialisasi, verifikasi-akun, verifikasi-organisasi.
- 2 halaman ada di `auth/` dan `public/`: profil-siap, tag-role.
- Perbedaannya hanya `href`/`src` relatif, ditambah logo `login.html` yang menaut ke `index.html` di salinan `src/pages/`.
- Versi `auth/` lebih baru (mtime 13:13 dibanding 11:38–12:47) dan memuat 3 halaman organisasi yang tidak ada di `src/pages/`. Ini petunjuk, bukan bukti. Mohon konfirmasi versi mana yang kanonik.

### 2. CSS dan JS per halaman

| Halaman                                                                                                                       | CSS                                          | JS                                                   |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ---------------------------------------------------- |
| login                                                                                                                         | `login.css`                                  | `login.js`                                           |
| buat-akun, verifikasi-akun, lengkapi-profil, spesialisasi, tag-role, profil-siap, buat-akun-organisasi, verifikasi-organisasi | `onboarding.css`                             | `onboarding.js` (satu file untuk 7 "Page" sekaligus) |
| lengkapi-profil-organisasi                                                                                                    | `onboarding.css` + `lengkapi-organisasi.css` | `lengkapi-organisasi.js`                             |
| menunggu-verifikasi-organisasi, profil-organisasi-siap                                                                        | `onboarding.css` + `lengkapi-organisasi.css` | `onboarding.js`                                      |
| dashboard                                                                                                                     | `style.css`                                  | `sidebar.js` + `script.js`                           |
| kompetisi                                                                                                                     | `style.css` + `kompetisi.css`                | `sidebar.js` + `kompetisi.js`                        |
| detail-kompetisi                                                                                                              | `style.css` + `detail-kompetisi.css`         | `sidebar.js` + `detail-kompetisi.js`                 |
| rekrutmen                                                                                                                     | `style.css` + `rekrutmen.css`                | `sidebar.js` + `rekrutmen.js`                        |
| tim-saya                                                                                                                      | `style.css` + `tim-saya.css`                 | `sidebar.js` + `tim-saya.js`                         |
| lamaran                                                                                                                       | `style.css` + `lamaran.css`                  | `sidebar.js` + `lamaran.js`                          |
| profil                                                                                                                        | `style.css` + `profil.css`                   | `sidebar.js` + `profil.js`                           |
| organisasi                                                                                                                    | `style.css` + `organisasi.css`               | `organisasi.js`                                      |

Catatan:

- `css/main.css` (211 KB, 10.458 baris) adalah ekspor mentah Figma dengan kelas `.v106_xxxx` berposisi absolut. **Tidak ada halaman yang memuatnya.** Ia merujuk `../images/v106_2425.png`, yang tidak ada di zip.
- `detail-kompetisi.css` dan `profil.css` hanya 1 baris (minified), sehingga sulit ditinjau.
- Font dimuat dari Google Fonts, dengan set berbeda per halaman: Inter, Outfit, Space Grotesk, Arimo.

### 3. Isi folder

| Folder                                               | Isi                                                                                                                                                                                                                              |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `auth/`                                              | 13 HTML, `login.css`, `login.js`, `onboarding.css`, `onboarding.js` (salinan di root folder), `css/` (3 file), `js/` (3 file), `assets/` (32 SVG/PNG), `images/` (2 logo), `lengkapi-organisasi-1280.png` (screenshot referensi) |
| `css/`                                               | 7 CSS dashboard, termasuk `main.css` yang tidak dipakai                                                                                                                                                                          |
| `js/`                                                | 7 JS dashboard (6 per halaman + `sidebar.js`)                                                                                                                                                                                    |
| `public/assets/`                                     | 31 file, **semuanya identik** dengan `auth/assets/` (`auth/assets/` punya 1 tambahan: `bg-ellipse-login.svg`)                                                                                                                    |
| `public/images/`                                     | 27 PNG (lihat catatan di bawah)                                                                                                                                                                                                  |
| `src/components/`                                    | Bukan komponen, tapi salinan CSS/JS lama: `style.css`, `script.js`, `organisasi.css/js`, `login.*`, `onboarding.*`, ditambah 2 screenshot referensi (`figma-step2.png`, `lamaran-revisi-1280.png`)                               |
| `src/pages/`                                         | 15 HTML                                                                                                                                                                                                                          |
| `src/hooks`, `routes`, `services`, `utils`, `assets` | Kosong                                                                                                                                                                                                                           |
| `docs/`                                              | `FRONTEND_PLAN.md`, `FRONTEND_VARIABLES.md`                                                                                                                                                                                      |
| `.vscode/`                                           | Port Live Server 5501                                                                                                                                                                                                            |

**Catatan `public/images/`:**

- 10 file berisi avatar yang sama (byte identik).
- 8 file `v106_*` identik berukuran 13,8 KB.
- **5 "poster kompetisi" (`v106_2624/2673/2722/2771/2820`) ternyata gambar yang sama persis.**
- Tiga gambar besar dipakai `dashboard.html`: `v106_2878.png` (6,8 MB), `v106_2519.png` (2,9 MB), `v123_84.png` (1,4 MB).
- 17 gambar hanya terhubung ke `main.css` atau tidak dirujuk sama sekali.

### 4. Komponen UI yang berulang

| Komponen                                                        | Jumlah pemakaian                                    | Catatan                                                                                                                                      |
| --------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sidebar** (brand, nav 6 item, tombol collapse, logout, scrim) | 8 halaman                                           | Varian `organisasi.html` memakai aset dan kelas berbeda (`nav__link--soft`). Menu "Tim saya", "Lamaran", dan "Profil" di sana menaut ke `#`. |
| **Sprite ikon SVG inline** (17 ikon `#i-*`)                     | 9 halaman                                           | Disalin utuh ke tiap halaman                                                                                                                 |
| **Topbar mobile** (`menuBtn`) dan scrim                         | Halaman dashboard                                   | Logikanya diulang di tiap JS, selain `sidebar.js`                                                                                            |
| **Kartu kompetisi**                                             | dashboard, kompetisi, organisasi                    | Dirender lewat template string                                                                                                               |
| **Kartu tim** (simpan/gabung)                                   | dashboard, rekrutmen                                |                                                                                                                                              |
| **Search + tab filter + empty state**                           | kompetisi, lamaran, rekrutmen, dashboard            |                                                                                                                                              |
| **Modal** (lamaran, wizard buat tim 3 langkah)                  | rekrutmen                                           |                                                                                                                                              |
| **Toast**                                                       | login, organisasi, lengkapi-organisasi, onboarding  | Diimplementasikan 3 kali dengan cara berbeda                                                                                                 |
| **Counter animasi** (`data-count`, IntersectionObserver)        | dashboard, organisasi                               |                                                                                                                                              |
| **Layout onboarding** (header, stepper, kartu form)             | 9 halaman auth                                      |                                                                                                                                              |
| **Input OTP 6 digit**                                           | verifikasi-akun, verifikasi-organisasi              |                                                                                                                                              |
| **Pilihan spesialisasi** (15 kartu ikon) dan **chip Tag Role**  | spesialisasi, tag-role                              |                                                                                                                                              |
| **Upload avatar/logo** dengan validasi ukuran                   | lengkapi-profil, lengkapi-profil-organisasi, profil |                                                                                                                                              |

### 5. Dependensi antarhalaman dan interaksi yang sudah ada

Seluruh data dan "logika" saat ini adalah **mock** (array hardcoded, `setTimeout`, komentar `TODO: ganti dengan request login ke backend`). Tidak ada business logic nyata yang perlu dipertahankan selain perilaku UI.

**Alur mahasiswa (sesuai tautan dan `window.location` di JS):**\
&#x20;`login ⇄ buat-akun → verifikasi-akun (OTP) → lengkapi-profil → spesialisasi → tag-role → profil-siap → dashboard`. Dari dashboard, sidebar menuju kompetisi, rekrutmen, tim-saya, lamaran, dan profil. `kompetisi` menuju `detail-kompetisi?id=N`.

**Cara data berpindah antarhalaman:** query string (`role`, `email`, `specs`, `tags`) dan `sessionStorage` (`synchro_name`, `synchro_email`, `synchro_university`, `synchro_study_program`, `synchro_portfolio_status`). Ini harus digantikan oleh mekanisme state di React, yang perlu keputusan Anda.

**Alur organisasi, dengan beberapa ketidaksambungan:**

- `buat-akun-organisasi.html` dan `profil-organisasi-siap.html` tidak punya tautan masuk dari halaman mana pun.
- `lengkapi-profil-organisasi` hanya dituju dari `menunggu-verifikasi-organisasi`, yang hanya dituju dari `lengkapi-organisasi.js`. Hasilnya melingkar tanpa pintu masuk.
- `onboarding.js` mengarahkan organisasi dari `verifikasi-organisasi` langsung ke `organisasi.html`, sehingga 3 halaman organisasi yang lebih baru terlewati.
- **Urutan organisasi yang dimaksud belum bisa saya tentukan dari kode.**

**Tautan rusak atau ambigu:**

- `logout.html` tidak ada (dipakai `kompetisi.html`).
- Logout di `dashboard.html` adalah `#`. Logout di `organisasi.html` menuju `login.html`.
- `login.js` mengarah ke `../dashboard.html` (versi root `auth/`) atau `index.html` (versi lain), tergantung salinannya.
- `profil-organisasi-siap` mengarah ke `../organisasi.html`, tapi file itu hanya ada di `src/pages/`.

**Interaksi yang sudah ada per halaman:**

| Halaman          | Interaksi                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------------- |
| login            | Validasi blur/input/submit, toast Google "belum dihubungkan"                                  |
| onboarding       | Validasi form, OTP auto-advance dan kirim ulang, pilih spesialisasi/role, skip, upload avatar |
| dashboard        | Pencarian gabungan kompetisi dan tim, simpan/gabung, counter animasi                          |
| kompetisi        | Tab filter (semua/mahasiswa/sma/umum), pencarian, tombol filter                               |
| detail-kompetisi | Toggle daftar, simpan, lamar (tidak jalan karena bug `y(`)                                    |
| rekrutmen        | Pencarian, simpan, modal lamaran, wizard buat tim 3 langkah                                   |
| tim-saya         | Tab tim dan pelamar, terima/tolak pelamar, switch rekrutmen                                   |
| lamaran          | Tab status, pencarian, batalkan lamaran                                                       |
| profil           | Upload/hapus foto, chip role tambah/hapus, reset, simpan                                      |
| organisasi       | Menu opsi per baris, toast "form publikasi belum dihubungkan", counter                        |

### 6. Penerapan `FRONTEND_VARIABLES.md` di React

**Aturan dokumen, dan di mana saya sarankan menerapkannya:**

| Ketentuan dokumen                                                                                                               | Penerapan di React                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| camelCase di komponen/form/model; snake_case hanya di query/payload/RPC                                                         | Konversi **hanya** di `services/adapters/*`. Komponen tidak pernah melihat `full_name`.                 |
| Enum literal (`AccountRole`, `StudentStatus`, `EducationLevel`, `VerificationStatus`, `CompetitionStatus`, `ApplicationStatus`) | `src/constants/enums.*` (atau `src/types/`, tergantung keputusan JS/TS)                                 |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`                                                                            | `src/config/env.*`. Tidak ada key di kode. `.env.example` perlu dibuat (file aslinya tidak ada di zip). |
| Nama argumen operasi (`competitionId`, `teamId`, `applicationId`)                                                               | Parameter fungsi di `services/`                                                                         |
| `cvUrl` hanya lewat `get_student_cv_url`, `whatsappLink` hanya lewat `get_team_contact`                                         | Fungsi service khusus. Tidak boleh ada di select umum.                                                  |
| Field turunan (`availableSlots`, `isRoleMatch`, `isEligible`, `canApply`, `isBookmarked`, `allocatedCapacity`)                  | `utils/` atau hook, sebagai indikator UI saja (backend yang memutuskan)                                 |
| Route guard hanya UX                                                                                                            | `routes/guards` sebagai placeholder, tanpa logika otorisasi karangan                                    |
| Kontrak yang belum final (BL-03, BL-05, BL-09, BL-10, D38, OPEN-REC)                                                            | Ditandai `TODO(contract)` di service. Tidak diimplementasikan.                                          |

**Ketidaksesuaian UI lama dengan dokumen (perlu keputusan, saya tidak mengubah apa pun):**

| UI lama                                                                                    | Dokumen                                                                                   | Dampak                                            |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Login memakai field `username`                                                             | Login memakai `email` kampus                                                              | Label dan validasi                                |
| Verifikasi akun lewat OTP 6 digit                                                          | Konfirmasi email wajib lewat Supabase (`/auth/verify`)                                    | Halaman `verifikasi-akun`                         |
| Tombol Google di login dan register                                                        | Tidak disebut                                                                             | Tetap dipertahankan sebagai tampilan?             |
| Upload dokumen organisasi (maks 5 MB)                                                      | D37: tidak ada upload dokumen, hanya `officialLink` dan `evidenceUrl` opsional            | `lengkapi-profil-organisasi`                      |
| Field `organization-web`, `phone`, `address`                                               | `contactPersonName`, `contactNumber`, `affiliatedInstitution`                             | Perlu pemetaan                                    |
| Lamaran: status Menunggu/Diterima/Ditolak/"Dibatalkan", plus "92% cocok"                   | `ApplicationStatus` punya 5 nilai. Matchmaking posisi memakai exact Role Tag match (D12). | Persentase kecocokan tidak punya dasar di dokumen |
| Kartu kompetisi: `price`, `mode` (online/offline), `audience`, poster, badge penyelenggara | Kolom `competitions` tidak memuat field itu                                               | Tetap sebagai mock UI, tidak dipetakan            |
| `profil.html` punya `email` dan `alternateEmail`                                           | Tidak boleh ada UI ganti email (D36.5)                                                    | Perlu dicek apakah `email` readonly               |
| Spesialisasi 15 kategori hardcoded                                                         | `domain_expertise` dari DB (D32)                                                          | Sementara mock                                    |
| Halaman `rekrutmen.html` = "Cari tim" + modal lamaran + wizard buat tim                    | `/rekrutmen` di PLAN = inbox pelamar untuk ketua                                          | **Nama sama, fungsi beda**                        |
| Role/tag bebas diketik di `profil.js`                                                      | Role Tag dari master DB, 0–5 pilihan                                                      | Perlu dibatasi                                    |

### 7. Struktur folder yang direkomendasikan

```
synchro-web/
├─ index.html
├─ package.json  vite.config.*  .env.example
├─ docs/
│  ├─ FRONTEND_PLAN.md · FRONTEND_VARIABLES.md       (dipindah apa adanya)
│  ├─ migration/ AUDIT.md · FILE_MAPPING.md · ASSET_MANIFEST.md
│  └─ design-reference/                              (screenshot Figma + main.css mentah)
├─ legacy-archive/                                   (SEMUA file lama utuh, tidak dihapus)
├─ public/                                           (favicon, dsb.)
└─ src/
   ├─ main.jsx · App.jsx
   ├─ config/            env, konstanta aplikasi
   ├─ constants/         enums (AccountRole, dst.), daftar spesialisasi mock
   ├─ styles/            index.css (Tailwind + token), legacy/ (CSS per halaman sementara)
   ├─ assets/
   │  ├─ icons/          SVG (auth/assets, deduplikasi)
   │  ├─ logos/          synchro-logo*.svg, LOGO_SYNCHRO*.png
   │  └─ images/         avatar, poster, ilustrasi, v106_*, v123_84, Group 7
   ├─ routes/            index, paths, guards (placeholder)
   ├─ layouts/           AuthLayout · OnboardingLayout · DashboardLayout
   ├─ pages/
   │  ├─ auth/           LoginPage · RegisterPage · VerifyAccountPage
   │  ├─ onboarding/
   │  │  ├─ student/     CompleteProfilePage · SpecializationPage · RoleTagPage · ProfileReadyPage
   │  │  └─ organization/ RegisterOrganizationPage · VerifyOrganizationPage ·
   │  │                  CompleteOrganizationProfilePage · AwaitingVerificationPage · OrganizationProfileReadyPage
   │  ├─ student/        DashboardPage · CompetitionsPage · CompetitionDetailPage ·
   │  │                  FindTeamPage · MyTeamPage · ApplicationsPage · ProfilePage
   │  └─ organization/   OrganizationDashboardPage
   ├─ components/
   │  ├─ ui/             Button, Toast, Modal, Tabs, SearchInput, EmptyState, Counter, OtpInput, Icon
   │  ├─ layout/         Sidebar, MobileTopbar
   │  ├─ auth/ · onboarding/ (Stepper, SpecializationCard, RoleChip, AvatarUpload)
   │  ├─ competition/    CompetitionCard
   │  ├─ team/           TeamCard, TeamWizardModal, ApplicantCard
   │  └─ application/    ApplicationCard, ApplicationModal
   ├─ services/
   │  ├─ adapters/       snake_case ⇄ camelCase per fitur
   │  ├─ mocks/          data hardcoded dari JS lama (dalam camelCase)
   │  └─ (auth, competitions, teams, applications, profiles, verification)
   ├─ hooks/             useSidebar, useToast, useModal, useCountUp, useOnboardingState
   └─ utils/             esc/format, validators, eligibility & slot helpers
```

**Keputusan teknis yang perlu persetujuan Anda:**

- **JS atau TypeScript.** `FRONTEND_PLAN.md` menyebut TypeScript, shadcn/ui, React Router, React Hook Form, dan Zod, dan folder `src/app/` serta `src/features/`. Itu berbeda dari struktur yang Anda minta. Saya memilih mengikuti struktur Anda, tapi mohon konfirmasi.
- **Strategi Tailwind agar desain Figma tetap persis.** Saran saya bertahap:&#x20;
  1. Token warna dan font dari `:root` (misalnya `--orange: #ff5b0a`, `--ink`, `--border`) dipindah ke tema Tailwind.
  2. CSS asli per halaman dimuat dulu sebagai CSS tersendiri.
  3. Konversi ke utility Tailwind dilakukan per komponen setelah tampilan terverifikasi sama.

  Konversi langsung penuh berisiko menggeser desain, terutama untuk `onboarding.css` (1.498 baris) dan `rekrutmen.css` (1.121 baris). Saya belum membandingkan nilai token antar file CSS, jadi kemungkinan ada token ganda atau berbeda.

### 8. Pemetaan file lama ke file baru

Sumber kanonik yang saya usulkan adalah `auth/` untuk halaman auth dan `src/pages/` untuk dashboard.

| File lama                                                                    | File baru                                                      | Catatan                                            |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------- |
| `auth/login.html` + `login.css` + `login.js`                                 | `pages/auth/LoginPage.jsx`                                     | 3 salinan CSS/JS identik jadi satu                 |
| `auth/buat-akun.html`                                                        | `pages/auth/RegisterPage.jsx`                                  |                                                    |
| `auth/verifikasi-akun.html`                                                  | `pages/auth/VerifyAccountPage.jsx`                             | OtpInput                                           |
| `auth/lengkapi-profil.html`                                                  | `pages/onboarding/student/CompleteProfilePage.jsx`             |                                                    |
| `auth/spesialisasi.html`                                                     | `.../SpecializationPage.jsx`                                   | 15 `spec-*.svg`                                    |
| `auth/tag-role.html` (+ `public/`)                                           | `.../RoleTagPage.jsx`                                          |                                                    |
| `auth/profil-siap.html` (+ `public/`)                                        | `.../ProfileReadyPage.jsx`                                     | Tautan selesai berbeda per salinan                 |
| `auth/buat-akun-organisasi.html`                                             | `pages/onboarding/organization/RegisterOrganizationPage.jsx`   | Tanpa tautan masuk                                 |
| `auth/verifikasi-organisasi.html`                                            | `.../VerifyOrganizationPage.jsx`                               |                                                    |
| `auth/lengkapi-profil-organisasi.html` + `lengkapi-organisasi.css/js`        | `.../CompleteOrganizationProfilePage.jsx`                      | Lihat tabel 6 (upload dokumen)                     |
| `auth/menunggu-verifikasi-organisasi.html`                                   | `.../AwaitingVerificationPage.jsx`                             |                                                    |
| `auth/profil-organisasi-siap.html`                                           | `.../OrganizationProfileReadyPage.jsx`                         | Tanpa tautan masuk                                 |
| `auth/index.html`                                                            | Route redirect di `routes/index`                               |                                                    |
| `auth/css/onboarding.css` + 2 salinan                                        | `styles/legacy/onboarding.css`                                 | Pecah per komponen nanti                           |
| `auth/js/onboarding.js` + 2 salinan                                          | Tersebar: komponen onboarding, `useOnboardingState`, validator | Satu file 7 halaman dipecah per halaman            |
| `src/pages/dashboard.html` + `script.js`                                     | `pages/student/DashboardPage.jsx`                              | Sprite jadi `Icon`, sidebar jadi `Sidebar`         |
| `src/pages/kompetisi.html` + `kompetisi.css/js`                              | `CompetitionsPage.jsx`                                         |                                                    |
| `src/pages/detail-kompetisi.html` + `.css/.js`                               | `CompetitionDetailPage.jsx`                                    | Bug `y(` tidak dibawa ke React. `?id=` jadi `:id`. |
| `src/pages/rekrutmen.html` + `.css/.js`                                      | `FindTeamPage.jsx` + `TeamWizardModal` + `ApplicationModal`    | Nama beda dari `/rekrutmen` di PLAN                |
| `src/pages/tim-saya.html` + `.css/.js`                                       | `MyTeamPage.jsx` + `ApplicantCard`                             |                                                    |
| `src/pages/lamaran.html` + `.css/.js`                                        | `ApplicationsPage.jsx`                                         |                                                    |
| `src/pages/profil.html` + `.css/.js`                                         | `ProfilePage.jsx`                                              |                                                    |
| `src/pages/organisasi.html` + `organisasi.css/js`                            | `pages/organization/OrganizationDashboardPage.jsx`             | 8 aset hilang                                      |
| `src/components/style.css`                                                   | `styles/index.css` (token) + `styles/legacy/dashboard.css`     | Dipakai semua halaman dashboard                    |
| `js/sidebar.js`                                                              | `hooks/useSidebar` + `Sidebar`                                 |                                                    |
| `css/main.css`                                                               | `docs/design-reference/main.css`                               | Ekspor Figma mentah, tidak dimigrasi               |
| `auth/assets/*` + `public/assets/*`                                          | `src/assets/icons`, `logos`, `images`                          | Hanya 1 file fisik per konten unik                 |
| `public/images/*`, `auth/images/*`                                           | `src/assets/images`, `logos`                                   | Lihat `ASSET_MANIFEST.md`                          |
| `lengkapi-organisasi-1280.png`, `figma-step2.png`, `lamaran-revisi-1280.png` | `docs/design-reference/`                                       | Screenshot referensi, bukan aset UI                |
| `.vscode/settings.json`                                                      | `.vscode/`                                                     | Tidak berubah                                      |

**Pencegahan duplikasi:**

- Tidak ada file yang dihapus. Semua file lama tersimpan utuh di `legacy-archive/`.
- Di `src/` hanya ada satu salinan per konten unik. Nama lama ke nama kanonik dicatat di `ASSET_MANIFEST.md`.
- Nama serupa yang perlu dibedakan: `login.js` (3 salinan, **`auth/login.js` berbeda** karena redirect), `profil` vs `profil-siap` vs `profil-organisasi-siap`, `verifikasi-akun` vs `verifikasi-organisasi` vs `menunggu-verifikasi-organisasi`, `lengkapi-profil` vs `lengkapi-profil-organisasi`, `style.css` vs `main.css` vs `organisasi.css`, `rekrutmen` vs `tim-saya`.

**Update pasca-parity:** tabel di atas bersifat historis untuk masa audit. Salinan CSS scoped di `src/styles/legacy/` sudah dihapus setelah semua halaman dikonversi ke Tailwind; arsip asli tetap di `legacy-archive/`.

### 9. Yang belum saya verifikasi

- Tampilan visual semua halaman (belum dirender).
- Nilai token CSS antar file (apakah palet konsisten).
- Logika detail `onboarding.js` dan wizard di `rekrutmen.js` (saya baru membaca garis besarnya).
- Isi lengkap `tim-saya.html` dan `rekrutmen.html`, dan apakah field `email` di `profil.html` readonly.

### Pertanyaan sebelum saya lanjut

1. Apakah `auth/` dan `src/pages/` yang saya pilih sebagai sumber kanonik sudah benar?
2. Di mana `frontend_blueprints`? Apakah maksudnya `FRONTEND_PLAN.md`, atau ada file lain yang belum terunggah?
3. JavaScript atau TypeScript?
4. Alur organisasi yang benar urutannya seperti apa? Untuk 6 ketidaksesuaian pada tabel bagian 6, mana yang mengikuti Figma dan mana yang mengikuti dokumen?
5. Pendekatan Tailwind bertahap di bagian 7 bisa disetujui?
6. Route baru mengikuti nama halaman HTML lama (`/login`, `/kompetisi/:id`) atau path "Proposed" dari `FRONTEND_PLAN.md` (`/register`, `/onboarding/student`, `/profile`)?