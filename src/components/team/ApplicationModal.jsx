import { useEffect, useState } from 'react'
import Modal from '@/components/ui/Modal'
import { assets } from '@/utils/assets'

export default function ApplicationModal({ open, onClose }) {
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (open) setSent(false)
  }, [open])

  const handleSubmit = () => {
    setSent(true)
    window.setTimeout(() => {
      setSent(false)
      onClose()
    }, 700)
  }

  const handleClose = () => {
    setSent(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 max-[640px]:p-3"
      backdropClassName="absolute inset-0 bg-[rgba(33,30,28,0.15)] backdrop-blur-[2px]"
      labelledBy="applicationTitle"
    >
      <section className="relative z-[1] flex w-[560px] max-w-[calc(100vw_-_48px)] flex-col items-center rounded-[16px] border-[1.5px] border-[#5b4be6] bg-[rgba(255,255,255,0.78)] p-[24px_24px_20px] shadow-[0_18px_50px_rgba(35,30,27,0.18)] max-[640px]:w-full max-[640px]:max-w-full max-[640px]:p-[18px_12px]">
        <h2 id="applicationTitle" className="mb-[14px] mt-0 self-start font-display text-[15px] font-semibold leading-5 text-[#24568d]">Kirim lamaran masuk tim</h2>
        <article className="w-[330px] max-w-full rounded-[14px] border border-[#eee] bg-white p-[15px] shadow-[0_5px_12px_rgba(35,30,27,0.12)] max-[640px]:w-full">
          <div className="flex items-center justify-between border-b border-[#eee] pb-[10px]">
            <div className="flex items-center gap-2">
              <img src={assets.studentAvatar} alt="Foto Abygail Evangeline W." className="h-[30px] w-[30px] rounded-full object-cover" />
              <div className="flex flex-col"><strong className="text-[9px]">Tim Haven Sentinel</strong><small className="text-[7px] text-[#777]">Ketua: Abygail Evangeline W.</small></div>
            </div>
            <span className="border-l border-[#ddd] pl-[7px] text-[7.5px] font-bold">2/4 terisi</span>
          </div>

          <div className="my-[7px] rounded-[7px] border border-[#eee] p-[7px]">
            <p className="mb-[5px] mt-0 flex flex-col text-[7.5px]"><strong className="text-[#777]">Kompetisi yang diikuti</strong><span className="text-[10px] font-bold">Hackathon Code the Future</span></p>
            <mark className="ml-auto mt-[-19px] block w-max rounded-full bg-[#ffe5dc] px-[6px] py-[2px] text-[7px] text-[#e95c2d]">Halaman lomba</mark>
          </div>

          <div className="my-2 flex flex-col gap-[3px]">
            <p className="m-0 text-[7.5px] text-[#777]"><strong className="text-[#444]">Profil dilamar:</strong> Fiki Ardiansyah (System Informasi)</p>
            <p className="m-0 text-[7.5px] text-[#777]"><strong className="text-[#444]">Keahlianmu:</strong> UI/UX Designer, React, Laravel</p>
            <p className="m-0 text-[7.5px] text-[#777]"><strong className="text-[#444]">Komitmen:</strong> 5–10 jam/minggu</p>
          </div>

          <fieldset className="my-2 flex flex-wrap gap-[14px] border-0 p-0">
            <legend className="mb-[6px] w-full text-[8px] text-[#777]">Pilih role yang Anda lamar</legend>
            <label className="flex items-center gap-[5px] text-[8px]"><input type="radio" name="applicationRole" defaultValue="UI/UX Designer" defaultChecked className="h-[10px] w-[10px] accent-[#ff5b0a]" /><span className="text-[#db5a24]">UI/UX Designer</span></label>
            <label className="flex items-center gap-[5px] text-[8px]"><input type="radio" name="applicationRole" defaultValue="Backend Engineer" className="h-[10px] w-[10px] accent-[#ff5b0a]" /><span>Backend Engineer</span></label>
          </fieldset>

          <label className="flex flex-col gap-[5px] text-[7.5px] text-[#777]">
            <span>Catatan singkat untuk ketua tim (opsional)</span>
            <textarea rows={3} maxLength={500} placeholder="Tulis pesan singkat..." defaultValue="" className="min-h-[56px] resize-y rounded-[7px] border border-[#ddd] p-2 font-sans text-[9px] outline-none focus:border-[#ff5b0a]" />
          </label>

          <div className="mt-[10px] flex gap-[7px]">
            <button className="h-[34px] flex-1 rounded-[7px] bg-[#ff5b0a] text-[8.5px] font-bold text-white" type="button" onClick={handleSubmit}>{sent ? 'Lamaran Terkirim' : 'Kirim Pengajuan'}</button>
            <button className="h-[34px] w-[55px] rounded-[7px] border border-[#ddd] bg-white text-[8.5px] font-bold text-[#777]" type="button" onClick={handleClose}>Batal</button>
          </div>
        </article>
      </section>
    </Modal>
  )
}
