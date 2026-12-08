# Synchro — Kamus Nama Field Frontend

Referensi turunan untuk perencanaan dan handoff FE. Nama camelCase di dokumen ini adalah usulan untuk kode frontend. Kolom, tipe, dan batas akses mengikuti [DATABASE.md](DATABASE.md) dan [API_CONTRACT.md](API_CONTRACT.md). Urutan issue mengikuti [ROADMAP.md](ROADMAP.md) dan [PROGRESS_TRACKER.md](PROGRESS_TRACKER.md). Kolom yang direncanakan belum tentu tersedia pada environment live.

## Cara pakai

- Di komponen, form, dan model frontend, gunakan camelCase seperti `fullName`. Di query, payload, dan argumen RPC Supabase, gunakan nama kontrak seperti `full_name` atau `p_competition_id`. Petakan di adapter per fitur, dengan daftar kolom yang diperlukan dan diizinkan.
- Nama kolom `id` tetap `id` di objek entitas. Saat menjadi argumen operasi, gunakan nama yang menjelaskan entitasnya, seperti `competitionId`, `teamId`, atau `applicationId`.
- UUID direpresentasikan sebagai string. Pertahankan nilai enum apa adanya dan bedakan `null` dari field yang tidak diminta dalam proyeksi. Kolom nullable tidak otomatis opsional di payload. Ikuti kontrak operasi untuk input yang boleh dihilangkan.
- Tabel di bawah mencakup kolom skema yang terdokumentasi. Kolom yang terlihat di inventaris tidak otomatis boleh dibaca atau ditulis. Pilih kolom eksplisit dan gunakan RLS serta RPC sesuai kontrak untuk setiap aktor.

## Nilai enum dan literal

| Tipe FE | Sumber | Nilai |
|---|---|---|
| `AccountRole` | `accounts.account_role` | `student`, `organization`, `admin` |
| `AccountStatus` | `accounts.account_status` | `active`, `suspended` |
| `StudentStatus` | `student_profiles.student_status` (D30) | `active`, `graduated` |
| `EducationLevel` | `student_profiles.education_level` (D31) | `d3`, `d4`, `s1`, `s2`, `s3` |
| `VerificationStatus` | `verification_requests.status` | `pending`, `approved`, `rejected` |
| `CompetitionStatus` | `competitions.status` | `draft`, `published`, `withdrawn` |
| `ApplicationStatus` | `applications.status` | `pending`, `accepted`, `rejected`, `withdrawn`, `cancelled` |

`requestedAccountRole` di form signup hanya menerima `student` atau `organization`. Guest adalah keadaan tanpa sesi. Ketua tim ditentukan oleh membership, melalui `isLeader`.

## Auth dan konfigurasi

| Nama frontend | Nama pada boundary | Keterangan |
|---|---|---|
| `supabaseUrl` | `VITE_SUPABASE_URL` | URL proyek Supabase |
| `supabasePublishableKey` | `VITE_SUPABASE_PUBLISHABLE_KEY` | Publishable key untuk client |
| `email` | `email` | Email kampus untuk signup dan login mahasiswa |
| `password` | `password` | Input Supabase Auth |
| `confirmPassword` | — | Validasi form saja |
| `requestedAccountRole` | `options.data.requested_account_role` | Input signup, bukan sumber role setelah provisioning |
| `universityId` | `options.data.university_id` | Picker signup mahasiswa. Server memvalidasi pilihan terhadap domain email. |
| `session` | Sesi native Supabase Auth | Gunakan tipe SDK. Akses privat mahasiswa memerlukan binding tepercaya dan konfirmasi. |

Referensi konfigurasi ada di [../.env.example](../.env.example). Profil dasar terpisah dari signup. `private.student_identity_bindings` merupakan data server, tanpa DTO frontend. Untuk routing profil, ambil profil sendiri sesuai kontrak dan gunakan hasil row atau `null`.

## Kolom database → field frontend

### `accounts`

Fondasi Auth · FE-03, FE-11, FE-12. Baca akun sendiri untuk routing dan status; akses admin mengikuti kontrak. Role dan status ditetapkan server.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `account_role` | `accountRole` | `AccountRole` | — |
| `account_status` | `accountStatus` | `AccountStatus` | — |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |
| `updated_at` | `updatedAt` | `string (timestamp)` | Dikelola server. |

### `universities`

B1 / DB-02 · FE-03, FE-04, FE-06, FE-07. Katalog baca saja untuk pilihan universitas; isi berasal dari database.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `name` | `name` | `string` | — |
| `short_name` | `shortName` | `string \| null` | — |
| `city` | `city` | `string \| null` | — |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |

