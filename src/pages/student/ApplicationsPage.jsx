import { useMemo, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StudentTopbar from '@/components/layout/StudentTopbar'
import Icon from '@/components/ui/Icon'
import ApplicationCard from '@/components/application/ApplicationCard'
import { applications as initialApplications } from '@/services/mocks/applications'

export default function ApplicationsPage() {
  const [applications, setApplications] = useState(initialApplications)
  const [activeStatus, setActiveStatus] = useState('all')
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return applications.filter((item) => {
      const matchStatus = activeStatus === 'all' || item.status === activeStatus
      const matchSearch = !normalized || `${item.team} ${item.competition} ${item.campus} ${item.role}`.toLowerCase().includes(normalized)
      return matchStatus && matchSearch
    })
  }, [applications, activeStatus, query])

  const withdraw = (id) => {
    setApplications((current) => current.map((item) => (item.id === id ? { ...item, status: 'withdrawn' } : item)))
  }

  return (
    <DashboardLayout active="applications" contentClassName="bg-[#fff8f5]" logoVariant="orange">
      <main className="relative z-[1] mx-auto max-w-[1040px] px-4">
        <StudentTopbar searchId="applicationSearch" value={query} onChange={(event) => setQuery(event.target.value)} />

        <section className="pb-12 pt-2.5">
          <header>
            <h1 className="font-display text-[25px] font-bold leading-8">Lamaran Saya</h1>
            <p className="mt-0.5 text-[11px] leading-4 text-[#777]">Pantau status dan pengajuan bergabung ke tim yang kamu kirimkan.</p>
          </header>

          <div className="my-[18px] mb-4 grid grid-cols-3 gap-4 max-[1023px]:grid-cols-1">
            <article className="flex h-[98px] items-center gap-[10px] rounded-[15px] border border-[#eee] bg-white p-[14px]">
              <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#fff0d9] text-[#d76a24]"><Icon name="send" className="h-4 w-4" /></span>
              <div><strong className="block font-display text-[13px] font-bold leading-[18px]">2 Lamaran</strong><p className="mt-[3px] text-[8.5px] leading-[13px] text-[#777]">Menunggu keputusan ketua tim</p></div>
              <button type="button" aria-label="Lihat lamaran menunggu" className="ml-auto h-6 w-6 rounded-full border border-[#eee] bg-white text-[#777]">→</button>
            </article>
            <article className="flex h-[98px] items-center gap-[10px] rounded-[15px] border border-[#eee] bg-white p-[14px]">
              <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#e9f8ed] text-[#31905a]"><Icon name="check-circle" className="h-4 w-4" /></span>
              <div><strong className="block font-display text-[13px] font-bold leading-[18px]">1 Lamaran</strong><p className="mt-[3px] text-[8.5px] leading-[13px] text-[#777]">Siap bergabung ke tim</p></div>
              <button type="button" aria-label="Lihat lamaran diterima" className="ml-auto h-6 w-6 rounded-full border border-[#eee] bg-white text-[#777]">→</button>
            </article>
            <article className="flex h-[98px] items-center gap-[10px] rounded-[15px] border border-[#eee] bg-white p-[14px]">
              <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#fdebe8] text-[#bb4c43]"><Icon name="x-circle" className="h-4 w-4" /></span>
              <div><strong className="block font-display text-[13px] font-bold leading-[18px]">1 Lamaran</strong><p className="mt-[3px] text-[8.5px] leading-[13px] text-[#777]">Kuota posisi telah terisi</p></div>
              <button type="button" aria-label="Lihat lamaran ditolak" className="ml-auto h-6 w-6 rounded-full border border-[#eee] bg-white text-[#777]">→</button>
            </article>
          </div>

          <div className="mb-[14px] flex gap-[7px] max-[640px]:overflow-x-auto" role="tablist" aria-label="Status lamaran">
            {[
              ['all', 'Semua (4)'],
              ['pending', 'Menunggu (1)'],
              ['accepted', 'Diterima (1)'],
              ['rejected', 'Ditolak (2)'],
            ].map(([key, label]) => (
              <button
                key={key}
                className={['h-7 whitespace-nowrap rounded-full px-[11px] text-[8.5px] font-semibold', activeStatus === key ? 'bg-[#ff5b0a] text-white' : 'bg-[#f1ece8] text-[#777]'].join(' ')}
                type="button"
                data-status={key}
                onClick={() => setActiveStatus(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3" id="applicationList">
            {visible.map((item) => (
              <ApplicationCard key={item.id} application={item} onWithdraw={() => withdraw(item.id)} />
            ))}
          </div>
          <p className="p-12 text-center text-[#756c65]" id="applicationEmpty" hidden={visible.length > 0}>Tidak ada lamaran yang sesuai.</p>
        </section>
      </main>
    </DashboardLayout>
  )
}
