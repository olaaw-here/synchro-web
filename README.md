# Synchro Web — Migration Notes

Project React + Vite + Tailwind hasil migrasi dari export Figma lama.

## Menjalankan

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Prinsip migrasi

- Seluruh file lama disimpan utuh di `legacy-archive/`.
- Sumber kanonik: `auth/` untuk halaman autentikasi, `src/pages/` untuk dashboard.
- CSS lama sudah dilepas dari `src`. Seluruh tampilan sekarang memakai Tailwind utility + base reset di `src/styles/index.css`; arsip asli tetap utuh di `legacy-archive/`.
- Tidak ada endpoint API atau business logic baru. Semua data masih mock di `src/services/mocks/`.
- Penamaan field mengikuti `docs/FRONTEND_VARIABLES.md`: camelCase di komponen/model, snake_case hanya di adapter.
- Perbedaan UI lama vs dokumen dicatat sebagai `TODO(contract)` dan tidak diubah.

## Struktur

```text
src/
├─ assets/          ikon, logo, gambar, placeholder
├─ components/      UI reusable, layout, competition, team
├─ config/          env
├─ constants/       enum FRONTEND_VARIABLES
├─ context/         state onboarding
├─ hooks/           useToast
├─ layouts/         AuthLayout, OnboardingLayout
├─ pages/           auth, onboarding, student, organization (modul TS organisasi)
├─ routes/          paths + alias FRONTEND_PLAN + RouteGuard placeholder
├─ services/mocks/  data mock dari JS lama + service mock modul organisasi
├─ styles/          index.css (token, base reset, utilities)
└─ utils/           asset map
```

Dokumentasi migrasi ada di `docs/migration/`.

- Checklist integrasi modul organisasi: `docs/migration/ORGANIZATION_MODULE_INTEGRATION.md`
- Status migrasi: `docs/migration/MIGRATION_STATUS.md`
- Log verifikasi visual: `docs/migration/VISUAL_CHECKS.md`
