import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import IconSprite from '@/components/ui/IconSprite'
import { OnboardingProvider } from '@/context/OnboardingContext'
import LoginPage from '@/pages/auth/LoginPage'
import RegisterRolePage from '@/pages/auth/RegisterRolePage'
import RegisterPage from '@/pages/auth/RegisterPage'
import VerifyAccountPage from '@/pages/auth/VerifyAccountPage'
import CompleteProfilePage from '@/pages/onboarding/student/CompleteProfilePage'
import SpecializationPage from '@/pages/onboarding/student/SpecializationPage'
import RoleTagPage from '@/pages/onboarding/student/RoleTagPage'
import ProfileReadyPage from '@/pages/onboarding/student/ProfileReadyPage'
import RegisterOrganizationPage from '@/pages/onboarding/organization/RegisterOrganizationPage'
import VerifyOrganizationPage from '@/pages/onboarding/organization/VerifyOrganizationPage'
import CompleteOrganizationProfilePage from '@/pages/onboarding/organization/CompleteOrganizationProfilePage'
import AwaitingVerificationPage from '@/pages/onboarding/organization/AwaitingVerificationPage'
import OrganizationProfileReadyPage from '@/pages/onboarding/organization/OrganizationProfileReadyPage'
import DashboardPage from '@/pages/student/DashboardPage'
import CompetitionsPage from '@/pages/student/CompetitionsPage'
import CompetitionDetailPage from '@/pages/student/CompetitionDetailPage'
import FindTeamPage from '@/pages/student/FindTeamPage'
import MyTeamPage from '@/pages/student/MyTeamPage'
import ApplicationsPage from '@/pages/student/ApplicationsPage'
import ProfilePage from '@/pages/student/ProfilePage'
import OrganizationDashboardPage from '@/pages/organization/OrganizationDashboardPage'
import RouteGuard from '@/routes/RouteGuard'
import { OrganizationDashboardPage as OrganizationModuleDashboardPage } from '@/pages/organization/OrganizationDashboardPage.tsx'
import { MyCompetitionsPage } from '@/pages/organization/MyCompetitionsPage.tsx'
import { CompetitionDetailPage as OrganizationCompetitionDetailPage } from '@/pages/organization/CompetitionDetailPage.tsx'
import { CreateCompetitionPage } from '@/pages/organization/CreateCompetitionPage.tsx'
import { OrganizationProfilePage } from '@/pages/organization/OrganizationProfilePage.tsx'
import { OrganizationVerificationPage } from '@/pages/organization/OrganizationVerificationPage.tsx'

function LegacyCompetitionDetailRedirect() {
  const location = useLocation()
  const id = new URLSearchParams(location.search).get('id') || '1'
  return <Navigate to={`/kompetisi/${id}`} replace />
}

export default function App() {
  return (
    <OnboardingProvider>
      <IconSprite />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/buat-akun" element={<RegisterRolePage />} />
        <Route path="/buat-akun-mahasiswa" element={<RegisterPage />} />
        <Route path="/verifikasi-akun" element={<VerifyAccountPage />} />
        <Route path="/lengkapi-profil" element={<CompleteProfilePage />} />
        <Route path="/spesialisasi" element={<SpecializationPage />} />
        <Route path="/tag-role" element={<RoleTagPage />} />
        <Route path="/profil-siap" element={<ProfileReadyPage />} />

        <Route path="/buat-akun-organisasi" element={<RegisterOrganizationPage />} />
        <Route path="/verifikasi-organisasi" element={<VerifyOrganizationPage />} />
        <Route path="/lengkapi-profil-organisasi" element={<CompleteOrganizationProfilePage />} />
        <Route path="/menunggu-verifikasi-organisasi" element={<AwaitingVerificationPage />} />
        <Route path="/profil-organisasi-siap" element={<OrganizationProfileReadyPage />} />

        <Route path="/dashboard" element={<RouteGuard><DashboardPage /></RouteGuard>} />
        <Route path="/kompetisi" element={<RouteGuard><CompetitionsPage /></RouteGuard>} />
        <Route path="/kompetisi/:id" element={<RouteGuard><CompetitionDetailPage /></RouteGuard>} />
        <Route path="/detail-kompetisi" element={<LegacyCompetitionDetailRedirect />} />
        <Route path="/rekrutmen" element={<RouteGuard><FindTeamPage /></RouteGuard>} />
        <Route path="/tim-saya" element={<RouteGuard><MyTeamPage /></RouteGuard>} />
        <Route path="/lamaran" element={<RouteGuard><ApplicationsPage /></RouteGuard>} />
        <Route path="/profil" element={<RouteGuard><ProfilePage /></RouteGuard>} />
        <Route path="/organisasi" element={<RouteGuard><OrganizationModuleDashboardPage /></RouteGuard>} />
        <Route path="/organisasi/lomba" element={<RouteGuard><MyCompetitionsPage /></RouteGuard>} />
        <Route path="/organisasi/lomba/buat" element={<RouteGuard><CreateCompetitionPage /></RouteGuard>} />
        <Route path="/organisasi/lomba/:id" element={<RouteGuard><OrganizationCompetitionDetailPage /></RouteGuard>} />
        <Route path="/organisasi/profil" element={<RouteGuard><OrganizationProfilePage /></RouteGuard>} />
        <Route path="/organisasi/verifikasi" element={<RouteGuard><OrganizationVerificationPage /></RouteGuard>} />
        {/* TODO(ui): halaman organisasi versi migrasi lama, disimpan sementara untuk perbandingan. */}
        <Route path="/organisasi/klasik" element={<RouteGuard><OrganizationDashboardPage /></RouteGuard>} />

        {/* Alias FRONTEND_PLAN.md: aktif untuk route yang sudah dimigrasikan. */}
        <Route path="/register" element={<Navigate to="/buat-akun" replace />} />
        <Route path="/auth/verify" element={<Navigate to="/verifikasi-akun" replace />} />
        <Route path="/kompetisi/buat" element={<Navigate to="/organisasi/lomba/buat" replace />} />
        <Route path="/onboarding/student" element={<Navigate to="/lengkapi-profil" replace />} />
        <Route path="/onboarding/student/roles" element={<Navigate to="/tag-role" replace />} />
        <Route path="/onboarding/organization" element={<Navigate to="/lengkapi-profil-organisasi" replace />} />
        <Route path="/profile" element={<Navigate to="/profil" replace />} />
        <Route path="/logout" element={<Navigate to="/login" replace />} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </OnboardingProvider>
  )
}
