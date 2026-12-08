import OnboardingLayout from '@/layouts/OnboardingLayout'
import OrganizationProgress from '@/components/onboarding/OrganizationProgress'
import { assets } from '@/utils/assets'
import { useOnboarding } from '@/context/OnboardingContext'

export default function OrganizationProfileReadyPage() {
  const { onboarding } = useOnboarding()
  return (
    <OnboardingLayout>
      <main className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4">
        <section className="w-full max-w-[720px] rounded-2xl border border-[#dcd9d0] bg-white p-[28px_52px_34px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[640px]:p-[24px_16px]" aria-labelledby="organization-ready-title">
          <header className="flex flex-col items-center gap-2.5 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full border border-[#bbe1c6] bg-[#eaf7ee]" aria-hidden="true">
              <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#31905a] text-[20px] text-white">✓</span>
            </div>
            <h1 id="organization-ready-title" className="m-0 font-team text-[28px] font-bold leading-[33.6px] tracking-[-0.7px] text-[#ff5b0a] max-[480px]:text-2xl max-[480px]:leading-[29px]">Profil Organisasi Sudah Siap</h1>
            <p className="m-0 max-w-[520px] text-[13px] leading-5 text-[#575652]">Organisasi telah terverifikasi dan siap mempublikasikan lomba serta mengelola peserta.</p>
            <OrganizationProgress active={5} />
          </header>

          <section className="mt-[22px] rounded-xl border border-[#eee] p-3.5" aria-label="Ringkasan organisasi">
            <div className="flex items-center gap-2.5 border-b border-[#eee] pb-3">
              <img src={assets['icon-organisasi']} alt="Logo organisasi" className="h-11 w-11 rounded-[10px] bg-[#fff5ec] p-2" />
              <div className="flex flex-col"><strong className="text-xs">{onboarding.fullName || 'Himpunan Mahasiswa Sistem Informasi'}</strong><small className="text-[10px] text-[#777]">Organisasi Terverifikasi</small></div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-3 max-[640px]:grid-cols-1">
              <div className="flex flex-col gap-[3px]"><span className="text-[9.5px] text-[#777]">Status</span><strong className="text-[11px] text-[#31905a]">Terverifikasi</strong></div>
              <div className="flex flex-col gap-[3px]"><span className="text-[9.5px] text-[#777]">Akses</span><strong className="text-[11px] text-[#31905a]">Publikasi Aktif</strong></div>
            </div>
          </section>

          <div className="mt-[18px] flex justify-center gap-[10px] max-[640px]:flex-col">
            <a className="inline-flex h-10 w-[220px] items-center justify-center rounded-full bg-[#ff5b0a] text-xs font-semibold text-white transition hover:bg-[#e85006] max-[640px]:w-full" href="/organisasi">Buka Dasbor Organisasi</a>
          </div>
        </section>
      </main>
    </OnboardingLayout>
  )
}
