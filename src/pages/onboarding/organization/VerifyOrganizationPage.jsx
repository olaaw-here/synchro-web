import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OnboardingLayout from '@/layouts/OnboardingLayout'
import ProgressStepper from '@/components/onboarding/ProgressStepper'
import OtpInput from '@/components/ui/OtpInput'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { useOnboarding } from '@/context/OnboardingContext'

export default function VerifyOrganizationPage() {
  const navigate = useNavigate()
  const { onboarding } = useOnboarding()
  const { message, showToast } = useToast()
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [cooldown, setCooldown] = useState(0)
  const [invalidIndexes, setInvalidIndexes] = useState([])

  useEffect(() => {
    if (cooldown <= 0) return undefined
    const timer = window.setInterval(() => {
      setCooldown((value) => {
        if (value <= 1) {
          window.clearInterval(timer)
          return 0
        }
        return value - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [cooldown])

  const handleSubmit = (event) => {
    event.preventDefault()
    const invalid = digits.map((digit, index) => (/^\d$/.test(digit) ? -1 : index)).filter((index) => index >= 0)
    setInvalidIndexes(invalid)
    if (invalid.length) {
      showToast('Masukkan seluruh 6 digit kode verifikasi.')
      return
    }
    // TODO(flow): alur organisasi dipertahankan seperti legacy, langsung ke dasbor organisasi.
    navigate('/organisasi')
  }

  return (
    <OnboardingLayout>
      <main className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4">
        <section className="flex w-full max-w-[720px] flex-col items-center gap-7 rounded-2xl border border-[#dcd9d0] bg-white p-[35px_52px_44px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[480px]:gap-5 max-[480px]:p-[28px_18px_32px]" aria-labelledby="verify-title">
          <header className="flex w-full flex-col items-center gap-[10.59px]">
            <h1 id="verify-title" className="m-0 font-team text-[28px] font-bold leading-[33.6px] tracking-[-0.7px] text-[#ff5b0a] max-[480px]:text-2xl max-[480px]:leading-[29px]">Verifikasi Akun Organisasi</h1>
            <ProgressStepper active={2} wrapperClassName="w-full pt-2" />
          </header>

          <div className="flex w-full max-w-[460px] justify-center px-[14.02px] max-[719px]:px-0">
            <p className="m-0 text-center text-[14.5px] leading-[21.75px] text-[#3d3c38]">
              Kami telah mengirim kode 6 digit ke <strong id="verify-email-display" className="font-semibold text-[#141413]">{onboarding.email || 'organisasi@email.ac.id'}</strong>.{' '}<br className="max-[719px]:hidden" />
              Masukkan kode di bawah untuk melanjutkan.
            </p>
          </div>

          <form id="verify-form" className="flex w-full flex-col items-center gap-7" noValidate onSubmit={handleSubmit}>
            <div className="flex w-full max-w-[440px] flex-col items-start gap-[10.01px]">
              <label className="w-full text-[13px] font-medium leading-[18.85px] text-[#141413]">Kode Verifikasi 6 Digit</label>
              <OtpInput value={digits} onChange={(next) => { setDigits(next); setInvalidIndexes([]) }} invalidIndexes={invalidIndexes} />
            </div>

            <div className="flex flex-col items-center gap-2 pt-[7px]">
              <p className="m-0 text-center text-[12.5px] leading-[18.13px] text-[#575652]">Tidak menerima kode?</p>
              <button type="button" id="resend-code-btn" className="border-0 bg-transparent p-0 text-[13px] font-semibold text-[#141413] underline decoration-[#dcd9d0] decoration-1 underline-offset-2 transition-colors hover:text-[#ff5b0a] hover:decoration-[#ff5b0a] disabled:cursor-not-allowed disabled:text-[#575652]" disabled={cooldown > 0} onClick={() => { if (!cooldown) { setCooldown(30); showToast(`Kode verifikasi baru telah dikirim ke ${onboarding.email || 'email Anda'}.`) } }}>
                {cooldown > 0 ? `Kirim ulang (${cooldown}s)` : 'Kirim ulang kode'}
              </button>
            </div>

            <button type="submit" id="verify-submit-btn" className="h-[43px] w-full max-w-[280px] rounded-full border border-[#ff5b0a] bg-[#ff5b0a] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#e85006] hover:bg-[#e85006] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[480px]:max-w-full">Verifikasi</button>
          </form>
        </section>
      </main>
      <Toast message={message} />
    </OnboardingLayout>
  )
}
