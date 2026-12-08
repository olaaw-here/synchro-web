import {
  verifInstitutionIcon,
  verifOrgUsersIcon,
  verifPicUserIcon,
  verifShieldGreenIcon,
} from '@/assets';
import type { OrganizationVerificationView } from '@/types';

export interface VerificationStatusCardProps {
  data: OrganizationVerificationView;
}

export function VerificationStatusCard({ data }: VerificationStatusCardProps) {
  return (
    <section
      className="bg-white border border-[#e6e0db] rounded-[24px] p-[33px] grid grid-cols-1 md:grid-cols-2 gap-[32px] items-center drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]"
      aria-label="Ringkasan status verifikasi"
    >
      <div className="flex flex-col gap-[16px] md:pr-[33px] md:border-r md:border-[#e6e0db]">
        <div className="flex items-center gap-[24px]">
          <div className="size-[80px] rounded-full bg-[#e3f5ea] flex items-center justify-center shrink-0">
            <span className="relative shrink-0 size-[44px]">
              <img alt="" className="block size-full" src={verifShieldGreenIcon} />
            </span>
          </div>
          <div className="flex flex-col gap-[4px]">
            <span className="text-[14px] leading-[20px] text-[#4a433e]">Status saat ini</span>
            <h2 className="font-['Outfit',sans-serif] font-semibold text-[30px] leading-[36px] tracking-[-0.2px] text-[#177546]">
              {data.statusTitle}
            </h2>
          </div>
        </div>
        <p className="text-[14px] leading-[20px] text-[#756c65]">{data.statusDescription}</p>
      </div>

      <div className="flex flex-col gap-[16px]">
        <div className="grid grid-cols-[1fr_1.3fr] gap-[12px] items-center">
          <div className="flex items-center gap-[12px]">
            <span className="size-[40px] rounded-full bg-[#fff5ec] flex items-center justify-center shrink-0">
              <img alt="" className="size-[20px]" src={verifOrgUsersIcon} />
            </span>
            <span className="text-[14px] text-[#756c65]">Nama Organisasi</span>
          </div>
          <span className="text-[14px] font-medium text-[#231e1b]">{data.organizationName}</span>
        </div>

        <div className="grid grid-cols-[1fr_1.3fr] gap-[12px] items-start">
          <div className="flex items-center gap-[12px]">
            <span className="size-[40px] rounded-full bg-[#fff5ec] flex items-center justify-center shrink-0">
              <img alt="" className="size-[20px]" src={verifInstitutionIcon} />
            </span>
            <span className="text-[14px] text-[#756c65]">Institusi / Kampus</span>
          </div>
          <span className="text-[14px] font-medium leading-[20px] text-[#231e1b] pt-[6px]">
            {data.institutionName}
          </span>
        </div>

        <div className="grid grid-cols-[1fr_1.3fr] gap-[12px] items-start">
          <div className="flex items-center gap-[12px]">
            <span className="size-[40px] rounded-full bg-[#fff5ec] flex items-center justify-center shrink-0">
              <img alt="" className="size-[20px]" src={verifPicUserIcon} />
            </span>
            <span className="text-[14px] leading-[20px] text-[#756c65]">Penanggung Jawab</span>
          </div>
          <div className="flex flex-col gap-[4px] pt-[6px]">
            <span className="text-[14px] font-medium leading-[20px] text-[#231e1b]">
              {data.picName}
            </span>
            <span className="text-[14px] font-medium leading-[20px] text-[#231e1b]">
              {data.picRole}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
