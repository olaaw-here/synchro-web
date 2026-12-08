import { useState } from 'react';
import {
  DashboardTopBar,
  HeroBanner,
  MetricCards,
  OrganizationLayout,
  PublishCtaBanner,
  RecentCompetitionsCard,
  VerificationStatusBanner,
} from '@/components';
import { useOrganizationDashboard } from '@/hooks';

/**
 * Organization Dashboard Page (Figma node 341:2523 — Dasbor Organisasi (Desktop) — Synchro).
 * Connected to FE-11 scope in Synchro Frontend Plan.
 */
export function OrganizationDashboardPage() {
  const { data, isLoading, error } = useOrganizationDashboard();
  const [searchQuery, setSearchQuery] = useState('');

  if (isLoading) {
    return (
      <OrganizationLayout>
        <div className="flex items-center justify-center py-[96px] text-[#4a433e] text-[14px]">
          Memuat dasbor organisasi...
        </div>
      </OrganizationLayout>
    );
  }

  if (error || !data) {
    return (
      <OrganizationLayout>
        <div className="bg-white border border-[#e6e0db] rounded-[16px] p-[24px] text-[#cc2b02] text-[14px]">
          Gagal memuat data dasbor organisasi.
        </div>
      </OrganizationLayout>
    );
  }

  return (
    <OrganizationLayout>
      <DashboardTopBar
        organizationName={data.organizationName}
        roleLabel={data.roleLabel}
        avatarSrc={data.avatarSrc}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="flex flex-col gap-[24px] pt-[8px] w-full" data-node-id="341:3682">
        <HeroBanner />

        <MetricCards
          activeCompetitionsCount={data.activeCompetitionsCount}
          totalTeamsFormedCount={data.totalTeamsFormedCount}
          totalStudyProgramsLabel={data.totalStudyProgramsLabel}
        />

        <VerificationStatusBanner
          status={data.verificationStatus}
          message={data.verificationMessage}
        />

        <RecentCompetitionsCard competitions={data.recentCompetitions} />

        <PublishCtaBanner />
      </div>
    </OrganizationLayout>
  );
}
