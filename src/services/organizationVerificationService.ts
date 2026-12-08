import type { OrganizationVerificationView } from '@/types';

/**
 * Placeholder/mock data matching Figma screen 405:4103 (Status Verifikasi).
 * Replace with authorized Supabase queries/RPCs during FE-05 integration.
 */
const FIGMA_VERIFICATION_VIEW: OrganizationVerificationView = {
  status: 'approved',
  statusTitle: 'Terverifikasi',
  statusDescription:
    'Organisasi kamu telah diverifikasi oleh administrator dan dapat mempublikasikan lomba.',
  organizationName: 'BEM Fasilkom',
  institutionName: 'Universitas Pembangunan Nasional "Veteran" Jawa Timur',
  picName: 'Reza Mahendra',
  picRole: '(Ketua Departemen Keilmuan)',
  documents: [
    { id: 'sk', label: 'Dokumen SK Kepengurusan', statusLabel: 'Terverifikasi' },
    { id: 'st', label: 'Surat Tugas Resmi', statusLabel: 'Terverifikasi' },
  ],
};

export async function getOrganizationVerification(): Promise<OrganizationVerificationView> {
  return FIGMA_VERIFICATION_VIEW;
}
