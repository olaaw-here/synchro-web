import {
  posterBusinessCase2027Img,
  posterDesignChallenge2027Img,
  posterHackathon2027Img,
  posterHackathonDetailImg,
  posterKaryaTulis2027Img,
} from '@/assets';
import type { CompetitionDetailView, MyCompetitionCardItem } from '@/types';

/**
 * Placeholder/mock data matching Figma screens 391:1907 and 405:2735.
 * Replace with authorized Supabase queries during FE-06 / FE-07 integration.
 */
const FIGMA_MY_COMPETITIONS: MyCompetitionCardItem[] = [
  {
    id: 'hackathon-kampus-nusantara-2027',
    title: 'Hackathon Kampus Nusantara 2027',
    organizerName: 'BEM Fakultas Ilmu Komputer',
    statusBadge: 'Sedang Berlangsung',
    periodLabel: '19 Okt – 15 Nov 2027',
    teamsCountLabel: '120 Tim',
    formatLabel: 'Online & Offline',
    posterSrc: posterHackathon2027Img,
    footerVariant: 'countdown',
    footerPrimaryText: '12 hari lagi',
    footerSecondaryText: 'Pendaftaran ditutup pada 15 Nov 2027',
  },
  {
    id: 'business-case-competition-2027',
    title: 'Business Case Competition 2027',
    organizerName: 'Himpunan Manajemen',
    statusBadge: 'Akan Datang',
    periodLabel: '10 Des 2027 – 10 Jan 2028',
    teamsCountLabel: '80 Tim',
    formatLabel: 'Online',
    posterSrc: posterBusinessCase2027Img,
    footerVariant: 'upcoming',
    footerPrimaryText: 'Mulai dalam',
    footerSecondaryText: '28 hari',
  },
  {
    id: 'kompetisi-karya-tulis-ilmiah-2027',
    title: 'Kompetisi Karya Tulis Ilmiah 2027',
    organizerName: 'Fakultas Pendidikan',
    statusBadge: 'Selesai',
    periodLabel: '5 Feb – 5 Mar 2027',
    teamsCountLabel: '74 Tim',
    formatLabel: 'Online',
    posterSrc: posterKaryaTulis2027Img,
    footerVariant: 'ended',
    footerPrimaryText: 'Kompetisi telah berakhir pada 5 Mar 2027',
  },
  {
    id: 'design-challenge-2027',
    title: 'Design Challenge 2027',
    organizerName: 'Himpunan Desain Grafis',
    statusBadge: 'Selesai',
    periodLabel: '12 Jan – 12 Feb 2027',
    teamsCountLabel: '68 Tim',
    formatLabel: 'Online',
    posterSrc: posterDesignChallenge2027Img,
    footerVariant: 'ended',
    footerPrimaryText: 'Kompetisi telah berakhir pada 12 Feb 2027',
  },
];

const FIGMA_COMPETITION_DETAIL: CompetitionDetailView = {
  id: 'hackathon-kampus-nusantara-2027',
  title: 'Hackathon Kampus Nusantara 2027',
  tagline: 'Build • Innovate • Compete',
  statusBadge: 'Sedang Berlangsung',
  periodLabel: '19 Okt – 15 Nov 2027',
  teamsCountLabel: '120 Tim',
  formatLabel: 'Online & Offline',
  posterSrc: posterHackathonDetailImg,
  descriptionParagraphs: [
    'Hackathon Kampus Nusantara 2027 adalah kompetisi inovasi teknologi yang mempertemukan mahasiswa dari berbagai kampus di Indonesia untuk menciptakan solusi kreatif terhadap tantangan nyata di era digital.',
    'Tunjukkan ide terbaikmu, kembangkan prototipe yang berdampak, dan jadilah bagian dari perubahan bersama kami.',
  ],
  categoryLabel: 'Teknologi',
  executionFormatLabel: 'Online (Daring)',
  registrationDeadlineLabel: '08 Nov 2027',
  registrationDeadlineTimeLabel: '23:59 WIB',
  feeLabel: 'Rp 75.000 / tim',
  minTeamSize: 2,
  maxTeamSize: 4,
  recommendedRoles: [
    'UI/UX Designer',
    'Product Manager',
    'Frontend Dev',
    'Backend Dev',
    'Business Analyst',
    'Pitching',
  ],
  registrationFeeType: 'Gratis',
  scheduleDeadline: '08/11/2027',
  finalAnnouncementDate: '09/12/2027',
  guidebookUrl: 'https://himasifo.upnjatim.ac.id/iscom2027-guidebook',
  registrationUrl: 'https://bit.ly/daftar-iscom-2027',
  posterFileHint: 'Format PNG atau JPG, rasio 4:5 atau 16:9, maksimal 5 MB',
};

export async function getMyCompetitions(): Promise<MyCompetitionCardItem[]> {
  return FIGMA_MY_COMPETITIONS;
}

export async function getCompetitionDetailById(id: string): Promise<CompetitionDetailView> {
  const matched = FIGMA_MY_COMPETITIONS.find((c) => c.id === id);
  if (!matched) {
    return FIGMA_COMPETITION_DETAIL;
  }
  return {
    ...FIGMA_COMPETITION_DETAIL,
    id: matched.id,
    title: matched.title,
    statusBadge: matched.statusBadge,
    periodLabel: matched.periodLabel,
    teamsCountLabel: matched.teamsCountLabel,
    formatLabel: matched.formatLabel,
  };
}
