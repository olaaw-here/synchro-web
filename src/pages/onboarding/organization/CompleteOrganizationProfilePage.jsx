import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OnboardingLayout from '@/layouts/OnboardingLayout'
import OrganizationProgress from '@/components/onboarding/OrganizationProgress'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { assets } from '@/utils/assets'
import { useOnboarding } from '@/context/OnboardingContext'

const organizationTypes = [
  'Badan Eksekutif Mahasiswa',
  'Himpunan Mahasiswa',
  'Kampus / Universitas',
  'Komunitas',
  'Perusahaan / Instansi',
]

export default function CompleteOrganizationProfilePage() {
  const navigate = useNavigate()
  const { onboarding, setOnboarding } = useOnboarding()
  const { message, showToast } = useToast()
  const logoRef = useRef(null)
  const [logoPreview, setLogoPreview] = useState('')
  const [evidenceUrl, setEvidenceUrl] = useState('')
  const [name, setName] = useState(onboarding.fullName || 'Himpunan Mahasiswa Sistem Informasi')
  const [type, setType] = useState(organizationTypes[1])

  const handleLogo = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      showToast('Logo harus JPG/PNG maksimal 2 MB.')
      event.target.value = ''
      return
    }
    setLogoPreview(URL.createObjectURL(file))
  }

  const isValidHttpUrl = (value) => {
    try {
      const parsed = new URL(value)
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
    } catch {
      return false
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim()) {
      showToast('Nama organisasi wajib diisi.')
      return
    }
    if (evidenceUrl && !isValidHttpUrl(evidenceUrl)) {
      showToast('Masukkan tautan dokumen verifikasi yang valid (https://...).')
      return
    }
    // TODO(contract): dokumen verifikasi berupa tautan (evidenceUrl), bukan upload berkas.
    setOnboarding({ fullName: name.trim(), accountRole: 'organization', evidenceUrl: evidenceUrl.trim() })
    showToast('Profil organisasi tersimpan.')
    window.setTimeout(() => navigate('/menunggu-verifikasi-organisasi'), 700)
  }

  return (
    <OnboardingLayout>
      <main className="flex min-h-screen w-full items-center justify-center p-6 max-[480px]:p-4">
        <section className="w-full max-w-[720px] rounded-2xl border border-[#dcd9d0] bg-white p-[28px_52px_34px] shadow-[0px_4px_10px_rgba(20,20,19,0.04)] max-[640px]:p-[24px_16px]" aria-labelledby="organization-profile-title">
          <header className="mb-5 flex flex-col items-center gap-2 text-center">
            <h1 id="organization-profile-title" className="m-0 font-team text-[28px] font-bold leading-[33.6px] tracking-[-0.7px] text-[#ff5b0a] max-[480px]:text-2xl max-[480px]:leading-[29px]">Lengkapi Profil Organisasi</h1>
            <p className="m-0 text-[13px] leading-5 text-[#575652]">Isi informasi resmi organisasi agar dapat melalui proses verifikasi.</p>
            <OrganizationProgress active={3} />
          </header>

          <form id="organization-profile-form" className="flex flex-col gap-4" noValidate onSubmit={handleSubmit}>
            <div className="grid grid-cols-[1fr_118px] items-center gap-4 border-b border-[#eee] py-3 max-[640px]:grid-cols-1">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-[#141413]">Logo Organisasi</span>
                <p className="m-0 text-[10.5px] text-[#777]">Unggah logo resmi format PNG/JPG maks. 2 MB</p>
              </div>
              <label className="flex h-[118px] w-[118px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#c9c3b9]" htmlFor="organization-logo">
                <img id="organization-logo-preview" src={logoPreview || assets['icon-organisasi']} alt="Logo organisasi" className="h-[54px] w-[54px] object-contain" />
                <span className="text-[10px] font-semibold text-[#ff5b0a]">Unggah Logo</span>
              </label>
              <input ref={logoRef} id="organization-logo" type="file" accept="image/png,image/jpeg" hidden onChange={handleLogo} />
            </div>

            <div className="grid grid-cols-2 gap-3 max-[640px]:grid-cols-1">
              <label className="flex flex-col gap-1.5"><span className="text-xs font-semibold text-[#141413]">Nama Organisasi</span><input id="organization-name" type="text" value={name} onChange={(event) => setName(event.target.value)} required className="h-10 w-full rounded-lg border border-transparent bg-[#f4f3ef] px-3 py-2.5 font-sans text-xs text-[#141413] outline-none focus:border-[#ff5b0a] focus:bg-white" /></label>
              <label className="flex flex-col gap-1.5"><span className="text-xs font-semibold text-[#141413]">Jenis Organisasi</span><select id="organization-type" value={type} onChange={(event) => setType(event.target.value)} className="h-10 w-full rounded-lg border border-transparent bg-[#f4f3ef] px-3 py-2.5 font-sans text-xs text-[#141413] outline-none focus:border-[#ff5b0a] focus:bg-white">{organizationTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="flex flex-col gap-1.5"><span className="text-xs font-semibold text-[#141413]">Website atau Media Sosial</span><input id="organization-web" type="url" placeholder="https://instagram.com/organisasi" className="h-10 w-full rounded-lg border border-transparent bg-[#f4f3ef] px-3 py-2.5 font-sans text-xs text-[#141413] outline-none placeholder:text-[#8a8882] focus:border-[#ff5b0a] focus:bg-white" /></label>
              <label className="flex flex-col gap-1.5"><span className="text-xs font-semibold text-[#141413]">Nomor Kontak</span><input id="organization-phone" type="tel" placeholder="Contoh: 081234567890" className="h-10 w-full rounded-lg border border-transparent bg-[#f4f3ef] px-3 py-2.5 font-sans text-xs text-[#141413] outline-none placeholder:text-[#8a8882] focus:border-[#ff5b0a] focus:bg-white" /></label>
              <label className="flex flex-col gap-1.5 max-[640px]:col-auto col-span-full"><span className="text-xs font-semibold text-[#141413]">Alamat Organisasi</span><textarea id="organization-address" rows={3} placeholder="Masukkan alamat lengkap organisasi" defaultValue="" className="h-[72px] w-full resize-y rounded-lg border border-transparent bg-[#f4f3ef] px-3 py-2.5 font-sans text-xs text-[#141413] outline-none placeholder:text-[#8a8882] focus:border-[#ff5b0a] focus:bg-white" /></label>
            </div>

            {/* TODO(contract): verifikasi memakai tautan dokumen; upload berkas hanya untuk poster kompetisi. */}
            <div className="grid grid-cols-[1fr_280px] items-center gap-3 rounded-[10px] border border-[#eee] p-3 max-[640px]:grid-cols-1">
              <div>
                <strong className="block text-xs text-[#141413]">Tautan Dokumen Verifikasi</strong>
                <p className="m-0 mt-1 text-[10.5px] text-[#777]">Tempel tautan surat tugas atau SK kepengurusan (Google Drive, dsb.)</p>
              </div>
              <input id="organization-evidence" type="url" value={evidenceUrl} onChange={(event) => setEvidenceUrl(event.target.value)} placeholder="https://drive.google.com/..." className="h-9 w-full rounded-lg border border-[#dcd9d0] bg-white px-2.5 text-[10px] text-[#141413] outline-none focus:border-[#ff5b0a]" />
            </div>

            <div className="flex justify-center gap-[10px] pt-1 max-[640px]:flex-col">
              <button type="submit" className="h-10 w-[220px] rounded-full border border-[#ff5b0a] bg-[#ff5b0a] text-xs font-semibold text-white transition hover:border-[#e85006] hover:bg-[#e85006] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[640px]:w-full">Lanjutkan</button>
              <button type="button" className="h-10 w-[100px] rounded-full border border-[#dcd9d0] bg-white text-xs font-semibold text-[#575652] transition hover:bg-[#faf9f6] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a] max-[640px]:w-full" id="organization-back" onClick={() => navigate(-1)}>Kembali</button>
            </div>
          </form>
        </section>
      </main>
      <Toast message={message} />
    </OnboardingLayout>
  )
}
