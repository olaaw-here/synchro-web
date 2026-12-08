/**
 * Route paths defined in Synchro Frontend Plan (Group A through Group E).
 * Route guards are UX only; backend RLS/RPC enforces authorization at all times.
 */
export const ROUTE_PATHS = {
  // Group A — Public (Unauthenticated)
  HOME: '/',
  REGISTER: '/register',
  LOGIN: '/login',
  AUTH_VERIFY: '/auth/verify',
  AUTH_CALLBACK: '/auth/callback',
  COMPETITIONS: '/kompetisi',
  COMPETITION_DETAIL: '/kompetisi/:id',

  // Group B — Suspended-Session Notice
  ACCOUNT_STATUS: '/account-status',

  // Group C — Authenticated Onboarding
  ONBOARDING_STUDENT: '/onboarding/student',
  ONBOARDING_STUDENT_ROLES: '/onboarding/student/roles',
  ONBOARDING_ORGANIZATION: '/onboarding/organization',

  // Group D — Authenticated Core
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  ORGANIZATION_VERIFICATION: '/organisasi/verifikasi',
  COMPETITION_CREATE: '/kompetisi/buat',
  COMPETITION_MANAGE: '/kompetisi/:id/kelola',
  COMPETITION_TEAMS: '/kompetisi/:id/tim',
  TEAM_CREATE: '/tim/buat',
  TEAM_DETAIL: '/tim/:id',
  TEAM_MANAGE: '/tim/:id/kelola',
  APPLICATIONS: '/lamaran',
  RECRUITMENT_INBOX: '/rekrutmen',

  // Organization module (diintegrasikan ke namespace /organisasi agar tidak
  // bertabrakan dengan route mahasiswa).
  ORGANIZATION_DASHBOARD: '/organisasi',
  ORGANIZATION_COMPETITIONS: '/organisasi/lomba',
  ORGANIZATION_COMPETITION_CREATE: '/organisasi/lomba/buat',
  ORGANIZATION_COMPETITION_DETAIL: '/organisasi/lomba/:id',
  ORGANIZATION_PROFILE: '/organisasi/profil',
  ORGANIZATION_VERIFICATION_STATUS: '/organisasi/verifikasi',

  // Group E — Admin
  ADMIN: '/admin',
  ADMIN_VERIFICATION: '/admin/verifikasi',
  ADMIN_COMPETITIONS: '/admin/kompetisi',
  ADMIN_ACCOUNTS: '/admin/akun',
} as const;
