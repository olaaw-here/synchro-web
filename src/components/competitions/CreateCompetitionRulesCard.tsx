import {
  calendarOrangeSmIcon,
  inputCalendarGrayIcon,
  inputLinkGrayIcon,
  selectChevronDownSmIcon,
} from '@/assets';
import { cn } from '@/utils';

const ROLE_OPTIONS = [
  'UI/UX Designer',
  'Pitching',
  'Frontend Dev',
  'Backend Dev',
  'Business Analyst',
  'Product Manager',
];

export interface CreateCompetitionRulesCardProps {
  minTeamSize: string;
  onMinTeamSizeChange: (value: string) => void;
  maxTeamSize: string;
  onMaxTeamSizeChange: (value: string) => void;
  feeType: string;
  onFeeTypeChange: (value: string) => void;
  feeAmount: string;
  onFeeAmountChange: (value: string) => void;
  selectedRoles: string[];
  onToggleRole: (role: string) => void;
  registrationDeadline: string;
  onRegistrationDeadlineChange: (value: string) => void;
  finalAnnouncementDate: string;
  onFinalAnnouncementDateChange: (value: string) => void;
  guidebookUrl: string;
  onGuidebookUrlChange: (value: string) => void;
  registrationUrl: string;
  onRegistrationUrlChange: (value: string) => void;
}

