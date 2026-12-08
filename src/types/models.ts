import type {
  AccountRole,
  AccountStatus,
  CompetitionStatus,
  EducationLevel,
  StudentStatus,
  VerificationStatus,
} from './enums';

/**
 * Frontend camelCase models mapped from Synchro database schema.
 * Mapping to snake_case / RPC parameters happens inside feature service adapters.
 */

export interface Account {
  id: string;
  accountRole: AccountRole;
  accountStatus: AccountStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationProfile {
  id: string;
  name: string;
  organizationType: string;
  affiliatedInstitution: string | null;
  description: string;
  contactPersonName: string;
  contactNumber: string;
  createdAt: string;
  updatedAt: string;
}

export interface VerificationRequest {
  id: string;
  organizationId: string;
  officialLink: string;
  evidenceUrl: string | null;
  status: VerificationStatus;
  rejectionReason: string | null;
  reviewedBy: string | null;
  reviewedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Competition {
  id: string;
  organizationId: string;
  title: string;
  description: string;
  status: CompetitionStatus;
  registrationStart: string | null;
  registrationEnd: string | null;
  registrationLink: string | null;
  matchmakingEnabled: boolean;
  maxTeamSize: number;
  minTeamSize: number | null;
  eligibilityUniversities: string[] | null;
  eligibilityStudentStatuses: StudentStatus[] | null;
  eligibilityEducationLevels: EducationLevel[] | null;
  eligibilityDescription: string | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * UI display model for the Organization Dashboard Figma screen (node 341:2523).
 */
export type CompetitionDisplayBadge = 'Aktif' | 'Segera Berakhir' | 'Draft';

export interface DashboardCompetitionItem {
  id: string;
  title: string;
  organizerName: string;
  statusBadge: CompetitionDisplayBadge;
  dateLabel: string;
  posterSrc: string;
}

export interface OrganizationDashboardSummary {
  organizationName: string;
  roleLabel: string;
  avatarSrc: string;
  activeCompetitionsCount: number;
  totalTeamsFormedCount: number;
  totalStudyProgramsLabel: string;
  verificationStatus: VerificationStatus;
  verificationMessage: string;
  recentCompetitions: DashboardCompetitionItem[];
}

/**
 * UI display model for "Lomba Saya" Figma screen (node 391:1907).
 */
export type MyCompetitionStatusBadge = 'Sedang Berlangsung' | 'Akan Datang' | 'Selesai';

export interface MyCompetitionCardItem {
  id: string;
  title: string;
  organizerName: string;
  statusBadge: MyCompetitionStatusBadge;
  periodLabel: string;
  teamsCountLabel: string;
  formatLabel: string;
  posterSrc: string;
  footerVariant: 'countdown' | 'upcoming' | 'ended';
  footerPrimaryText: string;
  footerSecondaryText?: string;
}

/**
 * UI display model for "Detail Lomba" Figma screen (node 405:2735).
 */
export interface CompetitionDetailView {
  id: string;
  title: string;
  tagline: string;
  statusBadge: MyCompetitionStatusBadge;
  periodLabel: string;
  teamsCountLabel: string;
  formatLabel: string;
  posterSrc: string;
  descriptionParagraphs: string[];
  categoryLabel: string;
  executionFormatLabel: string;
  registrationDeadlineLabel: string;
  registrationDeadlineTimeLabel: string;
  feeLabel: string;
  minTeamSize: number;
  maxTeamSize: number;
  recommendedRoles: string[];
  registrationFeeType: string;
  scheduleDeadline: string;
  finalAnnouncementDate: string;
  guidebookUrl: string;
  registrationUrl: string;
  posterFileHint: string;
}

/**
 * UI display model for "Status Verifikasi" Figma screen (node 405:4103).
 */
export interface VerificationDocumentItem {
  id: string;
  label: string;
  statusLabel: string;
}

export interface OrganizationVerificationView {
  status: VerificationStatus;
  statusTitle: string;
  statusDescription: string;
  organizationName: string;
  institutionName: string;
  picName: string;
  picRole: string;
  documents: VerificationDocumentItem[];
}

/**
 * UI display model for "Profil Organisasi" Figma screen (node 405:3794).
 */
export interface OrganizationProfileView {
  organizationName: string;
  shortSubtitle: string;
  avatarSrc: string;
  verificationStatus: VerificationStatus;
  institutionName: string;
  officialEmail: string;
  picName: string;
  picRole: string;
  bio: string;
  domains: string[];
  activeDomain: string;
  officialUrl: string;
  instagramUrl: string;
  skUrl: string;
  skFileName: string;
  skFileSizeLabel: string;
}
