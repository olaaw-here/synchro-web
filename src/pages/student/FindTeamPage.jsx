import { useMemo, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StudentTopbar from '@/components/layout/StudentTopbar'
import RecruitmentCard from '@/components/team/RecruitmentCard'
import ApplicationModal from '@/components/team/ApplicationModal'
import TeamWizardModal from '@/components/team/TeamWizardModal'
import Icon from '@/components/ui/Icon'
import { teams } from '@/services/mocks/teams'

const competitions = ['Semua Kompetisi', 'Hackathon Code the Future', 'Hackathon Nusantara 2027']
const fields = ['Semua Bidang', 'Teknologi', 'Desain', 'Bisnis']
const skills = ['Semua Skill', 'UI/UX Designer', 'Backend Engineer', 'Frontend Engineer']
const universities = ['Semua Universitas', 'UPN “Veteran” Jawa Timur', 'Universitas Indonesia']

export default function FindTeamPage() {
  const [query, setQuery] = useState('')
  const [competitionFilter, setCompetitionFilter] = useState(competitions[0])
  const [fieldFilter, setFieldFilter] = useState(fields[0])
  const [skillFilter, setSkillFilter] = useState(skills[0])
  const [universityFilter, setUniversityFilter] = useState(universities[0])
  const [savedTeams, setSavedTeams] = useState([])
  const [applicationOpen, setApplicationOpen] = useState(false)
  const [wizardOpen, setWizardOpen] = useState(false)

  const visibleTeams = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return teams.filter((team) => {
      const matchText = !normalized || `${team.team} ${team.competition} ${team.leader} ${team.roles.join(' ')}`.toLowerCase().includes(normalized)
      const matchCompetition = competitionFilter === competitions[0] || team.competition === competitionFilter
      const matchSkill = skillFilter === skills[0] || team.roles.includes(skillFilter)
      const matchUniversity = universityFilter === universities[0] || team.campus.includes(universityFilter)
      return matchText && matchCompetition && matchSkill && matchUniversity
    })
  }, [query, competitionFilter, skillFilter, universityFilter, fieldFilter])

  const toggleSave = (id) => setSavedTeams((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  const resetFilters = () => {
    setCompetitionFilter(competitions[0])
    setFieldFilter(fields[0])
    setSkillFilter(skills[0])
    setUniversityFilter(universities[0])
  }

  return (
    <DashboardLayout active="find-team" contentClassName="bg-[#fff8f5]" logoVariant="orange">
      <main className="relative z-[1] mx-auto max-w-[1040px] px-8 max-[640px]:px-4">
        <StudentTopbar searchId="recruitmentSearch" value={query} onChange={(event) => setQuery(event.target.value)} />

        <section className="pb-12 pt-2 max-[1023px]:pt-5">
          <div className="mb-5 flex items-end justify-between gap-5 max-[640px]:items-start">
            <div>
              <h1 className="font-display text-[25px] font-bold leading-8 tracking-[-0.5px]">Rekrutmen Tim</h1>
              <p className="max-w-[560px] text-[11px] leading-4 text-[#7a746f] max-[640px]:max-w-[240px]">Temukan tim yang sedang membuka kesempatan bergabung dan pilih posisi yang sesuai dengan minat serta keahlianmu.</p>
            </div>
            <button className="inline-flex h-[42px] items-center gap-[10px] whitespace-nowrap rounded-full bg-[#ff5b0a] pl-4 pr-2 text-[12px] font-bold text-white max-[640px]:h-[38px] max-[640px]:pl-3" type="button" onClick={() => setWizardOpen(true)}>
              Buat tim baru <span className="grid h-[25px] w-[25px] place-items-center rounded-full bg-white text-[19px] text-[#ff5b0a]">+</span>
            </button>
          </div>

          <div className="mb-5 rounded-[16px] border border-white bg-[rgba(255,255,255,0.86)] p-[17px_16px_14px] shadow-[0_2px_5px_rgba(35,30,27,0.04)]">
            <div className="grid grid-cols-4 gap-2 max-[1023px]:grid-cols-2 max-[640px]:grid-cols-1">
              <label className="flex h-[38px] items-center gap-[7px] rounded-[8px] border border-[#ddd] bg-white px-[9px]">
                <Icon name="trophy" className="h-[14px] w-[14px] text-[#888]" />
                <select id="competitionFilter" value={competitionFilter} onChange={(event) => setCompetitionFilter(event.target.value)} className="h-full w-full border-0 bg-transparent text-[10px] text-[#555] outline-0">
                  {competitions.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="flex h-[38px] items-center gap-[7px] rounded-[8px] border border-[#ddd] bg-white px-[9px]">
                <Icon name="users" className="h-[14px] w-[14px] text-[#888]" />
                <select id="fieldFilter" value={fieldFilter} onChange={(event) => setFieldFilter(event.target.value)} className="h-full w-full border-0 bg-transparent text-[10px] text-[#555] outline-0">
                  {fields.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="flex h-[38px] items-center gap-[7px] rounded-[8px] border border-[#ddd] bg-white px-[9px]">
                <Icon name="user" className="h-[14px] w-[14px] text-[#888]" />
                <select id="skillFilter" value={skillFilter} onChange={(event) => setSkillFilter(event.target.value)} className="h-full w-full border-0 bg-transparent text-[10px] text-[#555] outline-0">
                  {skills.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="flex h-[38px] items-center gap-[7px] rounded-[8px] border border-[#ddd] bg-white px-[9px]">
                <Icon name="grad" className="h-[14px] w-[14px] text-[#888]" />
                <select id="universityFilter" value={universityFilter} onChange={(event) => setUniversityFilter(event.target.value)} className="h-full w-full border-0 bg-transparent text-[10px] text-[#555] outline-0">
                  {universities.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>

            <div className="mt-[10px] flex items-center justify-between gap-3 max-[640px]:flex-col max-[640px]:items-start">
              <p className="text-[9px] text-[#777]">
                Filter lainnya:{' '}
                <button className="ml-[5px] h-[22px] rounded-full bg-[#ff7540] px-2 text-[8.5px] text-white" type="button">Pengalaman⌄</button>
                <button className="ml-[5px] h-[22px] rounded-full bg-[#d94322] px-2 text-[8.5px] text-white" type="button">Konfirmasi Waktu⌄</button>
              </p>
              <div className="flex gap-2">
                <button className="inline-flex h-[31px] items-center gap-[5px] rounded-full border border-[#eee] bg-white px-[10px] text-[9px] font-semibold text-[#777]" type="button" id="resetFilters" onClick={resetFilters}><Icon name="reset" className="h-3 w-3" />Reset Filter</button>
                <button className="inline-flex h-[31px] items-center gap-[5px] rounded-full border border-[#ffccaf] bg-[#fff2ea] px-[10px] text-[9px] font-semibold text-[#d94f12]" type="button"><Icon name="filter" className="h-3 w-3" />Terapan Filter</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-5 max-[1180px]:grid-cols-2 max-[640px]:grid-cols-1" id="recruitmentGrid">
            {visibleTeams.map((team) => (
              <RecruitmentCard key={team.id} team={team} saved={savedTeams.includes(team.id)} onSave={() => toggleSave(team.id)} onJoin={() => setApplicationOpen(true)} />
            ))}
          </div>
          <p className="p-12 text-center text-[#756c65]" id="recruitmentEmpty" hidden={visibleTeams.length > 0}>Tidak ada tim yang sesuai dengan filter.</p>
        </section>
      </main>

      <ApplicationModal open={applicationOpen} onClose={() => setApplicationOpen(false)} />
      <TeamWizardModal open={wizardOpen} onClose={() => setWizardOpen(false)} />
    </DashboardLayout>
  )
}
