# Route Map

Route legacy-first; alias FRONTEND_PLAN disiapkan di `src/routes/paths.js`.

| Path | Page | Catatan |
|---|---|---|
| `/` | redirect | Mengikuti `auth/index.html` → `/login` |
| `/login` | LoginPage | |
| `/buat-akun` | RegisterPage | |
| `/verifikasi-akun` | VerifyAccountPage | |
| `/lengkapi-profil` | CompleteProfilePage | |
| `/spesialisasi` | SpecializationPage | |
| `/tag-role` | RoleTagPage | |
| `/profil-siap` | ProfileReadyPage | |
| `/buat-akun-organisasi` | RegisterOrganizationPage | Direct route; tidak ada link masuk di legacy |
| `/verifikasi-organisasi` | VerifyOrganizationPage | |
| `/lengkapi-profil-organisasi` | CompleteOrganizationProfilePage | |
| `/menunggu-verifikasi-organisasi` | AwaitingVerificationPage | |
| `/profil-organisasi-siap` | OrganizationProfileReadyPage | Direct route; tidak ada link masuk di legacy |
| `/dashboard` | DashboardPage | |
| `/kompetisi` | CompetitionsPage | |
| `/kompetisi/:id` | CompetitionDetailPage | Menggantikan `detail-kompetisi.html?id=N` |
| `/detail-kompetisi` | redirect | Query `?id=N` → `/kompetisi/N` |
| `/rekrutmen` | FindTeamPage | **Sementara** “Cari tim”; `TODO(route)` untuk konflik dengan PLAN |
| `/tim-saya` | MyTeamPage | |
| `/lamaran` | ApplicationsPage | |
| `/profil` | ProfilePage | |
| `/organisasi` | OrganizationDashboardPage | |

## Alias FRONTEND_PLAN

| Alias | Diarahkan ke |
|---|---|
| `/register` | `/buat-akun` |
| `/auth/verify` | `/verifikasi-akun` |
| `/onboarding/student` | `/lengkapi-profil` |
| `/onboarding/student/roles` | `/tag-role` |
| `/onboarding/organization` | `/lengkapi-profil-organisasi` |
| `/profile` | `/profil` |
| `/logout` | `/login` |

Route guard belum diimplementasikan; backend tetap otoritas. Placeholder guard dapat ditambahkan saat integrasi.
