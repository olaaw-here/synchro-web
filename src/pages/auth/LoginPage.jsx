import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '@/layouts/AuthLayout'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { assets } from '@/utils/assets'
import { useOnboarding } from '@/context/OnboardingContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { setOnboarding } = useOnboarding()
  const { message, showToast } = useToast(2600)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({ username: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const next = { username: '', password: '' }
    if (!username.trim()) next.username = 'Username wajib diisi.'
    if (!password.trim()) next.password = 'Password wajib diisi.'
    else if (password.length < 6) next.password = 'Password minimal 6 karakter.'
    setErrors(next)
    return !next.username && !next.password
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    // TODO(contract): UI lama memakai username; FRONTEND_VARIABLES.md memakai email kampus.
    setOnboarding({ email: username.trim() })
    window.setTimeout(() => {
      setSubmitting(false)
      navigate('/dashboard')
    }, 700)
  }

  return (
    <AuthLayout>
      <main className="grid min-h-screen place-items-center p-6 max-[860px]:items-start max-[860px]:p-4">
        <section className="grid h-[658px] w-full max-w-[1194px] grid-cols-[465.83px_1fr] overflow-hidden rounded-3xl border border-[#e6e0db] bg-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] max-[1100px]:grid-cols-[400px_1fr] max-[860px]:h-auto max-[860px]:grid-cols-1" aria-labelledby="authTitle">
          <aside className="relative h-[656px] overflow-hidden bg-[linear-gradient(74.5deg,#7b2a55_0%,#e3623a_56.31%,#fdb045_100%)] text-white max-[860px]:h-[120px]">
            <a href="/login" className="absolute left-8 top-8 z-[3] max-[860px]:top-11" aria-label="Synchro">
              <img src={assets.logo} alt="Synchro" width={131} height={33} />
            </a>
            <img className="pointer-events-none absolute left-[61px] top-[382px] h-[772px] w-[405px] max-w-none max-[1100px]:left-[30px] max-[860px]:hidden" src={assets['bg-ellipse-login']} alt="" aria-hidden="true" />

            <div className="absolute inset-0 z-[2] max-[1100px]:origin-top-left max-[1100px]:scale-[.84] max-[860px]:hidden" aria-hidden="true">
              <svg className="absolute left-0 top-0 h-[656px] w-[466px] fill-none stroke-white/75 [stroke-width:1.2] [&_circle]:fill-[#e3623a] [&_circle]:stroke-0" viewBox="0 0 466 656" width={466} height={656}>
                <path d="M92 244V296H144M92 296V382" />
                <path d="M378 303H368V344" />
                <circle cx={92} cy={296} r="2.5" />
                <circle cx={368} cy={344} r="2.5" />
              </svg>

              <div className="absolute left-[335px] top-[227px] flex h-[70px] w-[125px] flex-col gap-1 rounded-xl border border-white/45 bg-white/[0.18] px-3 py-2.5 backdrop-blur-[3px]">
                <span className="self-start rounded-full bg-white/35 px-2 py-[1px] text-[6px] font-bold text-white">Top</span>
                <b className="text-[11px] font-bold leading-3 text-white">National Hackathon</b>
                <i className="block h-1 rounded bg-white/35" /><i className="block h-1 w-[70%] rounded bg-white/35" />
              </div>
              <div className="absolute left-[60px] top-[335px] flex h-[77px] w-[125px] flex-col gap-1 rounded-xl border border-white/45 bg-white/[0.18] px-3 py-2.5 backdrop-blur-[3px]">
                <span className="self-start rounded-full bg-white/35 px-2 py-[1px] text-[6px] font-bold text-white">Teamwork</span>
                <b className="text-[11px] font-bold leading-3 text-white">Business Plan</b>
                <i className="block h-1 rounded bg-white/35" /><i className="block h-1 w-[70%] rounded bg-white/35" />
              </div>

              <div className="absolute left-[376px] top-[291px] w-[78px] rounded-full border-[0.8px] border-[#ffcfa5] bg-[#ffe7da] py-1 text-center text-[7px] font-bold text-[#821f0c] shadow-[0_2px_6px_rgba(0,0,0,0.08)]">Mobile Dev</div>
              <div className="absolute left-[383px] top-[332px] w-[82px] rounded-full border-[0.8px] border-[#ffcfa5] bg-[#ffe7da] py-1 text-center text-[7px] font-bold text-[#821f0c] shadow-[0_2px_6px_rgba(0,0,0,0.08)]">Competitive</div>

              <svg className="absolute left-[56px] top-[300px] h-[14px] w-[14px] fill-white/85">
                <use href="#i-sparkle" />
              </svg>

              <div className="absolute left-[77px] top-[175px] flex h-[69px] w-[333px] items-center gap-3 rounded-[14px] bg-white/[0.93] pl-4 pr-5 text-[#231e1b] shadow-[0_0_0_5px_rgba(255,255,255,0.28),0_8px_20px_rgba(0,0,0,0.08)] backdrop-blur-[8px]">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#ff5b0a] text-white"><svg className="h-4 w-4 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]"><use href="#i-trophy" /></svg></span>
                <div className="flex flex-col gap-1"><b className="text-[11px] font-bold leading-[14px]">Kompetisi Terverifikasi</b><span className="rounded-full bg-[#f1ece9] px-2.5 py-[1px] pl-2 text-[7.5px] leading-3 text-[#4a433e]">14+ Lomba aktif minggu ini</span></div>
                <span className="ml-auto mt-[3px] h-[3px] w-16 rounded-[3px] bg-[#f0e6df]"><span className="block h-full w-[60%] rounded-[inherit] bg-[linear-gradient(90deg,#ff5b0a,#fdb045)]" /></span>
                <svg className="h-4 w-4 flex-none fill-none stroke-[#5a5350] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]"><use href="#i-arrow" /></svg>
              </div>

              <div className="absolute left-[144px] top-[260px] flex h-[110px] w-[234px] flex-col gap-[7px] rounded-[14px] bg-white/[0.93] p-[14px_14px_10px] text-[#231e1b] shadow-[0_0_0_5px_rgba(255,255,255,0.28),0_8px_20px_rgba(0,0,0,0.08)] backdrop-blur-[8px]">
                <div className="flex items-center justify-between"><b className="text-[11px] font-bold">Pixel Pioneers</b><span className="rounded-full border-[0.8px] border-[#ffcfa5] bg-[#ffe7da] px-2 py-0.5 text-[6.5px] font-bold text-[#821f0c]">UI/UX</span></div>
                <div className="flex items-center gap-2">
                  <span className="flex gap-[3px]"><i className="h-[11px] w-[11px] rounded-full bg-[#a33a62]" /><i className="h-[11px] w-[11px] rounded-full bg-[#e3623a]" /><i className="h-[11px] w-[11px] rounded-full bg-[#e3623a]" /></span>
                  <span className="ml-1 rounded-full bg-[#ffe7da] px-3.5 py-[3px] text-[7px] font-bold text-[#821f0c]">Cocok 92%</span>
                </div>
                <span className="block h-1 w-full rounded bg-[#efe6e0]"><span className="block h-full w-[62%] rounded-[inherit] bg-[linear-gradient(90deg,#ff5b0a,#fdb045)]" /></span>
                <small className="text-[7px] text-[#4a433e]">3 dari 5 anggota</small>
              </div>

              <div className="absolute left-[107px] top-[382px] flex h-[70px] w-[324px] items-center gap-3 rounded-[14px] bg-white/[0.93] pl-3.5 pr-5 text-[#231e1b] shadow-[0_0_0_5px_rgba(255,255,255,0.28),0_8px_20px_rgba(0,0,0,0.08)] backdrop-blur-[8px]">
                <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-[#ff5b0a] text-white"><svg className="h-4 w-4 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]"><use href="#i-search" /></svg></span>
                <div className="flex flex-col gap-1"><b className="whitespace-nowrap text-[13.5px] font-bold leading-4">Kolaborasi Lintas Jurusan</b><span className="self-start rounded-full bg-[#f1ece9] px-3 py-[1px] text-[7.5px] leading-3 text-[#4a433e]">24+ Kampus terhubung</span></div>
                <svg className="ml-auto h-[30px] w-11 fill-none stroke-[#e3623a] [stroke-dasharray:2_2] [stroke-width:1.2] [&_circle]:stroke-0" viewBox="0 0 48 32">
                  <path d="M8 24 22 14M22 14l16 6" />
                  <circle cx={8} cy={24} r={4} className="fill-[#7b2a55]" />
                  <circle cx={22} cy={14} r={3} className="fill-[#fdb045]" />
                  <circle cx={38} cy={20} r={4} className="fill-[#e3623a]" />
                </svg>
                <svg className="h-4 w-4 flex-none fill-none stroke-[#5a5350] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]"><use href="#i-arrow" /></svg>
              </div>
            </div>

            <p className="absolute left-8 right-8 top-[583px] z-[3] text-sm leading-5 max-[860px]:hidden">Satu platform untuk menemukan kompetisi kampus dan<br />membentuk tim yang saling melengkapi.</p>
          </aside>

          <div className="relative grid place-items-center p-12 max-[860px]:px-5 max-[860px]:pb-[72px] max-[860px]:pt-10">
            <div className="flex w-full max-w-[611px] flex-col gap-11 max-[860px]:gap-8">
              <header className="flex flex-col items-center gap-2 text-center">
                <h1 id="authTitle" className="font-display text-[40px] font-bold leading-9 tracking-[-0.2px] text-[#ff5b0a] max-[420px]:text-[32px]">Selamat Datang</h1>
                <p className="text-sm leading-5 text-[#8a8786]">Temukan tim dan kompetisi terbaikmu</p>
              </header>

              <form id="loginForm" className="flex flex-col gap-3" noValidate onSubmit={handleSubmit}>
                <div className="flex flex-col gap-1">
                  <input
                    className={['h-11 w-full rounded-xl border bg-[#f6f6f6] px-3 py-[11px] text-base text-[#231e1b] outline-none transition-[border-color,background,box-shadow] duration-200 placeholder:text-[#b1b1b1] focus:bg-white focus:shadow-[0_0_0_3px_rgba(255,91,10,0.15)]', errors.username ? 'border-[#cc2b02] bg-white' : 'border-transparent focus:border-[#ff5b0a]'].join(' ')}
                    type="text"
                    id="username"
                    name="username"
                    placeholder="Username"
                    autoComplete="username"
                    aria-label="Username"
                    aria-invalid={Boolean(errors.username)}
                    required
                    value={username}
                    onChange={(event) => {
                      setUsername(event.target.value)
                      if (errors.username) setErrors((current) => ({ ...current, username: '' }))
                    }}
                    onBlur={() => username && validate()}
                  />
                  <p className="pl-1 text-xs leading-4 text-[#cc2b02]" id="usernameErr" role="alert" hidden={!errors.username}>{errors.username}</p>
                </div>

                <div className="flex flex-col gap-1">
                  <input
                    className={['h-11 w-full rounded-xl border bg-[#f6f6f6] px-3 py-[11px] text-base text-[#231e1b] outline-none transition-[border-color,background,box-shadow] duration-200 placeholder:text-[#b1b1b1] focus:bg-white focus:shadow-[0_0_0_3px_rgba(255,91,10,0.15)]', errors.password ? 'border-[#cc2b02] bg-white' : 'border-transparent focus:border-[#ff5b0a]'].join(' ')}
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Password"
                    autoComplete="current-password"
                    aria-label="Password"
                    aria-invalid={Boolean(errors.password)}
                    required
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value)
                      if (errors.password) setErrors((current) => ({ ...current, password: '' }))
                    }}
                    onBlur={() => password && validate()}
                  />
                  <p className="pl-1 text-xs leading-4 text-[#cc2b02]" id="passwordErr" role="alert" hidden={!errors.password}>{errors.password}</p>
                </div>

                <div className="flex justify-end pb-px pt-[3px]"><a href="#" className="text-sm font-medium leading-5 text-[#cc2b02] hover:underline">Lupa kata sandi?</a></div>

                <button type="submit" className="mt-3 flex h-11 w-full items-center justify-center rounded-full bg-[#ff5b0a] px-6 text-base font-bold leading-6 text-white transition hover:bg-[#f05000] active:scale-[.99] disabled:cursor-progress disabled:opacity-70" id="loginBtn" disabled={submitting}>
                  {submitting ? 'Memproses...' : 'Login'}
                </button>

                <div className="mt-3 flex items-center gap-3"><span className="h-px flex-1 bg-[#e6e0db]" /><em className="whitespace-nowrap text-xs font-medium not-italic leading-4 text-[#756c65]">Atau lanjutkan dengan email</em><span className="h-px flex-1 bg-[#e6e0db]" /></div>

                <button type="button" className="mt-3 flex h-11 w-full max-w-[440px] items-center justify-center gap-1 rounded-full border border-[#e6e0db] bg-white text-sm font-medium leading-5 text-[#231e1b] transition hover:bg-[#faf8f6]" id="googleBtn" onClick={() => showToast('Login dengan Google belum dihubungkan.')}>
                  <svg width={20} height={20} viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
                    <path fill="#FF3D00" d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
                    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
                    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
                  </svg>
                  <span>Google</span>
                </button>

                <p className="mt-6 text-center text-xs font-medium leading-4 text-[#756c65]">Dengan masuk, kamu menyetujui <a href="#" className="text-[#cc2b02] hover:underline">Ketentuan Layanan</a> dan <a href="#" className="text-[#cc2b02] hover:underline">Kebijakan Privasi</a>.</p>
              </form>
            </div>

            <Link to="/buat-akun" className="absolute bottom-7 right-12 text-xs font-medium leading-4 text-[#ff5b0a] hover:underline max-[860px]:bottom-7 max-[860px]:left-1/2 max-[860px]:right-auto max-[860px]:-translate-x-1/2">Belum punya akun?</Link>
          </div>
        </section>
      </main>
      <Toast message={message} variant="toast" />
    </AuthLayout>
  )
}
