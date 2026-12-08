import { useEffect, useState } from 'react'
import Icon from '@/components/ui/Icon'
import Modal from '@/components/ui/Modal'
import { assets } from '@/utils/assets'

const competitions = [
  {
    id: 'hackathon-nusantara',
    name: 'Hackathon Nusantara 2027',
    meta: 'BRM Fashion UI • 1 Februari 2027',
    note: 'Tutup 20 Jan 2027 • Tersedia 3 minggu lagi',
    selected: true,
  },
  {
    id: 'business-case',
    name: 'Business Case Series 2027',
    meta: 'Himpunan Manajemen ITS • 1 Desember 2027',
    note: 'Tutup 20 Jan 2027 • 1h 2–4 anggota',
    logo: 'B',
    logoClass: 'blue',
  },
  {
    id: 'karya-tulis',
    name: 'Kompetisi Karya Tulis Ilmiah 2027',
    meta: 'Kementerian Pendidikan • Terverifikasi',
    note: 'Tutup 5 Feb 2027 • 1m 2–3 anggota',
    logo: 'K',
    logoClass: 'green',
  },
  {
    id: 'olimpiade',
    name: 'Olimpiade Algoritma Nasional',
    meta: 'Puspresnas • Individu',
    note: 'Lomba ini bersifat individu, pembuat tim diizinkan.',
    icon: true,
    disabled: true,
  },
]

const logoStyles = {
  blue: 'bg-[linear-gradient(135deg,#9aa9c8,#eef1f7)]',
  green: 'bg-[linear-gradient(135deg,#9fcfcb,#eef8f5)]',
  gray: 'bg-[#eff1f4] text-[#777]',
}

const steps = [
  { number: 1, label: 'Tujuan Lomba' },
  { number: 2, label: 'Isi Detail Tim' },
  { number: 3, label: 'Selesai' },
]