### `university_email_domains`

B1 / DB-02 dan B2 / S1-BE-AUTH. Katalog validasi server. Dicatat untuk inventaris skema; FE mengirim pilihan universitas dan email, lalu server memutuskan validitas domain.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | — | `string (UUID)` | — |
| `university_id` | — | `string (UUID)` | — |
| `domain` | — | `string` | — |
| `created_at` | — | `string (timestamp)` | Dikelola server. |

### `student_profiles`

B1 / DB-01, B5 / DB-12 · FE-04, FE-10. Gunakan proyeksi eksplisit untuk profil sendiri. `universityId` berasal dari binding tepercaya dan ditampilkan read-only.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `full_name` | `fullName` | `string` | — |
| `university_id` | `universityId` | `string (UUID)` | Dari binding setelah verifikasi. Read-only pada profil. |
| `study_program` | `studyProgram` | `string` | — |
| `student_status` | `studentStatus` | `StudentStatus` | — |
| `education_level` | `educationLevel` | `EducationLevel` | — |
| `capability_description` | `capabilityDescription` | `string \| null` | — |
| `cv_url` | `cvUrl` | `string \| null` | Baca lewat `get_student_cv_url` saja. Input edit profil sendiri mengikuti kontrak. |
| `portfolio_url` | `portfolioUrl` | `string \| null` | — |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |
| `updated_at` | `updatedAt` | `string (timestamp)` | Dikelola server. |

### `organization_profiles`

B1 / DB-01 · FE-05, FE-12. Profil milik organisasi; akses admin sesuai matriks. Status verifikasi berasal dari alur pengajuan.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `name` | `name` | `string` | — |
| `organization_type` | `organizationType` | `string` | — |
| `affiliated_institution` | `affiliatedInstitution` | `string \| null` | — |
| `description` | `description` | `string` | — |
| `contact_person_name` | `contactPersonName` | `string` | — |
| `contact_number` | `contactNumber` | `string` | String agar `+` dan nol awal tetap utuh. |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |
| `updated_at` | `updatedAt` | `string (timestamp)` | Dikelola server. |

### `domain_expertise`

B0 / DB-00 · FE-04, FE-06, FE-07. Katalog baca saja, dipakai bersama untuk kelompok Role Tag dan domain kompetisi.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `name` | `name` | `string` | — |
| `slug` | `slug` | `string` | — |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |

### `role_tags`

B1 / DB-03 · FE-04, FE-08. Katalog baca saja; kelompokkan berdasarkan `domainId`. Gunakan UUID master asli.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `domain_id` | `domainId` | `string (UUID)` | — |
| `name` | `name` | `string` | — |
| `slug` | `slug` | `string` | — |
| `description` | `description` | `string \| null` | — |

### `student_role_tags`

B1 / DB-03 · FE-04, FE-08, FE-10. Mahasiswa terverifikasi membaca pilihannya sendiri; penggantian set melalui `update_student_role_tags`.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `student_id` | `studentId` | `string (UUID)` | — |
| `role_tag_id` | `roleTagId` | `string (UUID)` | — |

### `verification_requests`

B3 / DB-05 · FE-05, FE-12. Data pengajuan hanya untuk organisasi pengaju dan admin berwenang. Pengajuan ulang yang memenuhi syarat membuat baris baru.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `organization_id` | `organizationId` | `string (UUID)` | — |
| `official_link` | `officialLink` | `string` | — |
| `evidence_url` | `evidenceUrl` | `string \| null` | D37, nama usulan menunggu review teknis. Privat untuk pengaju/admin. |
| `status` | `status` | `VerificationStatus` | — |
| `rejection_reason` | `rejectionReason` | `string \| null` | — |
| `reviewed_by` | `reviewedBy` | `string (UUID) \| null` | — |
| `reviewed_at` | `reviewedAt` | `string (timestamp) \| null` | Dikelola server. |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |
| `updated_at` | `updatedAt` | `string (timestamp)` | Dikelola server. |

### `competition_domains`

B3 / DB-06 · FE-06, FE-07. Relasi M:N ke master `domain_expertise`; baca mengikuti visibilitas kompetisi.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `competition_id` | `competitionId` | `string (UUID)` | — |
| `domain_id` | `domainId` | `string (UUID)` | — |

### `competitions`

