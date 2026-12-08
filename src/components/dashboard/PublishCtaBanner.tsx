import { Link } from 'react-router-dom';
import { chevronRightOrangeIcon, heroLoudspeaker3dImg } from '@/assets';
import { ROUTE_PATHS } from '@/routes/routePaths';

export function PublishCtaBanner() {
  return (
    <section
      className="flex flex-wrap items-center justify-between gap-[16px] overflow-hidden px-[32px] py-[24px] rounded-[24px] w-full"
      data-node-id="341:3829"
      aria-label="Ajakan publikasi kompetisi"
      style={{
        backgroundImage:
          'linear-gradient(16.38712289975271deg, rgb(123, 42, 85) 0%, rgb(227, 98, 58) 56.31%, rgb(253, 176, 69) 100%)',
      }}
    >
      <div className="flex gap-[24px] items-center" data-node-id="341:3830">
        <div className="overflow-hidden relative shrink-0 size-[64px]" data-node-id="341:3831">
          <div className="absolute flex items-center justify-center left-[-3px] size-[71px] top-[-4px]">
            <div className="-scale-y-100 rotate-180">
              <div className="relative size-[71px]">
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src={heroLoudspeaker3dImg}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[4px] items-start" data-node-id="341:3833">
          <h2 className="font-['Outfit',sans-serif] font-semibold text-[22px] leading-[28px] text-white">
            Siap mengadakan kompetisi berikutnya?
          </h2>
          <p className="font-normal text-[#fff5ec] text-[14px] leading-[20px]">
            Publikasikan lomba dan temukan tim terbaik dari seluruh mahasiswa.
          </p>
        </div>
      </div>

      <Link
        to={ROUTE_PATHS.ORGANIZATION_COMPETITION_CREATE}
        className="bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] inline-flex gap-[8px] items-center min-h-[44px] px-[24px] py-[12px] rounded-full shrink-0 hover:bg-[#fff5ec] transition-colors"
        data-node-id="341:3838"
      >
        <span className="font-medium text-[#ff5b0a] text-[14px] leading-[20px] whitespace-nowrap">
          Publikasikan Lomba
        </span>
        <span className="relative shrink-0 size-[16px]">
          <img alt="" className="block size-full" src={chevronRightOrangeIcon} />
        </span>
      </Link>
    </section>
  );
}
