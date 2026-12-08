import { verifHeroIllusIcon } from '@/assets';
import {
  BackTopBar,
  OrganizationLayout,
  VerificationInfoCard,
  VerificationStatusCard,
} from '@/components';
import { useOrganizationVerification } from '@/hooks';
import { ROUTE_PATHS } from '@/routes/routePaths';

/**
 * Organization Verification Status page (Figma node 405:4103).
 * Connected to FE-05 scope in Synchro Frontend Plan.
 */
export function OrganizationVerificationPage() {
  const { data, isLoading, error } = useOrganizationVerification();

  return (
    <OrganizationLayout>
      <BackTopBar backTo={ROUTE_PATHS.ORGANIZATION_DASHBOARD} backLabel="Kembali" />

      <section className="flex flex-col md:flex-row items-start md:items-center justify-between gap-[20px]">
        <div className="flex flex-col gap-[16px] max-w-[576px]">
          <div className="flex flex-col gap-[8px]">
            <h1 className="font-['Outfit',sans-serif] font-bold text-[40px] leading-[44px] tracking-[-0.4px] text-[#231e1b]">
              Status <span className="text-[#ff5b0a]">Verifikasi</span>
            </h1>
            <p className="text-[16px] leading-[24px] text-[#4a433e]">
              Kurasi organisasi menjaga kredibilitas ekosistem kompetisi Synchro.
            </p>
          </div>

          <div className="bg-[#fff5ec] border border-[#ffcfa5] rounded-[24px] px-[17px] py-[13px] flex items-center gap-[12px]">
            <span className="bg-[#ff5b0a] rounded-full shrink-0 size-[24px] flex items-center justify-center text-white text-[12px] font-medium">
              !
            </span>
            <p className="text-[14px] leading-[20px] text-[#231e1b]">
              Organisasi harus diverifikasi administrator sebelum bisa mempublikasikan lomba.
            </p>
          </div>
        </div>

        <div className="shrink-0 w-[288px] h-[208px] flex items-center justify-center pr-[16px]">
          <img alt="" className="size-full object-contain" src={verifHeroIllusIcon} />
        </div>
      </section>

      {isLoading ? (
        <div className="py-[48px] text-center text-[14px] text-[#4a433e]">
          Memuat status verifikasi...
        </div>
      ) : error || !data ? (
        <div className="bg-white border border-[#e6e0db] rounded-[16px] p-[24px] text-[#cc2b02] text-[14px]">
          Gagal memuat status verifikasi organisasi.
        </div>
      ) : (
        <div className="flex flex-col gap-[20px]">
          <VerificationStatusCard data={data} />
          <VerificationInfoCard documents={data.documents} />
        </div>
      )}
    </OrganizationLayout>
  );
}
