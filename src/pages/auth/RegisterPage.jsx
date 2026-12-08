import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import OnboardingLayout from '@/layouts/OnboardingLayout'
import FormField from '@/components/onboarding/FormField'
import ProgressStepper from '@/components/onboarding/ProgressStepper'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { assets } from '@/utils/assets'
import { useOnboarding } from '@/context/OnboardingContext'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { setOnboarding } = useOnboarding()
  const { message, showToast } = useToast()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = true
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = true
    if (form.password.length < 8 || !/[a-zA-Z]/.test(form.password) || !/\d/.test(form.password)) next.password = true
    if (form.password !== form.confirmPassword) next.confirmPassword = true
    setErrors(next)
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    if (next.fullName) return showToast('Nama lengkap wajib diisi.')
    if (next.email) return showToast('Masukkan alamat email universitas yang valid.')
    if (next.password) return showToast('Password minimal 8 karakter dengan kombinasi huruf dan angka.')
    if (next.confirmPassword) return showToast('Konfirmasi password tidak cocok.')

    setSubmitting(true)
    setOnboarding({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      accountRole: 'student',
    })
    window.setTimeout(() => {
      setSubmitting(false)
      navigate('/verifikasi-akun')
    }, 350)
  }

  const inputClassName = (field) => [
    'h-10 w-full rounded-lg border px-3.5 py-[11px] font-sans text-[13.5px] leading-normal text-[#141413] transition-colors placeholder:text-[#8a8882] focus:outline-none focus:bg-white',
    errors[field]
      ? 'border-[#dc2626] bg-[#fef2f2]'
      : 'border-transparent bg-[#f4f3ef] focus:border-[#ff5b0a]',
  ].join(' ')

  return (
    <OnboardingLayout>
      <main className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4" data-node-id="253:1354">
        <section className="flex w-full max-w-[720px] flex-col items-start gap-6 rounded-2xl border border-[#dcd9d0] bg-white p-[35px_52px_40px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[480px]:gap-5 max-[480px]:p-[28px_18px_32px] min-[641px]:min-h-[456px]" aria-labelledby="register-title" data-node-id="208:3466">
          <Link className="flex w-fit p-1 text-[#ff5500] transition hover:-translate-x-[3px] hover:text-[#4a4a4a]" to="/buat-akun" state={{ role: 'student' }} aria-label="Kembali">
            <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
          </Link>

          <header className="flex w-full flex-col items-center gap-[5.6px]" data-node-id="208:3467">
            <h1 id="register-title" className="m-0 font-team text-[28px] font-bold leading-[33.6px] tracking-[-0.7px] text-[#ff5b0a] max-[480px]:text-2xl max-[480px]:leading-[29px]" data-node-id="208:3468">Create Your Account</h1>
            <p className="m-0 text-center text-[13.5px] leading-[19.58px] text-[#575652]" data-node-id="208:3469">Temukan tim dan kompetisi terbaikmu</p>
            <ProgressStepper active={1} wrapperClassName="w-full pt-[14px]" />
          </header>

          <form id="register-form" className="flex w-full flex-col items-start gap-4" noValidate onSubmit={handleSubmit} data-node-id="208:3477">
            <FormField htmlFor="full-name" label="Nama Lengkap">
              <input id="full-name" name="full_name" type="text" className={inputClassName('fullName')} placeholder="Contoh: Aditya Agung Nugroho" autoComplete="name" required value={form.fullName} onChange={update('fullName')} />
            </FormField>
            <FormField htmlFor="university-email" label="Email Universitas">
              <input id="university-email" name="university_email" type="email" className={inputClassName('email')} placeholder="Contoh: adityaagung@student.upnjatim.ac.id" autoComplete="email" required value={form.email} onChange={update('email')} />
            </FormField>
            <FormField htmlFor="password" label="Buat Password">
              <input id="password" name="password" type="password" className={inputClassName('password')} placeholder="Minimal 8 karakter dengan huruf & angka" autoComplete="new-password" required value={form.password} onChange={update('password')} />
            </FormField>
            <FormField htmlFor="confirm-password" label="Konfirmasi Password">
              <input id="confirm-password" name="confirm_password" type="password" className={inputClassName('confirmPassword')} placeholder="Ulangi password di atas" autoComplete="new-password" required value={form.confirmPassword} onChange={update('confirmPassword')} />
            </FormField>

            <div className="flex w-full items-end justify-center gap-4 pt-1.5 max-[560px]:flex-col max-[560px]:items-stretch">
              <button type="submit" id="register-submit-btn" className="h-10 min-w-0 flex-1 basis-0 rounded-full border border-[#ff5b0a] bg-[#ff5b0a] px-5 py-[11px] text-[13.5px] font-semibold text-white transition hover:border-[#e85006] hover:bg-[#e85006] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[560px]:w-full max-[560px]:flex-none" disabled={submitting}>{submitting ? 'Memproses...' : 'Daftar'}</button>
              <div className="flex min-w-0 flex-1 basis-0 flex-col items-center gap-2 max-[560px]:w-full max-[560px]:flex-none">
                <span className="whitespace-nowrap text-xs leading-[17.4px] text-[#575652]">atau daftar melalui</span>
                <button type="button" id="google-register-btn" className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#dcd9d0] bg-white px-5 py-[11px] transition hover:border-[#c4c0b5] hover:bg-[#faf9f6] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a]" onClick={() => showToast('Membuka autentikasi Google...')}>
                  <img src={assets['icon-google']} width={16} height={16} alt="" className="block h-4 w-4 shrink-0" />
                  <span className="whitespace-nowrap text-[13.5px] font-semibold text-[#141413]">Google</span>
                </button>
              </div>
            </div>

            <div className="flex w-full justify-center pt-1.5">
              <p className="m-0 text-center text-xs leading-[17.4px] text-[#575652]">
                Dengan masuk, kamu menyetujui{' '}
                <a href="#ketentuan" className="font-medium text-[#ff5b0a] hover:underline" data-legal="Ketentuan Layanan" onClick={(event) => { event.preventDefault(); showToast('Membuka Ketentuan Layanan...') }}>Ketentuan Layanan</a>{' '}
                dan{' '}
                <a href="#privasi" className="font-medium text-[#ff5b0a] hover:underline" data-legal="Kebijakan Privasi" onClick={(event) => { event.preventDefault(); showToast('Membuka Kebijakan Privasi...') }}>Kebijakan Privasi</a>.
              </p>
            </div>
          </form>
        </section>
      </main>
      <Toast message={message} />
    </OnboardingLayout>
  )
}
