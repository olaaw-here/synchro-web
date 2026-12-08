# Visual Checks

Smoke test dilakukan lewat Vite dev server.

## Hasil

| Route | Hasil |
|---|---|
| `/login` | Render, layout desktop dan mobile terbaca; tanpa console error |
| `/dashboard` | 5 kartu kompetisi, 6 kartu tim, search filter berfungsi, tanpa console error |
| `/kompetisi` | 5 kartu, tab filter dan search berfungsi |
| `/kompetisi/1` | Detail kompetisi, tombol daftar/simpan berfungsi |
| `/rekrutmen` | 6 kartu, modal lamaran dan wizard 3 langkah berfungsi |
| `/tim-saya` | Tab, terima/tolak pelamar, switch rekrutmen berfungsi |
| `/lamaran` | 4 kartu, tab status dan pencarian berfungsi |
| `/profil` | Form, upload/hapus avatar, chip role tambah/hapus |
| `/organisasi` | 3 row kompetisi, menu opsi, toast publish berfungsi |
| `/lengkapi-profil` | Layout onboarding dan background gradient tampil |
| `/spesialisasi` | 15 kartu spesialisasi tampil |
| `/tag-role` | 11 tag default (Teknologi + Desain) tampil |
| `/profil-siap` | Ringkasan profil dari context tampil |
| `/buat-akun` | Form register tampil |
| `/verifikasi-akun` | OTP 6 digit tampil |

## Batch Tailwind pilot

| Komponen | Hasil |
|---|---|
| `Toast` varian `toast` | Posisi fixed bottom center, background `#231e1b`, radius 12px, padding 12/20, font 14px |
| `Toast` varian `status` | Posisi fixed bottom center, background `#141413`, radius pill, padding 10/18, font 13px/500, max-width 768px pada viewport 800 |
| `CountUp` | `font-variant-numeric: tabular-nums`, nilai `14+`, `38+`, `120+`, `24` tampil |

## Batch stepper + FormField

| Route | Hasil |
|---|---|
| `/buat-akun` | 5 step, 1 aktif, 4 `field-group`, 4 label |
| `/verifikasi-akun` | 5 step, 2 aktif |
| `/lengkapi-profil` | 5 step, 3 aktif, 4 `field-group`, 4 label |
| `/spesialisasi` | 5 step, 4 aktif |
| `/tag-role` | 5 step, 5 aktif |
| `/buat-akun-organisasi` | 5 step, 1 aktif, 4 `field-group`, 4 label |
| `/verifikasi-organisasi` | 5 step, 2 aktif |
| `/lengkapi-profil-organisasi` | native progress value 3, 5 span, 3 aktif |
| `/menunggu-verifikasi-organisasi` | native progress value 4, 5 span, 4 aktif |
| `/profil-organisasi-siap` | native progress value 5, 5 span, 5 aktif |

Semua route di atas tidak menghasilkan console error.

## Batch visual parity penuh

