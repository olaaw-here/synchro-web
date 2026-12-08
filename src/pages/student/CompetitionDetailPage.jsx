import { useState } from 'react'
import { useParams } from 'react-router-dom'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StudentTopbar from '@/components/layout/StudentTopbar'
import SimpleFooter from '@/components/layout/SimpleFooter'
import Icon from '@/components/ui/Icon'
import { assets } from '@/utils/assets'
import { teams } from '@/services/mocks/teams'

export default function CompetitionDetailPage() {
  const { id } = useParams()
  const tournamentId = Math.max(1, Math.min(5, Number(id) || 1))
  const [registered, setRegistered] = useState(false)
  const [saved, setSaved] = useState(false)
  const [appliedTeams, setAppliedTeams] = useState([])
  const [savedTeams, setSavedTeams] = useState([])

  const toggleTeamApplied = (teamId) => {
    setAppliedTeams((current) => (current.includes(teamId) ? current.filter((item) => item !== teamId) : [...current, teamId]))
  }
  const toggleTeamSaved = (teamId) => {
    setSavedTeams((current) => (current.includes(teamId) ? current.filter((item) => item !== teamId) : [...current, teamId]))
  }

  return (
    <DashboardLayout active="competitions" contentClassName="bg-[#fff8f5]">
      <main className="relative z-[1]">
        <div className="mx-auto max-w-[1040px] px-8 max-[1023px]:px-4">
          <StudentTopbar searchId="detailSearch" />

          <a className="mb-[14px] inline-flex h-11 items-center gap-2 text-[13px] font-semibold text-[#4a433e] max-[640px]:mb-0" href="/kompetisi"><span className="text-[19px]">←</span> Kembali ke daftar kompetisi</a>

          <section className="pb-[58px]">
            <article className="grid min-h-[400px] grid-cols-[303px_1fr] gap-6 rounded-3xl border border-white/[0.92] bg-white/[0.86] p-6 shadow-[0_8px_24px_rgba(35,30,27,0.08)] backdrop-blur-[16px] max-[1023px]:grid-cols-[250px_1fr] max-[640px]:grid-cols-1 max-[640px]:p-4">
              <div className="h-[351px] w-[303px] overflow-hidden rounded-2xl bg-[#13295d] max-[1023px]:w-[250px] max-[640px]:h-auto max-[640px]:w-full">
                <img id="detailPoster" src={assets.hackathonNusantara} alt="Poster Hackathon Nusantara 2027" data-tournament={tournamentId} className="h-full w-full object-cover max-[640px]:h-auto" />
              </div>

              <div className="flex min-w-0 flex-col">
                <p className="my-[2px] mb-[5px] text-[11px] leading-4 text-[#766f6a]">Diselenggarakan oleh <strong id="detailOrganizer" className="text-[#231e1b]">BRM Fashion UI 2027</strong></p>
                <h1 id="detailTitle" className="mb-3 font-display text-[24px] font-bold leading-[30px] tracking-[-0.5px] max-[640px]:text-[21px]">Hackathon Nusantara 2027</h1>

                <div className="mb-3 flex gap-2">
                  <button className="inline-flex h-8 items-center gap-[7px] rounded-[7px] border border-[#ddd] bg-white px-2.5 text-[11px] font-semibold" type="button" aria-label="Bagikan kompetisi"><Icon name="share" className="h-[13px] w-[13px]" />Bagikan</button>
                  <button className={['inline-flex h-8 items-center gap-[7px] rounded-[7px] border px-2.5 text-[11px] font-semibold', saved ? 'border-[#ff5b0a] bg-[#ff5b0a] text-white' : 'border-[#ddd] bg-white'].join(' ')} id="saveDetail" type="button" onClick={() => setSaved((value) => !value)}>
                    <Icon name="bookmark" className="h-[13px] w-[13px]" />Simpan
                  </button>
                </div>

                <div className="mb-[15px] grid grid-cols-4 gap-2 max-[640px]:grid-cols-2">
                  <div className="flex min-h-[50px] flex-col justify-center rounded-lg border border-[#ede7e2] bg-white/[0.72] p-2"><span className="text-[9px] leading-[13px] text-[#817a75]">Kategori</span><strong className="text-[11px] leading-4">Teknologi</strong></div>
                  <div className="flex min-h-[50px] flex-col justify-center rounded-lg border border-[#ede7e2] bg-white/[0.72] p-2"><span className="text-[9px] leading-[13px] text-[#817a75]">Biaya Final</span><strong className="text-[11px] leading-4">Gratis</strong></div>
                  <div className="flex min-h-[50px] flex-col justify-center rounded-lg border border-[#ede7e2] bg-white/[0.72] p-2"><span className="text-[9px] leading-[13px] text-[#817a75]">Tingkat</span><strong className="text-[11px] leading-4">Nasional</strong></div>
                  <div className="flex min-h-[50px] flex-col justify-center rounded-lg border border-[#ede7e2] bg-white/[0.72] p-2"><span className="text-[9px] leading-[13px] text-[#817a75]">Deadline</span><strong className="text-[11px] leading-4 text-[#e12525]">20 Jan 2027</strong></div>
                </div>

                <h2 className="mb-[7px] font-display text-[14px] font-bold leading-5">Tentang kompetisi</h2>
                <p className="mb-[14px] text-[11px] leading-4 text-[#69625d]" id="detailDescription">Hackathon Nusantara 2027 (HN 2027) adalah lomba pengembangan teknologi yang menginspirasi inovasi digital dan kolaborasi lintas wilayah. Peserta membangun solusi berdampak untuk tantangan sosial dan industri.</p>

                <button className={['mt-auto h-11 rounded-lg text-[13px] font-bold text-white', registered ? 'bg-[#6a6a6a]' : 'bg-[#ff5b0a]'].join(' ')} id="registerButton" type="button" onClick={() => setRegistered((value) => !value)}>
                  {registered ? 'Pendaftaran tercatat' : 'Daftar Sekarang'} <span className="ml-[5px]">{registered ? '✓' : '→'}</span>
                </button>
              </div>
            </article>
          </section>
        </div>

        <section className="bg-white">
          <div className="mx-auto max-w-[1040px] px-8 py-8 max-[640px]:px-4 max-[640px]:py-6">
            <div className="mb-[18px] flex flex-wrap items-end justify-between gap-3">
              <div><h2 className="font-display text-[22px] font-bold leading-7">Tim yang membuka rekrutmen</h2><p className="text-[10px] leading-4 text-[#817a75]">Temukan tim yang membuka rekrutmen untuk lomba ini</p></div>
              <a className="inline-flex h-9 items-center gap-2 rounded-full bg-[#ff5b0a] py-0 pl-3.5 pr-2.5 text-[11px] font-bold text-white" href="#">Buat tim baru <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-white text-[20px] text-[#ff5b0a]">›</span></a>
            </div>

            <div className="grid grid-cols-3 gap-5 max-[1023px]:grid-cols-2 max-[640px]:grid-cols-1">
              {teams.slice(0, 3).map((team) => (
                <article key={team.id} className="min-h-[280px] rounded-[20px] border border-[#dedbd5] bg-white p-[18px]">
                  <div className="flex items-center gap-2 border-b border-[#e8e4de] pb-3">
                    <img src={assets.studentAvatar} alt="" className="h-[38px] w-[38px] rounded-full object-cover" />
                    <div className="flex min-w-0 flex-col"><strong className="text-[9px]">Higoai/Rahm</strong><small className="text-[7.5px] text-[#777]">{team.campus}</small></div>
                    <span className="ml-auto border-l-2 border-[#ff5b0a] pl-2 text-[8px] font-bold">2/5 terisi</span>
                  </div>
                  <h3 className="mb-[2px] mt-3 flex items-center gap-1.5 text-[12px] text-[#ff5b0a]"><Icon name="trophy" className="h-[14px] w-[14px]" />{team.competition}</h3>
                  <p className="mb-[10px] text-[10px] text-[#666]">{team.team}</p>
                  <small className="mb-1.5 block text-[9px] text-[#777]">Role yang dibutuhkan:</small>
                  <div className="flex gap-1.5">
                    <b className="rounded-[7px] bg-[#ffe8d9] px-2 py-[5px] text-[8.5px] text-[#dc5308]">UI/UX Designer</b>
                    <b className="rounded-[7px] bg-[#ffe8d9] px-2 py-[5px] text-[8.5px] text-[#dc5308]">Backend Engineer</b>
                  </div>
                  <p className="my-2.5 flex items-center gap-[5px] text-[8.5px] text-[#777]"><Icon name="calendar" className="h-[13px] w-[13px]" />{team.deadline}</p>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => toggleTeamApplied(team.id)} className="h-[35px] flex-1 rounded-lg bg-[#ff5b0a] text-[9px] font-bold text-white">{appliedTeams.includes(team.id) ? 'Lamaran terkirim' : ''}</button>
                    <button type="button" aria-label="Simpan tim" className={['h-[35px] w-[35px] rounded-lg border', savedTeams.includes(team.id) ? 'border-[#ff5b0a] bg-[#ff5b0a] text-white' : 'border-[#ddd] bg-white'].join(' ')} onClick={() => toggleTeamSaved(team.id)}><Icon name="bookmark" className="h-[13px] w-[13px]" /></button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SimpleFooter />
      </main>
    </DashboardLayout>
  )
}
