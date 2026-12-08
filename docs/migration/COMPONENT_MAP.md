# Component Map

| Komponen | Dipakai di | Catatan |
|---|---|---|
| `components/ui/IconSprite` | semua halaman | 30 simbol dari sprite lama; diduplikasi jadi satu |
| `components/ui/Icon` | semua halaman | Tailwind; default 20px, ukuran/fill dapat dioverride |
| `components/onboarding/ProgressStepper` | onboarding mahasiswa + register/verify org | Tailwind; 5 bar 4px |
| `components/onboarding/OrganizationProgress` | status organisasi | Tailwind; native progress sr-only + 5 bar |
| `components/ui/Toast` + `hooks/useToast` | login, onboarding, organisasi, profil | Sudah Tailwind; dua varian visual |
| `components/ui/CountUp` + `hooks/useCountUp` | dashboard, organisasi | Tailwind `tabular-nums`; IntersectionObserver + reduced-motion |
| `components/ui/OtpInput` | verifikasi akun/organisasi | Tailwind; auto-advance, paste, backspace |
| `components/onboarding/FormField` | register, lengkapi profil | Tailwind; wrapper + label |
| `components/competition/CompetitionCard` | dashboard, kompetisi | Tailwind; varian `row`/`grid` |
| `components/team/TeamCard` | dashboard | Tailwind; state simpan |
| `components/team/RecruitmentCard` | cari tim | Tailwind; state simpan |
| `components/application/ApplicationCard` | lamaran | Tailwind; state withdraw |
| `components/team/ApplicantCard` | tim saya | Tailwind; state accept/reject |
| `components/ui/Modal` | cari tim | overlay reusable: Escape + body scroll lock |
| `components/team/ApplicationModal` | cari tim | Tailwind; modal lamaran |
| `components/team/TeamWizardModal` | cari tim | Tailwind; wizard buat tim 3 langkah |
| `components/layout/Sidebar` | dashboard, kompetisi, cari tim, tim saya, lamaran, profil, organisasi | Tailwind; varian mahasiswa/organisasi, collapse + drawer |
| `components/layout/StudentTopbar` | halaman mahasiswa | Tailwind; search + user |
| `components/layout/DashboardLayout` | semua halaman dashboard | Tailwind; shell, scrim, margin collapse, wrapper background halaman |
| `components/layout/DashboardFooter` | dashboard | Tailwind; footer lengkap |
| `components/layout/SimpleFooter` | detail kompetisi | Tailwind; varian footer sederhana |
| `components/layout/MenuButton` | dashboard/organisasi | Tailwind; membuka sidebar mobile |
| `layouts/AuthLayout` | login | wrapper `.legacy-auth` |
| `layouts/OnboardingLayout` | 18 halaman onboarding | wrapper `.legacy-onboarding` |

## Belum diekstrak menjadi komponen

- Tabel/row kompetisi organisasi masih di `OrganizationDashboardPage`.
- Modal konfirmasi hapus di organisasi masih memakai `window.confirm` seperti legacy.
- Login masih memakai markup `.field`/`.input` sendiri karena struktur visualnya berbeda dari `FormField` onboarding.
- Field organisasi (`organization-field`) masih markup khusus karena layout label di dalam field.
