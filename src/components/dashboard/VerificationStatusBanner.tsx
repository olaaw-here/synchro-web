import { Link } from 'react-router-dom';
import { checkWhiteIcon, chevronRightGreenIcon } from '@/assets';
import { ROUTE_PATHS } from '@/routes/routePaths';
import type { VerificationStatus } from '@/types';

export interface VerificationStatusBannerProps {
  status: VerificationStatus;
  message: string;
}

const STATUS_HEADING: Record<VerificationStatus, string> = {
  approved: 'Terverifikasi',
  pending: 'Menunggu Verifikasi',
  rejected: 'Verifikasi Ditolak',
};

export function VerificationStatusBanner({ status, message }: VerificationStatusBannerProps) {
  return (
    <section
      className="bg-[#e3f5ea] border border-[#84e7b5] flex flex-wrap items-center justify-between gap-[16px] px-[25px] py-[17px] rounded-[16px] w-full"
      data-node-id="341:3729"
      aria-label="Status verifikasi organisasi"
    >
      <div className="flex gap-[16px] items-center" data-node-id="341:3730">
        <div
          className="bg-[#177546] flex items-center justify-center rounded-full shrink-0 size-[40px]"
          data-node-id="341:3731"
        >
          <span className="relative shrink-0 size-[20px]">
            <img alt="" className="block size-full" src={checkWhiteIcon} />
          </span>
        </div>

        <div className="flex flex-col gap-[2px] items-start" data-node-id="341:3734">
          <h2 className="font-semibold text-[#177546] text-[18px] leading-[26px]">
            {STATUS_HEADING[status]}
          </h2>
          <p className="font-normal text-[#4a433e] text-[14px] leading-[20px]">{message}</p>
        </div>
      </div>

      <Link
        to={ROUTE_PATHS.ORGANIZATION_VERIFICATION_STATUS}
        className="flex gap-[4px] items-center shrink-0 hover:opacity-80 transition-opacity"
        data-node-id="341:3739"
      >
        <span className="font-medium text-[#177546] text-[14px] leading-[20px] whitespace-nowrap">
          Lihat Detail
        </span>
        <span className="relative shrink-0 size-[16px]">
          <img alt="" className="block size-full" src={chevronRightGreenIcon} />
        </span>
      </Link>
    </section>
  );
}
