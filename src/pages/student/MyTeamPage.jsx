import { useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StudentTopbar from '@/components/layout/StudentTopbar'
import Icon from '@/components/ui/Icon'
import ApplicantCard from '@/components/team/ApplicantCard'
import { applicants } from '@/services/mocks/applicants'

export default function MyTeamPage() {
  const [teamTab, setTeamTab] = useState('leader')
  const [applicantTab, setApplicantTab] = useState('all')
  const [applicantStatus, setApplicantStatus] = useState(applicants[0].status)
  const [recruitmentOpen, setRecruitmentOpen] = useState(true)

  const changeApplicantStatus = (status) => setApplicantStatus(status)

  return (
    <DashboardLayout active="my-team" contentClassName="bg-[#fff8f5]" logoVariant="orange">
      <main className="relative z-[1] mx-auto max-w-[1040px] px-8 max-[640px]:px-4">
        <StudentTopbar searchId="teamSearch" />

        <section className="pb-12 pt-3">
          <header className="mb-[14px] flex flex-col gap-[2px]">
            <h1 className="font-display text-[25px] font-bold leading-8 tracking-[-0.4px]">Tim saya</h1>
            <p className="text-[10.5px] leading-4 text-[#777]">Kelola anggota tim, status rekrutmen, dan pelamar yang masuk.</p>
          </header>

          <div className="-mt-[38px] mb-3 flex justify-end gap-[6px] max-[1025px]:my-2.5 max-[1025px]:justify-start max-[640px]:overflow-x-auto" role="tablist">
            {[
              ['leader', 'Ketua tim'],
              ['member', 'Anggota tim'],
              ['expired', 'Belum punya tim'],
            ].map(([key, label]) => (
              <button
                key={key}
                className={['h-[27px] whitespace-nowrap rounded-[7px] px-[11px] text-[8.5px]', teamTab === key ? 'bg-[#ff5b0a] text-white' : 'bg-[#fff4ed] text-[#777]'].join(' ')}
                type="button"
                data-tab={key}
                onClick={() => setTeamTab(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <article className="rounded-[14px] border border-[#eee] bg-white p-[12px_14px_10px] shadow-[0_3px_10px_rgba(35,30,27,0.04)]">
            <div className="flex min-h-[38px] items-center justify-between gap-1.5 border-b border-[#eee] px-1 pb-2 max-[640px]:items-start">
              <div className="flex items-center gap-[5px]">
                <span className="text-[8.5px] text-[#555]">Hackathon Kampus Nusantara 2027</span>
                <b className="grid h-[18px] place-items-center rounded-full bg-[#fff0d7] px-[7px] text-[7.5px] text-[#a77735]">Nasional</b>
                <b className="grid h-[18px] place-items-center rounded-full bg-[#eee] px-[7px] text-[7.5px] text-[#777] max-[640px]:hidden">Batas kampus</b>
              </div>
              <p className="flex items-center gap-[5px] text-[8.5px] text-[#777]"><Icon name="clock" className="h-[13px] w-[13px] text-[#c63d24]" /><strong className="text-[#a77735]">Tanggal:</strong> 20 Jan 2027</p>
            </div>

            <div className="grid grid-cols-[62px_1fr_150px] items-center gap-[10px] pt-[10px] max-[1025px]:grid-cols-[62px_1fr] max-[640px]:grid-cols-[52px_1fr]">
              <div className="grid h-[62px] w-[62px] place-items-center rounded-[12px] bg-[linear-gradient(135deg,#1a2f70,#283b9e)] font-display text-[25px] font-bold text-white shadow-[inset_0_0_20px_rgba(255,255,255,0.08)] max-[640px]:h-[52px] max-[640px]:w-[52px]">P</div>
              <div>
                <h2 className="m-0 flex items-center gap-[7px] font-display text-[14px] font-bold leading-[18px]">Pixel Pioneers <span className="flex items-center gap-[5px] font-sans text-[7.5px] font-semibold leading-3 text-[#4a9a68]"><i className="inline-block h-[5px] w-[5px] rounded-full bg-[#4a9a68]" />Rekrutmen dibuka</span></h2>
                <div className="my-[5px] flex items-center gap-[3px]">
                  <span className="h-[7px] w-[7px] rounded-full bg-[#ff7a38]" /><span className="h-[7px] w-[7px] rounded-full bg-[#ff7a38]" /><span className="h-[7px] w-[7px] rounded-full bg-[#ff7a38]" /><span className="h-[7px] w-[7px] rounded-full bg-[#e1e1df]" /><span className="h-[7px] w-[7px] rounded-full bg-[#e1e1df]" /><strong className="ml-1 text-[7.5px] text-[#777]">3 dari 5 anggota terisi</strong>
                </div>
                <p className="text-[7.5px] text-[#777]">CP: 0812-3456-7890 <a href="#" className="ml-2 text-[#f06b32] underline">Grup WhatsApp ↗</a></p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-[6px] max-[1025px]:col-span-full max-[640px]:justify-start">
                <button type="button" className="h-[26px] rounded-[7px] border border-[#ddd] bg-white px-[9px] text-[8px]">Edit tim</button>
                <button type="button" className="h-[26px] w-[26px] rounded-full border border-[#ddd] bg-white text-[11px]" aria-label="Menu lainnya">⋮</button>
                <label className="flex h-6 w-full items-center justify-end gap-[6px] text-[7.5px]">
                  Buka rekrutmen
                  <input type="checkbox" checked={recruitmentOpen} onChange={(event) => setRecruitmentOpen(event.target.checked)} className="absolute opacity-0" />
                  <span className="relative h-[17px] w-[30px] rounded-full" style={{ background: recruitmentOpen ? '#ff7434' : '#bcbcbc' }}>
                    <span className="absolute right-[2px] top-[2px] h-[13px] w-[13px] rounded-full bg-white" />
                  </span>
                </label>
              </div>
            </div>
          </article>

          <section className="mt-3">
            <div className="mb-2 flex items-center gap-[7px]">
              <h2 className="m-0 font-display text-[13px] font-bold leading-[18px]">Anggota tim</h2>
              <span className="grid h-[18px] place-items-center rounded-full bg-[#fff0e7] px-[7px] text-[7.5px] text-[#dd5d29]">3 dari 5 slot terisi</span>
            </div>
            <div className="grid grid-cols-3 gap-[10px] max-[1025px]:grid-cols-2 max-[640px]:grid-cols-1">
              <article className="h-[86px] rounded-[12px] border border-[#eee] bg-white p-[10px]">
                <div className="flex items-center gap-2"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fff0e6] text-[8.5px] font-bold text-[#d56b43]">FA</span><div className="flex flex-col"><strong className="text-[9px]">Fiki Ardiansyah</strong><small className="text-[7px] text-[#777]">Ketua tim • Sistem Informasi</small></div></div>
                <div className="mt-[10px] flex gap-[5px]"><span className="rounded-full bg-[#fff1e8] px-[7px] py-1 text-[7.5px] text-[#b66c3a]">UI Designer</span><span className="rounded-full bg-[#fff1e8] px-[7px] py-1 text-[7.5px] text-[#b66c3a]">Frontend</span></div>
              </article>
              <article className="h-[86px] rounded-[12px] border border-[#eee] bg-white p-[10px]">
                <div className="flex items-center gap-2"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f6ebf3] text-[8.5px] font-bold text-[#a57896]">RP</span><div className="flex flex-col"><strong className="text-[9px]">Raka Pratama</strong><small className="text-[7px] text-[#777]">ITS • Informatika</small></div></div>
                <div className="mt-[10px] flex gap-[5px]"><span className="rounded-full bg-[#fff1e8] px-[7px] py-1 text-[7.5px] text-[#b66c3a]">Frontend React</span><span className="rounded-full bg-[#fff1e8] px-[7px] py-1 text-[7.5px] text-[#b66c3a]">UI/UX</span></div>
              </article>
              <article className="h-[86px] rounded-[12px] border border-[#eee] bg-white p-[10px]">
                <div className="flex items-center gap-2"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#e4f5e9] text-[8.5px] font-bold text-[#629c72]">NP</span><div className="flex flex-col"><strong className="text-[9px]">Nadia Putri</strong><small className="text-[7px] text-[#777]">Unair • Bisnis Digital</small></div></div>
                <div className="mt-[10px] flex gap-[5px]"><span className="rounded-full bg-[#fff1e8] px-[7px] py-1 text-[7.5px] text-[#b66c3a]">Product &amp; Pitch</span><span className="rounded-full bg-[#fff1e8] px-[7px] py-1 text-[7.5px] text-[#b66c3a]">UI/UX</span></div>
              </article>
            </div>
            <div className="mt-[10px] grid grid-cols-2 gap-[10px] max-[640px]:grid-cols-1">
              <article className="grid h-[83px] grid-cols-[27px_1fr] rounded-[12px] border-[1.5px] border-dashed border-[#ffc0a1] bg-[#fff9f5] p-[11px]">
                <button type="button" className="h-6 w-6 rounded-full bg-[#fff1e8] text-[16px] text-[#df6733]" aria-label="Tambah anggota">+</button>
                <div className="flex flex-col"><strong className="text-[8.5px]">Slot 4 • Backend Developer</strong><small className="text-[7.5px] text-[#777]">Posisi terbuka • 1 pelamar menunggu</small></div>
                <a href="#" className="mt-[5px] grid h-6 w-[82px] place-items-center rounded-[6px] bg-[#ed682d] text-[7.5px] text-white" style={{ gridColumn: 2 }}>Atur kebutuhan</a>
              </article>
              <article className="grid h-[83px] grid-cols-[27px_1fr] rounded-[12px] border-[1.5px] border-dashed border-[#ffc0a1] bg-[#fff9f5] p-[11px]">
                <button type="button" className="h-6 w-6 rounded-full bg-[#fff1e8] text-[16px] text-[#df6733]" aria-label="Tambah anggota">+</button>
                <div className="flex flex-col"><strong className="text-[8.5px]">Slot 5 • Mobile / QA</strong><small className="text-[7.5px] text-[#777]">Posisi terbuka • 1 pelamar menunggu</small></div>
                <a href="#" className="mt-[5px] grid h-6 w-[82px] place-items-center rounded-[6px] bg-[#ed682d] text-[7.5px] text-white" style={{ gridColumn: 2 }}>Atur kebutuhan</a>
              </article>
            </div>
          </section>

          <section className="mt-[14px]">
            <div className="mb-[7px]"><h2 className="m-0 flex items-center gap-[6px] font-display text-[13px] font-bold leading-[18px]"><Icon name="users" className="h-[13px] w-[13px]" />Pelamar masuk (3)</h2></div>
            <div className="mb-2 flex h-[38px] items-center gap-2 max-[640px]:h-auto max-[640px]:flex-wrap">
              <div className="flex gap-[5px] max-[640px]:overflow-x-auto">
                {[
                  ['all', 'Semua (3)'],
                  ['backend', 'Backend Developer (1)'],
                  ['mobile', 'Mobile / QA (1)'],
                  ['ui', 'UI Designer (1)'],
                ].map(([key, label]) => (
                  <button key={key} className={['h-6 whitespace-nowrap rounded-full px-2 text-[7.5px]', applicantTab === key ? 'bg-[#f07a3a] text-white' : 'bg-[#fff4ea] text-[#777]'].join(' ')} type="button" onClick={() => setApplicantTab(key)}>{label}</button>
                ))}
              </div>
              <label className="ml-auto flex h-[30px] w-[210px] items-center gap-[5px] rounded-[7px] border border-[#eee] bg-white px-[7px] max-[640px]:ml-0 max-[640px]:w-full">
                <Icon name="search" className="h-3 w-3 text-[#777]" />
                <input id="applicantSearch" type="search" placeholder="Cari nama, posisi, atau universitas" className="w-full border-0 text-[7.5px] outline-0" />
              </label>
              <button className="flex h-[30px] items-center gap-[5px] rounded-[7px] border border-[#eee] bg-white px-2 text-[7.5px]" type="button"><Icon name="filter" className="h-3 w-3" />Filter</button>
            </div>

            {applicants.map((applicant) => (
              <ApplicantCard
                key={applicant.id}
                applicant={applicant}
                status={applicantStatus}
                onAccept={() => changeApplicantStatus('Diterima')}
                onReject={() => changeApplicantStatus('Ditolak')}
              />
            ))}
          </section>
        </section>
      </main>
    </DashboardLayout>
  )
}