- 20 route × 2 viewport: 1440×900 dan 390×844.
- Hasil: **0 horizontal overflow, 0 broken image, 0 console error, 0 page error**.
- Screenshot desktop disimpan di `%TEMP%\opencode\synchro-visual\` selama sesi verifikasi.
- Perbaikan yang ditemukan saat parity:
  - native `progress` di profil organisasi disembunyikan secara visual (tetap ada untuk a11y);
  - spasi teks legal di halaman register diperbaiki;
  - gambar preview avatar kosong tidak dirender sebelum ada file;
  - spasi di sekitar `<br />` pada verifikasi dan profil diperbaiki untuk layar kecil.

## Batch Tailwind `FormField` + `OtpInput`

| Komponen | Hasil |
|---|---|
| `FormField` | Tailwind; label 13px/18.85px, gap 6px, `field-col` menjadi `flex-1 basis-0 min-w-0` |
| `OtpInput` | Tailwind; 6 input, tinggi 58px (50px ≤480px), font Space Grotesk 22px/20px, gap 10px/8px |
| `/verifikasi-akun` mobile | 6 kotak OTP muat dalam 390px, teks email + instruksi tidak menempel |

## Batch Tailwind kartu

| Halaman | Viewport | Hasil |
|---|---|---|
| `/dashboard` | 1440×900 | Kartu kompetisi dan tim tampil, search tetap berfungsi, tidak ada overflow |
| `/dashboard` | 390×844 | Kartu tim satu kolom, tidak ada overflow |
| `/kompetisi` | 1440×900 | Grid 3 kartu, poster dan meta tampil |
| `/kompetisi` | 390×844 | Kartu full-width, gambar mengikuti lebar |
| `/rekrutmen` | 1440×900 | Grid 3 kartu, filter dan tombol tampil |
| `/rekrutmen` | 390×844 | Kartu full-width, tidak ada overflow |
| Simpan tim | desktop | Tombol berubah oranye, ikon bookmark terisi putih |
| Simpan rekrutmen | desktop | Tombol berubah oranye, ikon bookmark terisi putih |

Catatan: gambar poster memakai `loading="lazy"`, jadi screenshot di viewport atas bisa menunjukkan poster belum termuat sampai section di-scroll. Setelah section terlihat, gambar tampil normal.

## Batch Tailwind `ApplicationCard` + `ApplicantCard`

| Halaman | Viewport | Hasil |
|---|---|---|
| `/lamaran` | 1440×900 | 4 kartu lamaran, status dan tombol tampil |
| `/lamaran` | 390×844 | Kartu menjadi 2 kolom internal, side baris penuh, tanpa overflow |
| `/tim-saya` | 1440×900 | Kartu pelamar tampil dengan status, chip, dan aksi |
| `/tim-saya` | 390×844 | Kartu mengikuti grid responsif, tanpa overflow |

Interaksi:

- Batalkan lamaran: teks status menjadi `Dibatalkan`, tombol berubah `Lamaran dibatalkan` dan disabled.
- Terima pelamar: status menjadi `Diterima` dengan background hijau.
- Tolak pelamar: status menjadi `Ditolak` dengan background merah muda.
- Tidak ada console error pada kedua halaman.

## Batch Tailwind modal

| Komponen | Viewport | Hasil |
|---|---|---|
| Wizard step 1 | 1440×900 | Panel 520px, pilihan lomba, search, dan filter tampil |
| Wizard step 2 | 1440×900 | Form detail tim, select, checkbox role tampil |
| Wizard step 3 | 1440×900 | Success state dan ringkasan tampil |
| Modal lamaran | 1440×900 | Card 560px, detail tim, role, catatan, dan tombol tampil |
| Wizard step 1 | 390×844 | Panel muat, tidak ada horizontal overflow |
| Wizard step 2 | 390×844 | Form satu kolom, tombol footer tampil |
| Modal lamaran | 390×844 | Card 366px, konten muat, tanpa overflow |

Catatan: simbol non-ASCII pada dua modal sempat rusak karena encoding saat edit; sudah ditulis ulang sebagai UTF-8 dan diverifikasi visual. Tidak ada console/page error pada seluruh langkah wizard maupun modal lamaran.

## Batch Tailwind shell

| Skenario | Viewport | Hasil |
|---|---|---|
| Sidebar terbuka | 1440×900 | Lebar 240px, nav dan logo tampil |
| Sidebar collapsed | 1440×900 | Lebar 76px, logo tersembunyi, label nav tersembunyi, content margin 76px |
| Sidebar expand kembali | 1440×900 | Logo dan label kembali tampil |
| Drawer tertutup | 390×844 | Sidebar di `translateX(-100%)`, tanpa overflow |
| Drawer terbuka | 390×844 | Sidebar `translateX(0)`, lebar 240px, scrim tampil |
| Scrim diklik | 390×844 | Sidebar kembali tertutup |
| `/organisasi` | 1440×900 | Sidebar varian organisasi, nav soft/current tampil |
| `/organisasi` | 390×844 | Menu button, page header, dan drawer tampil |

Tidak ada console/page error pada seluruh skenario.

## Batch Tailwind layout + footer

| Skenario | Viewport | Hasil |
|---|---|---|
| Content default | 1440×900 | Margin 240px, gradient dasar tampil |
| Content collapsed | 1440×900 | Margin 76px mengikuti sidebar |
| Dashboard | 1440×900 | Background `dashboard-page` tampil, bukan menimpa gradient dasar |
| Applications | 1440×900 | Background `applications-page` tetap tampil |
| Recruitment | 1440×900 | Background `recruitment-page` tetap tampil |
| Footer lengkap | 1440×900 | Grid 12 kolom, blob, sosial, kontak, copyright tampil |
| Footer lengkap | 390×844 | Kolom menumpuk full width, tanpa overflow |
| Footer sederhana | 1440×900 | Tanpa blob/sosial/ikon kontak, grid tetap rapi |
| Drawer mobile | 800px | Scrim opacity 1 saat buka, kembali 0 saat diklik |

Tidak ada console/page error pada seluruh pengecekan layout dan footer.

## Batch Tailwind Icon + progress

| Konteks | Ukuran/verifikasi |
|---|---|
| Dashboard stat icon | 34×34 |
| Dashboard checklist icon | 16×16 |
| Dashboard hero arrow | 16×16 |
| Organisasi metric icon | 28×28 di viewport 800 (39×39 di desktop) |
| Organisasi verify icon | 20×20 |
| Organisasi row date / menu icon | 16×16 |
| Lamaran stat icon | 16×16 |
| Detail share/save/team/date icon | 13–14px sesuai konteks |
| Rekrutmen filter icon | 14×14 |
| Rekrutmen filter action icon | 12×12 |
| Tim saya clock/head/search/filter | 13/13/12/12 |
| Profil upload icon | 11×11 |
| Progress onboarding | 5 bar, tinggi 4px, aktif `#FF5B0A`, track `#E5E2DA` |
| Progress organisasi | 5 kolom, tinggi 4px, aktif `#FF5B0A`, native progress `sr-only` |

