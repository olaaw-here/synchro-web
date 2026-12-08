import { useRef, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import StudentTopbar from '@/components/layout/StudentTopbar'
import Icon from '@/components/ui/Icon'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { assets } from '@/utils/assets'

const initialRoles = ['UI/UX Designer', 'Frontend Engineer', 'Backend Engineer', 'Mobile Developer', 'Data / AI', 'Product Manager']

export default function ProfilePage() {
  const { message, showToast } = useToast(1600)
  const formRef = useRef(null)
  const [avatar, setAvatar] = useState(assets.studentAvatar)
  const [roles, setRoles] = useState(initialRoles)
  const [roleInput, setRoleInput] = useState('')
  const [saved, setSaved] = useState(false)

  const handleAvatar = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      showToast('Foto harus JPG/PNG maksimal 2 MB.')
      event.target.value = ''
      return
    }
    setAvatar(URL.createObjectURL(file))
  }

  const addRole = () => {
    const value = roleInput.trim()
    if (!value) return
    setRoles((current) => [...current, value])
    setRoleInput('')
  }

  const removeRole = (role) => setRoles((current) => current.filter((item) => item !== role))

  const handleSubmit = (event) => {
    event.preventDefault()
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1500)
  }

  return (
    <DashboardLayout active="profile" contentClassName="profile-page">
      <main className="relative z-[1] mx-auto max-w-[1040px] px-8 max-[640px]:px-4">
        <StudentTopbar searchId="profileSearch" />

        <section className="pt-6">
          <header className="mx-auto mb-3 w-[376px] max-w-full max-[640px]:w-full">
            <div>
              <h1 className="font-display text-[25px] font-bold leading-8">Profil</h1>
              <p className="text-[11px] leading-4 text-[#777]">Sesuaikan profilmu agar tim dan anggota dapat mengenalmu lebih baik</p>
            </div>
          </header>

          <form className="mx-auto w-[376px] max-w-full rounded-[16px] border border-[#ede7e2] bg-white p-[14px_16px] shadow-[0_8px_24px_rgba(35,30,27,0.06)] max-[1023px]:w-full max-[640px]:p-[14px_12px]" id="profileForm" ref={formRef} onSubmit={handleSubmit}>
            <section className="flex items-center gap-[9px] border-b border-[#eee] pb-[10px] max-[640px]:items-start">
              <img id="profileAvatar" src={avatar} alt="Foto profil Abygail Evangeline W." className="h-[38px] w-[38px] rounded-full border-2 border-[#e9c9b8] object-cover" />
              <div>
                <strong className="block text-[9.5px]">Foto Profil</strong>
                <p className="my-[3px] mb-[5px] text-[7.5px] text-[#777]">Mendukung format PNG dan JPG maksimal 2 MB.</p>
                <div className="flex items-center gap-[7px]">
                  <label className="inline-flex h-6 cursor-pointer items-center gap-[5px] rounded-[5px] bg-[#ff5b0a] px-2 text-[8px] font-semibold text-white" htmlFor="avatarInput"><Icon name="upload" className="h-[11px] w-[11px]" />Unggah Foto</label>
                  <input id="avatarInput" type="file" accept="image/png,image/jpeg" hidden onChange={handleAvatar} />
                  <button id="removePhoto" type="button" onClick={() => setAvatar(assets.studentAvatar)} className="h-6 rounded-[5px] border border-[#eee] bg-white px-2 text-[8px] text-[#777]">Hapus</button>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-2 gap-[7px_10px] border-b border-[#eee] py-[10px] max-[640px]:grid-cols-1">
              <label className="flex flex-col gap-[5px]"><span className="text-[8.5px] font-semibold text-[#555]">Nama Depan</span><input name="firstName" defaultValue="Abygail" autoComplete="given-name" className="h-[30px] w-full rounded-[7px] border border-[#eee] bg-[#f7f7f5] px-[10px] py-2 font-sans text-[9px] outline-none focus:border-[#ff5b0a] focus:bg-white" /></label>
              <label className="flex flex-col gap-[5px]"><span className="text-[8.5px] font-semibold text-[#555]">Nama Belakang</span><input name="lastName" defaultValue="Evangeline W." autoComplete="family-name" className="h-[30px] w-full rounded-[7px] border border-[#eee] bg-[#f7f7f5] px-[10px] py-2 font-sans text-[9px] outline-none focus:border-[#ff5b0a] focus:bg-white" /></label>
              <label className="flex flex-col gap-[5px]"><span className="text-[8.5px] font-semibold text-[#555]">Asal Universitas</span><input name="university" defaultValue="UPN “Veteran” Jawa Timur" className="h-[30px] w-full rounded-[7px] border border-[#eee] bg-[#f7f7f5] px-[10px] py-2 font-sans text-[9px] outline-none focus:border-[#ff5b0a] focus:bg-white" /></label>
              <label className="flex flex-col gap-[5px]"><span className="text-[8.5px] font-semibold text-[#555]">Jurusan</span><input name="major" defaultValue="Informatika" className="h-[30px] w-full rounded-[7px] border border-[#eee] bg-[#f7f7f5] px-[10px] py-2 font-sans text-[9px] outline-none focus:border-[#ff5b0a] focus:bg-white" /></label>
              {/* TODO(contract): UI lama menampilkan email dan "Ubah Email"; D36.5 melarang perubahan email. */}
              <label className="flex flex-col gap-[5px]"><span className="text-[8.5px] font-semibold text-[#555]">Email</span><input name="email" type="email" defaultValue="abygail.ev@student.upnjatim.ac.id" autoComplete="email" className="h-[30px] w-full rounded-[7px] border border-[#eee] bg-[#f7f7f5] px-[10px] py-2 font-sans text-[9px] outline-none focus:border-[#ff5b0a] focus:bg-white" /></label>
              <label className="flex flex-col gap-[5px]"><span className="text-[8.5px] font-semibold text-[#555]">Ubah Email</span><input name="alternateEmail" placeholder="Masukkan email lain" autoComplete="email" className="h-[30px] w-full rounded-[7px] border border-[#eee] bg-[#f7f7f5] px-[10px] py-2 font-sans text-[9px] outline-none focus:border-[#ff5b0a] focus:bg-white" /></label>
            </div>

            <fieldset className="border-0 border-b border-[#eee] py-[9px]">
              <legend className="mb-[7px] text-[8.5px] font-semibold text-[#555]">Tag Role</legend>
              <div className="flex flex-wrap gap-1" id="roleChips">
                {roles.map((role) => (
                  <button key={role} type="button" data-role={role} onClick={() => removeRole(role)} className="h-5 rounded-full border border-[#f2c29f] bg-[#fff1e7] px-[7px] text-[7.5px] text-[#cc5c24]">{role} <span className="ml-1 text-[#777]">×</span></button>
                ))}
              </div>
              <div className="mt-[6px] flex gap-[6px]">
                <input id="roleInput" type="text" placeholder="Tambahkan role lain (misal: Reacting)" value={roleInput} onChange={(event) => setRoleInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addRole() } }} className="h-6 w-[170px] rounded-[6px] border border-[#eee] bg-[#f7f7f5] px-2 text-[8px] outline-none focus:border-[#ff5b0a] focus:bg-white max-[640px]:w-full" />
                <button id="addRole" type="button" onClick={addRole} className="h-6 rounded-[6px] border border-[#eee] bg-white px-[9px] text-[8px]">Tambah</button>
              </div>
            </fieldset>

            <label className="flex flex-col gap-[5px] py-[9px]"><span className="text-[8.5px] font-semibold text-[#555]">Deskripsi Singkat</span><textarea id="profileDescription" rows={4} maxLength={240} defaultValue="Saya Mahasiswa Semester 3 dengan keahlian di bidang product design dan UX writing." className="h-16 w-full resize-y rounded-[7px] border border-[#eee] bg-[#f7f7f5] px-[10px] py-2 font-sans text-[8px] outline-none focus:border-[#ff5b0a] focus:bg-white" /></label>

            <div className="flex justify-end gap-2 max-[640px]:justify-stretch">
              <button className="h-[30px] rounded-full bg-[#ff5b0a] px-3 text-[8.5px] font-bold text-white max-[640px]:flex-1" id="saveProfile" type="submit">{saved ? 'Perubahan Disimpan' : 'Simpan Perubahan'}</button>
              <button className="h-[30px] rounded-full border border-[#eee] bg-white px-3 text-[8.5px] font-bold text-[#777] max-[640px]:flex-1" id="resetProfile" type="button" onClick={() => formRef.current?.reset()}>Reset</button>
            </div>
          </form>
        </section>
      </main>
      <Toast message={message} variant="toast" />
    </DashboardLayout>
  )
}
