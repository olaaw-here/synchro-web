import {
  inputCalendarGrayIcon,
  inputClockGrayIcon,
  inputPinGrayIcon,
  selectChevronDownIcon,
} from '@/assets';

export interface CreateCompetitionBasicCardProps {
  title: string;
  onTitleChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  mode: 'online' | 'offline';
  onModeChange: (value: 'online' | 'offline') => void;
  eventDate: string;
  onEventDateChange: (value: string) => void;
  eventTime: string;
  onEventTimeChange: (value: string) => void;
  locationOrPlatform: string;
  onLocationOrPlatformChange: (value: string) => void;
}

export function CreateCompetitionBasicCard({
  title,
  onTitleChange,
  category,
  onCategoryChange,
  mode,
  onModeChange,
  eventDate,
  onEventDateChange,
  eventTime,
  onEventTimeChange,
  locationOrPlatform,
  onLocationOrPlatformChange,
}: CreateCompetitionBasicCardProps) {
  return (
    <section
      className="bg-white border border-[#e6e0db] rounded-[24px] p-[28px] flex flex-col gap-[20px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]"
      aria-label="Informasi Dasar"
    >
      <div className="flex items-center gap-[10px]">
        <span className="size-[24px] rounded-full bg-[#ff5b0a] text-white text-[12px] font-bold flex items-center justify-center shrink-0">
          1
        </span>
        <h2 className="font-semibold text-[#231e1b] text-[16px]">Informasi Dasar</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[20px] gap-y-[16px]">
        <div className="flex flex-col gap-[6px]">
          <label htmlFor="comp-title" className="text-[12px] font-medium text-[#231e1b]">
            Nama Lomba <span className="text-[#ff5b0a]">*</span>
          </label>
          <input
            id="comp-title"
            type="text"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Masukkan nama lomba"
            className="h-[42px] bg-[#f5f3f1] border border-transparent rounded-[12px] px-[14px] text-[13px] text-[#231e1b] placeholder:text-[#9c948d] focus:outline-none focus:border-[#ff5b0a]"
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <label htmlFor="comp-category" className="text-[12px] font-medium text-[#231e1b]">
            Kategori Lomba <span className="text-[#ff5b0a]">*</span>
          </label>
          <div className="relative">
            <select
              id="comp-category"
              value={category}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full h-[42px] appearance-none bg-[#f5f3f1] border border-transparent rounded-[12px] pl-[14px] pr-[36px] text-[13px] text-[#231e1b] focus:outline-none focus:border-[#ff5b0a]"
            >
              <option value="">Pilih kategori lomba</option>
              <option value="teknologi">Teknologi</option>
              <option value="bisnis">Bisnis</option>
              <option value="desain">Desain</option>
              <option value="riset">Riset & Karya Tulis</option>
            </select>
            <img
              alt=""
              src={selectChevronDownIcon}
              className="pointer-events-none absolute right-[12px] top-1/2 -translate-y-1/2 size-[16px]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[8px]">
          <span className="text-[12px] font-medium text-[#231e1b]">
            Jenis Lomba <span className="text-[#ff5b0a]">*</span>
          </span>
          <div className="flex items-center gap-[20px] h-[42px]">
            <label className="inline-flex items-center gap-[8px] text-[13px] text-[#231e1b] cursor-pointer">
              <input
                type="radio"
                name="comp-mode"
                value="online"
                checked={mode === 'online'}
                onChange={() => onModeChange('online')}
                className="accent-[#ff5b0a] size-[16px]"
              />
              <span>Online</span>
            </label>
            <label className="inline-flex items-center gap-[8px] text-[13px] text-[#231e1b] cursor-pointer">
              <input
                type="radio"
                name="comp-mode"
                value="offline"
                checked={mode === 'offline'}
                onChange={() => onModeChange('offline')}
                className="accent-[#ff5b0a] size-[16px]"
              />
              <span>Offline</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-[6px]">
          <label htmlFor="comp-date" className="text-[12px] font-medium text-[#231e1b]">
            Tanggal Pelaksanaan <span className="text-[#ff5b0a]">*</span>
          </label>
          <div className="relative">
            <img
              alt=""
              src={inputCalendarGrayIcon}
              className="pointer-events-none absolute left-[12px] top-1/2 -translate-y-1/2 size-[16px]"
            />
            <input
              id="comp-date"
              type="text"
              value={eventDate}
              onChange={(e) => onEventDateChange(e.target.value)}
              placeholder="Pilih tanggal"
              className="w-full h-[42px] bg-[#f5f3f1] border border-transparent rounded-[12px] pl-[38px] pr-[14px] text-[13px] text-[#231e1b] placeholder:text-[#9c948d] focus:outline-none focus:border-[#ff5b0a]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[6px]">
          <label htmlFor="comp-time" className="text-[12px] font-medium text-[#231e1b]">
            Waktu Pelaksanaan <span className="text-[#ff5b0a]">*</span>
          </label>
          <div className="relative">
            <img
              alt=""
              src={inputClockGrayIcon}
              className="pointer-events-none absolute left-[12px] top-1/2 -translate-y-1/2 size-[16px]"
            />
            <input
              id="comp-time"
              type="text"
              value={eventTime}
              onChange={(e) => onEventTimeChange(e.target.value)}
              placeholder="Pilih waktu"
              className="w-full h-[42px] bg-[#f5f3f1] border border-transparent rounded-[12px] pl-[38px] pr-[14px] text-[13px] text-[#231e1b] placeholder:text-[#9c948d] focus:outline-none focus:border-[#ff5b0a]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[6px]">
          <label htmlFor="comp-location" className="text-[12px] font-medium text-[#231e1b]">
            Lokasi / Platform <span className="text-[#ff5b0a]">*</span>
          </label>
          <div className="relative">
            <img
              alt=""
              src={inputPinGrayIcon}
              className="pointer-events-none absolute left-[12px] top-1/2 -translate-y-1/2 size-[16px]"
            />
            <input
              id="comp-location"
              type="text"
              value={locationOrPlatform}
              onChange={(e) => onLocationOrPlatformChange(e.target.value)}
              placeholder="Masukkan lokasi atau platform"
              className="w-full h-[42px] bg-[#f5f3f1] border border-transparent rounded-[12px] pl-[38px] pr-[14px] text-[13px] text-[#231e1b] placeholder:text-[#9c948d] focus:outline-none focus:border-[#ff5b0a]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