Tidak ada console error pada seluruh pengecekan ikon dan progress.

## Batch Tailwind DashboardPage

| Bagian | Viewport | Hasil |
|---|---|---|
| Hero + CTA | 1440×900 | Tinggi, padding, tipografi, tombol, dan media sesuai |
| Hero + CTA | 390×844 | Stack vertikal, tombol wrap, media mengikuti lebar |
| Features | 1440 / 390 | 3 kolom desktop, 1 kolom mobile |
| About | 1440 / 390 | Grid 6fr/5fr desktop, satu kolom mobile |
| Stats | 1440 / 390 | 4 kolom desktop, 2 kolom mobile |
| Section head | 1440 / 390 | Judul dan link tetap sejajar/wrap |
| Comp row | 1440 / 390 | 5 kartu, horizontal scroll desktop/mobile |
| Team grid | 1440 / 390 | 3 kolom desktop, 2 kolom tablet, 1 kolom mobile |
| Footer | 1440 / 390 | Tetap tampil dan tidak overflow |

Computed check: 5 kartu kompetisi, 6 kartu tim, 4 stat, 3 feature, tanpa horizontal overflow, tanpa console error.

## Batch Tailwind CompetitionsPage

| Viewport | Hasil |
|---|---|
| 1440×900 | Grid 3 kolom 303px, 5 kartu tampil, heading/toolbar tetap hidden |
| 390×844 | Grid 1 kolom, kartu full-width, tanpa overflow |

Computed check: 5 kartu, grid `303px 303px` pada viewport in-app, empty state hidden, tidak ada console error.

