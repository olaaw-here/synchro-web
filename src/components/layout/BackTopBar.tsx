import { Link } from 'react-router-dom';
import { arrowLeftBackIcon, orgAvatarImg } from '@/assets';

export interface BackTopBarProps {
  backTo: string;
  backLabel: string;
  organizationName?: string;
  roleLabel?: string;
  avatarSrc?: string;
}

export function BackTopBar({
  backTo,
  backLabel,
  organizationName = 'HIMASIFO UPNVJT',
  roleLabel = 'ORAGANISASI',
  avatarSrc = orgAvatarImg,
}: BackTopBarProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-[16px] w-full">
      <Link
        to={backTo}
        className="backdrop-blur-[2px] bg-[rgba(255,255,255,0.92)] border border-[#e6e0db] h-[40px] rounded-full inline-flex items-center gap-[8px] px-[16px] text-[#4a433e] hover:bg-white transition-colors"
      >
        <span className="relative shrink-0 size-[16px]">
          <img alt="" className="block size-full" src={arrowLeftBackIcon} />
        </span>
        <span className="font-medium text-[13px] leading-[20px] whitespace-nowrap">
          {backLabel}
        </span>
      </Link>

      <div className="bg-white border border-[#e6e0db] flex gap-[12px] items-center pl-[28px] pr-[13px] py-[7px] rounded-full shrink-0">
        <div className="flex flex-col items-end justify-center text-right">
          <span className="font-semibold text-[#272727] text-[14px] leading-[20px] whitespace-nowrap">
            {organizationName}
          </span>
          <span className="font-medium text-[#4a433e] text-[12px] leading-[16px] whitespace-nowrap">
            {roleLabel}
          </span>
        </div>
        <div className="relative rounded-full shrink-0 size-[38px] overflow-hidden">
          <img alt={organizationName} className="size-full object-cover" src={avatarSrc} />
        </div>
      </div>
    </header>
  );
}