B3 / DB-07 · FE-06, FE-07, FE-11. Discovery publik memakai kompetisi `published`. Draft dan withdrawn mengikuti hak pemilik/admin.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `organization_id` | `organizationId` | `string (UUID)` | — |
| `title` | `title` | `string` | — |
| `description` | `description` | `string` | — |
| `status` | `status` | `CompetitionStatus` | — |
| `registration_start` | `registrationStart` | `string (timestamp) \| null` | — |
| `registration_end` | `registrationEnd` | `string (timestamp) \| null` | — |
| `registration_link` | `registrationLink` | `string \| null` | — |
| `matchmaking_enabled` | `matchmakingEnabled` | `boolean` | — |
| `max_team_size` | `maxTeamSize` | `number` | — |
| `min_team_size` | `minTeamSize` | `number \| null` | — |
| `eligibility_universities` | `eligibilityUniversities` | `string[] \| null` | Daftar UUID universitas. `null` mengizinkan semua universitas. |
| `eligibility_student_statuses` | `eligibilityStudentStatuses` | `StudentStatus[] \| null` | `null` mengizinkan semua status mahasiswa. |
| `eligibility_education_levels` | `eligibilityEducationLevels` | `EducationLevel[] \| null` | `null` mengizinkan semua jenjang. |
| `eligibility_description` | `eligibilityDescription` | `string \| null` | — |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |
| `updated_at` | `updatedAt` | `string (timestamp)` | Dikelola server. |

### `competition_bookmarks`

D38 · usulan P2 setelah P0 stabil, review teknis, dan approval delivery. FE-06 dan INT-03 merupakan usulan handoff. Data milik mahasiswa terverifikasi yang berwenang, termasuk lulusan yang memenuhi syarat. Detail kompetisi tunduk pada discovery. Bookmark yang kompetisinya tidak lagi terlihat tetap bisa dihapus tanpa mengungkap detail privat. Admin aplikasi tidak memiliki akses.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `student_id` | `studentId` | `string (UUID)` | — |
| `competition_id` | `competitionId` | `string (UUID)` | — |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |

### `teams`

B4 / DB-08 · FE-08, FE-09. Akses konteks tim mengikuti RLS dan D36. Deadline rekrutmen milik tim, berbeda fungsi dari akhir registrasi kompetisi.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `competition_id` | `competitionId` | `string (UUID)` | — |
| `name` | `name` | `string` | — |
| `description` | `description` | `string \| null` | — |
| `recruitment_open` | `recruitmentOpen` | `boolean` | — |
| `recruitment_deadline` | `recruitmentDeadline` | `string (timestamp) \| null` | — |
| `whatsapp_link` | `whatsappLink` | `string \| null` | Baca lewat `get_team_contact` saja, dengan akses anggota aktif. |
| `contact_person` | `contactPerson` | `string \| null` | Field P1. API contact mendokumentasikan key ini; cek scope dan respons live. |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |
| `updated_at` | `updatedAt` | `string (timestamp)` | Dikelola server. |

### `team_members`

B4 / DB-08 · FE-09, FE-10. Hanya anggota aktif. Ketua ditandai `isLeader`; `positionId` bernilai `null` untuk ketua.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `team_id` | `teamId` | `string (UUID)` | — |
| `competition_id` | `competitionId` | `string (UUID)` | Diisi server dari tim. |
| `student_id` | `studentId` | `string (UUID)` | — |
| `position_id` | `positionId` | `string (UUID) \| null` | — |
| `is_leader` | `isLeader` | `boolean` | — |
| `joined_at` | `joinedAt` | `string (timestamp)` | Dikelola server. |

### `recruitment_positions`

B4 / DB-09 · FE-08, FE-09, FE-10. Satu posisi memakai satu Role Tag. Kuota awal dialokasikan melalui `create_team`; realokasi mengikuti BL-09.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `team_id` | `teamId` | `string (UUID)` | — |
| `role_id` | `roleId` | `string (UUID)` | FK ke `role_tags.id`; bandingkan dengan `student_role_tags.role_tag_id`. |
| `quota` | `quota` | `number` | — |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |
| `updated_at` | `updatedAt` | `string (timestamp)` | Dikelola server. |

### `applications`

B4 / DB-10 · FE-10, FE-11. Riwayat milik pelamar dan inbox ketua mengikuti proyeksi berwenang masing-masing. Satu pending per mahasiswa per tim (D09).

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `student_id` | `studentId` | `string (UUID)` | — |
| `position_id` | `positionId` | `string (UUID)` | — |
| `team_id` | `teamId` | `string (UUID)` | Diisi server dari posisi. |
| `status` | `status` | `ApplicationStatus` | — |
| `eligibility_snapshot` | `eligibilitySnapshot` | `JSON` | Snapshot server. Gunakan nama nested di bagian bawah. |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |
| `updated_at` | `updatedAt` | `string (timestamp)` | Dikelola server. |

