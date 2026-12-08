import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OnboardingLayout from '@/layouts/OnboardingLayout'
import ProgressStepper from '@/components/onboarding/ProgressStepper'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { getSpecIcon } from '@/utils/assets'
import { useOnboarding } from '@/context/OnboardingContext'

const specializations = [
  { name: 'Teknologi', width: 20, height: 20, nativeOrange: true },
  { name: 'Desain', width: 20, height: 20, nativeOrange: true },
  { name: 'Bisnis', width: 20, height: 20 },
  { name: 'Pemasaran', width: 20, height: 20 },
  { name: 'Riset', width: 16.25, height: 16.25 },
  { name: 'Penulisan', width: 20, height: 20 },
  { name: 'Multimedia', width: 20, height: 20 },
  { name: 'Teknik', width: 20, height: 20 },
  { name: 'Manajemen', width: 17.0833, height: 16.25 },
  { name: 'Sains', width: 20, height: 20 },
  { name: 'Kesehatan', width: 20, height: 20 },
  { name: 'Edukasi', width: 20, height: 20 },
  { name: 'Sosial & Humaniora', width: 19.5833, height: 16.25, tall: true },
  { name: 'Hukum & Kebijakan', width: 20, height: 20, tall: true },
  { name: 'Lingkungan & Keberlanjutan', width: 20, height: 20, tall: true },
]

const orangeFilter = '[filter:brightness(0)_saturate(100%)_invert(44%)_sepia(93%)_saturate(3566%)_hue-rotate(3deg)_brightness(102%)_contrast(103%)]'
const darkFilter = '[filter:brightness(0)_saturate(100%)_invert(6%)_sepia(4%)_saturate(600%)_hue-rotate(15deg)_brightness(96%)_contrast(92%)]'

export default function SpecializationPage() {
  const navigate = useNavigate()
  const { onboarding, setOnboarding } = useOnboarding()
  const { message, showToast } = useToast()
  const [selected, setSelected] = useState(onboarding.specializations.length ? onboarding.specializations : ['Teknologi', 'Desain'])

  const toggle = (name) => {
    setSelected((current) => (current.includes(name) ? current.filter((item) => item !== name) : [...current, name]))
  }

  const goToRoleTags = (specializationsToUse) => {
    setOnboarding({ specializations: specializationsToUse })
    navigate('/tag-role')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!selected.length) {
      showToast('Pilih minimal satu bidang spesialisasi.')
      return
    }
    goToRoleTags(selected)
  }

  return (
    <OnboardingLayout>
      <main className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4" data-node-id="253:1382">
        <section className="flex w-full max-w-[760px] flex-col items-start gap-6 rounded-2xl border border-[#dcd9d0] bg-white p-[35px_48px_40px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[759px]:p-[32px_24px_36px] max-[480px]:gap-5 max-[480px]:p-[28px_18px_32px]" aria-labelledby="spec-title" data-node-id="201:633">
          <a className="flex w-fit p-1 text-[#ff5500] transition hover:-translate-x-[3px] hover:text-[#4a4a4a]" href="/buat-akun" aria-label="Kembali">
            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />
            </svg>
          </a>

          <header className="flex w-full flex-col items-center gap-[5.6px]">
            <h1 id="spec-title" className="m-0 font-team text-[28px] font-bold leading-[33.6px] tracking-[-0.7px] text-[#ff5b0a] max-[480px]:text-2xl max-[480px]:leading-[29px]">Spesialisasi</h1>
            <p className="m-0 text-center text-[13.5px] leading-[19.58px] text-[#575652]">Pilih bidang spesialisasimu untuk menentukan tag role di langkah berikutnya</p>
            <ProgressStepper active={4} wrapperClassName="w-full pt-3" />
          </header>

          <form id="spec-form" className="flex w-full flex-col items-start gap-6" noValidate onSubmit={handleSubmit}>
            <div className="grid w-full grid-cols-4 items-stretch gap-3 max-[680px]:grid-cols-3 max-[480px]:grid-cols-2" role="group" aria-label="Daftar spesialisasi">
              {specializations.map((item) => {
                const isSelected = selected.includes(item.name)
                const filterClass = isSelected && !item.nativeOrange ? orangeFilter : !isSelected && item.nativeOrange ? darkFilter : ''
                return (
                  <button
                    key={item.name}
                    type="button"
                    className={[
                      'flex min-h-[72px] flex-col items-center justify-center gap-[7px] rounded-[10px] border p-[14px_12px] text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a]',
                      item.tall ? 'min-h-[87px] max-[680px]:min-h-[72px]' : '',
                      isSelected ? 'border-[#ff5b0a] bg-[#f2e4e0]' : 'border-[#dcd9d0] bg-[#f4f3ef] hover:border-[#c4c0b5] hover:bg-[#efece6]',
                    ].filter(Boolean).join(' ')}
                    data-spec={item.name}
                    aria-pressed={isSelected}
                    onClick={() => toggle(item.name)}
                  >
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center">
                      <img src={getSpecIcon(item.name)} width={item.width} height={item.height} alt="" className={['block', filterClass].filter(Boolean).join(' ')} />
                    </span>
                    <span className={['font-sans text-[12.5px] leading-normal text-[#141413]', isSelected ? 'font-semibold' : 'font-medium'].join(' ')}>{item.name}</span>
                  </button>
                )
              })}
            </div>

            <footer className="flex w-full gap-4 pt-2 max-[560px]:flex-col max-[560px]:items-stretch">
              <button type="submit" id="spec-continue-btn" className="h-[42px] min-w-0 flex-1 basis-0 rounded-full border border-[#ff5b0a] bg-[#ff5b0a] px-5 py-3 text-[13.5px] font-semibold text-white transition hover:border-[#e85006] hover:bg-[#e85006] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[560px]:w-full max-[560px]:flex-none">Lanjutkan</button>
              <button type="button" id="spec-skip-btn" className="h-[42px] min-w-0 flex-1 basis-0 rounded-full border border-[#e5e2da] bg-[#e5e2da] px-5 py-3 text-[13.5px] font-semibold text-[#3d3c38] transition hover:border-[#dbd7cd] hover:bg-[#dbd7cd] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[560px]:w-full max-[560px]:flex-none" onClick={() => goToRoleTags(['Teknologi', 'Desain'])}>Lewati</button>
            </footer>
          </form>
        </section>
      </main>
      <Toast message={message} />
    </OnboardingLayout>
  )
}
