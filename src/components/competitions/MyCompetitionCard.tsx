import { Link } from 'react-router-dom';
import {
  arrowRightSmOrangeIcon,
  calendarBlueIcon,
  calendarSmallIcon,
  checkCircleDarkIcon,
  checkCircleGrayIcon,
  clockOrangeIcon,
  mapPinSmallIcon,
  moreHorizontalIcon,
  usersSmallIcon,
} from '@/assets';
import type { MyCompetitionCardItem, MyCompetitionStatusBadge } from '@/types';
import { cn } from '@/utils';

export interface MyCompetitionCardProps {
  competition: MyCompetitionCardItem;
}

const STATUS_STYLE: Record<MyCompetitionStatusBadge, { pill: string; dot?: string }> = {
  'Sedang Berlangsung': {
    pill: 'bg-[#e3f5ea] text-[#177546]',
    dot: 'bg-[#177546]',
  },
  'Akan Datang': {
    pill: 'bg-[#e8f0fe] text-[#1d4ed8]',
  },
  Selesai: {
    pill: 'bg-[#f3efec] text-[#4a433e]',
  },
};

export function MyCompetitionCard({ competition }: MyCompetitionCardProps) {
  const badgeStyle = STATUS_STYLE[competition.statusBadge];
  const detailPath = `/organisasi/lomba/${competition.id}`;

  return (
    <article className="bg-white border border-[#e6e0db] rounded-[20px] p-[20px] flex flex-col gap-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]">
      <div className="flex gap-[16px] items-start">
        <div className="relative rounded-[14px] shrink-0 w-[108px] h-[132px] overflow-hidden border border-[#e6e0db]">
          <img
            alt={competition.title}
            className="size-full object-cover"
            src={competition.posterSrc}
          />
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-[8px]">
          <div className="flex items-center justify-between gap-[8px]">
            <span
              className={cn(
                'inline-flex items-center gap-[6px] px-[10px] py-[3px] rounded-full text-[11px] font-medium whitespace-nowrap',
                badgeStyle.pill,
              )}
            >
              {badgeStyle.dot ? (
                <span className={cn('size-[6px] rounded-full', badgeStyle.dot)} />
              ) : (
                <span className="relative shrink-0 size-[12px]">
                  <img
                    alt=""
                    className="block size-full"
                    src={
                      competition.statusBadge === 'Akan Datang'
                        ? clockOrangeIcon
                        : checkCircleDarkIcon
                    }
                  />
                </span>
              )}
              {competition.statusBadge}
            </span>

            <button
              type="button"
              aria-label={`Opsi ${competition.title}`}
              className="size-[28px] rounded-full flex items-center justify-center hover:bg-[#f3efec] transition-colors cursor-pointer"
            >
              <span className="relative shrink-0 size-[16px]">
                <img alt="" className="block size-full" src={moreHorizontalIcon} />
              </span>
            </button>
          </div>

          <div>
            <h3 className="font-semibold text-[#231e1b] text-[15px] leading-[22px] line-clamp-1">
              {competition.title}
            </h3>
            <p className="font-normal text-[#756c65] text-[12px] leading-[18px]">
              {competition.organizerName}
            </p>
          </div>

          <div className="flex flex-col gap-[4px] pt-[2px] text-[12px] text-[#4a433e]">
            <div className="flex items-center gap-[6px]">
              <span className="relative shrink-0 size-[14px]">
                <img alt="" className="block size-full" src={calendarSmallIcon} />
              </span>
              <span>{competition.periodLabel}</span>
            </div>
            <div className="flex items-center gap-[6px]">
              <span className="relative shrink-0 size-[14px]">
                <img alt="" className="block size-full" src={usersSmallIcon} />
              </span>
              <span>{competition.teamsCountLabel}</span>
            </div>
            <div className="flex items-center gap-[6px]">
              <span className="relative shrink-0 size-[14px]">
                <img alt="" className="block size-full" src={mapPinSmallIcon} />
              </span>
              <span>{competition.formatLabel}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-[12px]">
        {competition.footerVariant === 'countdown' && (
          <div className="flex-1 bg-[#fff5ec] rounded-[12px] px-[12px] py-[8px] flex items-center gap-[8px]">
            <span className="relative shrink-0 size-[16px]">
              <img alt="" className="block size-full" src={clockOrangeIcon} />
            </span>
            <div className="flex flex-col">
              <span className="font-semibold text-[#cc2b02] text-[12px] leading-[16px]">
                {competition.footerPrimaryText}
              </span>
              <span className="font-normal text-[#4a433e] text-[11px] leading-[14px]">
                {competition.footerSecondaryText}
              </span>
            </div>
          </div>
        )}

        {competition.footerVariant === 'upcoming' && (
          <div className="flex-1 bg-[#eef4ff] rounded-[12px] px-[12px] py-[8px] flex items-center gap-[8px]">
            <span className="relative shrink-0 size-[16px]">
              <img alt="" className="block size-full" src={calendarBlueIcon} />
            </span>
            <div className="flex flex-col">
              <span className="font-medium text-[#1d4ed8] text-[12px] leading-[16px]">
                {competition.footerPrimaryText}
              </span>
              <span className="font-semibold text-[#231e1b] text-[12px] leading-[16px]">
                {competition.footerSecondaryText}
              </span>
            </div>
          </div>
        )}

        {competition.footerVariant === 'ended' && (
          <div className="flex-1 bg-[#f5f3f1] rounded-[12px] px-[12px] py-[10px] flex items-center gap-[8px]">
            <span className="relative shrink-0 size-[16px]">
              <img alt="" className="block size-full" src={checkCircleGrayIcon} />
            </span>
            <span className="font-normal text-[#4a433e] text-[12px] leading-[16px]">
              {competition.footerPrimaryText}
            </span>
          </div>
        )}

        <Link
          to={detailPath}
          className="inline-flex items-center gap-[6px] px-[16px] py-[10px] rounded-full border border-[#ffd8c2] bg-[#fffaf6] text-[#ff5b0a] font-medium text-[12px] leading-[16px] shrink-0 hover:bg-[#fff1e6] transition-colors"
        >
          <span>Lihat Detail</span>
          <span className="relative shrink-0 size-[14px]">
            <img alt="" className="block size-full" src={arrowRightSmOrangeIcon} />
          </span>
        </Link>
      </div>
    </article>
  );
}
