// Nilai enum mengikuti docs/FRONTEND_VARIABLES.md.
export const AccountRole = {
  STUDENT: 'student',
  ORGANIZATION: 'organization',
  ADMIN: 'admin',
}

export const AccountStatus = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
}

export const StudentStatus = {
  ACTIVE: 'active',
  GRADUATED: 'graduated',
}

export const EducationLevel = {
  D3: 'd3',
  D4: 'd4',
  S1: 's1',
  S2: 's2',
  S3: 's3',
}

export const VerificationStatus = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
}

export const CompetitionStatus = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  WITHDRAWN: 'withdrawn',
}

export const ApplicationStatus = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  WITHDRAWN: 'withdrawn',
  CANCELLED: 'cancelled',
}
