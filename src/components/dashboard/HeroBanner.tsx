import { Link } from 'react-router-dom';
import {
  chevronRightWhiteIcon,
  heroCalendar3dImg,
  heroCalendarOverlayImg,
  heroLoudspeaker3dImg,
  infoCircleIcon,
} from '@/assets';
import { ROUTE_PATHS } from '@/routes/routePaths';

export function HeroBanner() {
  return (
    <section
      className="flex flex-col xl:flex-row items-center justify-between pt-[8px] w-full gap-[24px]"
      data-node-id="341:3683"
      aria-label="Ringkasan dasbor organisasi"
    >
      <div className="flex flex-col gap-[16px] items-start w-full max-w-[538px]" data-node-id="341:3684">
        <h1
          className="font-['Outfit',sans-serif] font-bold text-[#231e1b] text-[40px] leading-[44px] tracking-[-0.4px]"
          data-node-id="341:3686"
        >
          Kelola <span className="text-[#ff5b0a]">publikasi kompetisi</span>
          <br />
          dan jangkau talenta
          <br />
          mahasiswa lintas kampus.
        </h1>

        <div className="flex flex-col gap-[12px] items-start pt-[4px]" data-node-id="341:3687">
          <Link
            to={ROUTE_PATHS.ORGANIZATION_COMPETITION_CREATE}
            className="bg-[#ff5b0a] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] inline-flex gap-[8px] items-center min-h-[44px] px-[24px] py-[12px] rounded-full hover:bg-[#e85106] transition-colors"
            data-node-id="341:3688"
          >
            <span className="font-bold text-[14px] leading-[20px] text-white whitespace-nowrap">
              Publikasikan Lomba
            </span>
            <span className="relative shrink-0 size-[16px]">
              <img alt="" className="block size-full" src={chevronRightWhiteIcon} />
            </span>
          </Link>

          <div className="flex gap-[8px] items-center" data-node-id="341:3693">
            <span className="relative shrink-0 size-[16px]">
              <img alt="" className="block size-full" src={infoCircleIcon} />
            </span>
            <p className="font-normal text-[#4a433e] text-[13px] leading-[20px]">
              Organisasi harus diverifikasi administrator sebelum bisa mempublikasikan lomba.
            </p>
          </div>
        </div>
      </div>

      <div
        className="flex h-[286px] items-center justify-end relative shrink-0 w-full max-w-[407px]"
        data-node-id="341:3698"
      >
        <div
          className="grid grid-cols-[max-content] grid-rows-[max-content] relative shrink-0"
          data-node-id="341:3699"
        >
          <div
            className="col-start-1 row-start-1 h-[273.396px] ml-[108.91px] mt-0 relative w-[271.085px]"
            data-node-id="341:3700"
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                alt=""
                className="absolute h-[133.52%] left-[-35.65%] max-w-none top-[-14.65%] w-[179.55%]"
                src={heroCalendar3dImg}
              />
            </div>
          </div>
          <div
            className="col-start-1 row-start-1 h-[273.396px] ml-[108.91px] mt-0 relative w-[271.085px]"
            data-node-id="341:3701"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src={heroCalendarOverlayImg}
            />
          </div>
          <div
            className="col-start-1 row-start-1 h-[271.499px] ml-0 mt-[59px] relative w-[270.672px]"
            data-node-id="341:3702"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src={heroLoudspeaker3dImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