## Batch Tailwind FindTeamPage

| Viewport | Hasil |
|---|---|
| 1440×900 | Heading, create-team button, filter 4 kolom, 6 kartu 3 kolom |
| 390×844 | Filter 1 kolom, summary vertikal, kartu 1 kolom, tanpa overflow |

Computed check: 6 kartu rekrutmen, empty state hidden, tanpa console error.

## Batch Tailwind MyTeamPage

| Viewport | Hasil |
|---|---|
| 1440×900 | Tabs kanan, overview 62/1fr/150, member 3 kolom, slot 2 kolom, applicant toolbar |
| 390×844 | Tabs kiri, overview stack, member 1 kolom, slot 1 kolom, toolbar wrap |

Computed check: 7 article di halaman (3 member, 2 slot, 1 applicant, 1 overview), tanpa overflow, tanpa console error.

## Batch Tailwind ApplicationsPage

| Viewport | Hasil |
|---|---|
| 1440×900 | 3 stat card sejajar, tabs, 4 kartu lamaran |
| 390×844 | Stat card 1 kolom, tabs scroll horizontal, kartu full-width |

Computed check: 4 kartu, 3 stat card, empty state hidden, tanpa overflow, tanpa console error.

## Batch Tailwind ProfilePage

| Viewport | Hasil |
|---|---|
| 1440×900 | Card 376px, field 2 kolom, chips, actions kanan |
| 390×844 | Card full-width, field 1 kolom, actions full-width |

Computed check: 8 input, 6 chip role, tanpa overflow, tanpa console error.

## Batch Tailwind OrganizationDashboardPage

| Viewport | Hasil |
|---|---|
| 1440×900 | Header, hero, 2 metric, banner verifikasi, 3 row kompetisi, CTA |
| 390×844 | Header stack, hero stack, metric 1 kolom, row wrap, CTA stack |

Interaksi:

- Menu opsi baris terbuka.
- Klik di luar baris menutup menu.
- 3 row kompetisi tampil.
- Tidak ada overflow.
- Tidak ada console error.

## Batch Tailwind CompetitionDetailPage

| Viewport | Hasil |
|---|---|
| 1440×900 | Back link, detail card 303px + info, meta 4 kolom, tim 3 kolom, footer full-width |
| 390×844 | Poster full-width, info stack, meta 2 kolom, tim 1 kolom, footer full-width |

Interaksi:

- Klik daftar mengubah tombol menjadi `Pendaftaran tercatat ✓` dengan latar abu.
- Tombol simpan kompetisi berubah menjadi orange.
- Tombol simpan tim berubah menjadi orange.
- Tombol lamaran tim menampilkan `Lamaran terkirim`.
- Tidak ada overflow.
- Tidak ada console error (key warning pada kartu tim diperbaiki).

## Batch Tailwind Auth

| Halaman | 1440×900 | 390×844 |
|---|---|---|
| `/login` | Kartu 1194×658, promo terisi ilustrasi, form kanan | Promo 120px, card stack, form full-width |
| `/buat-akun` | Card 720px, 4 field, actions 2 kolom | Card full-width, actions stack |
| `/verifikasi-akun` | Card 720px, OTP 6 kotak, resend, CTA 280px | Card full-width, OTP mengecil 50px, CTA full-width |

Interaksi & computed check:

- Login submit kosong menampilkan dua error validasi.
- Register submit kosong menandai 3 field invalid dan menampilkan toast.
- Resend OTP memulai cooldown `Kirim ulang (30s)` dan menonaktifkan tombol.
- Tidak ada overflow horizontal di ketiga halaman.
- Tidak ada console error.

## Batch Tailwind Onboarding Student

