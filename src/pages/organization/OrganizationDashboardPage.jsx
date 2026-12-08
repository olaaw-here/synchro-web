import { useEffect, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import MenuButton from '@/components/layout/MenuButton'
import CountUp from '@/components/ui/CountUp'
import Icon from '@/components/ui/Icon'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { assets } from '@/utils/assets'
import { organizationCompetitions as initialCompetitions } from '@/services/mocks/organization'
import { studentProfile } from '@/services/mocks/profile'

const badgeStyles = {
  aktif: 'bg-[#e3f5ea] text-[#177546]',
  segera: 'bg-[#fff1cc] text-[#8a5a00]',
  draft: 'bg-[#f3efec] text-[#4a433e]',
}

export default function OrganizationDashboardPage() {
  const { message, showToast } = useToast(2400)
  const [competitions, setCompetitions] = useState(initialCompetitions)
  const [openMenuId, setOpenMenuId] = useState(null)

  useEffect(() => {
    const closeMenus = (event) => {
      if (!event.target.closest('[data-org-row]')) setOpenMenuId(null)
    }
    document.addEventListener('click', closeMenus)
    return () => document.removeEventListener('click', closeMenus)
  }, [])

  const handleDelete = (competition) => {
    if (window.confirm(`Hapus "${competition.title}"?`)) {
      setCompetitions((current) => current.filter((item) => item.id !== competition.id))
      showToast('Kompetisi dihapus.')
    }
    setOpenMenuId(null)
  }

  return (
    <DashboardLayout variant="organization" active="applications" rootClassName="org-page">
      <main className="relative z-[1] mx-auto max-w-[1040px] px-8 pb-24 pt-8 max-[640px]:px-4">
        <header className="flex items-start justify-between gap-4 max-[1023px]:flex-wrap">
          <MenuButton />
          <div className="flex w-[494px] max-w-full flex-col gap-1 max-[1023px]:order-3 max-[1023px]:w-full">
            <h1 className="whitespace-nowrap font-display text-[40px] font-bold leading-[44px] tracking-[-0.4px] text-[#4d4d4d] max-[1023px]:whitespace-normal max-[1023px]:text-[32px] max-[1023px]:leading-[38px]">Lamaran Saya</h1>
            <p className="text-[14px] leading-5 text-[#6f6f6f]">Pantau status dan pengajuan bergabung ke tim yang membuka rekrutmen.</p>
          </div>
          <div className="flex items-center gap-[23px] pr-[15px] max-[1023px]:ml-auto max-[1023px]:pr-0">
            <div className="flex flex-col items-end">
              <p className="whitespace-nowrap text-[21px] font-semibold leading-6 text-[#ff5b0a]">Welcome, Angel</p>
              <p className="flex items-center text-[14px] font-medium leading-6 text-[#858081]"><Icon name="grad" className="h-6 w-6" />{studentProfile.roleLabel}</p>
            </div>
            <div className="h-[50px] w-[50px] shrink-0 overflow-hidden rounded-full border-2 border-[#ff5b0a] bg-white"><img src={assets.studentAvatar} alt={`Foto profil ${studentProfile.fullName}`} className="h-full w-full object-cover" /></div>
          </div>
        </header>

        <div className="mt-6 flex flex-col gap-6 pb-12 pt-6">
          <section className="flex items-center justify-between gap-6 pt-2 max-[1023px]:flex-col max-[1023px]:items-start">
            <div className="flex w-[538px] max-w-full flex-col gap-4">
              <h2 className="whitespace-nowrap font-display text-[40px] font-bold leading-[44px] tracking-[-0.4px] text-[#231e1b] max-[1180px]:text-[34px] max-[1180px]:leading-[38px] max-[1023px]:whitespace-normal max-[1023px]:text-[32px] max-[1023px]:leading-[38px] max-[1023px]:[&_br]:hidden">Kelola <span className="text-[#ff5b0a]">publikasi kompetisi</span>{' '}<br />dan jangkau talenta{' '}<br />mahasiswa lintas kampus.</h2>
              <div className="flex flex-col items-start gap-3 pt-1">
                <a href="#" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#ff5b0a] p-[12px_24px] font-sans text-[14px] font-bold leading-5 text-white [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.05))] hover:bg-[#f05000]" id="publishBtn" onClick={(event) => { event.preventDefault(); showToast('Form publikasi lomba belum dihubungkan.') }}>Publikasikan Lomba <Icon name="chevron-right" className="h-4 w-4" /></a>
                <p className="flex items-center gap-2 text-[13px] leading-5 text-[#4a433e]"><Icon name="info" className="h-4 w-4" />Organisasi harus diverifikasi administrator sebelum bisa mempublikasikan lomba.</p>
              </div>
            </div>
            <div className="relative h-[286px] w-[414px] flex-none max-[1180px]:w-[340px] max-[1180px]:origin-right max-[1180px]:scale-[.85] max-[1023px]:mt-3 max-[1023px]:h-[300px] max-[1023px]:w-[380px] max-[1023px]:max-w-full max-[1023px]:origin-center max-[1023px]:scale-100 max-[1023px]:self-center max-[640px]:h-[240px] max-[640px]:scale-[.8]" aria-hidden="true">
              {/* TODO(asset): ilustrasi 3D asli tidak tersedia di zip. Placeholder aman dipakai sementara. */}
              <img className="absolute left-[142.9px] top-[-22px] h-[273px] w-[271px] max-w-none object-cover" src={assets.placeholderIllustration} alt="" />
              <img className="absolute left-[33.9px] top-[36.5px] h-[271.5px] w-[270.7px] max-w-none object-cover" src={assets.placeholderIllustration} alt="" />
            </div>
          </section>

          <section className="flex gap-4 max-[1023px]:flex-col" aria-label="Metrik utama">
            <article className="flex min-w-0 flex-1 basis-0 items-center gap-6 rounded-[24px] border border-[#e6e0db] bg-white p-[25px] text-[#ff5b0a] [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.05))] max-[640px]:gap-4 max-[640px]:p-5">
              <span className="grid h-[77px] w-[77px] shrink-0 place-items-center rounded-full bg-[#ffe8d6] max-[640px]:h-14 max-[640px]:w-14"><Icon name="trophy" className="h-[39px] w-[39px] max-[1023px]:h-7 max-[1023px]:w-7" /></span>
              <span className="font-display text-[50px] font-semibold leading-[36px] tracking-[-0.2px] max-[640px]:text-[40px]"><CountUp value={3} /></span>
              <div className="-ml-[11px] flex flex-col gap-1"><b className="whitespace-nowrap font-sans text-[22px] font-bold leading-5 max-[640px]:whitespace-normal max-[640px]:text-[18px]">Kompetisi Aktif</b><small className="font-sans text-[12px] font-medium leading-4">Tayang di katalog mahasiswa</small></div>
            </article>
            <article className="flex min-w-0 flex-1 basis-0 items-center gap-6 rounded-[24px] border border-[#e6e0db] bg-white p-[25px] text-[#1d4ed8] [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.05))] max-[640px]:gap-4 max-[640px]:p-5">
              <span className="grid h-[77px] w-[77px] shrink-0 place-items-center rounded-full bg-[#e0e8fb] max-[640px]:h-14 max-[640px]:w-14"><Icon name="users" className="h-[39px] w-[39px] max-[1023px]:h-7 max-[1023px]:w-7" /></span>
              <span className="font-display text-[50px] font-semibold leading-[36px] tracking-[-0.2px] max-[640px]:text-[40px]"><CountUp value={16} /></span>
              <div className="-ml-[11px] flex flex-col gap-1"><b className="whitespace-nowrap font-sans text-[22px] font-bold leading-5 max-[640px]:whitespace-normal max-[640px]:text-[18px]">Total Tim Terbentuk</b><small className="font-sans text-[12px] font-medium leading-4">Lintas 11 program studi</small></div>
            </article>
          </section>

          <section className="flex items-center justify-between gap-4 rounded-[16px] border border-[#84e7b5] bg-[#e3f5ea] p-[17px_25px] max-[1023px]:flex-col max-[1023px]:items-start" aria-label="Status verifikasi organisasi">
            <div className="flex min-w-0 items-center gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#177546] text-white"><Icon name="check" /></span>
              <div><h3 className="font-sans text-[18px] font-semibold leading-[26px] text-[#177546]">Terverifikasi</h3><p className="text-[14px] leading-5 text-[#4a433e]">Dokumen SK kepengurusan dan surat tugas resmi telah diverifikasi oleh administrator.</p></div>
            </div>
            <a href="#" className="inline-flex items-center gap-1 whitespace-nowrap font-sans text-[14px] font-medium leading-5 text-[#177546] hover:underline">Lihat Detail <Icon name="chevron-right" className="h-4 w-4" /></a>
          </section>

          <section className="flex flex-col gap-4 rounded-[16px] border border-[#e6e0db] bg-white p-[25px] [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.05))] max-[640px]:p-[20px_16px]" aria-labelledby="latestTitle">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2"><span className="h-5 w-1 rounded-full bg-[#ff4000]" /><h3 id="latestTitle" className="font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]">Kompetisi Terbaru</h3></div>
              <a href="#" className="inline-flex items-center gap-1 whitespace-nowrap font-sans text-[14px] font-medium leading-5 text-[#cc2b02] hover:underline">Lihat Semua <Icon name="arrow-right" className="h-4 w-4" /></a>
            </div>
            <div className="flex flex-col gap-3" id="compRows">
              {competitions.map((competition) => (
                <article className="relative flex items-center justify-between gap-4 rounded-[16px] border border-[#e6e0db] p-[13px] transition-colors hover:border-[#ffcfa5] hover:bg-[#fffaf6] max-[640px]:flex-wrap" data-org-row="true" data-id={competition.id} key={competition.id}>
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[12px] bg-[#f3efec]"><img src={assets.competitionPoster} alt={`Poster ${competition.title}`} loading="lazy" className="h-[133.78%] w-full max-w-none object-cover" style={{ marginTop: '-16.89%' }} /></div>
                    <div className="flex min-w-0 flex-col gap-0.5"><b className="font-sans text-[14px] font-medium leading-5 text-[#231e1b]">{competition.title}</b><span className="font-sans text-[12px] font-medium leading-4 text-[#4a433e]">{competition.organization}</span></div>
                  </div>
                  <div className="flex flex-none items-center gap-3 max-[640px]:w-full max-[640px]:flex-wrap max-[640px]:justify-between max-[640px]:gap-y-2 max-[640px]:pl-[68px]">
                    <span className={['whitespace-nowrap rounded-full px-3 py-1 font-sans text-[12px] font-medium leading-4', badgeStyles[competition.status] ?? badgeStyles.draft].join(' ')}>{competition.label}</span>
                    <span className="flex items-center gap-1.5 whitespace-nowrap font-sans text-[12px] font-medium leading-4 text-[#4a433e]"><Icon name="calendar" className="h-4 w-4" />{competition.date}</span>
                    <button className="grid h-8 w-8 place-items-center rounded-full text-[#4a433e] transition-colors hover:bg-[#f3efec]" type="button" aria-haspopup="menu" aria-expanded={openMenuId === competition.id} aria-label={`Opsi ${competition.title}`} onClick={() => setOpenMenuId((current) => (current === competition.id ? null : competition.id))}><Icon name="more" className="h-4 w-4" /></button>
                  </div>
                  {openMenuId === competition.id && (
                    <div className="absolute right-[13px] top-[calc(100%_-_14px)] z-[5] min-w-[160px] rounded-[12px] border border-[#e6e0db] bg-white p-1.5 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.2)]" role="menu">
                      <button role="menuitem" data-action="lihat" onClick={() => { showToast(`Lihat detail: ${competition.title}`); setOpenMenuId(null) }} className="block w-full rounded-[8px] p-[8px_12px] text-left font-sans text-[13px] font-medium leading-5 text-[#231e1b] hover:bg-[#fff1e8]">Lihat detail</button>
                      <button role="menuitem" data-action="edit" onClick={() => { showToast(`Edit: ${competition.title}`); setOpenMenuId(null) }} className="block w-full rounded-[8px] p-[8px_12px] text-left font-sans text-[13px] font-medium leading-5 text-[#231e1b] hover:bg-[#fff1e8]">Edit</button>
                      <button role="menuitem" data-action="hapus" onClick={() => handleDelete(competition)} className="block w-full rounded-[8px] p-[8px_12px] text-left font-sans text-[13px] font-medium leading-5 text-[#cc2b02] hover:bg-[#fff1e8]">Hapus</button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="flex items-center justify-between gap-6 overflow-hidden rounded-[24px] bg-[linear-gradient(17.47deg,#7b2a55_0%,#e3623a_56.31%,#fdb045_100%)] p-[24px_32px] max-[1023px]:flex-col max-[1023px]:items-start max-[640px]:p-[24px_20px]">
            <div className="flex min-w-0 items-center gap-6 max-[640px]:flex-col max-[640px]:items-start">
              <img src={assets.placeholderIllustration} alt="" className="-mx-[3px] -my-1 h-[71px] w-[71px] flex-none scale-x-[-1] object-cover" aria-hidden="true" />
              <div><h3 className="font-display text-[22px] font-semibold leading-[28px] text-white">Siap mengadakan kompetisi berikutnya?</h3><p className="mt-1 text-[14px] leading-5 text-[#fff5ec]">Publikasikan lomba dan temukan tim terbaik dari seluruh mahasiswa.</p></div>
            </div>
            <a href="#" className="inline-flex min-h-11 flex-none items-center justify-center gap-2 rounded-full bg-white p-[12px_24px] font-sans text-[14px] font-medium leading-5 text-[#ff5b0a] [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.05))] hover:bg-[#fff5ec]" data-publish onClick={(event) => { event.preventDefault(); showToast('Form publikasi lomba belum dihubungkan.') }}>Publikasikan Lomba <Icon name="chevron-right" className="h-4 w-4" /></a>
          </section>
        </div>
      </main>
      <Toast message={message} variant="toast" />
    </DashboardLayout>
  )
}
