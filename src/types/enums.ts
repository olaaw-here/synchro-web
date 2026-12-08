/**
 * Enum and literal types aligned with Synchro Kamus Nama Field Frontend.
 */

export type AccountRole = 'student' | 'organization' | 'admin';

export type AccountStatus = 'active' | 'suspended';

export type StudentStatus = 'active' | 'graduated';

export type EducationLevel = 'd3' | 'd4' | 's1' | 's2' | 's3';

export type VerificationStatus = 'pending' | 'approved' | 'rejected';

export type CompetitionStatus = 'draft' | 'published' | 'withdrawn';

export type ApplicationStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'withdrawn'
  | 'cancelled';
