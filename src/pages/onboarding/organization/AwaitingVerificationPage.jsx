import OnboardingLayout from '@/layouts/OnboardingLayout'
import OrganizationProgress from '@/components/onboarding/OrganizationProgress'
import { assets } from '@/utils/assets'
import { useOnboarding } from '@/context/OnboardingContext'

export default function AwaitingVerificationPage() {
  const { onboarding } = useOnboarding()
  return (
    <OnboardingLayout>
      <main className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4">
        <section className="w-full max-w-[600px] rounded-2xl border border-[#dcd9d0] bg-white p-[26px_34px_24px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[640px]:w-full max-[640px]:p-[24px_16px]" aria-labelledby="organization-status-title">
          <header className="flex flex-col items-center gap-2 text-center">
            <div className="grid h-[58px] w-[58px] place-items-center rounded-full border-0 bg-[#f7f7f7]" aria-hidden="true">
              <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#fff1e7] text-[18px] text-[#ef6a32]">◷</span>
            </div>
            <h1 id="organization-status-title" className="m-0 font-team text-[18px] font-bold leading-6 tracking-[-0.7px] text-[#ff5b0a]">Menunggu Verifikasi Organisasi</h1>
            <p className="m-0 max-w-[520px] text-[11px] leading-4 text-[#575652]">Tim kami sedang memverifikasi data dan dokumen penyelenggara.{' '}<br className="max-[719px]:hidden" />Proses ini memakan waktu maksimal 1–3×24 jam.</p>
            <div className="w-full max-w-[380px]"><OrganizationProgress active={4} /></div>
          </header>

          <section className="mt-[18px] rounded-[10px] border border-[#ece7e2] p-3" aria-label="Ringkasan organisasi">
            <div className="flex items-center gap-[9px] border-b border-[#eee] pb-2.5 max-[640px]:items-start">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#eef5fb]"><img src={assets['icon-organisasi']} alt="Logo organisasi" className="h-[30px] w-[30px]" /></div>
              <div className="flex flex-col"><strong className="text-[9.5px] max-[640px]:text-[9px]">{onboarding.fullName || 'Himpunan Mahasiswa Sistem Informasi'}</strong><small className="text-[7.5px] text-[#777]">Himpunan Mahasiswa · UPN “Veteran” Jawa Timur</small></div>
            </div>

            <div className="my-2 flex h-[34px] items-center justify-between border-b border-[#eee]"><span className="text-[8px] text-[#777]">Status</span><strong className="text-[8px] font-bold text-[#e85d28]">Menunggu Verifikasi</strong></div>

            <div className="flex flex-col">
              <div className="flex min-h-[34px] items-center gap-2 border-b border-[#f1eee9]">
                <span className="grid h-4 w-4 place-items-center rounded-full border border-[#4b9d69] text-[8px] text-[#4b9d69]">✓</span>
                <div className="flex flex-col"><strong className="text-[8px]">Data &amp; SK Panitia diterima</strong><small className="text-[7px] text-[#777]">Tanggal pengiriman: Hari ini</small></div>
              </div>
              <div className="flex min-h-[34px] items-center gap-2 border-b border-[#f1eee9]">
                <span className="grid h-4 w-4 place-items-center rounded-full border-0 bg-[#fff1e7] text-[8px] text-[#ef6a32]">◷</span>
                <div className="flex flex-col"><strong className="text-[8px]">Validasi kepala akun organisasi</strong><small className="text-[7px] text-[#777]">Sedang diproses</small></div>
              </div>
              <div className="flex min-h-[34px] items-center gap-2">
                <span className="grid h-4 w-4 place-items-center rounded-full border border-[#ddd] text-[8px] text-[#aaa]">⋯</span>
                <div className="flex flex-col"><strong className="text-[8px]">Notifikasi aktivasi dikirim ke email</strong><small className="text-[7px] text-[#777]">Menunggu</small></div>
              </div>
            </div>
          </section>

          <div className="mt-3.5 flex justify-center">
            <a className="grid h-[34px] w-[136px] place-items-center rounded-[7px] bg-[#e85d28] text-xs font-semibold text-white max-[640px]:w-full" href="/lengkapi-profil-organisasi">Kembali ke Profil</a>
          </div>
        </section>
      </main>
    </OnboardingLayout>
  )
}
