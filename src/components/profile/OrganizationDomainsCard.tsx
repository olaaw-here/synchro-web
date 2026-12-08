import { metricTrophyIcon } from '@/assets';
import { cn } from '@/utils';

export interface OrganizationDomainsCardProps {
  domains: string[];
  activeDomain: string;
}

export function OrganizationDomainsCard({ domains, activeDomain }: OrganizationDomainsCardProps) {
  return (
    <section
      className="bg-white border border-[#e6e0db] rounded-[24px] p-[24px] flex flex-col gap-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]"
      aria-label="Bidang kompetisi yang diselenggarakan"
    >
      <div className="flex items-center gap-[8px]">
        <span className="relative shrink-0 size-[18px]">
          <img alt="" className="block size-full" src={metricTrophyIcon} />
        </span>
        <h2 className="font-semibold text-[#231e1b] text-[15px] leading-[22px]">
          Bidang Kompetisi yang Diselenggarakan
        </h2>
      </div>

      <div className="flex flex-wrap gap-[10px]">
        {domains.map((domain) => {
          const isActive = domain === activeDomain;
          return (
            <span
              key={domain}
              className={cn(
                'px-[14px] py-[6px] rounded-full text-[12px] font-medium',
                isActive
                  ? 'bg-[#ff5b0a] text-white'
                  : 'bg-[#fff5ec] border border-[#ffe2cc] text-[#4a433e]',
              )}
            >
              {domain}
            </span>
          );
        })}
      </div>
    </section>
  );
}
