import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { orgAvatarImg, plusWhiteIcon, searchCircleIcon } from '@/assets';
import {
  CompetitionFilterTabs,
  MyCompetitionCard,
  OrganizationLayout,
  type CompetitionTabKey,
} from '@/components';
import { useMyCompetitions } from '@/hooks';
import { ROUTE_PATHS } from '@/routes/routePaths';

/**
 * "Lomba Saya" page (Figma node 391:1907).
 * Connected to FE-06 / FE-07 / FE-11 scope in Synchro Frontend Plan.
 */
export function MyCompetitionsPage() {
  const { data: competitions, isLoading, error } = useMyCompetitions();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<CompetitionTabKey>('active');

  const counts = useMemo(
    () => ({
      active: competitions.filter((c) => c.statusBadge === 'Sedang Berlangsung').length || 3,
      upcoming: competitions.filter((c) => c.statusBadge === 'Akan Datang').length,
      ended: competitions.filter((c) => c.statusBadge === 'Selesai').length || 4,
    }),
    [competitions],
  );

  const filteredCompetitions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return competitions;
    return competitions.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.organizerName.toLowerCase().includes(q),
    );
  }, [competitions, searchQuery]);

  return (
    <OrganizationLayout>
      <header className="flex flex-wrap items-center justify-between gap-[16px] w-full">
        <div className="backdrop-blur-[2px] bg-[rgba(255,255,255,0.92)] border border-white h-[44px] rounded-[50px] w-full max-w-[398px] flex items-center pl-[8px] pr-[16px] gap-[8px]">
          <span className="relative shrink-0 size-[31px]">
            <img alt="" className="block size-full" src={searchCircleIcon} />
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari Lomba saya"
            aria-label="Cari Lomba saya"
            className="w-full bg-transparent text-[14px] font-medium leading-[24px] text-[#231e1b] placeholder:text-[rgba(0,0,0,0.26)] focus:outline-none"
          />
        </div>

        <div className="bg-white border border-[#e6e0db] flex gap-[12px] items-center pl-[28px] pr-[13px] py-[7px] rounded-full shrink-0">
          <div className="flex flex-col items-end justify-center text-right">
            <span className="font-semibold text-[#272727] text-[14px] leading-[20px] whitespace-nowrap">
              HIMASIFO UPNVJT
            </span>
            <span className="font-medium text-[#4a433e] text-[12px] leading-[16px] whitespace-nowrap">
              ORAGANISASI
            </span>
          </div>
          <div className="relative rounded-full shrink-0 size-[38px] overflow-hidden">
            <img alt="HIMASIFO UPNVJT" className="size-full object-cover" src={orgAvatarImg} />
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-[16px]">
        <div className="flex flex-col gap-[4px]">
          <h1 className="font-['Outfit',sans-serif] font-bold text-[32px] leading-[38px] text-[#231e1b]">
            Lomba Saya
          </h1>
          <p className="text-[14px] leading-[20px] text-[#4a433e]">
            Kelola dan pantau seluruh kompetisi yang kamu publikasikan.
          </p>
        </div>

        <Link
          to={ROUTE_PATHS.ORGANIZATION_COMPETITION_CREATE}
          className="bg-[#ff5b0a] text-white inline-flex items-center gap-[8px] px-[20px] py-[10px] rounded-full text-[13px] font-semibold shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] hover:bg-[#e85106] transition-colors"
        >
          <span className="relative shrink-0 size-[16px]">
            <img alt="" className="block size-full" src={plusWhiteIcon} />
          </span>
          <span>Publikasikan Lomba</span>
        </Link>
      </div>

      <CompetitionFilterTabs activeTab={activeTab} onTabChange={setActiveTab} counts={counts} />

      {isLoading ? (
        <div className="py-[48px] text-center text-[14px] text-[#4a433e]">
          Memuat daftar lomba...
        </div>
      ) : error ? (
        <div className="bg-white border border-[#e6e0db] rounded-[16px] p-[24px] text-[#cc2b02] text-[14px]">
          Gagal memuat daftar lomba.
        </div>
      ) : (
        <section
          className="grid grid-cols-1 md:grid-cols-2 gap-[20px] w-full"
          aria-label="Daftar lomba organisasi"
        >
          {filteredCompetitions.map((competition) => (
            <MyCompetitionCard key={competition.id} competition={competition} />
          ))}
        </section>
      )}
    </OrganizationLayout>
  );
}
