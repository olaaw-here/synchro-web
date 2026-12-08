import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StudentTopbar from '@/components/layout/StudentTopbar'
import DashboardFooter from '@/components/layout/DashboardFooter'
import CompetitionCard from '@/components/competition/CompetitionCard'
import TeamCard from '@/components/team/TeamCard'
import CountUp from '@/components/ui/CountUp'
import Icon from '@/components/ui/Icon'
import { competitions } from '@/services/mocks/competitions'
import { teams } from '@/services/mocks/teams'
import { assets } from '@/utils/assets'

const headingClass = 'font-display text-[30px] font-semibold leading-[30px] tracking-[-0.2px] text-[#231e1b] max-[640px]:text-[24px] max-[640px]:leading-[30px]'

export default function DashboardPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [savedTeams, setSavedTeams] = useState([])

  const normalizedQuery = query.trim().toLowerCase()
  const visibleCompetitions = useMemo(
    () =>
      competitions.filter((item) =>
        !normalizedQuery || `${item.title} ${item.organizer} ${item.audience}`.toLowerCase().includes(normalizedQuery),
      ),
    [normalizedQuery],
  )
  const visibleTeams = useMemo(
    () =>
      teams.filter((item) =>
        !normalizedQuery ||
        `${item.competition} ${item.team} ${item.leader} ${item.roles.join(' ')}`.toLowerCase().includes(normalizedQuery),
      ),
    [normalizedQuery],
  )

  const toggleSave = (id) => {
    setSavedTeams((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  const dashboardBackground = {
    backgroundImage: `linear-gradient(146deg, rgba(255,245,236,0.86) 0%, rgba(251,241,245,0.82) 50%, rgba(255,239,209,0.86) 100%), url(${assets.group7})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 48px',
    backgroundSize: 'cover, 1040px auto',
  }

  return (
    <DashboardLayout active="dashboard" logoVariant="orange" contentStyle={dashboardBackground}>
      <main className="relative z-[1] mx-auto max-w-[1040px] px-8 max-[640px]:px-4">
        <StudentTopbar searchId="searchInput" value={query} onChange={(event) => setQuery(event.target.value)} />

        <section className="relative flex min-h-[481px] items-center rounded-[44px] border border-[rgba(255,255,255,0.7)] bg-[rgba(255,255,255,0.16)] pb-px pl-[49px] pr-px pt-[49px] shadow-[0_4px_9.2px_rgba(0,0,0,0.05)] max-[1023px]:min-h-0 max-[1023px]:flex-col max-[1023px]:items-start max-[1023px]:rounded-[32px] max-[1023px]:px-7 max-[1023px]:pb-0 max-[1023px]:pt-10">
          <div className="flex min-w-0 max-w-[403px] flex-1 basis-0 flex-col gap-[52px] pt-[30px] max-[1023px]:max-w-none max-[1023px]:gap-8 max-[1023px]:pt-0">
            <h1 className="font-display text-[56px] font-semibold leading-[50px] tracking-[-0.5px] text-[#231e1b] max-[1023px]:text-[44px] max-[1023px]:leading-[42px] max-[640px]:text-[36px] max-[640px]:leading-[38px]">
              Temukan<br /><span className="whitespace-nowrap text-[#ff5b0a] max-[1023px]:whitespace-normal">Tim &amp; Kompetisi</span><br />yang tepat.
            </h1>
            <p className="max-w-[403px] text-[16px] leading-6 text-[#4a433e]">Temukan kompetisi aktif dari organisasi terverifikasi dan bentuk tim lintas jurusan serta universitas dengan mudah.</p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a href="/kompetisi" className="inline-flex h-11 items-center justify-center gap-3 rounded-full bg-[#ff5b0a] pl-6 pr-2 font-sans text-[19px] font-bold leading-6 text-white [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.05))] transition hover:-translate-y-px hover:bg-[#f05000] max-[640px]:text-[17px]">
                Mulai sekarang
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#ff5b0a]"><Icon name="arrow-right" className="h-4 w-4" /></span>
              </a>
              <a href="/kompetisi" className="inline-flex h-[43px] items-center justify-center rounded-[61px] bg-white px-[23px] font-sans text-[14px] font-medium leading-5 text-[#ff5b0a] transition hover:-translate-y-px">Lihat daftar lomba</a>
            </div>
          </div>
          <div className="pointer-events-none relative ml-auto h-[451px] w-[523px] flex-none self-end overflow-hidden max-[1180px]:aspect-[523/451] max-[1180px]:h-auto max-[1180px]:w-[44%] max-[1023px]:mt-6 max-[1023px]:w-full max-[1023px]:self-stretch">
            <img src={assets.dashboardHero} alt="Mockup aplikasi Synchro di ponsel" className="absolute left-[-7.83%] top-[-9.12%] h-[118.25%] w-[114.88%] max-w-none object-cover" />
          </div>
        </section>

        <section className="grid grid-cols-3 items-start gap-6 pt-[29px] max-[1023px]:grid-cols-1">
          <article className="flex flex-col gap-3 self-stretch rounded-[24px] border border-white/70 bg-white/70 p-[25px] pb-[45px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[16px]">
            <span className="grid h-9 w-9 place-items-center rounded-[12px] border border-[rgba(255,207,165,0.7)] bg-[rgba(255,245,236,0.9)] text-[#cc2b02]"><Icon name="search" /></span>
            <h3 className="-mb-2 font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]">Temukan peluang</h3>
            <p className="text-[14px] leading-5 text-[#4a433e]">Lomba terverifikasi dengan syarat dan tenggat yang jelas.</p>
          </article>
          <article className="flex flex-col gap-3 self-stretch rounded-[24px] border border-white/70 bg-white/70 p-[25px] pb-[45px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[16px]">
            <span className="grid h-9 w-9 place-items-center rounded-[12px] border border-[rgba(255,207,165,0.7)] bg-[rgba(255,245,236,0.9)] text-[#cc2b02]"><Icon name="users" /></span>
            <h3 className="-mb-2 font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]">Kolaborasi lintas jurusan</h3>
            <p className="text-[14px] leading-5 text-[#4a433e]">Cocokkan keahlian dan waktu luang tanpa batas lingkar pertemanan.</p>
          </article>
          <article className="flex flex-col gap-3 self-stretch rounded-[24px] border border-white/70 bg-white/70 p-[25px] pb-[45px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[16px]">
            <span className="grid h-9 w-9 place-items-center rounded-[12px] border border-[rgba(255,207,165,0.7)] bg-[rgba(255,245,236,0.9)] text-[#cc2b02]"><Icon name="check" /></span>
            <h3 className="-mb-2 font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]">Platform Kompetisi</h3>
            <p className="text-[14px] leading-5 text-[#4a433e]">Publikasikan lomba ke mahasiswa yang relevan sekaligus bantu bentuk tim.</p>
          </article>
        </section>

        <section className="mt-24 flex flex-col gap-5">
          <div className="relative grid grid-cols-[minmax(0,6fr)_minmax(0,5fr)] items-center gap-12 rounded-[24px] border border-white/70 bg-white/70 p-[49px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] backdrop-blur-[24px] max-[1023px]:grid-cols-1 max-[1023px]:gap-6 max-[1023px]:p-[32px_24px]">
            <div className="flex flex-col gap-4">
              <h2 className={['max-w-[366px]', headingClass].join(' ')}>Temukan Tim Terbaik untuk <span className="text-[#ff5b0a]">Menangkan Kompetisi</span></h2>
              <p className="text-[16px] leading-6 text-[#4a433e]">Synchro menghubungkan mahasiswa dengan rekan yang tepat berdasarkan keahlian, minat, dan tujuan kompetisi.</p>
              <ul className="flex flex-col gap-2 pt-1">
                <li className="flex items-center gap-2 text-[14px] leading-5 text-[#231e1b]"><Icon name="check" className="h-4 w-4 text-[#cc2b02]" />Temukan rekan dengan keahlian yang saling melengkapi.</li>
                <li className="flex items-center gap-2 text-[14px] leading-5 text-[#231e1b]"><Icon name="check" className="h-4 w-4 text-[#cc2b02]" />Bangun tim yang solid dan sevisi.</li>
                <li className="flex items-center gap-2 text-[14px] leading-5 text-[#231e1b]"><Icon name="check" className="h-4 w-4 text-[#cc2b02]" />Jelajahi berbagai kompetisi dan raih prestasi.</li>
              </ul>
            </div>
            <div className="w-full max-w-[447px] justify-self-end">
              <img src={assets.dashboardCollaboration} alt="Mahasiswa berkolaborasi dengan laptop" className="h-auto max-h-[354px] w-auto object-contain max-[1023px]:max-h-[354px]" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-6 rounded-[16px] border border-white/70 bg-white/70 p-[25px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[16px] max-[1023px]:grid-cols-2 max-[640px]:gap-[20px_16px]">
            <div className="flex min-w-0 flex-col gap-1"><div className="flex items-center gap-2 font-display text-[30px] font-semibold leading-[36px] tracking-[-0.2px] text-[#231e1b]"><Icon name="trophy" className="h-[34px] w-[34px]" /><CountUp value={14} suffix="+" /></div><p className="text-[14px] leading-5 text-[#756c65]">Kompetisi aktif</p></div>
            <div className="flex min-w-0 flex-col gap-1"><div className="flex items-center gap-2 font-display text-[30px] font-semibold leading-[36px] tracking-[-0.2px] text-[#231e1b]"><Icon name="users" className="h-[34px] w-[34px]" /><CountUp value={38} suffix="+" /></div><p className="text-[14px] leading-5 text-[#756c65]">Tim buka rekrutmen</p></div>
            <div className="flex min-w-0 flex-col gap-1"><div className="flex items-center gap-2 font-display text-[30px] font-semibold leading-[36px] tracking-[-0.2px] text-[#231e1b]"><CountUp value={120} suffix="+" /></div><p className="text-[14px] leading-5 text-[#756c65]">Mahasiswa terhubung</p></div>
            <div className="flex min-w-0 flex-col gap-1"><div className="flex items-center gap-2 font-display text-[30px] font-semibold leading-[36px] tracking-[-0.2px] text-[#231e1b]"><Icon name="grad" className="h-[34px] w-[34px]" /><CountUp value={24} /></div><p className="text-[14px] leading-5 text-[#756c65]">Kampus bergabung</p></div>
          </div>
        </section>

        <section id="kompetisi" className="mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={headingClass}>Kompetisi terbuka minggu ini</h2>
            <a href="/kompetisi" className="whitespace-nowrap font-sans text-[14px] font-medium leading-5 text-white hover:underline">Lihat semua lomba &gt;&gt;</a>
          </div>
          <div className="-mx-[10px] -mt-[14px] flex gap-6 overflow-x-auto px-[10px] pb-[30px] pt-[46px] [scroll-snap-type:x_mandatory] [scrollbar-color:rgba(0,0,0,0.2)_transparent] [scrollbar-width:thin]" id="compRow">
            {visibleCompetitions.map((competition) => <CompetitionCard key={competition.id} competition={competition} />)}
          </div>
        </section>

        <section className="relative mt-[84px] flex min-h-[262px] items-end rounded-[30px] bg-[linear-gradient(46.62deg,#7b2a55_10.116%,#e3623a_55.033%,#fdb045_89.884%)] p-[36px_48px_38px] backdrop-blur-[24px] max-[1023px]:mt-[110px] max-[1023px]:flex-col max-[1023px]:items-start max-[1023px]:p-[32px_28px_0]">
          <div className="relative z-[2] flex w-[511px] max-w-full flex-col items-start justify-center gap-[15px] self-stretch text-white max-[1023px]:w-full max-[1023px]:pb-2">
            <h2 className="mb-[3px] font-display text-[40px] font-semibold leading-[36px] tracking-[-0.2px] max-[640px]:text-[30px] max-[640px]:leading-[32px] max-[640px]:[&_br]:hidden">Buat atau temukan tim<br />kamu sekarang</h2>
            <p className="max-w-[506px] text-[16px] leading-6">Daftar sebagai mahasiswa untuk mencari tim, atau ajukan verifikasi organisasi untuk mempublikasikan lombamu.</p>
            <a href="/rekrutmen" className="mt-[6px] inline-flex h-11 items-center justify-center rounded-full border border-white/80 bg-[rgba(255,255,255,0.95)] px-[25px] font-sans text-[14px] font-medium leading-5 text-[#231e1b] shadow-[0_2px_3px_rgba(0,0,0,0.3)] backdrop-blur-[4px] transition hover:-translate-y-px">Temukan tim sekarang</a>
          </div>
          <img className="pointer-events-none absolute bottom-0 right-2 z-[1] h-[337px] w-[393px] object-cover object-center max-[1180px]:aspect-[393/337] max-[1180px]:h-auto max-[1180px]:w-[40%] max-[1023px]:relative max-[1023px]:right-auto max-[1023px]:mt-[-40px] max-[1023px]:max-w-[393px] max-[1023px]:w-full max-[1023px]:self-center" src={assets.dashboardDevice} alt="Mockup Synchro di perangkat lipat" />
        </section>

        <section id="rekrutmen" className="mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={headingClass}>Tim yang membuka rekrutmen</h2>
            <a href="#" className="whitespace-nowrap font-sans text-[14px] font-medium leading-5 text-[#cc2b02] hover:underline">Lihat Reqruitment tim &gt;&gt;</a>
          </div>
          <div className="grid grid-cols-3 gap-[21px_20px] px-[10px] pb-6 pt-[19px] max-[1180px]:grid-cols-2 max-[640px]:grid-cols-1" id="teamGrid">
            {visibleTeams.map((team) => (
              <TeamCard key={team.id} team={team} saved={savedTeams.includes(team.id)} onSave={() => toggleSave(team.id)} onJoin={() => navigate('/rekrutmen')} />
            ))}
          </div>
          <p className="py-8 text-center text-[14px] text-[#756c65]" id="emptyMsg" hidden={visibleTeams.length > 0}>Tidak ada hasil yang cocok dengan pencarianmu.</p>
        </section>
      </main>
      <DashboardFooter />
    </DashboardLayout>
  )
}
