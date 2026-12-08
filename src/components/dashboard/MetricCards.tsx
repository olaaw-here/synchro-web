import { metricTeamsIcon, metricTrophyIcon } from '@/assets';

export interface MetricCardsProps {
  activeCompetitionsCount: number;
  totalTeamsFormedCount: number;
  totalStudyProgramsLabel: string;
}

export function MetricCards({
  activeCompetitionsCount,
  totalTeamsFormedCount,
  totalStudyProgramsLabel,
}: MetricCardsProps) {
  return (
    <section
      className="grid grid-cols-1 xl:grid-cols-2 gap-[16px] w-full"
      data-node-id="341:3703"
      aria-label="Metrik utama"
    >
      <article
        className="bg-white border border-[#e6e0db] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-between p-[16px] sm:p-[25px] rounded-[24px]"
        data-node-id="341:3704"
      >
        <div className="flex gap-[12px] sm:gap-[24px] items-center min-w-0">
          <div className="relative shrink-0 size-[56px] sm:size-[77px]" data-node-id="341:3706">
            <img alt="" className="block size-full" src={metricTrophyIcon} />
          </div>
          <div className="flex gap-[10px] sm:gap-[13px] items-center min-w-0" data-node-id="341:3708">
            <span
              className="font-['Outfit',sans-serif] font-semibold text-[#ff5b0a] text-[34px] sm:text-[50px] leading-[36px] tracking-[-0.2px]"
              data-node-id="341:3709"
            >
              {activeCompetitionsCount}
            </span>
            <div className="flex flex-col gap-[4px] items-start min-w-0" data-node-id="341:3711">
              <span className="font-bold text-[#ff5b0a] text-[16px] sm:text-[22px] leading-[20px] sm:whitespace-nowrap">
                Kompetisi Aktif
              </span>
              <span className="font-medium text-[#ff5b0a] text-[11px] sm:text-[12px] leading-[16px] sm:whitespace-nowrap">
                Tayang di katalog mahasiswa
              </span>
            </div>
          </div>
        </div>
      </article>

      <article
        className="bg-white border border-[#e6e0db] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-between p-[16px] sm:p-[25px] rounded-[24px]"
        data-node-id="341:3717"
      >
        <div className="flex gap-[12px] sm:gap-[24px] items-center min-w-0">
          <div className="relative shrink-0 size-[56px] sm:size-[79px]" data-node-id="341:3719">
            <img alt="" className="block size-full" src={metricTeamsIcon} />
          </div>
          <div className="flex gap-[10px] sm:gap-[25px] items-center min-w-0" data-node-id="341:3721">
            <span
              className="font-['Outfit',sans-serif] font-semibold text-[#1d4ed8] text-[34px] sm:text-[50px] leading-[36px] tracking-[-0.2px] whitespace-nowrap"
              data-node-id="341:3723"
            >
              {totalTeamsFormedCount}
            </span>
            <div className="flex flex-col gap-[4px] items-start justify-center min-w-0" data-node-id="341:3724">
              <span className="font-bold text-[#1d4ed8] text-[16px] sm:text-[22px] leading-[20px] sm:whitespace-nowrap">
                Total Tim Terbentuk
              </span>
              <span className="font-medium text-[#1d4ed8] text-[11px] sm:text-[12px] leading-[16px] sm:whitespace-nowrap">
                {totalStudyProgramsLabel}
              </span>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