export default function TeamWizardModal({ open, onClose }) {
  const [step, setStep] = useState(1)
  const [teamName, setTeamName] = useState('Tim Haven Sentinel')

  useEffect(() => {
    if (open) {
      setStep(1)
      setTeamName('Tim Haven Sentinel')
    }
  }, [open])

  const nextFromDetails = () => {
    if (!teamName.trim()) {
      document.getElementById('teamName')?.focus()
      return
    }
    setStep(3)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center p-6 max-[640px]:p-3"
      backdropClassName="absolute inset-0 bg-[rgba(35,30,27,0.09)] backdrop-blur-[0.5px]"
      labelledBy="teamWizardTitle"
    >
      <section className="relative z-[1] w-[520px] max-w-[calc(100vw_-_48px)] overflow-hidden rounded-[10px] border-[1.5px] border-[#5b54c9] bg-white shadow-[0_16px_40px_rgba(35,30,27,0.14)]">
        <header className="flex h-[78px] items-start justify-between border-b border-[#f1eee9] px-5 pb-3 pt-[18px]">
          <div className="flex gap-[9px]">
            <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#fff0e9] text-[16px] text-[#e85d28]">♚</span>
            <div>
              <h2 id="teamWizardTitle" className="m-0 font-display text-[14px] font-bold leading-[18px]">Buat Tim Baru</h2>
              <p className="mt-[3px] text-[8px] leading-3 text-[#777]">
                {step === 1 && 'Langkah pertama, tentukan tujuan lomba yang ingin kamu ikuti.'}
                {step === 2 && 'Isi detail tim agar anggota yang relevan dapat menemukanmu.'}
                {step === 3 && 'Tim berhasil dibuat. Atur rekrutmen dan tambahkan anggota dari halaman Tim Saya.'}
              </p>
            </div>
          </div>
          <button className="h-6 w-6 rounded-full bg-[#f5f5f3] text-[16px] text-[#777]" type="button" aria-label="Tutup" onClick={onClose}>×</button>
        </header>

        <div className="relative">
          <progress className="sr-only" max={3} value={step} aria-label={`Langkah ${step} dari 3`}>{step} dari 3</progress>
          <div className="mx-5 grid h-[60px] grid-cols-3 items-end border-b border-[#eee]" aria-hidden="true">
            {steps.map((item, index) => {
              const active = step >= item.number
              return (
                <div key={item.number} className={['relative h-[42px] text-center text-[8px]', active ? 'text-[#777]' : 'text-[#aaa]'].join(' ')}>
                  {index < steps.length - 1 && <span className="absolute bottom-4 left-[calc(50%_+_10px)] right-[-50%] border-t border-[#ddd]" />}
                  <span className={['relative z-[1] mx-auto mb-1 grid h-[17px] w-[17px] place-items-center rounded-full text-[8px]', active ? 'bg-[#ff7540] text-white' : 'bg-[#eee] text-[#777]'].join(' ')}>{item.number}</span>
                  <small className="block">{item.label}</small>
                </div>
              )
            })}
          </div>
        </div>

        <div className="relative px-5 pb-[10px] pt-[11px]">
          {step === 1 && (
            <>
              <label className="flex h-8 w-[calc(100%_-_116px)] items-center gap-[6px] rounded-[7px] border border-[#ddd] px-2">
                <Icon name="search" className="h-3 w-3 text-[#777]" />
                <input id="teamCompetitionSearch" type="search" placeholder="Cari nama lomba atau penyelenggara..." className="w-full border-0 text-[8px] outline-0" />
              </label>
              <button className="absolute right-5 top-[11px] h-8 rounded-[7px] border border-[#ddd] bg-white px-[9px] text-[8px] text-[#777]" type="button">Semua Tingkat⌄</button>
              <div className="mt-2 flex flex-col gap-[7px]" id="teamCompetitions">
                {competitions.map((competition) => (
                  <article className={['relative grid min-h-[56px] cursor-pointer grid-cols-[44px_1fr_38px] items-center gap-2 rounded-[9px] border px-2 py-[7px]', competition.selected ? 'border-[#ff9364] bg-[#fffaf7]' : 'border-[#eee]'].join(' ')} key={competition.id}>
                    <input type="radio" name="teamCompetition" defaultValue={competition.name} defaultChecked={competition.selected} disabled={competition.disabled} className="absolute opacity-0" />
                    {competition.icon ? (
                      <span className="grid h-11 w-11 place-items-center rounded-[7px] bg-[#eff1f4] text-[#777]"><Icon name="user" className="h-4 w-4" /></span>
                    ) : competition.logo ? (
                      <span className={['grid h-11 w-11 place-items-center rounded-[7px] font-display text-[14px] font-bold text-white', logoStyles[competition.logoClass]].join(' ')}>{competition.logo}</span>
                    ) : (
                      <img src={assets.hackathonNusantara} alt={`Poster ${competition.name}`} className="h-11 w-11 rounded-[7px] object-cover" />
                    )}
                    <div className="flex min-w-0 flex-col">
                      <strong className="text-[8.5px] leading-3">{competition.name}</strong>
                      <span className="text-[7px] text-[#777]">{competition.meta}</span>
                      <small className="text-[6.5px] text-[#999]">{competition.note}</small>
                    </div>
                    <mark className={['grid h-[17px] min-w-[32px] place-items-center justify-self-end rounded-full px-[5px] text-[6.5px]', competition.selected ? 'bg-[#eaf7ee] text-[#4b9a68]' : 'border border-[#eee] bg-white text-[#777]'].join(' ')}>
                      {competition.selected ? '●' : competition.disabled ? 'Nonaktif' : 'Pilih'}
                    </mark>
                  </article>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <form className="flex flex-col gap-[10px]" id="teamDetailForm">
              <label className="flex flex-col gap-[5px] text-[8.5px] font-semibold"><span className="mb-[5px] block text-[8.5px] font-semibold text-[#555]">Nama Tim</span><input id="teamName" name="teamName" required value={teamName} onChange={(event) => setTeamName(event.target.value)} placeholder="Masukkan nama tim" className="w-full rounded-[7px] border border-[#ddd] p-2 font-sans text-[8.5px] outline-none" /></label>
              <label className="flex flex-col gap-[5px] text-[8.5px] font-semibold"><span className="mb-[5px] block text-[8.5px] font-semibold text-[#555]">Deskripsi Singkat</span><textarea name="teamDescription" rows={3} placeholder="Ceritakan tujuan tim dan keahlian yang dibutuhkan..." className="min-h-16 w-full resize-y rounded-[7px] border border-[#ddd] p-2 font-sans text-[8.5px] outline-none" /></label>
              <div className="grid grid-cols-2 gap-[10px] max-[640px]:grid-cols-1">
                <label className="flex flex-col gap-[5px] text-[8.5px] font-semibold"><span className="mb-[5px] block text-[8.5px] font-semibold text-[#555]">Jumlah Anggota</span><select name="teamSize" defaultValue="3 anggota" className="w-full appearance-auto rounded-[7px] border border-[#ddd] p-2 font-sans text-[8.5px] outline-none"><option>2 anggota</option><option>3 anggota</option><option>4 anggota</option><option>5 anggota</option></select></label>
                <label className="flex flex-col gap-[5px] text-[8.5px] font-semibold"><span className="mb-[5px] block text-[8.5px] font-semibold text-[#555]">Batas Waktu</span><select name="deadline" defaultValue="2 minggu" className="w-full appearance-auto rounded-[7px] border border-[#ddd] p-2 font-sans text-[8.5px] outline-none"><option>1 minggu</option><option>2 minggu</option><option>1 bulan</option></select></label>
              </div>
              <fieldset>
                <legend className="text-[8.5px] font-semibold text-[#555]">Role yang dibutuhkan</legend>
                <div className="mt-1 grid grid-cols-2 gap-[6px] max-[640px]:grid-cols-1">
                  <label className="flex h-[30px] items-center gap-[5px] rounded-[7px] border border-[#eee] px-[7px] text-[8px] font-normal text-[#555]"><input type="checkbox" defaultChecked value="UI/UX Designer" className="h-auto w-auto" /> UI/UX Designer</label>
                  <label className="flex h-[30px] items-center gap-[5px] rounded-[7px] border border-[#eee] px-[7px] text-[8px] font-normal text-[#555]"><input type="checkbox" defaultChecked value="Backend Developer" className="h-auto w-auto" /> Backend Developer</label>
                  <label className="flex h-[30px] items-center gap-[5px] rounded-[7px] border border-[#eee] px-[7px] text-[8px] font-normal text-[#555]"><input type="checkbox" value="Frontend Engineer" className="h-auto w-auto" /> Frontend Engineer</label>
                  <label className="flex h-[30px] items-center gap-[5px] rounded-[7px] border border-[#eee] px-[7px] text-[8px] font-normal text-[#555]"><input type="checkbox" value="Mobile / QA" className="h-auto w-auto" /> Mobile / QA</label>
                </div>
              </fieldset>
            </form>
          )}

          {step === 3 && (
            <div className="flex h-[248px] flex-col items-center justify-center text-center">
              <div className="mb-[10px] grid h-[54px] w-[54px] place-items-center rounded-full bg-[#eaf7ee] text-[27px] text-[#4c9c67]">✓</div>
              <h3 className="m-0 font-display text-[16px] font-bold leading-[22px]">Tim Berhasil Dibuat</h3>
              <p className="mt-[5px] text-[9px] text-[#777]">Tim Haven Sentinel sudah siap menerima anggota baru.</p>
              <div className="mt-[14px] grid w-[min(300px,100%)] grid-cols-2 gap-2 rounded-[8px] border border-[#eee] p-2 text-left">
                <div className="flex flex-col gap-[3px]"><span className="text-[7.5px] text-[#777]">Kompetisi</span><strong className="text-[8.5px]">Hackathon Nusantara 2027</strong></div>
                <div className="flex flex-col gap-[3px]"><span className="text-[7.5px] text-[#777]">Jumlah Anggota</span><strong className="text-[8.5px]">3 orang</strong></div>
              </div>
            </div>
          )}
        </div>

        <footer className={['flex h-12 items-center border-t border-[#f1eee9] px-5 py-2', step === 2 ? 'justify-end gap-2' : 'justify-between'].join(' ')}>
          {step === 1 && (
            <>
              <small className="text-[7px] text-[#777]">● Pastikan kamu memilih lomba yang sesuai dengan timmu.</small>
              <button className="h-7 rounded-full bg-[#e45b25] px-[10px] pl-3 text-[8px] font-bold text-white" type="button" onClick={() => setStep(2)}>Lanjutkan <span className="ml-[5px] text-[13px]">›</span></button>
            </>
          )}
          {step === 2 && (
            <>
              <button className="h-7 rounded-full border border-[#ddd] bg-white px-[10px] text-[8px] text-[#777]" type="button" onClick={() => setStep(1)}><span className="mr-1">‹</span> Kembali</button>
              <button className="h-7 rounded-full bg-[#e45b25] px-[10px] pl-3 text-[8px] font-bold text-white" type="button" onClick={nextFromDetails}>Lanjutkan <span className="ml-[5px] text-[13px]">›</span></button>
            </>
          )}
          {step === 3 && (
            <>
              <small className="text-[7px] text-[#777]">● Kamu dapat mengubah detail tim dari halaman Tim Saya.</small>
              <button className="h-7 rounded-full bg-[#e45b25] px-[10px] pl-3 text-[8px] font-bold text-white" type="button" onClick={onClose}>Selesai <span className="ml-[5px] text-[13px]">✓</span></button>
            </>
          )}
        </footer>
      </section>
    </Modal>
  )
}
