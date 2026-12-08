import {
  closeXGrayIcon,
  editorLinkIcon,
  editorListUlIcon,
  infoOrangeFilledIcon,
  sendWhiteIcon,
  uploadOrangeCloudIcon,
} from '@/assets';

export interface CreateCompetitionExtraCardProps {
  description: string;
  onDescriptionChange: (value: string) => void;
  posterPreviewUrl: string | null;
  onPosterSelect: (file: File | null) => void;
  onCancelClick: () => void;
}

export function CreateCompetitionExtraCard({
  description,
  onDescriptionChange,
  posterPreviewUrl,
  onPosterSelect,
  onCancelClick,
}: CreateCompetitionExtraCardProps) {
  return (
    <section
      className="bg-white border border-[#e6e0db] rounded-[24px] p-[28px] flex flex-col gap-[20px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04)]"
      aria-label="Informasi Tambahan"
    >
      <div className="flex items-center gap-[10px]">
        <span className="size-[24px] rounded-full bg-[#ff5b0a] text-white text-[12px] font-bold flex items-center justify-center shrink-0">
          3
        </span>
        <h2 className="font-semibold text-[#231e1b] text-[16px]">Informasi Tambahan</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-[20px]">
        <div className="flex flex-col gap-[6px]">
          <label htmlFor="comp-desc" className="text-[12px] font-medium text-[#231e1b]">
            Deskripsi Lomba <span className="text-[#ff5b0a]">*</span>
          </label>
          <div className="border border-[#e6e0db] rounded-[14px] overflow-hidden bg-[#f5f3f1]">
            <div className="flex items-center gap-[16px] px-[14px] py-[10px] border-b border-[#e6e0db] bg-[#f5f3f1] text-[#4a433e] text-[13px]">
              <button type="button" className="font-bold hover:text-[#231e1b] cursor-pointer">
                B
              </button>
              <button type="button" className="italic hover:text-[#231e1b] cursor-pointer">
                I
              </button>
              <button type="button" className="underline hover:text-[#231e1b] cursor-pointer">
                U
              </button>
              <button type="button" aria-label="Daftar" className="cursor-pointer">
                <img alt="" className="size-[14px]" src={editorListUlIcon} />
              </button>
              <button type="button" aria-label="Tautan" className="cursor-pointer">
                <img alt="" className="size-[14px]" src={editorLinkIcon} />
              </button>
            </div>
            <textarea
              id="comp-desc"
              maxLength={1000}
              rows={5}
              value={description}
              onChange={(e) => onDescriptionChange(e.target.value)}
              placeholder="Tuliskan deskripsi singkat mengenai lomba..."
              className="w-full bg-[#f5f3f1] p-[14px] text-[13px] text-[#231e1b] placeholder:text-[#9c948d] resize-none focus:outline-none"
            />
          </div>
          <div className="text-right text-[11px] text-[#756c65]">{description.length}/1000</div>
        </div>

        <div className="flex flex-col gap-[10px]">
          <span className="text-[12px] font-medium text-[#231e1b]">
            Poster Lomba <span className="text-[#ff5b0a]">*</span>
          </span>

          <label className="bg-[#fff5ec] border border-dashed border-[#ffb58a] rounded-[14px] p-[18px] flex flex-col items-center justify-center gap-[4px] text-center cursor-pointer hover:bg-[#ffefe0] transition-colors">
            <input
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={(e) => onPosterSelect(e.target.files?.[0] ?? null)}
            />
            <img alt="" className="size-[22px] mb-[2px]" src={uploadOrangeCloudIcon} />
            <span className="text-[12px] font-semibold text-[#231e1b]">Klik untuk mengunggah</span>
            <span className="text-[11px] text-[#756c65]">Format: JPG, PNG (Max. 5MB)</span>
          </label>

          <div className="relative h-[86px] bg-white border border-[#e6e0db] rounded-[14px] overflow-hidden flex items-center justify-center">
            {posterPreviewUrl ? (
              <img
                alt="Preview poster lomba"
                className="size-full object-cover"
                src={posterPreviewUrl}
              />
            ) : (
              <span className="text-[11px] text-[#9c948d]">Pratinjau poster</span>
            )}
            <button
              type="button"
              aria-label="Hapus poster"
              onClick={() => onPosterSelect(null)}
              className="absolute top-[8px] right-[8px] size-[22px] rounded-full bg-[#f3efec] flex items-center justify-center hover:bg-[#e6e0db] cursor-pointer"
            >
              <img alt="" className="size-[12px]" src={closeXGrayIcon} />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#fff5ec] border border-[#ffe2cc] rounded-[14px] px-[16px] py-[12px] flex items-center gap-[10px]">
        <img alt="" className="size-[18px] shrink-0" src={infoOrangeFilledIcon} />
        <p className="text-[12px] leading-[18px] text-[#4a433e]">
          Informasi yang sudah diisi akan ditinjau oleh tim Synchro sebelum dipublikasikan.
        </p>
      </div>

      <div className="flex items-center justify-end gap-[12px] pt-[4px]">
        <button
          type="button"
          onClick={onCancelClick}
          className="px-[20px] py-[10px] rounded-full border border-[#e6e0db] bg-white text-[#4a433e] text-[13px] font-medium hover:bg-[#fefbfa] transition-colors cursor-pointer"
        >
          Batal
        </button>
        <button
          type="submit"
          className="bg-[#ff5b0a] text-white inline-flex items-center gap-[8px] px-[22px] py-[10px] rounded-full text-[13px] font-semibold hover:bg-[#e85106] transition-colors cursor-pointer"
        >
          <img alt="" className="size-[15px]" src={sendWhiteIcon} />
          <span>Publikasikan Lomba</span>
        </button>
      </div>
    </section>
  );
}