### `student_awards`

DB-04 · ditunda P1/P2. Rancangan kolom untuk referensi setelah persetujuan scope.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `student_id` | `studentId` | `string (UUID)` | — |
| `title` | `title` | `string` | — |
| `issuer` | `issuer` | `string \| null` | — |
| `issued_at` | `issuedAt` | `string (tanggal) \| null` | — |
| `description` | `description` | `string \| null` | — |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |

### `notifications`

DB-11 · ditunda P1. Bentuk `payload` dan channel menunggu kontrak fitur serta OPEN-10.

| Kolom database | Nama frontend | Tipe frontend | Catatan |
|---|---|---|---|
| `id` | `id` | `string (UUID)` | — |
| `account_id` | `accountId` | `string (UUID)` | — |
| `type` | `type` | `string` | — |
| `payload` | `payload` | `JSON` | JSON dengan bentuk yang belum ditetapkan. |
| `read_at` | `readAt` | `string (timestamp) \| null` | — |
| `created_at` | `createdAt` | `string (timestamp)` | Dikelola server. |

## Field bersarang, payload form, dan nilai turunan

| Konteks | Nama frontend | Sumber atau cara pemetaan |
|---|---|---|
| `eligibility_snapshot` | `eligibilitySnapshot.universityId` | Key JSON `university_id`, ditangkap saat submit |
| `eligibility_snapshot` | `eligibilitySnapshot.studentStatus` | Key JSON `student_status`, ditangkap saat submit |
| `eligibility_snapshot` | `eligibilitySnapshot.educationLevel` | Key JSON `education_level`, ditangkap saat submit |
| Form Role Tag mahasiswa | `roleTagIds` | Set 0–5 UUID unik; dikirim sebagai `p_role_tag_ids` |
| Kelompok domain mahasiswa | `studentDomainIds` | UUID unik dari `role_tags.domain_id` untuk Role Tag yang dipilih |
| Form/filter domain kompetisi | `domainIds` | UUID dari master; penyimpanan direncanakan lewat baris `competition_domains` |
| Alokasi posisi awal | `positions[].roleId`, `positions[].quota` | `p_positions` berisi objek dengan key `role_id` dan `quota` |
| Slot posisi | `availableSlots` | `quota` dikurangi jumlah anggota aktif pada posisi, minimum nol |
| Kecocokan posisi | `isRoleMatch` | Salah satu `roleTagIds` sama dengan `position.roleId`; status eligibility dan ketersediaan dicek terpisah |
| Syarat kompetisi | `isEligible` | Indikator UI sesuai D05/D07. AND antar atribut, OR di dalam atribut, dan filter `null` berarti semua nilai diizinkan |
| Tombol apply | `canApply` | Indikator UI sesuai aturan AUTH, ROLE-GRAD, dan APP. Backend memutuskan izin pada saat submit. |
| Kapasitas pada form Create Team | `allocatedCapacity` | 1 ketua + total kuota posisi; harus sama dengan kapasitas tetap yang berlaku |
| Bookmark kompetisi | `isBookmarked` | Status simpan berdasarkan akses owner yang terverifikasi. D38, penamaan UI usulan. |

Nilai turunan di atas adalah nama model/form atau state UI. Sumber jumlah anggota, eligibility, dan detail pelamar harus memakai proyeksi layanan yang berwenang. Untuk profil tambahan P1, skema mencatat `commitment_hours_per_week` → `commitmentHoursPerWeek`, `whatsapp_number` → `whatsappNumber`, dan `achievements` → `achievements`. Bentuk JSON dan scope akhir menunggu rencana P1.

## Parameter dan hasil RPC

Contoh cara membaca tabel. Form menyimpan `competitionId`, adapter mengirim `p_competition_id`, dan respons `team_id` dipetakan ke `teamId`. Pada RPC yang baru berupa rancangan, cocokkan argumen dan hasil dengan kontrak serta tipe hasil generate sebelum dipakai live.