| Halaman | 1440×900 | 390×844 |
|---|---|---|
| `/lengkapi-profil` | Card 720px, avatar 78px, field 2 kolom, link CV/portofolio | Avatar center, field stack, footer stack |
| `/spesialisasi` | Grid 4 kolom, 15 item, footer 2 tombol | Grid 2 kolom, item tinggi konsisten |
| `/tag-role` | Banner spesialisasi, 2 grup tag, footer 2 tombol | Banner wrap, tag wrap, footer stack |
| `/profil-siap` | Card 600px, ringkasan + CTA | Ringkasan stack, CTA center |

Computed check:

- `CompleteProfilePage`: hanya 1 input `file` (foto profil); CV dan portofolio bertipe `url`.
- `SpecializationPage`: 15 tombol, filter ikon berubah saat pilihan berubah.
- `RoleTagPage`: 11 tag tampil, `aria-pressed` berubah saat diklik.
- `ProfileReadyPage`: 2 spesialisasi dan 2 role pill tampil.
- Tidak ada overflow horizontal.
- Tidak ada console error.

## Batch Tailwind Onboarding Organization

| Halaman | 1440×900 | 390×844 |
|---|---|---|
| `/buat-akun-organisasi` | Card 720px, oauth kiri + Daftar kanan | OAuth & Daftar stack |
| `/verifikasi-organisasi` | OTP 6 kotak + resend + CTA | OTP mengecil, CTA full-width |
| `/lengkapi-profil-organisasi` | Logo + field 2 kolom + tautan dokumen | Semua stack, actions full-width |
| `/menunggu-verifikasi-organisasi` | Card 600px, timeline 3 langkah | Card full-width, timeline ringkas |
| `/profil-organisasi-siap` | Card 720px, status hijau, CTA 220px | Summary 1 kolom, CTA full-width |

Computed check:

- Register organisasi: submit kosong menandai 3 field invalid.
- OTP organisasi: resend memulai cooldown `Kirim ulang (30s)`.
- Profil organisasi: hanya 1 `input[type=file]` (logo); website dan dokumen verifikasi bertipe `url`.
- Timeline menunggu: 3 langkah tampil; teks “penyelenggara. Proses” tidak lagi menempel di mobile.
- Tidak ada overflow horizontal.
- Tidak ada console error.

## Sweep Breakpoint Menengah

Semua 20 halaman diuji pada 1180, 1024, 768, 640, dan 480 px memakai iframe selebar viewport untuk memicu media query, lalu dicek `scrollWidth`, elemen yang melewati tepi kanan, dan gambar rusak.

| Width | Hasil |
|---|---|
| 1180 | Tidak ada overflow dokumen. Carousel kompetisi & ilustrasi dekoratif tetap terpotong sesuai desain. |
| 1024 | `MyTeamPage` dan `OrganizationDashboardPage` diperbaiki. |
| 768 | Tidak ada overflow. Dashboard memakai drawer, carousel menggeser horizontal. |
| 640 | Tidak ada overflow. |
| 480 | Tidak ada overflow. |

Perbaikan breakpoint:

- `MyTeamPage`: tab/overview/member grid beralih pada **≤1024px** (sebelumnya tab menimpa deskripsi di 1024).
- `OrganizationDashboardPage`: header, hero, metrics, banner, dan CTA beralih pada **≤1024px**; hero shrink pada **≤1180px**.
- Catatan Tailwind v4: `max-[Npx]` berarti `< Npx`, jadi ambang 1024 memakai `max-[1025px]` dan ambang 1180 memakai `max-[1181px]`.

Gambar: tidak ada gambar rusak. Gambar `loading="lazy"` di bawah fold tidak dihitung sebagai rusak setelah menunggu load.

## Pelepasan CSS Legacy

Audit selector menunjukkan hanya wrapper, background halaman, dan `is-active` di blok tersembunyi yang masih tersentuh.

Yang dipindah:

