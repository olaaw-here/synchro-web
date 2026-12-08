import { Link } from 'react-router-dom';
import { arrowRightOrangeIcon, calendarSmallIcon, moreVerticalIcon } from '@/assets';
import { ROUTE_PATHS } from '@/routes/routePaths';
import type { CompetitionDisplayBadge, DashboardCompetitionItem } from '@/types';
import { cn } from '@/utils';

export interface RecentCompetitionsCardProps {
  competitions: DashboardCompetitionItem[];
}

const BADGE_STYLES: Record<CompetitionDisplayBadge, string> = {
  Aktif: 'bg-[#e3f5ea] text-[#177546]',
  'Segera Berakhir': 'bg-[#fff1cc] text-[#8a5a00]',
  Draft: 'bg-[#f3efec] text-[#4a433e]',
};

export function RecentCompetitionsCard({ competitions }: RecentCompetitionsCardProps) {
  return (
    <section
      className="bg-white border border-[#e6e0db] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[16px] p-[25px] rounded-[16px] w-full"
      data-node-id="341:3744"
    >
      <div className="flex items-center justify-between w-full" data-node-id="341:3745">
        <div className="flex gap-[8px] items-center" data-node-id="341:3746">
          <span className="bg-[#ff4000] h-[20px] rounded-full shrink-0 w-[4px]" />
          <h2 className="font-semibold text-[#231e1b] text-[18px] leading-[26px]">
            Kompetisi Terbaru
          </h2>
        </div>

        <Link
          to={ROUTE_PATHS.ORGANIZATION_COMPETITIONS}
          className="flex gap-[4px] items-center shrink-0 hover:opacity-80 transition-opacity"
          data-node-id="341:3750"
        >
          <span className="font-medium text-[#cc2b02] text-[14px] leading-[20px] whitespace-nowrap">
            Lihat Semua
          </span>
          <span className="relative shrink-0 size-[16px]">
            <img alt="" className="block size-full" src={arrowRightOrangeIcon} />
          </span>
        </Link>
      </div>

      <div className="flex flex-col gap-[12px] w-full" data-node-id="341:3756">
        {competitions.map((item) => (
          <div
            key={item.id}
            className="border border-[#e6e0db] flex flex-wrap items-center justify-between gap-[12px] p-[13px] rounded-[16px] w-full"
          >
            <div className="flex gap-[12px] items-center min-w-0">
              <div className="relative rounded-[12px] shrink-0 size-[56px] overflow-hidden">
                <img
                  alt={item.title}
                  className="absolute h-[133.78%] left-0 max-w-none top-[-16.89%] w-full"
                  src={item.posterSrc}
                />
              </div>

              <div className="flex flex-col gap-[2px] items-start min-w-0">
                <p className="font-medium text-[#231e1b] text-[14px] leading-[20px] truncate">
                  {item.title}
                </p>
                <p className="font-medium text-[#4a433e] text-[12px] leading-[16px] truncate">
                  {item.organizerName}
                </p>
              </div>
            </div>

            <div className="flex gap-[12px] items-center shrink-0">
              <span
                className={cn(
                  'px-[12px] py-[4px] rounded-full font-medium text-[12px] leading-[16px] whitespace-nowrap',
                  BADGE_STYLES[item.statusBadge],
                )}
              >
                {item.statusBadge}
              </span>

              <div className="flex gap-[6px] items-center">
                <span className="relative shrink-0 size-[16px]">
                  <img alt="" className="block size-full" src={calendarSmallIcon} />
                </span>
                <span className="font-medium text-[#4a433e] text-[12px] leading-[16px] whitespace-nowrap">
                  {item.dateLabel}
                </span>
              </div>

              <button
                type="button"
                aria-label={`Opsi ${item.title}`}
                className="flex items-center justify-center rounded-full shrink-0 size-[32px] hover:bg-[#f3efec] transition-colors cursor-pointer"
              >
                <span className="relative shrink-0 size-[16px]">
                  <img alt="" className="block size-full" src={moreVerticalIcon} />
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
