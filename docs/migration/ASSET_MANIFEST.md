# Asset Manifest

## Ringkasan

- 84 file aset UI lama (SVG/PNG di `auth/assets`, `public/assets`, `auth/images`, `public/images`).
- 36 konten unik berdasarkan SHA-256.
- 35 aset lama unik disalin ke `src/assets/`; 3 placeholder baru ditambahkan untuk aset yang tidak tersedia.
- Semua file lama tetap ada di `legacy-archive/`.
- 15 gambar duplikat/tidak dirujuk tetap diarsipkan, tidak disalin ke `src/assets/`.

## Kanonik

| Konten lama | Nama kanonik baru |
|---|---|
| `avatar-abygail.png`, `v106_2501.png`, `v106_2888.png`, `v106_2931.png`, `v106_2975.png`, `v106_3019.png`, `v106_3063.png`, `v106_3107.png`, `v106_3151.png` (identik) | `src/assets/images/student-avatar.png` |
| `v106_2624.png`, `v106_2673.png`, `v106_2722.png`, `v106_2771.png`, `v106_2820.png` (identik) | `src/assets/images/competition-poster.png` |
| `v106_2519.png` | `src/assets/images/dashboard-hero.png` |
| `v123_84.png` | `src/assets/images/dashboard-collaboration.png` |
| `v106_2878.png` | `src/assets/images/dashboard-device.png` |
| `Group 7.png` | `src/assets/images/group-7.png` |
| `LOGO_SYNCHRO.png` | `src/assets/logos/LOGO_SYNCHRO.png` |
| `LOGO_SYNCHRO_ORANGE.png` | `src/assets/logos/LOGO_SYNCHRO_ORANGE.png` |
| `synchro-logo.svg` | `src/assets/logos/synchro-logo.svg` |
| `synchro-logo-white.svg` | `src/assets/logos/synchro-logo-white.svg` |
| `icon-*.svg` | `src/assets/icons/` |
| `spec-*.svg` | `src/assets/icons/specs/` |
| `bg-ellipse-login.svg`, `hackathon-nusantara.svg` | `src/assets/icons/`, `src/assets/images/` |

## Aset hilang dan penanganan

| Rujukan lama | Penanganan |
|---|---|
| `assets/logo-synchro.svg` | Diganti `LOGO_SYNCHRO_ORANGE.png` (keputusan user) |
| `assets/avatar-profile.png` | Diganti `student-avatar.png` (keputusan user) |
| `assets/icon-collapse.svg` | `src/assets/placeholders/icon-placeholder.svg` — `TODO(asset)` |
| `assets/ilustrasi-kalender-3d.png` | `image-illustration.svg` — `TODO(asset)` |
| `assets/ilustrasi-megafon-3d.png` | `image-illustration.svg` — `TODO(asset)` |
| `assets/poster-hackathon-kampus-nusantara-2027.png` | `image-poster.svg` — `TODO(asset)` |
| `assets/poster-business-case-series-2027.png` | `image-poster.svg` — `TODO(asset)` |
| `assets/poster-kompetisi-karya-tulis-ilmiah-2027.png` | `image-poster.svg` — `TODO(asset)` |

## Catatan

- `css/main.css` (211 KB, 10.458 baris) hanya disimpan di `docs/design-reference/main.css`; tidak dimuat aplikasi.
- `public/images` memiliki 27 file tetapi hanya 12 nama yang dirujuk. 15 file duplikat/tidak dirujuk tetap di `legacy-archive/`.
- Placeholder dibuat netral agar tidak ada broken image, bukan pengganti desain final.
