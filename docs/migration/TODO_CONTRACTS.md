# TODO Contracts

Semua poin di bawah sengaja **tidak diubah** dari UI Figma lama. Backend/blueprint menjadi sumber kebenaran saat integrasi.

| Area | UI lama | Acuan dokumen | Status |
|---|---|---|---|
| Login | Field `username` | `email` kampus | `TODO(contract)` di `LoginPage` |
| Verifikasi akun | OTP 6 digit | Konfirmasi email Supabase `/auth/verify` | `TODO(contract)` |
| Login/register | Tombol Google | Tidak disebut di dokumen | Dipertahankan sebagai tampilan |
| Profil organisasi | Upload dokumen verifikasi maks. 5 MB | D37: hanya `officialLink` + `evidenceUrl` opsional; **upload berkas hanya untuk poster kompetisi, sisanya tautan** | `TODO(contract)`; UI modul sudah memakai `skUrl` + “Buka PDF” |
| Modul organisasi | Aksi “Ubah Profil”, submit lomba, ajukan verifikasi, upload poster | Belum ada endpoint/RPC | Mock/no-op; dicatat di `ORGANIZATION_MODULE_INTEGRATION.md` |
| Profil organisasi | `organization-web`, `phone`, `address` | `contactPersonName`, `contactNumber`, `affiliatedInstitution` | `TODO(contract)` |
| Lamaran | Status Menunggu/Diterima/Ditolak/Dibatalkan + “92% cocok” | `ApplicationStatus` 5 nilai; matchmaking exact Role Tag (D12) | `TODO(contract)` |
| Kartu kompetisi | `price`, `mode`, `audience`, poster, badge | Kolom `competitions` tidak memuat field itu | Mock UI dipertahankan |
| Profil mahasiswa | Email + “Ubah Email” | D36.5: tidak boleh ada UI ganti email | `TODO(contract)` |
| Spesialisasi | 15 kategori hardcoded | `domain_expertise` dari DB (D32) | Mock dipertahankan |
| Tag Role profil | Bebas diketik | Master DB, 0–5 pilihan | `TODO(contract)` |
| `/rekrutmen` | “Cari tim” | PLAN: inbox pelamar ketua | `TODO(route)` |
| Alur organisasi | `verifikasi-organisasi` langsung ke `/organisasi`; 2 halaman tanpa link masuk | Blueprint belum tersedia | `TODO(flow)` |
| Route guard | Belum ada | UX only; RLS/RPC otoritas | Placeholder `RouteGuard` ditambahkan; belum ada redirect/otorisasi |
| `rekrutmen` wizard | Mock 3 langkah | `create_team` RPC | `TODO(contract)` |

## Aturan penamaan

- Komponen/form/model: camelCase (`fullName`, `studyProgram`, `roleTags`).
- Boundary/service adapter: snake_case (`full_name`, `p_role_tag_ids`) — belum ada endpoint.
- Enum: `src/constants/enums.js`.
- Env: `src/config/env.js`, hanya `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`.
- `cvUrl`/`whatsappLink` tidak boleh masuk select umum saat integrasi; gunakan RPC khusus.
- Field turunan (`availableSlots`, `isRoleMatch`, `isEligible`, `canApply`, `isBookmarked`) belum diimplementasikan karena masih mock dan menunggu kontrak.
