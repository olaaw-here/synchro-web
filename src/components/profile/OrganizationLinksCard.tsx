import {
  externalLinkDarkIcon,
  fileTextOrangeIcon,
  globePurpleIcon,
  infoOrangeFilledIcon,
  instagramPinkIcon,
  linkGrayIcon,
} from '@/assets';
import type { OrganizationProfileView } from '@/types';

export interface OrganizationLinksCardProps {
  profile: OrganizationProfileView;
}

export function OrganizationLinksCard({ profile }: OrganizationLinksCardProps) {
  return (
    <section
      className="bg-white border border-[#e6e0db] rounded-[24px] p-[24px] flex flex-col gap-[18px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]"
      aria-label="Tautan resmi dan dokumen organisasi"
    >
      <div className="flex flex-col gap-[8px]">
        <div className="flex items-center gap-[8px]">
          <span className="relative shrink-0 size-[18px]">
            <img alt="" className="block size-full" src={globePurpleIcon} />
          </span>
          <h2 className="font-semibold text-[#231e1b] text-[14px]">Tautan Resmi</h2>
        </div>
        <div className="flex flex-wrap items-center gap-[12px]">
          <div className="flex-1 min-w-[240px] bg-[#f7f5f3] border border-[#ece7e2] rounded-[12px] px-[14px] py-[10px] flex items-center gap-[10px]">
            <span className="relative shrink-0 size-[16px]">
              <img alt="" className="block size-full" src={linkGrayIcon} />
            </span>
            <span className="text-[13px] text-[#231e1b] truncate">{profile.officialUrl}</span>
          </div>
          <a
            href={profile.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[8px] px-[16px] py-[10px] rounded-[12px] border border-[#e6e0db] bg-white text-[13px] font-medium text-[#231e1b] hover:bg-[#fefbfa] transition-colors shrink-0"
          >
            <span>Buka Tautan</span>
            <span className="relative shrink-0 size-[14px]">
              <img alt="" className="block size-full" src={externalLinkDarkIcon} />
            </span>
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-[8px]">
        <div className="flex items-center gap-[8px]">
          <span className="relative shrink-0 size-[18px]">
            <img alt="" className="block size-full" src={instagramPinkIcon} />
          </span>
          <h2 className="font-semibold text-[#231e1b] text-[14px]">Instagram / Media Sosial</h2>
        </div>
        <div className="flex flex-wrap items-center gap-[12px]">
          <div className="flex-1 min-w-[240px] bg-[#f7f5f3] border border-[#ece7e2] rounded-[12px] px-[14px] py-[10px] flex items-center gap-[10px]">
            <span className="relative shrink-0 size-[16px]">
              <img alt="" className="block size-full" src={linkGrayIcon} />
            </span>
            <span className="text-[13px] text-[#231e1b] truncate">{profile.instagramUrl}</span>
          </div>
          <a
            href={profile.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[8px] px-[16px] py-[10px] rounded-[12px] border border-[#e6e0db] bg-white text-[13px] font-medium text-[#231e1b] hover:bg-[#fefbfa] transition-colors shrink-0"
          >
            <span>Buka Tautan</span>
            <span className="relative shrink-0 size-[14px]">
              <img alt="" className="block size-full" src={externalLinkDarkIcon} />
            </span>
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-[8px]">
        <div className="flex items-center gap-[8px]">
          <span className="relative shrink-0 size-[18px]">
            <img alt="" className="block size-full" src={fileTextOrangeIcon} />
          </span>
          <h2 className="font-semibold text-[#231e1b] text-[14px]">Tautan Surat Tugas / SK Panitia (PDF)</h2>
        </div>
        <div className="flex flex-wrap items-center gap-[12px]">
          <div className="flex-1 min-w-[240px] bg-[#f7f5f3] border border-[#ece7e2] rounded-[12px] px-[14px] py-[10px] flex items-center gap-[10px]">
            <span className="px-[6px] py-[2px] rounded bg-[#ffe4ea] text-[#e11d48] text-[10px] font-bold shrink-0">
              PDF
            </span>
            <span className="text-[13px] text-[#231e1b] truncate">{profile.skUrl}</span>
          </div>
          <a
            href={profile.skUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[8px] px-[16px] py-[10px] rounded-[12px] border border-[#e6e0db] bg-white text-[13px] font-medium text-[#231e1b] hover:bg-[#fefbfa] transition-colors shrink-0"
          >
            <span>Buka PDF</span>
            <span className="relative shrink-0 size-[14px]">
              <img alt="" className="block size-full" src={externalLinkDarkIcon} />
            </span>
          </a>
        </div>
      </div>

      <div className="bg-[#fff5ec] border border-[#ffe2cc] rounded-[14px] px-[16px] py-[12px] flex items-center gap-[10px]">
        <span className="relative shrink-0 size-[18px]">
          <img alt="" className="block size-full" src={infoOrangeFilledIcon} />
        </span>
        <p className="text-[12px] leading-[18px] text-[#4a433e]">
          Pastikan data organisasi selalu diperbarui agar tetap dapat berpartisipasi dalam publikasi
          kompetisi di Synchro.
        </p>
      </div>
    </section>
  );
}