| RPC Supabase | Input frontend → parameter | Hasil Supabase → frontend |
|---|---|---|
| `update_student_role_tags` | `roleTagIds` → `p_role_tag_ids` | `role_tag_ids` → `roleTagIds` |
| `get_student_cv_url` | `studentId` → `p_student_id` | Nilai scalar `string \| null` → `cvUrl` |
| `get_team_contact` | `teamId` → `p_team_id` | `whatsapp_link` → `whatsappLink`, `contact_person` → `contactPerson` sesuai scope P1 |
| `submit_verification_request` | `officialLink` → `p_official_link`, `evidenceUrl` → `p_evidence_url` (usulan D37) | `id` → `id` pengajuan |
| `review_verification_request` | `requestId` → `p_request_id`, `newStatus` → `p_new_status`, `rejectionReason` → `p_rejection_reason` | `id`, `status` pengajuan |
| `publish_competition` | `competitionId` → `p_competition_id` | `id`, `status` bernilai `published` |
| `withdraw_competition` | `competitionId` → `p_competition_id` | `id`, `status` bernilai `withdrawn` |
| `create_team` | `competitionId` → `p_competition_id`, `name` → `p_name`, `description` → `p_description`, `positions` → `p_positions` | `team_id` → `teamId`, `member_id` → `memberId` |
| `submit_application` | `positionId` → `p_position_id` | `application_id` → `applicationId` |
| `approve_application` | `applicationId` → `p_application_id` | `member_id` → `memberId` |
| `reject_application` / `withdraw_application` | `applicationId` → `p_application_id` | `application_id` → `applicationId`, `status` bernilai `rejected` atau `withdrawn` sesuai operasi |

Signatur di bawah tercantum di [DATABASE.md](DATABASE.md#functions-triggers-and-rpcs). Bentuk hasil belum dijabarkan di [API_CONTRACT.md](API_CONTRACT.md).

| RPC dalam rancangan DB | Input frontend → parameter rancangan |
|---|---|
| `withdraw_competition_admin` | `competitionId` → `p_competition_id` |
| `transfer_leadership` | `teamId` → `p_team_id`, `newLeaderStudentId` → `p_new_leader_student_id` |
| `leave_team` | `teamId` → `p_team_id` |
| `remove_member` | `memberId` → `p_member_id` |
| `toggle_recruitment` | `teamId` → `p_team_id`, `open` → `p_open` |
| `reopen_recruitment` | `teamId` → `p_team_id` |
| `suspend_account` | `accountId` → `p_account_id` |

### Bagian yang menunggu kontrak

- BL-03 dan INT-03 perlu memastikan bentuk payload penulisan kompetisi beserta relasi domain.
- BL-05 perlu menyelesaikan OPEN-REC sebelum menetapkan hasil rekomendasi kompetisi. Matchmaking posisi tetap memakai exact Role Tag match.
- BL-09 perlu menetapkan signature realokasi slot, dan spesifikasi tim perlu menetapkan proyeksi kapasitas atau jumlah anggota yang bisa dipakai oleh aktor di luar tim.
- BL-10 dan INT-07 perlu menyelaraskan endpoint admin. Dokumen database mencantumkan `withdraw_competition_admin`, sementara API intent juga mencakup admin lewat `withdraw_competition`.
- D38 masih menunggu keputusan transport, bentuk input dan hasil save/remove/list/check. Pemetaan kolom di atas sebatas rancangan persistence.
- Untuk aturan signup, apply, dan persetujuan, ikuti token dan perilaku adapter di [API_CONTRACT.md](API_CONTRACT.md#error-dan-adapter-frontend). D09 memakai cakupan tim untuk pending duplikat, sesuai constraint di DATABASE.md dan tracker.

## Kapan dipakai di roadmap

| Tahap | Penggunaan kamus |
|---|---|
| F0 · FE-01 → FE-02 | Review konvensi dan catat dalam rencana F0. Struktur adapter dapat ditetapkan saat scaffold jika termasuk scope yang disetujui. |
| F1 · FE-03–FE-06 | Terapkan pada Auth, profil, verifikasi organisasi, dan discovery sesuai kontrak/mock yang disetujui. |
| F2 · FE-07–FE-10 | Terapkan pada pengelolaan kompetisi, tim, posisi, dan lamaran sesuai handoff per fitur. |
| F3 · FE-11–FE-13 | Gunakan model yang sama untuk dashboard dan admin dengan proyeksi berdasarkan hak akses. |
| B5 · DB-15 dan integrasi INT terkait | BE menghasilkan `src/types/database.types.ts`. FE mencocokkan adapter dengan tipe hasil generate dan kontrak terbaru yang sudah digabung sebelum live. |

Rujukan tambahan untuk alur dan keamanan data adalah [BUSINESS_RULES.md](BUSINESS_RULES.md), [DESIGN.md](DESIGN.md), dan [MVP_SCOPE.md](MVP_SCOPE.md).
