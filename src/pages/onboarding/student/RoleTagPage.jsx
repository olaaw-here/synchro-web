import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OnboardingLayout from '@/layouts/OnboardingLayout'
import ProgressStepper from '@/components/onboarding/ProgressStepper'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { useOnboarding } from '@/context/OnboardingContext'

const roleCatalog = {
  Teknologi: ['Frontend Engineer', 'Backend Engineer', 'Fullstack Developer', 'Mobile Developer', 'Data / AI Engineer', 'DevOps / Cloud'],
  Desain: ['UI/UX Designer', 'Product Designer', 'UX Researcher', 'Graphic Designer', '3D / Motion'],
  Bisnis: ['Business Strategist', 'Business Analyst', 'Financial Analyst', 'Pitch Deck Lead'],
  Pemasaran: ['Digital Marketer', 'Brand Strategist', 'Social Media Specialist', 'Growth Hacker'],
  Riset: ['Academic Researcher', 'Data Analyst', 'Market Researcher', 'Scientific Writer'],
  Penulisan: ['Copywriter', 'Content Writer', 'Essayist', 'Technical Writer'],
  Multimedia: ['Video Editor', 'Videographer', 'Photographer', 'Sound Designer'],
  Teknik: ['Mechanical Engineer', 'Electrical Engineer', 'IoT Engineer', 'CAD Modeler'],
  Manajemen: ['Project Manager', 'Product Manager', 'Scrum Master', 'Operations Lead'],
  Sains: ['Lab Researcher', 'Biotech Analyst', 'Physics / Math Modeler', 'Chemist'],
  Kesehatan: ['Public Health Analyst', 'Medical Researcher', 'Health Tech Lead', 'Nutritionist'],
  Edukasi: ['Instructional Designer', 'EdTech Developer', 'Curriculum Planner', 'Mentor'],
  'Sosial & Humaniora': ['Social Researcher', 'Policy Analyst', 'Community Organizer', 'Sociologist'],
  'Hukum & Kebijakan': ['Legal Researcher', 'Debater / Moot Court', 'Public Policy Analyst', 'Compliance Lead'],
  'Lingkungan & Keberlanjutan': ['Sustainability Analyst', 'ESG Strategist', 'Environmental Engineer', 'Green Innovator'],
}

const defaultSelectedBySpec = {
  Teknologi: 'Frontend Engineer',
  Desain: 'UI/UX Designer',
}

export default function RoleTagPage() {
  const navigate = useNavigate()
  const { onboarding, setOnboarding } = useOnboarding()
  const { message, showToast } = useToast()
  const activeSpecs = useMemo(
    () => (onboarding.specializations.length ? onboarding.specializations.filter((item) => roleCatalog[item]) : ['Teknologi', 'Desain']),
    [onboarding.specializations],
  )
  const [selectedTags, setSelectedTags] = useState(() =>
    activeSpecs.map((spec) => defaultSelectedBySpec[spec] ?? roleCatalog[spec]?.[0]).filter(Boolean),
  )

  const toggleTag = (tag) => {
    setSelectedTags((current) => (current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!selectedTags.length) {
      showToast('Pilih minimal satu tag role.')
      return
    }
    setOnboarding({ specializations: activeSpecs, roleTags: selectedTags })
    navigate('/profil-siap')
  }

  return (
    <OnboardingLayout>
      <main className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4" data-node-id="253:1386">
        <section className="flex w-full max-w-[720px] flex-col items-start gap-6 rounded-2xl border border-[#dcd9d0] bg-white p-[35px_52px_40px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[719px]:p-[32px_24px_36px] max-[480px]:gap-5 max-[480px]:p-[28px_18px_32px]" aria-labelledby="role-tag-title" data-node-id="201:732">
          <header className="flex w-full flex-col items-center gap-[5.6px]">
            <h1 id="role-tag-title" className="m-0 font-team text-[28px] font-bold leading-[33.6px] tracking-[-0.7px] text-[#ff5b0a] max-[480px]:text-2xl max-[480px]:leading-[29px]">Tag Role</h1>
            <p className="m-0 text-center text-[13.5px] leading-[19.58px] text-[#575652]">Pilih role spesifik berdasarkan spesialisasi yang kamu pilih sebelumnya</p>
            <ProgressStepper active={5} wrapperClassName="w-full pt-3" />
          </header>

          <div className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2.5 rounded-[10px] border border-[#e5e2da] bg-[#faf9f6] p-[12px_14px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="whitespace-nowrap text-[12.5px] leading-[18.13px] text-[#575652]">Spesialisasi dipilih:</span>
              <div id="selected-spec-pills" className="flex flex-wrap items-center gap-2">
                {activeSpecs.map((spec) => <span className="inline-flex items-center whitespace-nowrap rounded-md bg-[#141413] px-2.5 py-[3.5px] text-xs font-semibold leading-[17.4px] text-white" key={spec}>{spec}</span>)}
              </div>
            </div>
            <a href="/spesialisasi" id="change-spec-link" className="whitespace-nowrap text-[12.5px] font-semibold leading-[18.13px] text-[#ff5b0a] hover:underline">Ubah spesialisasi</a>
          </div>

          <form id="role-tag-form" className="flex w-full flex-col items-start gap-6" noValidate onSubmit={handleSubmit}>
            <div id="role-sections-wrap" className="flex w-full flex-col items-start gap-[19px]">
              {activeSpecs.map((spec) => (
                <section className="flex w-full flex-col items-start gap-2.5" aria-labelledby={`heading-${spec}`} key={spec}>
                  <h2 id={`heading-${spec}`} className="m-0 w-full text-[12.5px] font-semibold uppercase leading-[18.13px] tracking-[0.625px] text-[#575652]">{spec}</h2>
                  <div className="flex w-full flex-wrap gap-2">
                    {(roleCatalog[spec] ?? []).map((tag) => {
                      const isSelected = selectedTags.includes(tag)
                      return (
                        <button
                          key={tag}
                          type="button"
                          className={[
                            'h-[34px] whitespace-nowrap rounded-lg border px-3.5 py-2 text-center font-sans text-[13px] leading-normal text-[#141413] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a]',
                            isSelected ? 'border-[#ff5b0a] bg-white font-semibold' : 'border-transparent bg-[#f2e4e0] font-medium hover:bg-[#ebd8d2]',
                          ].join(' ')}
                          aria-pressed={isSelected}
                          data-role-tag={tag}
                          onClick={() => toggleTag(tag)}
                        >
                          {tag}
                        </button>
                      )
                    })}
                  </div>
                </section>
              ))}
            </div>

            <footer className="flex w-full gap-4 pt-2 max-[560px]:flex-col max-[560px]:items-stretch">
              <button type="submit" id="role-tag-finish-btn" className="h-[42px] min-w-0 flex-1 basis-0 rounded-full border border-[#ff5b0a] bg-[#ff5b0a] px-5 py-3 text-[13.5px] font-semibold text-white transition hover:border-[#e85006] hover:bg-[#e85006] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[560px]:w-full max-[560px]:flex-none">Selesai</button>
              <button type="button" id="role-tag-skip-btn" className="h-[42px] min-w-0 flex-1 basis-0 rounded-full border border-[#e5e2da] bg-[#e5e2da] px-5 py-3 text-[13.5px] font-semibold text-[#3d3c38] transition hover:border-[#dbd7cd] hover:bg-[#dbd7cd] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[560px]:w-full max-[560px]:flex-none" onClick={() => navigate('/profil-siap')}>Lewati</button>
            </footer>
          </form>
        </section>
      </main>
      <Toast message={message} />
    </OnboardingLayout>
  )
}
