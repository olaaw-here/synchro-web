import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OnboardingLayout from '@/layouts/OnboardingLayout'
import FormField from '@/components/onboarding/FormField'
import ProgressStepper from '@/components/onboarding/ProgressStepper'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { assets } from '@/utils/assets'
import { useOnboarding } from '@/context/OnboardingContext'

const universities = [
  'UPN “Veteran” Jawa Timur',
  'Institut Teknologi Sepuluh Nopember',
  'Universitas Airlangga',
  'Universitas Indonesia',
  'Institut Teknologi Bandung',
  'Universitas Gadjah Mada',
  'Universitas Brawijaya',
]

export default function CompleteProfilePage() {
  const navigate = useNavigate()
  const { onboarding, setOnboarding } = useOnboarding()
  const { message, showToast } = useToast()
  const fileRef = useRef(null)
  const [university, setUniversity] = useState(onboarding.university || universities[0])
  const [studyProgram, setStudyProgram] = useState(onboarding.studyProgram || '')
  const [cvUrl, setCvUrl] = useState(onboarding.cvUrl || '')
  const [portfolioUrl, setPortfolioUrl] = useState(onboarding.portfolioUrl || '')
  const [preview, setPreview] = useState('')
  const [errors, setErrors] = useState({})

  const isValidHttpUrl = (value) => {
    try {
      const parsed = new URL(value)
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
    } catch {
      return false
    }
  }

  const handleFile = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      showToast('Format foto harus JPG atau PNG.')
      event.target.value = ''
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran foto maksimal 2 MB.')
      event.target.value = ''
      return
    }
    setPreview(URL.createObjectURL(file))
    showToast('Foto profil berhasil dipilih.')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = {}
    if (!studyProgram.trim()) next.studyProgram = true
    if (cvUrl && !isValidHttpUrl(cvUrl)) next.cvUrl = true
    if (portfolioUrl && !isValidHttpUrl(portfolioUrl)) next.portfolioUrl = true
    setErrors(next)
    if (next.studyProgram) return showToast('Program Studi wajib diisi.')
    if (next.cvUrl) return showToast('Masukkan tautan CV yang valid (https://...).')
    if (next.portfolioUrl) return showToast('Masukkan tautan portofolio yang valid (https://...).')

    setOnboarding({
      university,
      studyProgram: studyProgram.trim(),
      cvUrl: cvUrl.trim(),
      portfolioUrl: portfolioUrl.trim(),
      portfolioStatus: cvUrl || portfolioUrl ? 'Terpasang' : 'Belum diisi',
    })
    navigate('/spesialisasi')
  }

  const inputClassName = (field) => [
    'h-10 w-full rounded-lg border px-3.5 py-[11px] font-sans text-[13.5px] leading-normal text-[#141413] transition-colors placeholder:text-[#8a8882] focus:outline-none focus:bg-white',
    errors[field]
      ? 'border-[#dc2626] bg-[#fef2f2]'
      : 'border-transparent bg-[#f4f3ef] focus:border-[#ff5b0a]',
  ].join(' ')

  return (
    <OnboardingLayout>
      <main className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4" data-node-id="253:1362">
        <section className="flex w-full max-w-[720px] flex-col items-start gap-6 rounded-2xl border border-[#dcd9d0] bg-white p-[36px_52px_40px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[719px]:p-[32px_24px_36px] max-[480px]:gap-5 max-[480px]:p-[28px_18px_32px]" aria-labelledby="profile-title" data-node-id="201:565">
          <a className="flex w-fit p-1 text-[#ff5500] transition hover:-translate-x-[3px] hover:text-[#4a4a4a]" href="/verifikasi-akun" aria-label="Kembali">
            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />
            </svg>
          </a>

          <header className="flex w-full flex-col items-center">
            <h1 id="profile-title" className="m-0 font-team text-[28px] font-bold leading-[33.6px] tracking-[-0.7px] text-[#ff5b0a] max-[480px]:text-2xl max-[480px]:leading-[29px]">Lengkapi Profil</h1>
            <div className="mt-[5.38px] flex w-full max-w-[460px] justify-center px-[42.28px] max-[719px]:px-0">
              <p className="m-0 text-center text-[13.5px] leading-[19.58px] text-[#575652]">Isi informasi akademik dan tautan karyamu agar tim mudah{' '}<br className="max-[719px]:hidden" />mengenalimu</p>
            </div>
            <ProgressStepper active={3} wrapperClassName="w-full pt-[18px]" />
          </header>

          <form id="profile-form" className="flex w-full flex-col items-start gap-4" noValidate onSubmit={handleSubmit} data-node-id="201:577">
            <div className="flex w-full flex-col items-center gap-2 pb-1">
              <span className="text-[13px] font-medium leading-[18.85px] text-[#141413]">Foto Profil</span>
              <div className="relative h-[78px] w-[78px]">
                <button type="button" id="avatar-upload-btn" className="flex h-[78px] w-[78px] items-center justify-center overflow-hidden rounded-full border border-dashed border-[#c7c3b8] bg-[#f4f3ef] p-0 transition hover:border-[#ff5b0a] hover:bg-[#efece6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a]" aria-label="Unggah foto profil" onClick={() => fileRef.current?.click()}>
                  {!preview && <img id="avatar-camera-icon" src={assets['icon-camera']} width={22} height={22} alt="" className="block h-[22px] w-[22px]" />}
                  {preview && <img id="avatar-preview-img" src={preview} alt="Preview foto profil" className="block h-[78px] w-[78px] object-cover" />}
                </button>
                <span className="pointer-events-none absolute bottom-0 right-0 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-[#ff5b0a]" aria-hidden="true">
                  <img src={assets['icon-plus']} width={14} height={14} alt="" className="block h-3.5 w-3.5" />
                </span>
                <input ref={fileRef} id="avatar-file-input" type="file" accept="image/jpeg,image/png" className="sr-only" onChange={handleFile} />
              </div>
              <p className="m-0 text-center text-xs leading-[17.4px] text-[#575652]">Ketuk untuk unggah foto · JPG/PNG maks. 2 MB</p>
            </div>

            <div className="flex w-full items-start gap-[14px] max-[560px]:flex-col max-[560px]:items-stretch">
              <FormField htmlFor="university-select" label="Universitas" col>
                <div className="relative w-full">
                  <select id="university-select" name="university" className="h-[39px] w-full appearance-none rounded-lg border border-transparent bg-[#f4f3ef] pl-3.5 pr-9 text-[13.5px] leading-[15px] text-[#141413] transition-colors focus:border-[#ff5b0a] focus:bg-white focus:outline-none" value={university} onChange={(event) => setUniversity(event.target.value)}>
                    {universities.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                  <img src={assets['icon-chevron-down']} width={14} height={14} alt="" className="pointer-events-none absolute right-3 top-1/2 block h-3.5 w-3.5 -translate-y-1/2" />
                </div>
              </FormField>
              <FormField htmlFor="study-program" label="Program Studi" col>
                <input id="study-program" name="study_program" type="text" className={inputClassName('studyProgram')} placeholder="Contoh: Sistem Informasi" required value={studyProgram} onChange={(event) => { setStudyProgram(event.target.value); setErrors((current) => ({ ...current, studyProgram: false })) }} />
              </FormField>
            </div>

            {/* TODO(contract): CV dan portofolio berupa tautan; tidak ada upload dokumen di onboarding. */}
            <FormField htmlFor="cv-link" label="Link CV">
              <input id="cv-link" name="cv_link" type="url" className={inputClassName('cvUrl')} placeholder="Contoh: https://drive.google.com/..." value={cvUrl} onChange={(event) => { setCvUrl(event.target.value); setErrors((current) => ({ ...current, cvUrl: false })) }} />
            </FormField>
            <FormField htmlFor="portfolio-link" label="Link Portofolio (opsional)">
              <input id="portfolio-link" name="portfolio_link" type="url" className={inputClassName('portfolioUrl')} placeholder="Contoh: https://github.com/username atau link Figma" value={portfolioUrl} onChange={(event) => { setPortfolioUrl(event.target.value); setErrors((current) => ({ ...current, portfolioUrl: false })) }} />
            </FormField>

            <footer className="flex w-full gap-4 pt-2.5 max-[560px]:flex-col max-[560px]:items-stretch">
              <button type="submit" id="profile-continue-btn" className="h-[42px] min-w-0 flex-1 basis-0 rounded-full border border-[#ff5b0a] bg-[#ff5b0a] px-5 py-3 text-[13.5px] font-semibold text-white transition hover:border-[#e85006] hover:bg-[#e85006] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[560px]:w-full max-[560px]:flex-none">Lanjutkan</button>
              <button type="button" id="profile-skip-btn" className="h-[42px] min-w-0 flex-1 basis-0 rounded-full border border-[#e5e2da] bg-[#e5e2da] px-5 py-3 text-[13.5px] font-semibold text-[#3d3c38] transition hover:border-[#dbd7cd] hover:bg-[#dbd7cd] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[560px]:w-full max-[560px]:flex-none" onClick={() => navigate('/spesialisasi')}>Lewati</button>
            </footer>
          </form>
        </section>
      </main>
      <Toast message={message} />
    </OnboardingLayout>
  )
}
