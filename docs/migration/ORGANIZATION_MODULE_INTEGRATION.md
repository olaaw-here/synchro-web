# Organization Module Integration

Modul organisasi dari teman frontend sudah diintegrasikan ke project utama tanpa mengganti 20 halaman yang sudah dimigrasikan.

## Yang masuk

| Halaman | Route baru | File |
|---|---|---|
| Dasbor Organisasi | `/organisasi` | `src/pages/organization/OrganizationDashboardPage.tsx` |
| Lomba Saya | `/organisasi/lomba` | `src/pages/organization/MyCompetitionsPage.tsx` |
| Publikasi Lomba | `/organisasi/lomba/buat` | `src/pages/organization/CreateCompetitionPage.tsx` |
| Detail Lomba Organisasi | `/organisasi/lomba/:id` | `src/pages/organization/CompetitionDetailPage.tsx` |
| Profil Organisasi | `/organisasi/profil` | `src/pages/organization/OrganizationProfilePage.tsx` |
| Status Verifikasi | `/organisasi/verifikasi` | `src/pages/organization/OrganizationVerificationPage.tsx` |

Komponen pendukung: `src/components/{layout,dashboard,competitions,profile,verification}`, hooks `useOrganization*`, services `organization*Service.ts`, types, dan aset baru.

## Keputusan integrasi

- Entry project tetap `src/main.jsx` → `src/App.jsx`.
- `App.tsx` dan `main.tsx` milik modul dipindah ke `legacy-archive/friend-organization-app/` agar tidak menimpa entry.
- Modul organisasi memakai namespace `/organisasi/*` supaya tidak bentrok dengan route mahasiswa (`/dashboard`, `/kompetisi`, `/kompetisi/:id`, `/profil`).
- Layout dan sidebar modul organisasi dipakai khusus halaman organisasi; layout mahasiswa tetap.
- `routePaths.ts` mendapat konstanta `ORGANIZATION_*`; link di sidebar, dashboard, kartu lomba, dan back-link diarahkan ke namespace organisasi.
- CSS modul disatukan ke `src/styles/index.css`; `src/index.css` hanya re-export file tersebut.
- Reset form global ditambah `border: 0; background: transparent` agar input modul tidak menampilkan border native.
- Sidebar organisasi mendapat drawer mobile + scrim; tombol menu tampil di bawah breakpoint `lg`.
- Dokumen SK organisasi memakai **tautan** (`skUrl`, tombol “Buka PDF”), bukan upload. Upload berkas hanya untuk poster lomba.
- `/kompetisi/buat` (PLAN) dialihkan ke `/organisasi/lomba/buat`.
- `/organisasi/klasik` disediakan sementara untuk membandingkan implementasi dasbor organisasi lama.

## Batasan yang masih ada

- Semua data modul memakai mock service dengan delay; belum ada endpoint backend.
- Aksi berikut belum terhubung: “Ubah Profil”, submit “Publikasikan Lomba”, “Ajukan Verifikasi”, preview/upload poster, tombol opsi lomba.
- Halaman admin dan sebagian halaman PLAN lain masih placeholder di `AppRoutes.tsx` (tidak dipakai entry utama).
- `AppRoutes.tsx` dan `BlueprintRoutePlaceholder.tsx` disimpan sebagai referensi rencana route, bukan routing aktif.

## Checklist validasi manual

### A. Entry & halaman lama
1. `npm run dev`, buka `/login`.
2. Pastikan 20 halaman lama masih tampil: dashboard, kompetisi, detail, cari tim, tim saya, lamaran, profil, auth, onboarding student, onboarding organization.
3. Pastikan input form lama tidak kehilangan border yang memang didesain.

### B. Halaman organisasi desktop (1440×900)
4. `/organisasi`: hero, 2 metric, banner verifikasi, 3 kompetisi terbaru, CTA.
5. `/organisasi/lomba`: 4 kartu lomba, tab filter, tombol Publikasikan Lomba.
6. `/organisasi/lomba/buat`: form 3 bagian, input tanggal/waktu, chip role, upload poster, tombol Batal/Publikasikan.
7. Klik “Lihat Detail” dari Lomba Saya → `/organisasi/lomba/:id`.
8. `/organisasi/profil`: profil, bidang, tautan resmi, tautan SK (bukan upload).
9. `/organisasi/verifikasi`: status, dokumen, tombol Ajukan Verifikasi.

### C. Navigasi
10. Sidebar: Dasbor → `/organisasi`, Lomba saya → `/organisasi/lomba`, Status verifikasi → `/organisasi/verifikasi`, Profil → `/organisasi/profil`.
11. Di `/organisasi/lomba`, hanya “Lomba saya” yang aktif (bukan Dasbor).
12. Back-link detail/create kembali ke `/organisasi/lomba`.
13. Buka `/kompetisi/buat` → redirect ke `/organisasi/lomba/buat`.

### D. Mobile (390×844)
14. Sidebar tersembunyi; tombol ☰ membuka drawer.
15. Klik menu menutup drawer dan pindah halaman.
16. Metric card tidak terpotong; kartu lomba 1 kolom; form 1 kolom.
17. Tidak ada horizontal scroll.

### E. Aturan upload
18. Hanya poster lomba dan logo/foto yang berupa upload gambar.
19. CV, portofolio, guidebook, pendaftaran, SK organisasi berupa tautan.

### F. Build
20. `npm run typecheck` lulus.
21. `npm run build` lulus.
