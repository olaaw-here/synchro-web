import { searchCircleIcon } from '@/assets';

export interface DashboardTopBarProps {
  organizationName: string;
  roleLabel: string;
  avatarSrc: string;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
}

export function DashboardTopBar({
  organizationName,
  roleLabel,
  avatarSrc,
  searchQuery = '',
  onSearchChange,
}: DashboardTopBarProps) {
  return (
    <header
      className="flex flex-wrap items-center justify-between gap-[16px] w-full"
      data-node-id="341:2584"
    >
      <div
        className="backdrop-blur-[2px] bg-[rgba(255,255,255,0.92)] border border-white h-[44px] rounded-[50px] w-full max-w-[398px] flex items-center pl-[8px] pr-[16px] gap-[8px]"
        data-node-id="381:144"
      >
        <span className="relative shrink-0 size-[31px]" data-node-id="381:146">
          <img alt="" className="block size-full" src={searchCircleIcon} />
        </span>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="Cari Event atau Tim..."
          aria-label="Cari Event atau Tim"
          className="w-full bg-transparent text-[14px] font-medium leading-[24px] text-[#231e1b] placeholder:text-[rgba(0,0,0,0.26)] focus:outline-none"
          data-node-id="381:148"
        />
      </div>

      <div className="flex items-center shrink-0" data-node-id="391:1875">
        <div
          className="bg-white border border-[#e6e0db] flex gap-[12px] items-center pl-[28px] pr-[13px] py-[7px] rounded-full"
          data-node-id="391:1881"
        >
          <div className="flex flex-col items-end justify-center text-right" data-node-id="391:1884">
            <span
              className="font-semibold text-[#272727] text-[14px] leading-[20px] whitespace-nowrap"
              data-node-id="391:1886"
            >
              {organizationName}
            </span>
            <span
              className="font-medium text-[#4a433e] text-[12px] leading-[16px] whitespace-nowrap"
              data-node-id="391:1888"
            >
              {roleLabel}
            </span>
          </div>
          <div className="relative rounded-full shrink-0 size-[38px] overflow-hidden" data-node-id="391:1882">
            <img
              alt={organizationName}
              className="size-full object-cover"
              src={avatarSrc}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
