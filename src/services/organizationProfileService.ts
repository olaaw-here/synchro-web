import { orgAvatarImg } from '@/assets';
import type { OrganizationProfileView } from '@/types';

/**
 * Placeholder/mock data matching Figma screen 405:3794 (Profil Organisasi).
 * Replace with authorized Supabase queries during FE-05 integration.
 */
const FIGMA_PROFILE_VIEW: OrganizationProfileView = {
  organizationName: 'HIMASIFO UPN Jatim',
  shortSubtitle: 'Himpunan Mahasiswa Sistem Informasi',
  avatarSrc: orgAvatarImg,
  verificationStatus: 'approved',
  institutionName: 'Universitas Pembangunan Nasional "Veteran" Jawa Timur',
  officialEmail: 'panitia@himasifo.id',
  picName: 'Reza Mahendra',
  picRole: '(Ketua Departemen Keilmuan)',
  bio: 'Himpunan Mahasiswa Sistem Informasi (HIMASIFO) UPN "Veteran" Jawa Timur merupakan organisasi mahasiswa yang berfokus pada pengembangan kompetensi di bidang teknologi informasi, khususnya sistem informasi.',
  domains: [
    'Teknologi',
    'Desain',
    'Bisnis',
    'Pemasaran',
    'Riset',
    'Penulisan',
    'Multimedia',
    'Teknik',
    'Sains',
    'Edukasi',
    'Lingkungan',
  ],
  activeDomain: 'Teknologi',
  officialUrl: 'https://himasifo.upnjatim.ac.id',
  instagramUrl: 'https://instagram.com/himasifo_upnjatim',
  skUrl: 'https://drive.google.com/file/d/1SKPanitiaCodeFuture2026/view',
  skFileName: 'SK_Panitia_CodeFuture_2026.pdf',
  skFileSizeLabel: '(2.4 MB)',
};

export async function getOrganizationProfile(): Promise<OrganizationProfileView> {
  return FIGMA_PROFILE_VIEW;
}
