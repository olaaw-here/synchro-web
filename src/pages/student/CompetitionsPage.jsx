import { useMemo, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StudentTopbar from '@/components/layout/StudentTopbar'
import CompetitionCard from '@/components/competition/CompetitionCard'
import Icon from '@/components/ui/Icon'
import { competitions } from '@/services/mocks/competitions'

const filters = [
  { key: 'semua', label: 'Semua' },
  { key: 'mahasiswa', label: 'Mahasiswa' },
  { key: 'sma', label: 'SMA/SMK' },
  { key: 'umum', label: 'Umum' },
]

export default function CompetitionsPage() {
  const [activeFilter, setActiveFilter] = useState('semua')
  const [query, setQuery] = useState('')

  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return competitions.filter((item) => {
      const matchText = !normalized || `${item.title} ${item.organizer} ${item.audience}`.toLowerCase().includes(normalized)
      const matchFilter = activeFilter === 'semua' || item.categories.includes(activeFilter)
      return matchText && matchFilter
    })
  }, [activeFilter, query])

  return (
    <DashboardLayout active="competitions" contentClassName="competition-page" logoVariant="orange">
      <main className="relative z-[1] mx-auto max-w-[1040px] px-8 max-[640px]:px-4">
        <StudentTopbar searchId="competitionSearch" value={query} onChange={(event) => setQuery(event.target.value)} />

        <section className="min-h-[760px] pb-12 pt-[46px] max-[1023px]:pt-6 max-[640px]:pt-4">
          {/* TODO(ui): heading dan toolbar disembunyikan oleh CSS legacy; dipertahankan agar struktur lama tidak hilang. */}
          <div className="hidden">
            <div>
              <div><p>Temukan peluang terbaikmu</p><h1>Daftar kompetisi</h1></div>
              <button id="filterButton" type="button" onClick={() => document.querySelector('.competition-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
                <Icon name="search" className="h-[14px] w-[14px]" />Filter
              </button>
            </div>
            <div>
              <div className="competition-tabs" role="tablist" aria-label="Jenis kompetisi">
                {filters.map((filter) => (
                  <button
                    key={filter.key}
                    className={activeFilter === filter.key ? 'is-active' : ''}
                    type="button"
                    data-filter={filter.key}
                    role="tab"
                    aria-selected={activeFilter === filter.key}
                    onClick={() => setActiveFilter(filter.key)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-[repeat(3,303px)] gap-6 max-[1023px]:grid-cols-[repeat(2,303px)] max-[640px]:grid-cols-1" id="competitionGrid">
            {visible.map((competition) => <CompetitionCard key={competition.id} competition={competition} variant="grid" />)}
          </div>
          <p className="p-12 text-center text-[#756c65]" id="competitionEmpty" hidden={visible.length > 0}>Tidak ada kompetisi yang cocok.</p>
        </section>
      </main>
    </DashboardLayout>
  )
}