- Base reset baru di `@layer base`: box-sizing, margin heading, list, link, button, input/select/textarea, image, fieldset.
- Background auth/onboarding/dashboard dipindah ke `AuthLayout`, `OnboardingLayout`, dan root `DashboardLayout`.
- Background halaman: `#fff8f5` (kompetisi, cari tim, tim saya, detail), `#fff9f5` (profil), gradient (lamaran/organisasi), dan `dashboard-page` (gradient + `group-7.png`) dipindah ke `contentClassName`/`contentStyle`.
- Konten dashboard diberi `min-h-screen` agar background halaman solid tetap menutup viewport.
- Kelas `is-active` pada blok tersembunyi dihapus.

Hasil:

- 11 file CSS legacy dihapus dari `src/styles/legacy/`.
- CSS produksi turun dari ±198 KB menjadi ±74 KB (gzip ±33 KB → ±14 KB).
- 20 route diperiksa pada 1440×900 dan 390×844: tanpa overflow, tanpa gambar rusak, tanpa console error.
- `npm run build` berhasil.

## Route Guard Placeholder

- `src/routes/RouteGuard.jsx` mengembalikan `children` tanpa cek sesi/role.
- Dipakai pada `/dashboard`, `/kompetisi`, `/kompetisi/:id`, `/rekrutmen`, `/tim-saya`, `/lamaran`, `/profil`, `/organisasi`.
- Route login/onboarding dan alias tidak dibungkus.
- Dicek: 4 route guard utama tetap merender halaman, tanpa overflow, tanpa console error.
- `TODO(flow)` menjadi titik integrasi pemeriksaan sesi/role di masa depan.

## Integrasi Modul Organisasi

Entry yang sempat tertimpa sudah dipulihkan:

- `index.html` kembali ke `/src/main.jsx`.
- `src/App.tsx` dan `src/main.tsx` modul dipindah ke `legacy-archive/friend-organization-app/`.
- `src/index.css` hanya mengimpor `src/styles/index.css` agar tidak ada dua konfigurasi Tailwind.

Route baru:

| Route | Halaman |
|---|---|
| `/organisasi` | Dasbor Organisasi |
| `/organisasi/lomba` | Lomba Saya |
| `/organisasi/lomba/buat` | Publikasi Lomba |
| `/organisasi/lomba/:id` | Detail Lomba Organisasi |
| `/organisasi/profil` | Profil Organisasi |
| `/organisasi/verifikasi` | Status Verifikasi |
| `/organisasi/klasik` | Dasbor organisasi lama (sementara) |

Perbaikan saat integrasi:

- Link sidebar, kartu lomba, banner, CTA, dan back-link diarahkan ke namespace `/organisasi/*`.
- `NavLink` Dasbor memakai `end` agar tidak ikut aktif di halaman lain.
- Input/select/textarea mendapat reset `border: 0; background: transparent`; border native hitam hilang.
- Sidebar organisasi menjadi drawer di mobile + scrim + tombol ☰; desktop tetap sticky.
- Dokumen SK organisasi memakai `skUrl` + tombol “Buka PDF”, bukan upload.
- Metric card dan hero responsif pada 1024/390.

Hasil uji:

- 6 halaman organisasi pada 1440×900, 1024×900, 768×900, 640×900, 480×844: tanpa overflow.
- Mobile drawer: tertutup default, terbuka via ☰, menutup saat menu diklik.
- Tidak ada gambar rusak dan tidak ada console error.
- 20 halaman lama tetap tampil setelah entry dipulihkan.
- `npm run typecheck` dan `npm run build` lulus.

## Catatan

- Viewport in-app browser saat pengecekan: 800×610 (mobile/tablet).
- Layout desktop login diverifikasi melalui iframe 1440 px; layout dua kolom tampil.
- `npm run build` berhasil tanpa error.
- Tidak ada console error pada route yang diuji.
- Placeholder aset hilang tampil sebagai gambar netral, bukan broken image.
- Beberapa tautan masih memakai `<a href>` penuh reload; React Router dipakai untuk navigasi sidebar dan layout.
