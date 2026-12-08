import {
  buildingOrangeIcon,
  checkGreenSmIcon,
  editPencilIcon,
  mailGrayIcon,
  userGrayIcon,
} from '@/assets';
import type { OrganizationProfileView } from '@/types';

export interface OrganizationProfileHeaderCardProps {
  profile: OrganizationProfileView;
  onEditClick?: () => void;
}

export function OrganizationProfileHeaderCard({
  profile,
  onEditClick,
}: OrganizationProfileHeaderCardProps) {
  return (
    <section
      className="bg-white border border-[#e6e0db] rounded-[24px] p-[28px] flex flex-col gap-[24px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]"
      aria-label="Informasi utama organisasi"
    >
      <div className="flex flex-wrap items-start justify-between gap-[16px]">
        <div className="flex items-center gap-[20px]">
          <div className="relative size-[84px] rounded-full overflow-hidden border border-[#e6e0db] shrink-0">
            <img
              alt={profile.organizationName}
              className="size-full object-cover"
              src={profile.avatarSrc}
            />
          </div>

          <div className="flex flex-col gap-[4px]">
            <span className="inline-flex w-fit items-center gap-[6px] px-[10px] py-[3px] rounded-full bg-[#e3f5ea] text-[#177546] text-[11px] font-medium">
              <span className="relative shrink-0 size-[12px]">
                <img alt="" className="block size-full" src={checkGreenSmIcon} />
              </span>
              Terverifikasi
            </span>
            <h1 className="font-['Outfit',sans-serif] font-bold text-[24px] leading-[30px] text-[#231e1b]">
              {profile.organizationName}
            </h1>
            <p className="text-[13px] text-[#756c65]">{profile.shortSubtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onEditClick}
          className="inline-flex items-center gap-[8px] px-[16px] py-[8px] rounded-full border border-[#e6e0db] bg-white text-[#231e1b] text-[13px] font-medium hover:bg-[#fefbfa] transition-colors cursor-pointer"
        >
          <span className="relative shrink-0 size-[14px]">
            <img alt="" className="block size-full" src={editPencilIcon} />
          </span>
          <span>Ubah Profil</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] pt-[4px] border-t border-[#f3efec]">
        <div className="flex flex-col gap-[16px] pt-[12px]">
          <div className="flex items-start gap-[10px]">
            <span className="relative shrink-0 size-[16px] mt-[2px]">
              <img alt="" className="block size-full" src={buildingOrangeIcon} />
            </span>
            <div className="flex flex-col gap-[2px]">
              <span className="text-[11px] font-medium text-[#756c65]">Institusi / Kampus</span>
              <span className="text-[13px] font-medium text-[#231e1b]">
                {profile.institutionName}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-[10px]">
            <span className="relative shrink-0 size-[16px] mt-[2px]">
              <img alt="" className="block size-full" src={mailGrayIcon} />
            </span>
            <div className="flex flex-col gap-[2px]">
              <span className="text-[11px] font-medium text-[#756c65]">Email Resmi Panitia</span>
              <span className="text-[13px] font-medium text-[#231e1b]">{profile.officialEmail}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[16px] pt-[12px] md:border-l md:border-[#f3efec] md:pl-[24px]">
          <div className="flex items-start gap-[10px]">
            <span className="relative shrink-0 size-[16px] mt-[2px]">
              <img alt="" className="block size-full" src={userGrayIcon} />
            </span>
            <div className="flex flex-col gap-[2px]">
              <span className="text-[11px] font-medium text-[#756c65]">Penanggung Jawab</span>
              <span className="text-[13px] font-medium text-[#231e1b]">{profile.picName}</span>
              <span className="text-[12px] text-[#4a433e]">{profile.picRole}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-[6px] pt-[4px] border-t border-[#f3efec]">
        <span className="text-[12px] font-semibold text-[#231e1b] pt-[8px]">
          Deskripsi Singkat Organisasi
        </span>
        <p className="text-[13px] leading-[20px] text-[#4a433e]">{profile.bio}</p>
      </div>
    </section>
  );
}
