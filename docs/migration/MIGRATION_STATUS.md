# Migration Status

## Selesai

- `legacy-archive/` berisi 152 file lama utuh + `CHECKSUMS.sha256`.
- Project React + Vite + Tailwind dapat dijalankan (`npm run dev`) dan build (`npm run build`).
- 20 layar lama sudah dimigrasikan ke route React.
- Tailwind sudah dipakai untuk utility layout (`min-h-screen`) dan layer `legacy` sudah ditempatkan di bawah `utilities`, sehingga konversi per komponen bisa menimpa CSS lama tanpa `!important`.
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
- Tiga halaman auth sudah dikonversi ke Tailwind: `LoginPage` (termasuk ilustrasi promo dan mock card), `RegisterPage` (form, progress, oauth, legal), `VerifyAccountPage` (OTP, resend, CTA).
- Empat halaman onboarding student sudah dikonversi ke Tailwind: `CompleteProfilePage` (avatar + link CV/portofolio), `SpecializationPage` (grid 15 spesialisasi + filter ikon), `RoleTagPage` (banner + tag per spesialisasi), `ProfileReadyPage` (ringkasan profil).
- Lima halaman onboarding organization sudah dikonversi ke Tailwind: register, verifikasi OTP, lengkapi profil, menunggu verifikasi, dan profil siap. Dokumen verifikasi organisasi memakai **tautan** (`evidenceUrl`), bukan upload.
- Aturan upload: hanya poster kompetisi yang berupa upload berkas; CV, portofolio, dan dokumen lain berupa tautan.
- CSS lama terscope per layout: `.legacy-auth`, `.legacy-onboarding`, `.legacy-dashboard`.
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
23. Verifikasi breakpoint menengah 1180/1024/768/640/480.
24. Lepas CSS legacy per komponen setelah parity final.
25. Tambahkan route guard placeholder tanpa logika otorisasi.
26. Integrasi backend/Bob: adapter snake_case, RPC, state auth, dan penyelesaian TODO(contract)/TODO(flow).

## Catatan

- Tailwind sudah terpasang, token tema tersedia, Preflight belum diaktifkan agar tidak menimpa reset CSS lama.
- CSS lama masih menjadi sumber tampilan utama. Ini disengaja sampai setiap komponen diverifikasi.
- Smoke test route utama dan build produksi lulus tanpa console error; detail ada di `VISUAL_CHECKS.md`.
