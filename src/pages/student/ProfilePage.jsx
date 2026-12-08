import { useRef, useState } from 'react'
import DashboardLayout from '@/components/layout/DashboardLayout'
import MenuButton from '@/components/layout/MenuButton'
import Modal from '@/components/ui/Modal'
import Toast from '@/components/ui/Toast'
import useToast from '@/hooks/useToast'
import { assets } from '@/utils/assets'

const DEFAULT_ROLE_OPTIONS = [
  'UI/UX Designer',
  'Frontend Engineer',
  'Backend Engineer',
  'Mobile Developer',
  'Data / AI',
  'Product Manager',
]

const INITIAL_PROFILE = {
  firstName: 'Abygail',
  lastName: 'Evangeline W.',
  university: 'UPN "Veteran" Jawa Timur',
  major: 'Informatika',
  email: 'abygail.ev@student.upnjatim.ac.id',
  selectedRoles: ['UI/UX Designer'],
  bio: 'Saya Mahasiswa Semester 3 dengan keahlian setara claude pro.',
  links: [
    'https://github.com/abygail-ev',
    'https://drive.google.com/file/d/cv-abygail-ev',
  ],
}

export default function ProfilePage() {
  const { message, showToast } = useToast(2200)
  const fileInputRef = useRef(null)
  const emailInputRef = useRef(null)
  const bioTextareaRef = useRef(null)
  const linkInputRefs = useRef([])
  const newRoleInputRef = useRef(null)

  const [savedSnapshot, setSavedSnapshot] = useState(() => ({
    ...INITIAL_PROFILE,
    avatar: assets.studentAvatar,
    roleCatalog: DEFAULT_ROLE_OPTIONS,
  }))

  const [avatar, setAvatar] = useState(savedSnapshot.avatar)
  const [firstName, setFirstName] = useState(savedSnapshot.firstName)
  const [lastName, setLastName] = useState(savedSnapshot.lastName)
  const [university, setUniversity] = useState(savedSnapshot.university)
  const [major, setMajor] = useState(savedSnapshot.major)
  const [email, setEmail] = useState(savedSnapshot.email)
  const [isEditingEmail, setIsEditingEmail] = useState(false)

  const [roleCatalog, setRoleCatalog] = useState(savedSnapshot.roleCatalog)
  const [selectedRoles, setSelectedRoles] = useState(savedSnapshot.selectedRoles)
  const [isAddingRole, setIsAddingRole] = useState(false)
  const [newRoleText, setNewRoleText] = useState('')

  const [bio, setBio] = useState(savedSnapshot.bio)
  const [isEditingBio, setIsEditingBio] = useState(false)

  const [links, setLinks] = useState(savedSnapshot.links)
  const [editingLinkIndex, setEditingLinkIndex] = useState(null)

  const [passwordModalOpen, setPasswordModalOpen] = useState(false)
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })

  const isProfileComplete = Boolean(
    firstName.trim() &&
      lastName.trim() &&
      university.trim() &&
      major.trim() &&
      email.trim() &&
      selectedRoles.length > 0 &&
      bio.trim() &&
      links.some((item) => item.trim()),
  )

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/png', 'image/jpeg'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      showToast('Foto harus berformat PNG atau JPG maksimal 2 MB.')
      event.target.value = ''
      return
    }
    setAvatar(URL.createObjectURL(file))
    showToast('Foto profil diperbarui. Klik Simpan untuk menyimpan perubahan.')
  }

  const toggleRole = (role) => {
    setSelectedRoles((current) =>
      current.includes(role) ? current.filter((item) => item !== role) : [...current, role],
    )
  }

  const handleAddRole = () => {
    const trimmed = newRoleText.trim()
    if (!trimmed) {
      setIsAddingRole(false)
      return
    }
    if (!roleCatalog.some((item) => item.toLowerCase() === trimmed.toLowerCase())) {
      setRoleCatalog((current) => [...current, trimmed])
    }
    const existingMatch =
      roleCatalog.find((item) => item.toLowerCase() === trimmed.toLowerCase()) ?? trimmed
    setSelectedRoles((current) =>
      current.includes(existingMatch) ? current : [...current, existingMatch],
    )
    setNewRoleText('')
    setIsAddingRole(false)
  }

  const handleToggleEditEmail = () => {
    // TODO(contract): UI menampilkan tombol "Ubah Email"; kontrak backend D36.5 membatasi perubahan email kampus.
    setIsEditingEmail((current) => {
      const next = !current
      if (next) {
        window.requestAnimationFrame(() => emailInputRef.current?.focus())
      }
      return next
    })
  }

  const handleToggleEditBio = () => {
    setIsEditingBio((current) => {
      const next = !current
      if (next) {
        window.requestAnimationFrame(() => bioTextareaRef.current?.focus())
      }
      return next
    })
  }

  const handleToggleEditLink = (index) => {
    setEditingLinkIndex((current) => {
      const next = current === index ? null : index
      if (next !== null) {
        window.requestAnimationFrame(() => linkInputRefs.current[index]?.focus())
      }
      return next
    })
  }

  const updateLink = (index, value) => {
    setLinks((current) => current.map((item, idx) => (idx === index ? value : item)))
  }

  const handleCancel = () => {
    setAvatar(savedSnapshot.avatar)
    setFirstName(savedSnapshot.firstName)
    setLastName(savedSnapshot.lastName)
    setUniversity(savedSnapshot.university)
    setMajor(savedSnapshot.major)
    setEmail(savedSnapshot.email)
    setRoleCatalog(savedSnapshot.roleCatalog)
    setSelectedRoles(savedSnapshot.selectedRoles)
    setBio(savedSnapshot.bio)
    setLinks(savedSnapshot.links)
    setIsEditingEmail(false)
    setIsEditingBio(false)
    setEditingLinkIndex(null)
    setIsAddingRole(false)
    setNewRoleText('')
    showToast('Perubahan dibatalkan.')
  }

  const handleSave = (event) => {
    event.preventDefault()
    if (!firstName.trim() || !university.trim() || !major.trim() || !email.trim()) {
      showToast('Lengkapi data informasi pribadi terlebih dahulu.')
      return
    }
    setSavedSnapshot({
      avatar,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      university: university.trim(),
      major: major.trim(),
      email: email.trim(),
      roleCatalog,
      selectedRoles,
      bio: bio.trim(),
      links: links.map((item) => item.trim()),
    })
    setIsEditingEmail(false)
    setIsEditingBio(false)
    setEditingLinkIndex(null)
    showToast('Perubahan profil berhasil disimpan.')
  }

  const handlePasswordSubmit = (event) => {
    event.preventDefault()
    if (!passwords.current || !passwords.next) {
      showToast('Isi kata sandi saat ini dan kata sandi baru.')
      return
    }
    if (passwords.next.length < 8) {
      showToast('Kata sandi baru minimal 8 karakter.')
      return
    }
    if (passwords.next !== passwords.confirm) {
      showToast('Konfirmasi kata sandi baru tidak cocok.')
      return
    }
    setPasswords({ current: '', next: '', confirm: '' })
    setPasswordModalOpen(false)
    showToast('Kata sandi berhasil diperbarui.')
  }

  const inputBaseClass =
    'h-[44px] w-full rounded-[12px] border border-[#e6e0db] bg-[#faf8f6] px-[13px] font-sans text-[14px] font-normal text-[#231e1b] outline-none transition-colors focus:border-[#ff5b0a] focus:bg-white'

  return (
    <DashboardLayout active="profile" logoVariant="orange">
      <main
        className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 px-8 pb-24 pt-8 max-[640px]:px-4 max-[640px]:pb-16 max-[640px]:pt-6"
        data-node-id="426:5056"
      >
        <header
          className="flex w-full flex-wrap items-start justify-between gap-4"
          data-node-id="426:5057"
        >
          <div className="flex items-center gap-3">
            <MenuButton />
            <div className="flex flex-col items-start gap-1" data-node-id="426:5332">
              <h1
                className="font-display text-[40px] font-bold leading-[44px] tracking-[-0.4px] text-[#231e1b] max-[640px]:text-[32px] max-[640px]:leading-[36px]"
                data-node-id="426:5334"
              >
                Profil
              </h1>
              <p
                className="font-sans text-[14px] font-normal leading-[20px] text-[#4a433e]"
                data-node-id="426:5336"
              >
                Sesuaikan profilmu sebelum memulai membuat tim!
              </p>
            </div>
          </div>

          <div
            className="flex h-[72px] items-center justify-end gap-[23px] pr-[15px] max-[640px]:ml-auto max-[640px]:h-auto max-[640px]:gap-3 max-[640px]:pr-0"
            data-node-id="426:5063"
          >
            <div className="flex flex-col items-end justify-center" data-node-id="426:5064">
              <p
                className="whitespace-nowrap text-right font-sans text-[21px] font-semibold leading-[24px] text-[#ff5b0a] max-[640px]:text-[18px]"
                data-node-id="426:5065"
              >
                Welcome, Angel
              </p>
              <div
                className="flex items-center justify-end gap-1.5 max-[480px]:hidden"
                data-node-id="426:5066"
              >
                <img
                  src={assets['profile-grad-cap']}
                  alt=""
                  width={26}
                  height={17}
                  className="block shrink-0"
                />
                <span
                  className="font-sans text-[14px] font-medium leading-[24px] text-[#858081]"
                  data-node-id="426:5068"
                >
                  Mahasiswa
                </span>
              </div>
            </div>
            <div
              className="h-[50px] w-[50px] shrink-0 overflow-hidden rounded-full border-2 border-[#ff5b0a] bg-white"
              data-node-id="426:5069"
            >
              <img
                src={avatar}
                alt={`Foto profil ${firstName} ${lastName}`.trim()}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </header>

        <form
          id="profileForm"
          onSubmit={handleSave}
          className="flex w-full flex-col gap-6 pb-12"
          data-node-id="426:4780"
        >
          {/* Section 1 - Foto profil dan status kelengkapan */}
          <section
            className="w-full rounded-[24px] border border-[#e6e0db] bg-white p-[25px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
            aria-labelledby="profile-photo-heading"
            data-node-id="426:4781"
          >
            <div
              className="grid grid-cols-12 items-center gap-6 max-[900px]:grid-cols-1"
              data-node-id="426:4782"
            >
              <div
                className="col-span-7 flex min-h-[122px] items-center gap-6 border-r border-[#e6e0db] pr-[25px] max-[900px]:col-span-full max-[900px]:min-h-0 max-[900px]:border-b max-[900px]:border-r-0 max-[900px]:pb-5 max-[900px]:pr-0 max-[520px]:flex-col max-[520px]:items-start"
                data-node-id="426:4783"
              >
                <div className="relative h-[96px] w-[96px] shrink-0" data-node-id="426:4784">
                  <div
                    className="h-[96px] w-[96px] overflow-hidden rounded-full border-2 border-[#ff7e32] bg-white"
                    data-node-id="426:4785"
                  >
                    <img
                      id="profileAvatar"
                      src={avatar}
                      alt={`Foto profil ${firstName} ${lastName}`.trim()}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    aria-label="Unggah foto profil"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#ff5b0a] transition hover:bg-[#e85006] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5b0a]"
                    data-node-id="426:4786"
                  >
                    <img
                      src={assets['profile-camera-white']}
                      alt=""
                      width={16}
                      height={16}
                      className="block shrink-0"
                    />
                  </button>
                </div>

                <div className="flex flex-col items-start gap-2" data-node-id="426:4790">
                  <h2
                    id="profile-photo-heading"
                    className="font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]"
                    data-node-id="426:4791"
                  >
                    Foto Profil
                  </h2>
                  <p
                    className="max-w-[360px] font-sans text-[14px] font-normal leading-[20px] text-[#756c65]"
                    data-node-id="426:4793"
                  >
                    Unggah foto profil terbaikmu dengan format PNG atau JPG maksimal 2 MB.
                  </p>
                  <label
                    htmlFor="avatarInput"
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#ff5b0a] bg-white px-[17px] py-[10px] font-sans text-[14px] font-medium leading-[20px] text-[#ff5b0a] transition hover:bg-[#fff5ec]"
                    data-node-id="426:4794"
                  >
                    <img
                      src={assets['profile-camera-orange']}
                      alt=""
                      width={16}
                      height={16}
                      className="block shrink-0"
                    />
                    <span>Ubah Foto</span>
                  </label>
                  <input
                    ref={fileInputRef}
                    id="avatarInput"
                    type="file"
                    accept="image/png,image/jpeg"
                    className="sr-only"
                    onChange={handleAvatarChange}
                  />
                </div>
              </div>

              <div
                className="col-span-5 flex min-h-[88px] items-center justify-between gap-3 rounded-[16px] border border-[#ffe9d3] bg-[#fff5ec] p-[17px] max-[900px]:col-span-full"
                data-node-id="426:4800"
              >
                <div className="flex items-center gap-3" data-node-id="426:4801">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[16px] bg-[#ff5b0a]"
                    data-node-id="426:4802"
                  >
                    <img
                      src={assets['profile-shield-white']}
                      alt=""
                      width={20}
                      height={20}
                      className="block shrink-0"
                    />
                  </span>
                  <div className="flex flex-col items-start gap-0.5" data-node-id="426:4805">
                    <strong
                      className="font-sans text-[14px] font-medium leading-[20px] text-[#231e1b]"
                      data-node-id="426:4807"
                    >
                      {isProfileComplete ? 'Profil Lengkap' : 'Profil Belum Lengkap'}
                    </strong>
                    <p
                      className="font-sans text-[12px] font-medium leading-[16px] text-[#4a433e]"
                      data-node-id="426:4809"
                    >
                      {isProfileComplete
                        ? 'Data profil kamu sudah lengkap dan siap digunakan.'
                        : 'Lengkapi data profilmu agar tim mudah mengenalimu.'}
                    </p>
                  </div>
                </div>

                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ff5b0a]"
                  data-node-id="426:4810"
                >
                  <img
                    src={assets['profile-check-white']}
                    alt=""
                    width={14}
                    height={14}
                    className="block shrink-0"
                  />
                </span>
              </div>
            </div>
          </section>

          {/* Section 2 - Informasi Pribadi */}
          <section
            className="flex w-full flex-col gap-4 rounded-[24px] border border-[#e6e0db] bg-white p-[25px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
            aria-labelledby="personal-info-heading"
            data-node-id="426:4813"
          >
            <div className="flex items-center gap-3" data-node-id="426:4814">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ff5b0a]"
                data-node-id="426:4815"
              >
                <img
                  src={assets['profile-user-white']}
                  alt=""
                  width={16}
                  height={16}
                  className="block shrink-0"
                />
              </span>
              <h2
                id="personal-info-heading"
                className="font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]"
                data-node-id="426:4820"
              >
                Informasi Pribadi
              </h2>
            </div>

            <div
              className="grid w-full grid-cols-2 gap-4 max-[640px]:grid-cols-1"
              data-node-id="426:4821"
            >
              <label className="flex flex-col gap-1" data-node-id="426:4822">
                <span className="font-sans text-[14px] font-medium leading-[20px] text-[#231e1b]">
                  Nama Depan
                </span>
                <input
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  className={inputBaseClass}
                />
              </label>

              <label className="flex flex-col gap-1" data-node-id="426:4828">
                <span className="font-sans text-[14px] font-medium leading-[20px] text-[#231e1b]">
                  Nama Belakang
                </span>
                <input
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  className={inputBaseClass}
                />
              </label>

              <label className="flex flex-col gap-1" data-node-id="426:4834">
                <span className="font-sans text-[14px] font-medium leading-[20px] text-[#231e1b]">
                  Asal Universitas
                </span>
                <input
                  name="university"
                  type="text"
                  value={university}
                  onChange={(event) => setUniversity(event.target.value)}
                  className={inputBaseClass}
                />
              </label>

              <label className="flex flex-col gap-1" data-node-id="426:4840">
                <span className="font-sans text-[14px] font-medium leading-[20px] text-[#231e1b]">
                  Jurusan
                </span>
                <input
                  name="major"
                  type="text"
                  value={major}
                  onChange={(event) => setMajor(event.target.value)}
                  className={inputBaseClass}
                />
              </label>
            </div>

            <div className="flex w-full flex-col gap-1" data-node-id="426:4846">
              <label
                htmlFor="profile-email"
                className="font-sans text-[14px] font-medium leading-[20px] text-[#231e1b]"
              >
                Email
              </label>
              <div
                className="flex w-full items-center gap-3 max-[640px]:flex-col max-[640px]:items-stretch"
                data-node-id="426:4849"
              >
                <div className="relative min-w-0 flex-1" data-node-id="426:4850">
                  <img
                    src={assets['profile-mail-gray']}
                    alt=""
                    width={16}
                    height={16}
                    className="pointer-events-none absolute left-3 top-1/2 block shrink-0 -translate-y-1/2"
                  />
                  <input
                    ref={emailInputRef}
                    id="profile-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    readOnly={!isEditingEmail}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className={[
                      'h-[44px] w-full rounded-[12px] border pl-[41px] pr-[13px] font-sans text-[14px] font-normal text-[#231e1b] outline-none transition-colors',
                      isEditingEmail
                        ? 'border-[#ff5b0a] bg-white'
                        : 'border-[#e6e0db] bg-[#faf8f6]',
                    ].join(' ')}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleToggleEditEmail}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#e6e0db] bg-white px-[17px] py-3 font-sans text-[14px] font-medium leading-[20px] text-[#231e1b] transition hover:bg-[#faf8f6]"
                  data-node-id="426:4857"
                >
                  <img
                    src={assets['profile-edit-pen']}
                    alt=""
                    width={16}
                    height={16}
                    className="block shrink-0"
                  />
                  <span>{isEditingEmail ? 'Selesai' : 'Ubah Email'}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Section 3 - Peran & Keahlian */}
          <section
            className="flex w-full flex-col gap-6 rounded-[24px] border border-[#e6e0db] bg-white p-[25px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
            aria-labelledby="skills-heading"
            data-node-id="426:4863"
          >
            <div className="flex items-center gap-3" data-node-id="426:4864">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[16px] bg-[#ff5b0a]"
                data-node-id="426:4865"
              >
                <img
                  src={assets['profile-briefcase-white']}
                  alt=""
                  width={16}
                  height={16}
                  className="block shrink-0"
                />
              </span>
              <h2
                id="skills-heading"
                className="font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]"
                data-node-id="426:4870"
              >
                Peran &amp; Keahlian
              </h2>
            </div>

            {/* Tag Role */}
            <div className="flex w-full flex-col gap-2" data-node-id="426:4871">
              <span
                className="font-sans text-[14px] font-medium leading-[20px] text-[#231e1b]"
                data-node-id="426:4873"
              >
                Tag Role
              </span>
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Pilihan tag role"
                data-node-id="426:4874"
              >
                {roleCatalog.map((role) => {
                  const isActive = selectedRoles.includes(role)
                  return (
                    <button
                      key={role}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => toggleRole(role)}
                      className={[
                        'inline-flex min-h-[40px] items-center justify-center rounded-full border px-[17px] py-[9.5px] font-sans text-[14px] font-medium leading-[20px] transition-colors',
                        isActive
                          ? 'border-[#ff5b0a] bg-[#ff5b0a] text-white'
                          : 'border-[#e6e0db] bg-[#fff5ec] text-[#231e1b] hover:border-[#ffcfa5]',
                      ].join(' ')}
                    >
                      {role}
                    </button>
                  )
                })}

                {!isAddingRole ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingRole(true)
                      window.requestAnimationFrame(() => newRoleInputRef.current?.focus())
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#e6e0db] bg-[#f3efec] px-[17px] py-[10px] font-sans text-[14px] font-medium leading-[20px] text-[#4a433e] transition hover:bg-[#eae4df]"
                    data-node-id="426:4887"
                  >
                    <img
                      src={assets['profile-plus-circle']}
                      alt=""
                      width={16}
                      height={16}
                      className="block shrink-0"
                    />
                    <span>Tambah Role Lain</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5">
                    <input
                      ref={newRoleInputRef}
                      type="text"
                      value={newRoleText}
                      placeholder="Nama role..."
                      onChange={(event) => setNewRoleText(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                          event.preventDefault()
                          handleAddRole()
                        } else if (event.key === 'Escape') {
                          setIsAddingRole(false)
                          setNewRoleText('')
                        }
                      }}
                      className="h-[40px] w-[180px] rounded-full border border-[#ff5b0a] bg-white px-4 font-sans text-[14px] text-[#231e1b] outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddRole}
                      className="min-h-[40px] rounded-full bg-[#ff5b0a] px-4 font-sans text-[13px] font-medium text-white hover:bg-[#e85006]"
                    >
                      Tambah
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Deskripsi Singkat */}
            <div className="flex w-full flex-col gap-2" data-node-id="426:4894">
              <div className="flex items-center justify-between gap-3" data-node-id="426:4895">
                <div className="flex items-center gap-2" data-node-id="426:4896">
                  <img
                    src={assets['profile-doc-orange']}
                    alt=""
                    width={20}
                    height={20}
                    className="block shrink-0"
                  />
                  <label
                    htmlFor="profileDescription"
                    className="font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]"
                    data-node-id="426:4903"
                  >
                    Deskripsi Singkat
                  </label>
                </div>

                <button
                  type="button"
                  onClick={handleToggleEditBio}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#e6e0db] bg-white px-[13px] py-2 font-sans text-[12px] font-medium leading-[16px] text-[#231e1b] transition hover:bg-[#faf8f6]"
                  data-node-id="426:4904"
                >
                  <img
                    src={assets['profile-edit-pen-sm']}
                    alt=""
                    width={14}
                    height={14}
                    className="block shrink-0"
                  />
                  <span>{isEditingBio ? 'Selesai' : 'Edit'}</span>
                </button>
              </div>

              <textarea
                ref={bioTextareaRef}
                id="profileDescription"
                rows={3}
                maxLength={240}
                readOnly={!isEditingBio}
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                className={[
                  'min-h-[86px] w-full resize-y rounded-[12px] border p-[13px] font-sans text-[14px] font-normal leading-[20px] text-[#231e1b] outline-none transition-colors',
                  isEditingBio
                    ? 'border-[#ff5b0a] bg-white'
                    : 'border-[#e6e0db] bg-[#faf8f6]',
                ].join(' ')}
                data-node-id="426:4910"
              />
            </div>

            {/* Link Portofolio */}
            <div className="flex w-full flex-col gap-3" data-node-id="426:4913">
              <div className="flex items-center gap-2" data-node-id="426:4915">
                <img
                  src={assets['profile-link-orange']}
                  alt=""
                  width={20}
                  height={20}
                  className="block shrink-0"
                />
                <h3
                  className="font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]"
                  data-node-id="426:4920"
                >
                  Link Portofolio
                </h3>
              </div>

              <div className="flex w-full flex-col gap-2" data-node-id="426:4921">
                {links.map((linkValue, index) => {
                  const isEditingThisLink = editingLinkIndex === index
                  return (
                    <div
                      key={index}
                      className="flex w-full items-center gap-2 max-[680px]:flex-wrap"
                    >
                      <div
                        className={[
                          'flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-[12px] border px-[13px] py-3 transition-colors max-[680px]:w-full max-[680px]:flex-[1_0_100%]',
                          isEditingThisLink
                            ? 'border-[#ff5b0a] bg-white'
                            : 'border-[#e6e0db] bg-[#faf8f6]',
                        ].join(' ')}
                      >
                        <img
                          src={assets['profile-link-gray']}
                          alt=""
                          width={16}
                          height={16}
                          className="block shrink-0"
                        />
                        <input
                          ref={(node) => {
                            linkInputRefs.current[index] = node
                          }}
                          type="url"
                          aria-label={`Tautan portofolio ${index + 1}`}
                          readOnly={!isEditingThisLink}
                          value={linkValue}
                          onChange={(event) => updateLink(index, event.target.value)}
                          className="w-full min-w-0 truncate bg-transparent font-sans text-[14px] font-normal leading-[20px] text-[#231e1b] outline-none"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleEditLink(index)}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[12px] border border-[#e6e0db] bg-white px-[13px] py-3 font-sans text-[14px] font-medium leading-[20px] text-[#231e1b] transition hover:bg-[#faf8f6]"
                      >
                        <img
                          src={assets['profile-edit-pen']}
                          alt=""
                          width={16}
                          height={16}
                          className="block shrink-0"
                        />
                        <span>{isEditingThisLink ? 'Selesai' : 'Edit Tautan'}</span>
                      </button>

                      <a
                        href={linkValue || '#'}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => {
                          if (!linkValue.trim()) {
                            event.preventDefault()
                            showToast('Tautan belum diisi.')
                          }
                        }}
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[12px] border border-[#ffcfa5] bg-[#fff5ec] px-[13px] py-3 font-sans text-[14px] font-medium leading-[20px] text-[#ff5b0a] transition hover:bg-[#ffead6]"
                      >
                        <span>Buka Tautan</span>
                        <img
                          src={assets['profile-external-orange']}
                          alt=""
                          width={16}
                          height={16}
                          className="block shrink-0"
                        />
                      </a>
                    </div>
                  )
                })}
              </div>

              <div className="flex items-center gap-2" data-node-id="426:4960">
                <img
                  src={assets['profile-info-gray']}
                  alt=""
                  width={16}
                  height={16}
                  className="block shrink-0"
                />
                <p
                  className="font-sans text-[12px] font-medium leading-[16px] text-[#756c65]"
                  data-node-id="426:4966"
                >
                  Tautan Google Drive, Notion, atau unggah berkas PDF maksimal 5 MB.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 - Kata Sandi */}
          <section
            className="flex w-full flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#e6e0db] bg-white p-[25px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]"
            aria-labelledby="password-heading"
            data-node-id="426:4967"
          >
            <div className="flex items-center gap-3" data-node-id="426:4968">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[16px] bg-[#ff5b0a]"
                data-node-id="426:4969"
              >
                <img
                  src={assets['profile-lock-white']}
                  alt=""
                  width={16}
                  height={16}
                  className="block shrink-0"
                />
              </span>
              <div className="flex flex-col items-start gap-0.5" data-node-id="426:4973">
                <h2
                  id="password-heading"
                  className="font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]"
                  data-node-id="426:4975"
                >
                  Kata Sandi
                </h2>
                <p
                  className="font-sans text-[14px] font-normal leading-[20px] text-[#756c65]"
                  data-node-id="426:4977"
                >
                  Ubah kata sandi untuk menjaga keamanan akunmu.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPasswordModalOpen(true)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full border border-[#e6e0db] bg-white px-[17px] py-[10px] font-sans text-[14px] font-medium leading-[20px] text-[#231e1b] transition hover:bg-[#faf8f6]"
              data-node-id="426:4978"
            >
              <img
                src={assets['profile-lock-dark']}
                alt=""
                width={16}
                height={16}
                className="block shrink-0"
              />
              <span>Ubah Kata Sandi</span>
            </button>
          </section>

          {/* Bottom Action Bar */}
          <div
            className="flex w-full flex-wrap items-center justify-end gap-3 pt-1 max-[480px]:justify-stretch"
            data-node-id="426:4984"
          >
            <button
              type="button"
              id="resetProfile"
              onClick={handleCancel}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#e6e0db] bg-white px-[33px] py-3 font-sans text-[14px] font-medium leading-[20px] text-[#ff5b0a] transition hover:bg-[#fff5ec] max-[480px]:flex-1"
              data-node-id="426:4986"
            >
              Batal
            </button>
            <button
              type="submit"
              id="saveProfile"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#ff5b0a] px-[32px] py-3 font-sans text-[14px] font-medium leading-[20px] text-white transition hover:bg-[#e85006] max-[480px]:flex-1"
              data-node-id="426:4989"
            >
              <img
                src={assets['profile-save-white']}
                alt=""
                width={16}
                height={16}
                className="block shrink-0"
              />
              <span>Simpan</span>
            </button>
          </div>
        </form>
      </main>

      <Modal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        labelledBy="change-password-title"
        className="fixed inset-0 z-50 grid place-items-center p-4"
        backdropClassName="fixed inset-0 bg-[rgba(35,30,27,0.45)] backdrop-blur-[2px]"
      >
        <form
          onSubmit={handlePasswordSubmit}
          className="relative z-10 flex w-full max-w-[440px] flex-col gap-4 rounded-[24px] border border-[#e6e0db] bg-white p-6 shadow-[0_12px_32px_rgba(35,30,27,0.14)]"
        >
          <div className="flex flex-col gap-1">
            <h2
              id="change-password-title"
              className="font-sans text-[18px] font-semibold leading-[26px] text-[#231e1b]"
            >
              Ubah Kata Sandi
            </h2>
            <p className="font-sans text-[13px] leading-[19px] text-[#756c65]">
              Masukkan kata sandi saat ini dan kata sandi baru minimal 8 karakter.
            </p>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-sans text-[13px] font-medium text-[#231e1b]">
              Kata Sandi Saat Ini
            </span>
            <input
              type="password"
              autoComplete="current-password"
              value={passwords.current}
              onChange={(event) =>
                setPasswords((current) => ({ ...current, current: event.target.value }))
              }
              className={inputBaseClass}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-sans text-[13px] font-medium text-[#231e1b]">
              Kata Sandi Baru
            </span>
            <input
              type="password"
              autoComplete="new-password"
              value={passwords.next}
              onChange={(event) =>
                setPasswords((current) => ({ ...current, next: event.target.value }))
              }
              className={inputBaseClass}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-sans text-[13px] font-medium text-[#231e1b]">
              Konfirmasi Kata Sandi Baru
            </span>
            <input
              type="password"
              autoComplete="new-password"
              value={passwords.confirm}
              onChange={(event) =>
                setPasswords((current) => ({ ...current, confirm: event.target.value }))
              }
              className={inputBaseClass}
            />
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setPasswordModalOpen(false)}
              className="min-h-[40px] rounded-full border border-[#e6e0db] bg-white px-5 font-sans text-[14px] font-medium text-[#4a433e] hover:bg-[#faf8f6]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-full bg-[#ff5b0a] px-5 font-sans text-[14px] font-medium text-white hover:bg-[#e85006]"
            >
              Simpan Kata Sandi
            </button>
          </div>
        </form>
      </Modal>

      <Toast message={message} variant="toast" />
    </DashboardLayout>
  )
}