export function CreateCompetitionRulesCard({
  minTeamSize,
  onMinTeamSizeChange,
  maxTeamSize,
  onMaxTeamSizeChange,
  feeType,
  onFeeTypeChange,
  feeAmount,
  onFeeAmountChange,
  selectedRoles,
  onToggleRole,
  registrationDeadline,
  onRegistrationDeadlineChange,
  finalAnnouncementDate,
  onFinalAnnouncementDateChange,
  guidebookUrl,
  onGuidebookUrlChange,
  registrationUrl,
  onRegistrationUrlChange,
}: CreateCompetitionRulesCardProps) {
  return (
    <section
      className="bg-white border border-[#e6e0db] rounded-[24px] p-[28px] flex flex-col gap-[24px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]"
      aria-label="Ketentuan Tim dan Pendaftaran"
    >
      <div className="flex items-center gap-[10px]">
        <span className="size-[24px] rounded-full bg-[#ff5b0a] text-white text-[12px] font-bold flex items-center justify-center shrink-0">
          2
        </span>
        <h2 className="font-semibold text-[#231e1b] text-[16px]">Ketentuan Tim & Pendaftaran</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-[24px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
          <div className="flex flex-col gap-[6px]">
            <label htmlFor="min-team" className="text-[12px] font-medium text-[#231e1b]">
              Minimal Anggota / Tim <span className="text-[#ff5b0a]">*</span>
            </label>
            <input
              id="min-team"
              type="number"
              min={1}
              value={minTeamSize}
              onChange={(e) => onMinTeamSizeChange(e.target.value)}
              className="h-[42px] bg-[#f5f3f1] rounded-[12px] px-[14px] text-[13px] text-[#231e1b] focus:outline-none focus:ring-1 focus:ring-[#ff5b0a]"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="max-team" className="text-[12px] font-medium text-[#231e1b]">
              Maksimal Anggota / Tim <span className="text-[#ff5b0a]">*</span>
            </label>
            <input
              id="max-team"
              type="number"
              min={1}
              value={maxTeamSize}
              onChange={(e) => onMaxTeamSizeChange(e.target.value)}
              className="h-[42px] bg-[#f5f3f1] rounded-[12px] px-[14px] text-[13px] text-[#231e1b] focus:outline-none focus:ring-1 focus:ring-[#ff5b0a]"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="fee-type" className="text-[12px] font-medium text-[#231e1b]">
              Biaya Pendaftaran
            </label>
            <div className="relative">
              <select
                id="fee-type"
                value={feeType}
                onChange={(e) => onFeeTypeChange(e.target.value)}
                className="w-full h-[42px] appearance-none bg-[#f5f3f1] rounded-[12px] pl-[14px] pr-[36px] text-[13px] text-[#231e1b] focus:outline-none focus:ring-1 focus:ring-[#ff5b0a]"
              >
                <option value="Gratis">Gratis</option>
                <option value="Berbayar">Berbayar</option>
              </select>
              <img
                alt=""
                src={selectChevronDownSmIcon}
                className="pointer-events-none absolute right-[12px] top-1/2 -translate-y-1/2 size-[14px]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="fee-amount" className="text-[12px] font-medium text-[#231e1b]">
              Nominal Biaya
            </label>
            <input
              id="fee-amount"
              type="text"
              value={feeAmount}
              onChange={(e) => onFeeAmountChange(e.target.value)}
              className="h-[42px] bg-[#f5f3f1] rounded-[12px] px-[14px] text-[13px] text-[#231e1b] focus:outline-none focus:ring-1 focus:ring-[#ff5b0a]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[8px]">
          <span className="text-[12px] font-medium text-[#231e1b]">
            Rekomendasi Role Tim Peserta
          </span>
          <div className="flex flex-wrap gap-[8px]">
            {ROLE_OPTIONS.map((role) => {
              const active = selectedRoles.includes(role);
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => onToggleRole(role)}
                  className={cn(
                    'px-[12px] py-[6px] rounded-full text-[12px] font-medium transition-colors cursor-pointer',
                    active
                      ? 'bg-[#ff5b0a] text-white'
                      : 'bg-[#fff5ec] border border-[#ffe2cc] text-[#cc4400] hover:bg-[#ffead9]',
                  )}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-[#f0ebe6] pt-[20px] flex flex-col gap-[16px]">
        <div className="flex items-center gap-[8px]">
          <img alt="" className="size-[18px]" src={calendarOrangeSmIcon} />
          <h3 className="font-semibold text-[#231e1b] text-[14px]">
            Jadwal, Poster & Tautan Resmi
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[20px] gap-y-[16px]">
          <div className="flex flex-col gap-[6px]">
            <label htmlFor="reg-deadline" className="text-[12px] font-medium text-[#231e1b]">
              Batas Akhir Pendaftaran
            </label>
            <div className="relative">
              <img
                alt=""
                src={inputCalendarGrayIcon}
                className="pointer-events-none absolute left-[12px] top-1/2 -translate-y-1/2 size-[16px]"
              />
              <input
                id="reg-deadline"
                type="text"
                value={registrationDeadline}
                onChange={(e) => onRegistrationDeadlineChange(e.target.value)}
                className="w-full h-[42px] bg-[#f5f3f1] rounded-[12px] pl-[38px] pr-[14px] text-[13px] text-[#231e1b] focus:outline-none focus:ring-1 focus:ring-[#ff5b0a]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="final-announcement" className="text-[12px] font-medium text-[#231e1b]">
              Tanggal Pengumuman Final
            </label>
            <div className="relative">
              <img
                alt=""
                src={inputCalendarGrayIcon}
                className="pointer-events-none absolute left-[12px] top-1/2 -translate-y-1/2 size-[16px]"
              />
              <input
                id="final-announcement"
                type="text"
                value={finalAnnouncementDate}
                onChange={(e) => onFinalAnnouncementDateChange(e.target.value)}
                className="w-full h-[42px] bg-[#f5f3f1] rounded-[12px] pl-[38px] pr-[14px] text-[13px] text-[#231e1b] focus:outline-none focus:ring-1 focus:ring-[#ff5b0a]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="guidebook-url" className="text-[12px] font-medium text-[#231e1b]">
              Tautan Guidebook / Juknis
            </label>
            <div className="relative">
              <img
                alt=""
                src={inputLinkGrayIcon}
                className="pointer-events-none absolute left-[12px] top-1/2 -translate-y-1/2 size-[16px]"
              />
              <input
                id="guidebook-url"
                type="url"
                value={guidebookUrl}
                onChange={(e) => onGuidebookUrlChange(e.target.value)}
                className="w-full h-[42px] bg-[#f5f3f1] rounded-[12px] pl-[38px] pr-[14px] text-[13px] text-[#231e1b] focus:outline-none focus:ring-1 focus:ring-[#ff5b0a]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="reg-url" className="text-[12px] font-medium text-[#231e1b]">
              Tautan Pendaftaran
            </label>
            <div className="relative">
              <img
                alt=""
                src={inputLinkGrayIcon}
                className="pointer-events-none absolute left-[12px] top-1/2 -translate-y-1/2 size-[16px]"
              />
              <input
                id="reg-url"
                type="url"
                value={registrationUrl}
                onChange={(e) => onRegistrationUrlChange(e.target.value)}
                className="w-full h-[42px] bg-[#f5f3f1] rounded-[12px] pl-[38px] pr-[14px] text-[13px] text-[#231e1b] focus:outline-none focus:ring-1 focus:ring-[#ff5b0a]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
