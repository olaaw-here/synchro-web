import Icon from '@/components/ui/Icon'
import { assets } from '@/utils/assets'

export default function DashboardFooter({ simple = false }) {
  return (
    <footer className="relative mt-[61px] overflow-hidden bg-[#231e1b] text-white">
      {!simple && (
        <>
          <span className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-[rgba(163,58,98,0.4)] blur-[40px]" />
          <span className="pointer-events-none absolute -bottom-12 -right-8 h-52 w-52 rounded-full bg-[rgba(163,58,98,0.45)] blur-[40px]" />
        </>
      )}

      <div className="relative mx-auto flex max-w-[1040px] flex-col gap-8 px-12 py-8 max-[640px]:px-5">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-4 flex flex-col gap-3 max-[1023px]:col-span-full">
            <img src={assets.logoMarkWhite} alt="Synchro" width={114} height={29} className="block" />
            <p className="max-w-[320px] text-[14px] leading-5 text-white/80">Platform kolaborasi mahasiswa untuk menemukan tim terbaik dan memenangkan kompetisi.</p>
            {!simple && (
              <div className="flex gap-4 pt-1">
                <a href="#" aria-label="Instagram Synchro" className="block h-5 w-5 text-center text-[11px] leading-5 opacity-95 transition hover:-translate-y-0.5 hover:opacity-100">IG</a>
                <a href="#" aria-label="LinkedIn Synchro" className="block h-5 w-5 text-center text-[11px] leading-5 opacity-95 transition hover:-translate-y-0.5 hover:opacity-100">in</a>
                <a href="#" aria-label="Discord Synchro" className="block h-5 w-5 text-center text-[11px] leading-5 opacity-95 transition hover:-translate-y-0.5 hover:opacity-100">DC</a>
                <a href="#" aria-label="YouTube Synchro" className="block h-5 w-5 text-center text-[11px] leading-5 opacity-95 transition hover:-translate-y-0.5 hover:opacity-100">YT</a>
                <a href="#" aria-label="GitHub Synchro" className="block h-5 w-5 text-center text-[11px] leading-5 opacity-95 transition hover:-translate-y-0.5 hover:opacity-100">GH</a>
              </div>
            )}
          </div>

          <div className="col-span-3 col-start-5 max-[1023px]:col-span-4 max-[1023px]:col-start-auto max-[640px]:col-span-full">
            <h4 className="mb-3 text-[18px] font-semibold leading-[26px] text-white">Produk</h4>
            <ul className="flex flex-col gap-2">
              <li className="flex items-center gap-2 pb-[1.5px] pt-[2.5px] text-[14px] leading-5 text-white/80"><a href="#" className="hover:text-white hover:underline">Cari Tim</a></li>
              <li className="flex items-center gap-2 pb-[1.5px] pt-[2.5px] text-[14px] leading-5 text-white/80"><a href="#" className="hover:text-white hover:underline">Cari Kompetisi</a></li>
              <li className="flex items-center gap-2 pb-[1.5px] pt-[2.5px] text-[14px] leading-5 text-white/80"><a href="#" className="hover:text-white hover:underline">Buat Tim</a></li>
              <li className="flex items-center gap-2 pb-[1.5px] pt-[2.5px] text-[14px] leading-5 text-white/80"><a href="#" className="hover:text-white hover:underline">Buat Kompetisi</a></li>
            </ul>
          </div>

          <div className="col-span-3 col-start-8 max-[1023px]:col-span-4 max-[1023px]:col-start-auto max-[640px]:col-span-full">
            <h4 className="mb-3 text-[18px] font-semibold leading-[26px] text-white">Dukungan</h4>
            <ul className="flex flex-col gap-2">
              <li className="flex items-center gap-2 pb-[1.5px] pt-[2.5px] text-[14px] leading-5 text-white/80"><a href="#" className="hover:text-white hover:underline">Pusat Bantuan</a></li>
              <li className="flex items-center gap-2 pb-[1.5px] pt-[2.5px] text-[14px] leading-5 text-white/80"><a href="#" className="hover:text-white hover:underline">Panduan Pengguna</a></li>
              <li className="flex items-center gap-2 pb-[1.5px] pt-[2.5px] text-[14px] leading-5 text-white/80"><a href="#" className="hover:text-white hover:underline">Kebijakan Privasi</a></li>
              <li className="flex items-center gap-2 pb-[1.5px] pt-[2.5px] text-[14px] leading-5 text-white/80"><a href="#" className="hover:text-white hover:underline">Syarat &amp; Ketentuan</a></li>
            </ul>
          </div>

          <div className="col-span-2 col-start-11 max-[1023px]:col-span-4 max-[1023px]:col-start-auto max-[640px]:col-span-full">
            <h4 className="mb-3 text-[18px] font-semibold leading-[26px] text-white">Kontak</h4>
            <ul className="flex flex-col gap-2">
              <li className="flex h-5 items-center gap-2 whitespace-nowrap p-0 text-[14px] leading-5 text-white/80">
                {!simple && <Icon name="mail" className="h-4 w-4" />}
                <a href="mailto:hello@synchro.id" className="hover:text-white hover:underline">hello@synchro.id</a>
              </li>
              <li className="flex h-5 items-center gap-2 whitespace-nowrap p-0 text-[14px] leading-5 text-white/80">
                {!simple && <Icon name="pin" className="h-4 w-4" />}
                <span>Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-white/20 pt-[17px] text-[12px] font-medium leading-4 text-white/75">
          <span>© 2026 Synchro. All rights reserved.</span>
          <span>Kolaborasi • Kompetisi • Prestasi</span>
        </div>
      </div>
    </footer>
  )
}
