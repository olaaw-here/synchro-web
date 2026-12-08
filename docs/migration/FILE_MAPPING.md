# File Mapping

Sumber kanonik: `auth/` untuk auth/onboarding, `src/pages/` untuk dashboard.

| File lama | File baru | Catatan |
|---|---|---|
| `auth/login.html` + `auth/css/login.css` + `auth/js/login.js` | `src/pages/auth/LoginPage.jsx` | Redirect lama yang loop diperbaiki ke `/dashboard` |
| `auth/buat-akun.html` | `src/pages/auth/RegisterPage.jsx` | |
| `auth/verifikasi-akun.html` | `src/pages/auth/VerifyAccountPage.jsx` | OTP 6 digit |
| `auth/lengkapi-profil.html` | `src/pages/onboarding/student/CompleteProfilePage.jsx` | |
| `auth/spesialisasi.html` | `src/pages/onboarding/student/SpecializationPage.jsx` | 15 kartu spesialisasi |
| `auth/tag-role.html` | `src/pages/onboarding/student/RoleTagPage.jsx` | |
| `auth/profil-siap.html` | `src/pages/onboarding/student/ProfileReadyPage.jsx` | |
| `auth/buat-akun-organisasi.html` | `src/pages/onboarding/organization/RegisterOrganizationPage.jsx` | Tanpa tautan masuk, dipertahankan |
| `auth/verifikasi-organisasi.html` | `src/pages/onboarding/organization/VerifyOrganizationPage.jsx` | |
| `auth/lengkapi-profil-organisasi.html` + `auth/css/lengkapi-organisasi.css` + `auth/js/lengkapi-organisasi.js` | `src/pages/onboarding/organization/CompleteOrganizationProfilePage.jsx` | Upload dokumen dipertahankan sebagai TODO(contract) |
| `auth/menunggu-verifikasi-organisasi.html` | `src/pages/onboarding/organization/AwaitingVerificationPage.jsx` | |
| `auth/profil-organisasi-siap.html` | `src/pages/onboarding/organization/OrganizationProfileReadyPage.jsx` | Tanpa tautan masuk, dipertahankan |
| `auth/index.html` | `src/App.jsx` route `/` | Redirect ke `/login` |
| `src/pages/dashboard.html` + `src/components/style.css` + `src/components/script.js` | `src/pages/student/DashboardPage.jsx` | Sidebar/Icon/Card diekstrak |
| `src/pages/kompetisi.html` + `css/kompetisi.css` + `js/kompetisi.js` | `src/pages/student/CompetitionsPage.jsx` | |
| `src/pages/detail-kompetisi.html` + `css/detail-kompetisi.css` + `js/detail-kompetisi.js` | `src/pages/student/CompetitionDetailPage.jsx` | Bug `y(() =>` tidak dibawa; route `:id` |
| `src/pages/rekrutmen.html` + `css/rekrutmen.css` + `js/rekrutmen.js` | `src/pages/student/FindTeamPage.jsx` | Modal lamaran + wizard 3 langkah |
| `src/pages/tim-saya.html` + `css/tim-saya.css` + `js/tim-saya.js` | `src/pages/student/MyTeamPage.jsx` | |
| `src/pages/lamaran.html` + `css/lamaran.css` + `js/lamaran.js` | `src/pages/student/ApplicationsPage.jsx` | |
| `src/pages/profil.html` + `css/profil.css` + `js/profil.js` | `src/pages/student/ProfilePage.jsx` | |
| `src/pages/organisasi.html` + `src/components/organisasi.css` + `src/components/organisasi.js` | `src/pages/organization/OrganizationDashboardPage.jsx` | 8 aset hilang ditangani sesuai keputusan |

## Tidak dipakai sebagai sumber (tetap di legacy-archive)

- `src/pages/login.html`, `buat-akun.html`, `verifikasi-akun.html`, `lengkapi-profil.html`, `spesialisasi.html`, `buat-akun-organisasi.html`, `verifikasi-organisasi.html`
- `public/tag-role.html`, `public/profil-siap.html`
- `auth/login.css`, `auth/onboarding.css`, `auth/onboarding.js`
- `src/components/login.*`, `src/components/onboarding.*`
- `public/assets/*` (duplikat `auth/assets/*`)
- `css/main.css` (hanya `docs/design-reference/main.css`)
- 15 gambar duplikat di `public/images/`

## CSS

| File lama | File baru |
|---|---|
| `auth/css/login.css` | `src/styles/legacy/login.css` |
| `auth/css/onboarding.css` | `src/styles/legacy/onboarding.css` |
| `auth/css/lengkapi-organisasi.css` | `src/styles/legacy/lengkapi-organisasi.css` |
| `src/components/style.css` | `src/styles/legacy/dashboard.css` |
| `css/kompetisi.css` | `src/styles/legacy/kompetisi.css` |
| `css/detail-kompetisi.css` | `src/styles/legacy/detail-kompetisi.css` |
| `css/rekrutmen.css` | `src/styles/legacy/rekrutmen.css` |
| `css/tim-saya.css` | `src/styles/legacy/tim-saya.css` |
| `css/lamaran.css` | `src/styles/legacy/lamaran.css` |
| `css/profil.css` | `src/styles/legacy/profil.css` |
| `src/components/organisasi.css` | `src/styles/legacy/organisasi.css` |

CSS di-scope ke `.legacy-auth`, `.legacy-onboarding`, atau `.legacy-dashboard`. Nilai deklarasi tidak diubah. Duplikasi base di `kompetisi.css` dihapus karena `dashboard.css` sudah memuatnya; ini memperbaiki media query sidebar/content di layar kecil.

**Update pasca-parity:** salinan scoped di `src/styles/legacy/` sudah dihapus. Base reset dan background dipindah ke Tailwind (`src/styles/index.css`, layout, dan halaman). File asli tetap tersedia di `legacy-archive/`.
