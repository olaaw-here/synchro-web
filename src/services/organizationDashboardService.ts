import {
  orgAvatarImg,
  posterBusinessCase2027Img,
  posterHackathon2027Img,
  posterKaryaTulis2027Img,
} from '@/assets';
import type { OrganizationDashboardSummary } from '@/types';

/**
 * Placeholder/mock data matching the exact Figma screen (node 341:2523).
 * Replace with authorized Supabase queries/RPCs during FE-11 / INT integration.
 * No business logic is implemented here.
 */
const FIGMA_DASHBOARD_PREVIEW: OrganizationDashboardSummary = {
  organizationName: 'HIMASIFO UPNVJT',
  roleLabel: 'ORAGANISASI',
  avatarSrc: orgAvatarImg,
  activeCompetitionsCount: 3,
  totalTeamsFormedCount: 16,
  totalStudyProgramsLabel: 'Lintas 11 program studi',
  verificationStatus: 'approved',
  verificationMessage:
    'Dokumen SK kepengurusan dan surat tugas resmi telah diverifikasi oleh administrator.',
  recentCompetitions: [
    {
      id: 'comp-hackathon-2027',
      title: 'Hackathon Kampus Nusantara 2027',
      organizerName: 'BEM Fakultas Ilmu Komputer',
      statusBadge: 'Aktif',
      dateLabel: '20 Jan 2027',
      posterSrc: posterHackathon2027Img,
    },
    {
      id: 'comp-business-case-2027',
      title: 'Business Case Series 2027',
      organizerName: 'Himpunan Manajemen',
      statusBadge: 'Segera Berakhir',
      dateLabel: '28 Jan 2027',
      posterSrc: posterBusinessCase2027Img,
    },
    {
      id: 'comp-kti-2027',
      title: 'Kompetisi Karya Tulis Ilmiah 2027',
      organizerName: 'Kementerian Pendidikan',
      statusBadge: 'Draft',
      dateLabel: '05 Feb 2027',
      posterSrc: posterKaryaTulis2027Img,
    },
  ],
};

export async function getOrganizationDashboardSummary(): Promise<OrganizationDashboardSummary> {
  // TODO(FE-11): Integrate with authorized Supabase client queries using explicit column selection.
  return FIGMA_DASHBOARD_PREVIEW;
}
