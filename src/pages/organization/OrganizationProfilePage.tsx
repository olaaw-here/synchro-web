import {
  BackTopBar,
  OrganizationDomainsCard,
  OrganizationLayout,
  OrganizationLinksCard,
  OrganizationProfileHeaderCard,
} from '@/components';
import { useOrganizationProfile } from '@/hooks';
import { ROUTE_PATHS } from '@/routes/routePaths';

/**
 * Organization Profile page (Figma node 405:3794).
 * Connected to FE-05 scope in Synchro Frontend Plan.
 */
export function OrganizationProfilePage() {
  const { data, isLoading, error } = useOrganizationProfile();

  return (
    <OrganizationLayout>
      <BackTopBar backTo={ROUTE_PATHS.ORGANIZATION_DASHBOARD} backLabel="Kembali" />

      {isLoading ? (
        <div className="py-[48px] text-center text-[14px] text-[#4a433e]">
          Memuat profil organisasi...
        </div>
      ) : error || !data ? (
        <div className="bg-white border border-[#e6e0db] rounded-[16px] p-[24px] text-[#cc2b02] text-[14px]">
          Gagal memuat profil organisasi.
        </div>
      ) : (
        <div className="flex flex-col gap-[20px]">
          <OrganizationProfileHeaderCard profile={data} />
          <OrganizationDomainsCard domains={data.domains} activeDomain={data.activeDomain} />
          <OrganizationLinksCard profile={data} />
        </div>
      )}
    </OrganizationLayout>
  );
}
