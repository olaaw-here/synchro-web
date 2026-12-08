import { checkCircleSmallIcon, clockSmallIcon, tabLombaAktifIcon } from '@/assets';
import { cn } from '@/utils';

export type CompetitionTabKey = 'active' | 'upcoming' | 'ended';

export interface CompetitionFilterTabsProps {
  activeTab: CompetitionTabKey;
  onTabChange: (tab: CompetitionTabKey) => void;
  counts: {
    active: number;
    upcoming: number;
    ended: number;
  };
}

export function CompetitionFilterTabs({
  activeTab,
  onTabChange,
  counts,
}: CompetitionFilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-[12px] items-center" role="tablist" aria-label="Filter lomba">
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'active'}
        onClick={() => onTabChange('active')}
        className={cn(
          'inline-flex gap-[8px] items-center px-[16px] py-[8px] rounded-full text-[13px] font-medium transition-colors cursor-pointer',
          activeTab === 'active'
            ? 'bg-[#ff5b0a] text-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]'
            : 'bg-white border border-[#e6e0db] text-[#4a433e] hover:bg-[#fefbfa]',
        )}
      >
        <span className="relative shrink-0 size-[16px]">
          <img alt="" className="block size-full" src={tabLombaAktifIcon} />
        </span>
        <span>Lomba Aktif</span>
        <span
          className={cn(
            'inline-flex items-center justify-center min-w-[20px] h-[20px] px-[6px] rounded-full text-[11px] font-semibold',
            activeTab === 'active' ? 'bg-white text-[#ff5b0a]' : 'bg-[#f3efec] text-[#4a433e]',
          )}
        >
          {counts.active}
        </span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'upcoming'}
        onClick={() => onTabChange('upcoming')}
        className={cn(
          'inline-flex gap-[8px] items-center px-[16px] py-[8px] rounded-full text-[13px] font-medium transition-colors cursor-pointer',
          activeTab === 'upcoming'
            ? 'bg-[#ff5b0a] text-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]'
            : 'bg-white border border-[#e6e0db] text-[#4a433e] hover:bg-[#fefbfa]',
        )}
      >
        <span className="relative shrink-0 size-[16px]">
          <img alt="" className="block size-full" src={clockSmallIcon} />
        </span>
        <span>Lomba Mendatang</span>
        <span
          className={cn(
            'inline-flex items-center justify-center min-w-[20px] h-[20px] px-[6px] rounded-full text-[11px] font-semibold',
            activeTab === 'upcoming' ? 'bg-white text-[#ff5b0a]' : 'bg-[#f3efec] text-[#4a433e]',
          )}
        >
          {counts.upcoming}
        </span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'ended'}
        onClick={() => onTabChange('ended')}
        className={cn(
          'inline-flex gap-[8px] items-center px-[16px] py-[8px] rounded-full text-[13px] font-medium transition-colors cursor-pointer',
          activeTab === 'ended'
            ? 'bg-[#ff5b0a] text-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]'
            : 'bg-white border border-[#e6e0db] text-[#4a433e] hover:bg-[#fefbfa]',
        )}
      >
        <span className="relative shrink-0 size-[16px]">
          <img alt="" className="block size-full" src={checkCircleSmallIcon} />
        </span>
        <span>Lomba Selesai</span>
        <span
          className={cn(
            'inline-flex items-center justify-center min-w-[20px] h-[20px] px-[6px] rounded-full text-[11px] font-semibold',
            activeTab === 'ended' ? 'bg-white text-[#ff5b0a]' : 'bg-[#f3efec] text-[#4a433e]',
          )}
        >
          {counts.ended}
        </span>
      </button>
    </div>
  );
}
