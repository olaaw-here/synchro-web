import {
  checkCircleOrangeIcon,
  clockHistoryOrangeIcon,
  sendWhiteIcon,
  verificationFolderIllusIcon,
} from '@/assets';
import type { VerificationDocumentItem } from '@/types';

export interface VerificationInfoCardProps {
  documents: VerificationDocumentItem[];
  onResubmitClick?: () => void;
}

export function VerificationInfoCard({
  documents,
  onResubmitClick,
}: VerificationInfoCardProps) {
  return (
    <section
      className="bg-white border border-[#e6e0db] rounded-[24px] p-[33px] flex flex-col md:flex-row items-center justify-between gap-[32px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      aria-label="Informasi verifikasi lebih lanjut"
    >
      <div className="flex-1 flex flex-col gap-[16px] w-full max-w-[576px]">
        <div className="flex items-center gap-[8px]">
          <span className="relative shrink-0 size-[20px]">
            <img alt="" className="block size-full" src={clockHistoryOrangeIcon} />
          </span>
          <h3 className="font-semibold text-[#231e1b] text-[18px] leading-[26px]">
            Informasi Lebih Lanjut
          </h3>
        </div>

        <p className="text-[14px] leading-[20px] text-[#4a433e]">
          Jika ada perubahan data organisasi atau dokumen, silakan ajukan verifikasi ulang melalui
          tombol di bawah.
        </p>

        <ul className="flex flex-col gap-[12px]">
          {documents.map((doc) => (
            <li key={doc.id} className="flex flex-wrap items-center gap-[12px] text-[14px]">
              <span className="bg-[#ff5b0a] rounded-full size-[20px] flex items-center justify-center shrink-0">
                <img alt="" className="size-[12px]" src={checkCircleOrangeIcon} />
              </span>
              <span className="font-normal text-[#231e1b]">{doc.label}</span>
              <span className="px-[12px] py-[2px] rounded-full bg-[#e3f5ea] text-[#177546] text-[12px] font-medium">
                {doc.statusLabel}
              </span>
            </li>
          ))}
        </ul>

        <div className="border-t border-[#e6e0db] pt-[17px]">
          <button
            type="button"
            onClick={onResubmitClick}
            className="bg-[#ff5b0a] text-white inline-flex items-center justify-center gap-[8px] min-h-[44px] px-[24px] py-[12px] rounded-full text-[14px] font-medium hover:bg-[#e85106] transition-colors cursor-pointer"
          >
            <span className="relative shrink-0 size-[16px]">
              <img alt="" className="block size-full" src={sendWhiteIcon} />
            </span>
            <span>Ajukan Verifikasi</span>
          </button>
        </div>
      </div>

      <div className="shrink-0 w-[224px] h-[176px] flex items-center justify-center pr-[8px]">
        <img alt="" className="size-full object-contain" src={verificationFolderIllusIcon} />
      </div>
    </section>
  );
}
