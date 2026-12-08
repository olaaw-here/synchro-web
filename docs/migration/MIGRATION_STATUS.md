# Migration Status

## Selesai

- `legacy-archive/` berisi 152 file lama utuh + `CHECKSUMS.sha256`.
- Project React + Vite + Tailwind dapat dijalankan (`npm run dev`) dan build (`npm run build`).
- 20 layar lama sudah dimigrasikan ke route React.
- Tailwind sudah dipakai untuk utility layout (`min-h-screen`). Layer `legacy` tidak dipakai lagi karena CSS lama sudah dilepas; utility Tailwind menjadi satu-satunya sumber styling.
- Pilot konversi Tailwind selesai untuk `Toast` (dua varian visual) dan `CountUp` (`tabular-nums` + `useCountUp`). CSS legacy toast/counter tetap disimpan sampai verifikasi batch berikutnya.
- Stepper onboarding dan `FormField` sudah diekstrak: `ProgressStepper`, `OrganizationProgress`, `FormField`. Jumlah langkah dan kelas visual lama dipertahankan.
- `FormField` dan `OtpInput` sudah dikonversi ke Tailwind. Nilai spacing, warna, radius, font, dan breakpoint mengikuti CSS lama.
- Visual parity check 20 route × 2 viewport (1440×900 dan 390×844) selesai: tidak ada horizontal overflow, broken image, console error, atau page error.
- `CompetitionCard`, `TeamCard`, dan `RecruitmentCard` sudah dikonversi ke Tailwind. Class semantik lama dilepas dari komponen; CSS legacy tetap disimpan sampai seluruh batch kartu diverifikasi.
- `ApplicationCard` dan `ApplicantCard` sudah diekstrak dari halaman dan dikonversi ke Tailwind. State batalkan lamaran, terima, dan tolak pelamar sudah diverifikasi.
- `ApplicationModal` dan `TeamWizardModal` sudah dikonversi ke Tailwind, termasuk overlay, form, progress wizard, dan state 3 langkah.
- `Sidebar`, `StudentTopbar`, dan `MenuButton` sudah dikonversi ke Tailwind. Perilaku expand/collapse desktop, drawer mobile, scrim, dan varian organisasi sudah diverifikasi.
- `DashboardLayout`, `DashboardFooter`, dan `SimpleFooter` sudah dikonversi ke Tailwind. Content margin mengikuti collapsed sidebar, background page-specific tetap menang melalui wrapper dalam, dan footer full/simple sudah diverifikasi.
- `Icon`, `ProgressStepper`, dan `OrganizationProgress` sudah dikonversi ke Tailwind. Ukuran ikon per konteks dan progress 5 langkah sudah diverifikasi lewat computed size.
- `DashboardPage` sudah dikonversi ke Tailwind: hero, features, about, stats, section head, CTA, comp-row, team-grid, dan empty state. Background `dashboard-page` tetap dipertahankan sebagai hook desain.
- `CompetitionsPage` sudah dikonversi ke Tailwind: main, shell, grid 303px, empty state. Heading/toolbar tetap `hidden` mengikuti CSS legacy dan diberi `TODO(ui)`.
- `FindTeamPage` sudah dikonversi ke Tailwind: heading, create-team button, filter panel, filter summary, grid, dan empty state. Teks mojibake pada chip/universitas diperbaiki.
- `MyTeamPage` sudah dikonversi ke Tailwind: tabs, team overview, member cards, slot cards, applicant toolbar, dan daftar pelamar. Teks mojibake diperbaiki.
- `ApplicationsPage` sudah dikonversi ke Tailwind: heading, tiga stat lamaran, tabs status, list wrapper, dan empty state.
- `ProfilePage` sudah dikonversi ke Tailwind: heading, photo card, field grid, role chips, description, dan action buttons. Teks mojibake diperbaiki.
- `OrganizationDashboardPage` sudah dikonversi ke Tailwind: page head, org hero, metrics, verification banner, competition rows, menu opsi, dan CTA. Selector menu tidak lagi bergantung pada class legacy.
- `CompetitionDetailPage` sudah dikonversi ke Tailwind: back link, detail card, poster, meta grid, deskripsi, CTA daftar/simpan, grid tim, dan footer full-width.
- 11 file CSS legacy sudah dilepas dari `src/styles/legacy/`; base reset, background layout, dan background halaman dipindah ke Tailwind. Arsip asli tetap di `legacy-archive/`.
- `RouteGuard` placeholder ditambahkan untuk 8 route dashboard/organisasi tanpa pengecekan sesi/role; menjadi titik integrasi auth berikutnya.
- Modul organisasi dari frontend lain diintegrasikan di `/organisasi/*` (6 halaman) tanpa mengganti 20 halaman lama. Entry tetap `main.jsx`; `App.tsx`/`main.tsx` modul diarsipkan. Detail dan checklist ada di `ORGANIZATION_MODULE_INTEGRATION.md`.
- Modul organisasi sudah disesuaikan: route namespace `/organisasi/*`, link sidebar/kartu/back-link, reset input native, drawer mobile, dan dokumen SK berupa tautan.
- Tiga halaman auth sudah dikonversi ke Tailwind: `LoginPage` (termasuk ilustrasi promo dan mock card), `RegisterPage` (form, progress, oauth, legal), `VerifyAccountPage` (OTP, resend, CTA).
- Empat halaman onboarding student sudah dikonversi ke Tailwind: `CompleteProfilePage` (avatar + link CV/portofolio), `SpecializationPage` (grid 15 spesialisasi + filter ikon), `RoleTagPage` (banner + tag per spesialisasi), `ProfileReadyPage` (ringkasan profil).
- Lima halaman onboarding organization sudah dikonversi ke Tailwind: register, verifikasi OTP, lengkapi profil, menunggu verifikasi, dan profil siap. Dokumen verifikasi organisasi memakai **tautan** (`evidenceUrl`), bukan upload.
- Aturan upload: hanya poster kompetisi yang berupa upload berkas; CV, portofolio, dan dokumen lain berupa tautan.
- CSS lama sudah dilepas; base reset dan token Tailwind menjadi sumber tunggal styling.
- Komponen reusable utama: Icon, Toast, CountUp, OtpInput, CompetitionCard, TeamCard, RecruitmentCard, Sidebar, Topbar, DashboardLayout, footer.
- Mock data dipindahkan ke `src/services/mocks/` dengan camelCase.
- Enum dan env mengikuti `FRONTEND_VARIABLES.md`.
- Alias route PLAN disiapkan di `paths.js`.
- Aset dideduplikasi; 8 aset hilang ditangani dengan placeholder/logo/avatar sesuai keputusan.

