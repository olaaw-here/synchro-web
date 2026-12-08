import OnboardingLayout from '@/layouts/OnboardingLayout'
import { assets } from '@/utils/assets'
import { useOnboarding } from '@/context/OnboardingContext'

export default function ProfileReadyPage() {
  const { onboarding } = useOnboarding()
  const name = onboarding.fullName || 'Abygail Evangeline W.'
  const academic = [onboarding.studyProgram || 'Informatika', onboarding.university || 'UPN “Veteran” Jawa Timur'].join(' · ')
  const specializations = onboarding.specializations.length ? onboarding.specializations : ['Teknologi', 'Desain']
  const roleTags = onboarding.roleTags.length ? onboarding.roleTags : ['UI/UX Designer', 'Frontend Engineer']

  return (
    <OnboardingLayout>
      <main className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4" data-node-id="253:1398">
        <section className="flex w-full max-w-[600px] flex-col items-center gap-[23.5px] rounded-2xl border border-[#dcd9d0] bg-white p-[44px_44px_89px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[719px]:p-[36px_24px_48px] max-[480px]:gap-5 max-[480px]:p-[28px_18px_32px]" aria-labelledby="ready-title" data-node-id="200:269">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f2e4e0]" aria-hidden="true">
            <img src={assets['icon-check']} width={26} height={26} alt="" className="block h-[26px] w-[26px]" />
          </div>

          <header className="flex w-full max-w-[440px] flex-col items-center pb-[0.59px]">
            <h1 id="ready-title" className="m-0 text-center font-team text-[28px] font-bold leading-[33.6px] tracking-[-0.7px] text-[#141413] max-[480px]:text-2xl max-[480px]:leading-[29px]">Profilmu Sudah Siap</h1>
          </header>

          <section className="flex w-full flex-col items-start gap-3.5 rounded-xl border border-[#dcd9d0] bg-[#faf9f6] p-[18px_20px]" aria-label="Ringkasan profil aktif">
            <div className="flex w-full items-center gap-3 border-b border-[#e5e2da] pb-[15px]">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#dcd9d0] bg-[#f4f3ef]">
                <img id="summary-avatar-img" src={assets.studentAvatar} width={44} height={44} alt="Foto profil Abygail Evangeline W." className="block h-11 w-11 object-cover" />
              </div>
              <div className="flex min-w-0 flex-col items-start gap-px">
                <p id="summary-name" className="m-0 font-team text-[15px] font-bold leading-[21.75px] text-[#141413]">{name}</p>
                <p id="summary-academic" className="m-0 text-[12.5px] leading-[18.13px] text-[#575652]">{academic}</p>
              </div>
            </div>

            <div className="flex w-full items-start gap-3">
              <div className="flex min-w-0 flex-1 basis-0 flex-col items-start gap-1">
                <span className="text-[11.5px] font-semibold leading-[16.68px] text-[#575652]">Spesialisasi</span>
                <span id="summary-specs" className="text-[13px] font-medium leading-[18.85px] text-[#141413]">{specializations.join(', ')}</span>
              </div>
              <div className="flex min-w-0 flex-1 basis-0 flex-col items-start gap-1">
                <span className="text-[11.5px] font-semibold leading-[16.68px] text-[#575652]">Portofolio &amp; CV</span>
                <span id="summary-portfolio-status" className="text-[13px] font-medium leading-[18.85px] text-[#141413]">{onboarding.portfolioStatus}</span>
              </div>
            </div>

            <div className="flex w-full flex-col items-start gap-1">
              <span className="text-[11.5px] font-semibold leading-[16.68px] text-[#575652]">Tag Role Aktif</span>
              <div id="summary-role-pills" className="flex w-full flex-wrap gap-1.5">
                {roleTags.map((tag) => <span className="inline-flex items-center whitespace-nowrap rounded-md bg-[#f2e4e0] px-2.5 py-1 text-xs font-medium leading-[17.4px] text-[#141413]" key={tag}>{tag}</span>)}
              </div>
            </div>
          </section>

          <footer className="flex w-full justify-center pt-1">
            <a href="/dashboard" id="ready-finish-btn" className="inline-flex h-[42px] min-w-[150px] items-center justify-center rounded-lg border border-[#ff5b0a] bg-[#ff5b0a] px-[50.5px] py-3 text-[13.5px] font-semibold text-white no-underline transition hover:border-[#e85006] hover:bg-[#e85006] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a]">Selesai</a>
          </footer>
        </section>
      </main>
    </OnboardingLayout>
  )
}
