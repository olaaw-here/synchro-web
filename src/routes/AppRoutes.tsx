import { Navigate, Route, Routes } from 'react-router-dom';
import {
  BlueprintRoutePlaceholder,
  CompetitionDetailPage,
  CreateCompetitionPage,
  MyCompetitionsPage,
  OrganizationDashboardPage,
  OrganizationProfilePage,
  OrganizationVerificationPage,
} from '@/pages';
import { ROUTE_PATHS } from './routePaths';

/**
 * Application routes mapped directly to Synchro Frontend Plan (Group A–E).
 * Note: Route guards are UX only; backend RLS/RPC enforces authorization at all times.
 */
export function AppRoutes() {
  return (
    <Routes>
      {/* Default entry previews the implemented Organization Dashboard screen */}
      <Route path={ROUTE_PATHS.HOME} element={<OrganizationDashboardPage />} />
      <Route path={ROUTE_PATHS.DASHBOARD} element={<OrganizationDashboardPage />} />

      {/* Group A — Public (Unauthenticated) */}
      <Route
        path={ROUTE_PATHS.REGISTER}
        element={
          <BlueprintRoutePlaceholder
            title="Daftar"
            routePath={ROUTE_PATHS.REGISTER}
            feIssue="FE-03"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.LOGIN}
        element={
          <BlueprintRoutePlaceholder
            title="Masuk"
            routePath={ROUTE_PATHS.LOGIN}
            feIssue="FE-03"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.AUTH_VERIFY}
        element={
          <BlueprintRoutePlaceholder
            title="Verifikasi Email"
            routePath={ROUTE_PATHS.AUTH_VERIFY}
            feIssue="FE-03"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.AUTH_CALLBACK}
        element={
          <BlueprintRoutePlaceholder
            title="Auth Callback"
            routePath={ROUTE_PATHS.AUTH_CALLBACK}
            feIssue="FE-03"
          />
        }
      />
      <Route path={ROUTE_PATHS.COMPETITIONS} element={<MyCompetitionsPage />} />
      <Route path={ROUTE_PATHS.COMPETITION_DETAIL} element={<CompetitionDetailPage />} />

      {/* Group B — Suspended-Session Notice */}
      <Route
        path={ROUTE_PATHS.ACCOUNT_STATUS}
        element={
          <BlueprintRoutePlaceholder
            title="Status Akun"
            routePath={ROUTE_PATHS.ACCOUNT_STATUS}
            feIssue="FE-03"
          />
        }
      />

      {/* Group C — Authenticated Onboarding */}
      <Route
        path={ROUTE_PATHS.ONBOARDING_STUDENT}
        element={
          <BlueprintRoutePlaceholder
            title="Profil Dasar Mahasiswa"
            routePath={ROUTE_PATHS.ONBOARDING_STUDENT}
            feIssue="FE-04"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.ONBOARDING_STUDENT_ROLES}
        element={
          <BlueprintRoutePlaceholder
            title="Pilih Role"
            routePath={ROUTE_PATHS.ONBOARDING_STUDENT_ROLES}
            feIssue="FE-04"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.ONBOARDING_ORGANIZATION}
        element={
          <BlueprintRoutePlaceholder
            title="Profil Organisasi"
            routePath={ROUTE_PATHS.ONBOARDING_ORGANIZATION}
            feIssue="FE-05"
          />
        }
      />

      {/* Group D — Authenticated Core */}
      <Route path={ROUTE_PATHS.PROFILE} element={<OrganizationProfilePage />} />
      <Route
        path={ROUTE_PATHS.ORGANIZATION_VERIFICATION}
        element={<OrganizationVerificationPage />}
      />
      <Route path={ROUTE_PATHS.COMPETITION_CREATE} element={<CreateCompetitionPage />} />
      <Route
        path={ROUTE_PATHS.COMPETITION_MANAGE}
        element={
          <BlueprintRoutePlaceholder
            title="Kelola Kompetisi"
            routePath={ROUTE_PATHS.COMPETITION_MANAGE}
            feIssue="FE-07"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.COMPETITION_TEAMS}
        element={
          <BlueprintRoutePlaceholder
            title="Tim di Kompetisi"
            routePath={ROUTE_PATHS.COMPETITION_TEAMS}
            feIssue="FE-08"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.TEAM_CREATE}
        element={
          <BlueprintRoutePlaceholder
            title="Buat Tim"
            routePath={ROUTE_PATHS.TEAM_CREATE}
            feIssue="FE-08"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.TEAM_DETAIL}
        element={
          <BlueprintRoutePlaceholder
            title="Detail Tim"
            routePath={ROUTE_PATHS.TEAM_DETAIL}
            feIssue="FE-09"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.TEAM_MANAGE}
        element={
          <BlueprintRoutePlaceholder
            title="Kelola Tim"
            routePath={ROUTE_PATHS.TEAM_MANAGE}
            feIssue="FE-09"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.APPLICATIONS}
        element={
          <BlueprintRoutePlaceholder
            title="Lamaran Saya"
            routePath={ROUTE_PATHS.APPLICATIONS}
            feIssue="FE-10"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.RECRUITMENT_INBOX}
        element={
          <BlueprintRoutePlaceholder
            title="Inbox Rekrutmen"
            routePath={ROUTE_PATHS.RECRUITMENT_INBOX}
            feIssue="FE-10"
          />
        }
      />

      {/* Group E — Admin */}
      <Route
        path={ROUTE_PATHS.ADMIN}
        element={
          <BlueprintRoutePlaceholder
            title="Admin Dashboard"
            routePath={ROUTE_PATHS.ADMIN}
            feIssue="FE-12"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.ADMIN_VERIFICATION}
        element={
          <BlueprintRoutePlaceholder
            title="Review Verifikasi"
            routePath={ROUTE_PATHS.ADMIN_VERIFICATION}
            feIssue="FE-12"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.ADMIN_COMPETITIONS}
        element={
          <BlueprintRoutePlaceholder
            title="Kompetisi Platform"
            routePath={ROUTE_PATHS.ADMIN_COMPETITIONS}
            feIssue="FE-12"
          />
        }
      />
      <Route
        path={ROUTE_PATHS.ADMIN_ACCOUNTS}
        element={
          <BlueprintRoutePlaceholder
            title="Kelola Akun"
            routePath={ROUTE_PATHS.ADMIN_ACCOUNTS}
            feIssue="FE-12"
          />
        }
      />

      <Route path="*" element={<Navigate to={ROUTE_PATHS.DASHBOARD} replace />} />
    </Routes>
  );
}
