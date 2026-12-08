import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  calendarOrangeIcon,
  calendarSmallIcon,
  downloadDarkIcon,
  fileOrangeIcon,
  infoOrangeIcon,
  mapPinSmallIcon,
  paperPlaneWhiteIcon,
  starOrangeIcon,
  tabHadiahIcon,
  tabInfoWhiteIcon,
  tabKetentuanIcon,
  tabKontakIcon,
  trophyOrangeIcon,
  userOrangeIcon,
  usersOrangeIcon,
  usersSmallIcon,
} from '@/assets';
import { BackTopBar, OrganizationLayout } from '@/components';
import { useCompetitionDetail } from '@/hooks';
import { ROUTE_PATHS } from '@/routes/routePaths';
import { cn } from '@/utils';

type DetailTab = 'info' | 'ketentuan' | 'timeline' | 'hadiah' | 'kontak';

/**
 * Competition Detail page (Figma node 405:2735).
 * Connected to FE-06 / FE-07 scope in Synchro Frontend Plan.
 */
export function CompetitionDetailPage() {
  const { id = 'hackathon-kampus-nusantara-2027' } = useParams();
  const { data: detail, isLoading, error } = useCompetitionDetail(id);
  const [activeTab, setActiveTab] = useState<DetailTab>('info');

  if (isLoading) {
    return (
      <OrganizationLayout>
        <div className="py-[64px] text-center text-[14px] text-[#4a433e]">
          Memuat detail lomba...
        </div>
      </OrganizationLayout>
    );
  }

  if (error || !detail) {
    return (
      <OrganizationLayout>
        <div className="bg-white border border-[#e6e0db] rounded-[16px] p-[24px] text-[#cc2b02] text-[14px]">
          Gagal memuat detail lomba.
        </div>
      </OrganizationLayout>
    );
  }

  return (
    <OrganizationLayout>
      <BackTopBar backTo={ROUTE_PATHS.ORGANIZATION_COMPETITIONS} backLabel="Kembali ke daftar lomba" />

      <section className="bg-white border border-[#e6e0db] rounded-[24px] p-[24px] flex flex-col md:flex-row items-start md:items-center justify-between gap-[20px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col gap-[10px]">
          <span className="inline-flex w-fit items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-[#e3f5ea] text-[#177546] text-[12px] font-medium">
            <span className="size-[6px] rounded-full bg-[#177546]" />
            {detail.statusBadge}
          </span>
          <h1 className="font-['Outfit',sans-serif] font-bold text-[32px] leading-[38px] text-[#231e1b]">
            {detail.title}
          </h1>
          <p className="text-[14px] font-medium text-[#4a433e]">{detail.tagline}</p>
          <div className="flex flex-wrap items-center gap-[16px] pt-[4px] text-[13px] text-[#4a433e]">
            <span className="inline-flex items-center gap-[6px]">
              <img alt="" className="size-[15px]" src={calendarSmallIcon} />
              {detail.periodLabel}
            </span>
            <span className="inline-flex items-center gap-[6px]">
              <img alt="" className="size-[15px]" src={usersSmallIcon} />
              {detail.teamsCountLabel}
            </span>
            <span className="inline-flex items-center gap-[6px]">
              <img alt="" className="size-[15px]" src={mapPinSmallIcon} />
              {detail.formatLabel}
            </span>
          </div>
        </div>

        <div className="relative rounded-[16px] overflow-hidden border border-[#e6e0db] size-[148px] shrink-0">
          <img alt={detail.title} className="size-full object-cover" src={detail.posterSrc} />
        </div>
      </section>

      <div className="flex flex-wrap gap-[10px] items-center" role="tablist">
        {(
          [
            { key: 'info', label: 'Informasi Lomba', icon: tabInfoWhiteIcon },
            { key: 'ketentuan', label: 'Ketentuan', icon: tabKetentuanIcon },
            { key: 'timeline', label: 'Timeline', icon: calendarSmallIcon },
            { key: 'hadiah', label: 'Hadiah', icon: tabHadiahIcon },
            { key: 'kontak', label: 'Kontak', icon: tabKontakIcon },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-full text-[13px] font-medium transition-colors cursor-pointer',
              activeTab === tab.key
                ? 'bg-[#ff5b0a] text-white'
                : 'bg-white border border-[#e6e0db] text-[#4a433e] hover:bg-[#fefbfa]',
            )}
          >
            <img alt="" className="size-[15px]" src={tab.icon} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <section className="bg-white border border-[#e6e0db] rounded-[24px] p-[24px] grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-[24px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col gap-[16px]">
          <div className="flex items-center gap-[8px]">
            <img alt="" className="size-[18px]" src={infoOrangeIcon} />
            <h2 className="font-semibold text-[#231e1b] text-[16px]">Deskripsi Lomba</h2>
          </div>

          <div className="flex flex-col gap-[12px] text-[13px] leading-[21px] text-[#4a433e]">
            {detail.descriptionParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="flex flex-col gap-[12px] pt-[4px]">
            <div className="flex flex-col gap-[6px]">
              <div className="flex items-center gap-[6px] text-[12px] font-medium text-[#4a433e]">
                <img alt="" className="size-[14px]" src={userOrangeIcon} />
                <span>Kategori Lomba</span>
              </div>
              <span className="inline-flex w-fit px-[12px] py-[4px] rounded-full bg-[#fff5ec] border border-[#ffe2cc] text-[#ff5b0a] text-[12px] font-medium">
                {detail.categoryLabel}
              </span>
            </div>

            <div className="flex flex-col gap-[6px]">
              <div className="flex items-center gap-[6px] text-[12px] font-medium text-[#4a433e]">
                <img alt="" className="size-[14px]" src={starOrangeIcon} />
                <span>Format Pelaksanaan</span>
              </div>
              <span className="inline-flex w-fit px-[12px] py-[4px] rounded-full bg-[#fff5ec] border border-[#ffe2cc] text-[#ff5b0a] text-[12px] font-medium">
                {detail.executionFormatLabel}
              </span>
            </div>
          </div>
        </div>

        <aside className="bg-[#fff8f3] border border-[#ffe4d0] rounded-[20px] p-[20px] flex flex-col gap-[16px] h-fit">
          <div className="flex items-center gap-[8px]">
            <img alt="" className="size-[18px]" src={trophyOrangeIcon} />
            <h3 className="font-semibold text-[#231e1b] text-[14px]">Informasi Pendaftaran</h3>
          </div>

          <div className="flex flex-col gap-[12px] text-[12px]">
            <div className="flex items-start gap-[8px] pb-[10px] border-b border-[#ffe8d6]">
              <img alt="" className="size-[15px] mt-[2px]" src={calendarOrangeIcon} />
              <div className="flex flex-col">
                <span className="text-[#756c65]">Batas Akhir Pendaftaran</span>
                <span className="font-semibold text-[#231e1b] text-[13px]">
                  {detail.registrationDeadlineLabel}
                </span>
                <span className="text-[#4a433e]">{detail.registrationDeadlineTimeLabel}</span>
              </div>
            </div>

            <div className="flex items-start gap-[8px] pb-[10px] border-b border-[#ffe8d6]">
              <img alt="" className="size-[15px] mt-[2px]" src={calendarOrangeIcon} />
              <div className="flex flex-col">
                <span className="text-[#756c65]">Periode Pelaksanaan</span>
                <span className="font-semibold text-[#231e1b] text-[13px]">
                  {detail.periodLabel}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-[8px]">
              <img alt="" className="size-[15px] mt-[2px]" src={userOrangeIcon} />
              <div className="flex flex-col">
                <span className="text-[#756c65]">Nominal Biaya</span>
                <span className="font-semibold text-[#231e1b] text-[13px]">{detail.feeLabel}</span>
              </div>
            </div>
          </div>

          <a
            href={detail.registrationUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-[#ff5b0a] text-white inline-flex items-center justify-center gap-[8px] px-[18px] py-[11px] rounded-full text-[13px] font-semibold hover:bg-[#e85106] transition-colors"
          >
            <img alt="" className="size-[15px]" src={paperPlaneWhiteIcon} />
            <span>Daftar Sekarang</span>
          </a>
        </aside>
      </section>

      <section className="bg-white border border-[#e6e0db] rounded-[24px] p-[24px] flex flex-col gap-[20px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]">
        <div className="flex flex-col gap-[16px]">
          <div className="flex items-center gap-[8px]">
            <img alt="" className="size-[18px]" src={usersOrangeIcon} />
            <h2 className="font-semibold text-[#231e1b] text-[15px]">
              Ketentuan Tim & Pendaftaran
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-[20px]">
            <div className="grid grid-cols-2 gap-[12px]">
              <div className="flex flex-col gap-[6px]">
                <span className="text-[12px] text-[#4a433e]">Minimal Anggota / Tim</span>
                <div className="bg-[#f5f3f1] rounded-[12px] px-[14px] py-[10px] text-[13px] font-medium text-[#231e1b]">
                  {detail.minTeamSize}
                </div>
              </div>
              <div className="flex flex-col gap-[6px]">
                <span className="text-[12px] text-[#4a433e]">Maksimal Anggota / Tim</span>
                <div className="bg-[#f5f3f1] rounded-[12px] px-[14px] py-[10px] text-[13px] font-medium text-[#231e1b]">
                  {detail.maxTeamSize}
                </div>
              </div>
              <div className="flex flex-col gap-[6px]">
                <span className="text-[12px] text-[#4a433e]">Biaya Pendaftaran</span>
                <div className="bg-[#f5f3f1] rounded-[12px] px-[14px] py-[10px] text-[13px] font-medium text-[#231e1b]">
                  {detail.registrationFeeType}
                </div>
              </div>
              <div className="flex flex-col gap-[6px]">
                <span className="text-[12px] text-[#4a433e]">Nominal Biaya</span>
                <div className="bg-[#f5f3f1] rounded-[12px] px-[14px] py-[10px] text-[13px] font-medium text-[#231e1b]">
                  {detail.feeLabel}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-[8px]">
              <span className="text-[12px] text-[#4a433e]">Rekomendasi Role Tim Peserta</span>
              <div className="flex flex-wrap gap-[8px]">
                {detail.recommendedRoles.map((role) => (
                  <span
                    key={role}
                    className="px-[12px] py-[5px] rounded-full bg-[#fff1e6] text-[#cc4400] text-[12px] font-medium"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#f0ebe6] pt-[16px] flex flex-col gap-[14px]">
          <div className="flex items-center gap-[8px]">
            <img alt="" className="size-[18px]" src={calendarOrangeIcon} />
            <h2 className="font-semibold text-[#231e1b] text-[15px]">
              Jadwal, Poster & Tautan Resmi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px] text-[13px]">
            <div className="flex flex-col gap-[4px]">
              <span className="text-[12px] text-[#756c65]">Batas Akhir Pendaftaran</span>
              <span className="font-medium text-[#231e1b]">{detail.scheduleDeadline}</span>
            </div>
            <div className="flex flex-col gap-[4px]">
              <span className="text-[12px] text-[#756c65]">Tanggal Pengumuman Final</span>
              <span className="font-medium text-[#231e1b]">{detail.finalAnnouncementDate}</span>
            </div>
            <div className="flex flex-col gap-[4px]">
              <span className="text-[12px] text-[#756c65]">Tautan Guidebook / Juknis</span>
              <a
                href={detail.guidebookUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#ff5b0a] hover:underline break-all"
              >
                {detail.guidebookUrl}
              </a>
            </div>
            <div className="flex flex-col gap-[4px]">
              <span className="text-[12px] text-[#756c65]">Tautan Pendaftaran</span>
              <a
                href={detail.registrationUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#ff5b0a] hover:underline break-all"
              >
                {detail.registrationUrl}
              </a>
            </div>
          </div>

          <div className="bg-[#fff5ec] border border-[#ffe2cc] rounded-[16px] px-[16px] py-[14px] flex flex-wrap items-center justify-between gap-[12px]">
            <div className="flex items-center gap-[12px]">
              <div className="size-[36px] rounded-[10px] bg-white border border-[#ffe2cc] flex items-center justify-center shrink-0">
                <img alt="" className="size-[18px]" src={fileOrangeIcon} />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-[#231e1b] text-[13px]">
                  Unggah poster resmi kompetisi
                </span>
                <span className="text-[12px] text-[#756c65]">{detail.posterFileHint}</span>
              </div>
            </div>

            <button
              type="button"
              className="inline-flex items-center gap-[8px] px-[14px] py-[8px] rounded-[10px] border border-[#e6e0db] bg-white text-[#231e1b] text-[12px] font-medium hover:bg-[#fefbfa] transition-colors cursor-pointer"
            >
              <img alt="" className="size-[14px]" src={downloadDarkIcon} />
              <span>Lihat File</span>
            </button>
          </div>
        </div>
      </section>
    </OrganizationLayout>
  );
}
