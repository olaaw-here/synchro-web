import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import OnboardingLayout from '@/layouts/OnboardingLayout'
import { assets } from '@/utils/assets'
import { useOnboarding } from '@/context/OnboardingContext'

const ROLE_OPTIONS = [
  {
    value: 'student',
    title: 'Mahasiswa',
    description: 'Cari rekan satu tim, lamar posisi di tim lomba, atau buat tim kompetisimu sendiri.',
    icon: assets['icon-mahasiswa'],
    ctaLabel: 'Lanjut sebagai Mahasiswa',
    targetPath: '/buat-akun-mahasiswa',
    nodeId: '208:3567',
  },
  {
    value: 'organization',
    title: 'Organisasi',
    description: 'Publikasikan informasi lomba, verifikasi identitas panitia, dan jangkau peserta kampus.',
    icon: assets['icon-organisasi'],
    ctaLabel: 'Lanjut sebagai Organisasi',
    targetPath: '/buat-akun-organisasi',
    nodeId: '208:3580',
  },
]

export default function RegisterRolePage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setOnboarding } = useOnboarding()
  const initialRole = location.state?.role === 'organization' ? 'organization' : 'student'
  const [selectedRole, setSelectedRole] = useState(initialRole)

  const activeOption = ROLE_OPTIONS.find((option) => option.value === selectedRole) ?? ROLE_OPTIONS[0]

  const handleSubmit = (event) => {
    event.preventDefault()
    setOnboarding({ accountRole: activeOption.value })
    navigate(activeOption.targetPath)
  }

  return (
    <OnboardingLayout>
      <main
        className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4"
        data-node-id="253:1255"
      >
        <section
          className="flex w-full max-w-[720px] flex-col items-center gap-[28px] rounded-[44px] border border-[#dcd9d0] bg-white px-[53px] pb-[45px] pt-[40px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[719px]:px-7 max-[719px]:pb-9 max-[719px]:pt-8 max-[480px]:gap-6 max-[480px]:rounded-[28px] max-[480px]:px-5 max-[480px]:pb-8 max-[480px]:pt-7"
          aria-labelledby="register-role-title"
          data-node-id="208:3561"
        >
          <header
            className="flex w-full max-w-[600px] flex-col items-center gap-[7.74px]"
            data-node-id="208:3562"
          >
            <h1
              id="register-role-title"
              className="m-0 text-center font-team text-[28px] font-bold leading-[33.6px] tracking-[-0.7px] text-[#ff5b0a] max-[480px]:text-2xl max-[480px]:leading-[29px]"
              data-node-id="208:3563"
            >
              Daftar sebagai Apa?
            </h1>
            <p
              className="m-0 max-w-[514px] text-center font-sans text-[14px] font-normal leading-[20.3px] text-[#575652]"
              data-node-id="208:3565"
            >
              Pilih jenis akun yang sesuai dengan tujuanmu sebelum membuat akun
            </p>
          </header>

          <form className="flex w-full flex-col items-center gap-[28px] max-[480px]:gap-6" onSubmit={handleSubmit}>
            <div
              className="grid w-full grid-cols-2 gap-4 max-[620px]:grid-cols-1"
              role="radiogroup"
              aria-label="Pilihan jenis akun"
              data-node-id="208:3566"
            >
              {ROLE_OPTIONS.map((option) => {
                const isSelected = selectedRole === option.value
                return (
                  <label
                    key={option.value}
                    data-node-id={option.nodeId}
                    className={[
                      'flex min-h-[189px] cursor-pointer flex-col items-start gap-[14px] rounded-[22px] border p-[23px] transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#ff5b0a] max-[620px]:min-h-0',
                      isSelected
                        ? 'border-[#ff5b0a] bg-[rgba(250,225,204,0.7)]'
                        : 'border-[#dcd9d0] bg-[#faf9f6] hover:border-[#c4c0b5] hover:bg-[#f4f2ec]',
                    ].join(' ')}
                  >
                    <input
                      type="radio"
                      name="account_role"
                      value={option.value}
                      checked={isSelected}
                      onChange={() => setSelectedRole(option.value)}
                      className="sr-only"
                    />
                    <div className="flex w-full items-center justify-between">
                      <img
                        src={option.icon}
                        alt=""
                        width={42}
                        height={42}
                        className="block shrink-0"
                      />
                      <span
                        aria-hidden="true"
                        className={[
                          'flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors',
                          isSelected ? 'border-[#ff5b0a]' : 'border-[#8a8882]',
                        ].join(' ')}
                      >
                        {isSelected && <span className="block h-2 w-2 rounded-full bg-[#ff5b0a]" />}
                      </span>
                    </div>

                    <div className="flex flex-col items-start gap-[6px]">
                      <span className="font-team text-[18px] font-bold leading-normal tracking-[-0.27px] text-[#141413]">
                        {option.title}
                      </span>
                      <span className="font-body-alt text-[13px] font-normal leading-[19.24px] text-[#3d3c38]">
                        {option.description}
                      </span>
                    </div>
                  </label>
                )
              })}
            </div>

            <footer
              className="flex w-full flex-col items-center gap-[14px] pt-[4px]"
              data-node-id="208:3593"
            >
              <button
                type="submit"
                id="register-role-continue-btn"
                data-node-id="208:3594"
                className="inline-flex w-full max-w-[340px] items-center justify-center gap-2 rounded-full border border-[#ff5b0a] bg-[#ff5b0a] px-[25px] py-[13px] font-sans text-[14px] font-semibold leading-normal text-white transition hover:border-[#e85006] hover:bg-[#e85006] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a]"
              >
                <span>{activeOption.ctaLabel}</span>
                <img
                  src={assets['icon-arrow-right']}
                  alt=""
                  width={15}
                  height={15}
                  className="block shrink-0"
                />
              </button>

              <p
                className="m-0 text-center font-sans text-[13px] font-normal leading-[18.85px] text-[#575652]"
                data-node-id="208:3601"
              >
                Sudah punya akun?{' '}
                <Link to="/login" className="font-semibold text-[#ff5b0a] hover:underline">
                  Masuk di sini
                </Link>
              </p>
            </footer>
          </form>
        </section>
      </main>
    </OnboardingLayout>
  )
}
