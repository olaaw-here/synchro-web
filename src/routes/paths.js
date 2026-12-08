// Route legacy-first. Alias FRONTEND_PLAN.md disiapkan di sini agar mudah diaktifkan
// saat integrasi backend/Bob tanpa mengubah komponen halaman.
export const paths = {
  home: '/',
  login: '/login',
  register: '/buat-akun',
  registerStudent: '/buat-akun-mahasiswa',
  verifyAccount: '/verifikasi-akun',
  completeProfile: '/lengkapi-profil',
  specialization: '/spesialisasi',
  roleTag: '/tag-role',
  profileReady: '/profil-siap',
  registerOrganization: '/buat-akun-organisasi',
  verifyOrganization: '/verifikasi-organisasi',
  completeOrganizationProfile: '/lengkapi-profil-organisasi',
  awaitingVerification: '/menunggu-verifikasi-organisasi',
  organizationProfileReady: '/profil-organisasi-siap',
  dashboard: '/dashboard',
  competitions: '/kompetisi',
  competitionDetail: '/kompetisi/:id',
  findTeam: '/rekrutmen',
  myTeam: '/tim-saya',
  applications: '/lamaran',
  profile: '/profil',
  organizationDashboard: '/organisasi',
}

export const planPaths = {
  register: '/register',
  login: '/login',
  verifyEmail: '/auth/verify',
  onboardingStudent: '/onboarding/student',
  onboardingStudentRoles: '/onboarding/student/roles',
  onboardingOrganization: '/onboarding/organization',
  dashboard: '/dashboard',
  profile: '/profile',
  competitions: '/kompetisi',
  competitionDetail: '/kompetisi/:id',
  // TODO(route): /rekrutmen di FRONTEND_PLAN adalah inbox pelamar, sedangkan UI lama
  // memakai /rekrutmen untuk "Cari tim". Konflik ini diselesaikan saat integrasi flow.
  recruitmentInbox: '/rekrutmen',
  applications: '/lamaran',
}