## Tahap berikutnya

1. Verifikasi visual desktop penuh untuk semua halaman (baseline 1440/1180/1024/768/390).
2. ~~Pecah modal lamaran dan wizard tim menjadi komponen terpisah.~~ Selesai: `Modal`, `ApplicationModal`, `TeamWizardModal`.
3. ~~Tailwind pilot `Toast` + `CountUp`.~~ Selesai dan diverifikasi di browser.
4. ~~Ekstrak stepper onboarding dan form field reusable.~~ Selesai: `ProgressStepper`, `OrganizationProgress`, `FormField`.
5. ~~Tailwind conversion `FormField` + `OtpInput`.~~ Selesai dan diverifikasi desktop/mobile.
6. ~~Tailwind conversion `CompetitionCard` + `TeamCard` + `RecruitmentCard`.~~ Selesai dan diverifikasi desktop/mobile, termasuk state simpan.
7. ~~Ekstraksi + Tailwind `ApplicationCard` + `ApplicantCard`.~~ Selesai; state withdraw/accept/reject diverifikasi.
8. ~~Tailwind conversion `ApplicationModal` + `TeamWizardModal`.~~ Selesai; step 1–3 dan modal lamaran diverifikasi.
9. ~~Tailwind conversion `Sidebar` + `StudentTopbar` + `MenuButton`.~~ Selesai; collapse desktop dan drawer mobile diverifikasi.
10. ~~Tailwind `DashboardLayout` + `DashboardFooter` + `SimpleFooter`.~~ Selesai; shell dashboard dan footer diverifikasi.
11. ~~Tailwind `Icon`, `ProgressStepper`, dan `OrganizationProgress`.~~ Selesai; ukuran ikon dan progress bar diverifikasi.
12. ~~Tailwind `DashboardPage` sections.~~ Selesai; hero, features, about, stats, CTA, dan grid diverifikasi desktop/mobile.
13. ~~Tailwind `CompetitionsPage`.~~ Selesai; grid dan empty state diverifikasi, heading/toolbar tetap hidden sesuai legacy.
14. ~~Tailwind `FindTeamPage`.~~ Selesai; header, filter panel, grid, dan empty state diverifikasi desktop/mobile.
15. ~~Tailwind `MyTeamPage`.~~ Selesai; overview, member/slot cards, applicant toolbar diverifikasi desktop/mobile.
16. ~~Tailwind `ApplicationsPage`.~~ Selesai; stat cards, tabs, dan list wrapper diverifikasi desktop/mobile.
17. ~~Tailwind `ProfilePage`.~~ Selesai; form card, field grid, chips, dan actions diverifikasi desktop/mobile.
18. ~~Tailwind `OrganizationDashboardPage`.~~ Selesai; hero, metrics, panel, menu, dan CTA diverifikasi desktop/mobile.
19. ~~Tailwind `CompetitionDetailPage`.~~ Selesai; detail card, meta grid, tim, dan footer diverifikasi desktop/mobile.
20. ~~Tailwind halaman auth (`LoginPage`, `RegisterPage`, `VerifyAccountPage`).~~ Selesai; promo login, form register, dan OTP verified desktop/mobile.
21. ~~Tailwind onboarding student (`CompleteProfilePage`, `SpecializationPage`, `RoleTagPage`, `ProfileReadyPage`).~~ Selesai; avatar/link, grid spesialisasi, tag role, dan ringkasan verified.
22. ~~Tailwind onboarding organization (`RegisterOrganizationPage`, `VerifyOrganizationPage`, `CompleteOrganizationProfilePage`, `AwaitingVerificationPage`, `OrganizationProfileReadyPage`).~~ Selesai; dokumen verifikasi berupa tautan.
23. ~~Verifikasi breakpoint menengah 1180/1024/768/640/480.~~ Selesai; 20 halaman bebas overflow, breakpoint 1024 untuk Tim saya & organisasi diperbaiki.
24. ~~Lepas CSS legacy per komponen setelah parity final.~~ Selesai; 11 file CSS dihapus, base reset + background dipindah ke Tailwind.
25. ~~Tambahkan route guard placeholder tanpa logika otorisasi.~~ Selesai; `RouteGuard` membungkus 8 route dashboard/organisasi tanpa redirect.
26. Integrasi backend/Bob: adapter snake_case, RPC, state auth, dan penyelesaian TODO(contract)/TODO(flow).
27. ~~Integrasi modul organisasi dari frontend lain.~~ Selesai; 6 halaman di `/organisasi/*`, drawer mobile, link disesuaikan, dokumen SK jadi tautan.

## Catatan

- Tailwind sudah terpasang dan token tema tersedia. Preflight tetap nonaktif; reset dasar (box-sizing, margin heading, list, link, button, image, fieldset) ditulis eksplisit di `@layer base`.
- Seluruh styling berasal dari utility Tailwind dan base reset. File CSS legacy di `src` sudah dihapus; arsip asli tetap di `legacy-archive/`.
- Smoke test route utama dan build produksi lulus tanpa console error; detail ada di `VISUAL_CHECKS.md`.
