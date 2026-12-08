import Icon from '@/components/ui/Icon'
import { assets } from '@/utils/assets'
import { studentProfile } from '@/services/mocks/profile'
import MenuButton from '@/components/layout/MenuButton'

export default function StudentTopbar({ searchId, placeholder = 'Cari Event atau Tim...', value, onChange }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 px-[2px] pb-7 pt-[42px] max-[1023px]:pt-6">
      <MenuButton />

      <label className="relative flex h-11 w-[398px] max-w-full items-center rounded-full border border-white bg-[rgba(255,255,255,0.92)] backdrop-blur-[2px] focus-within:shadow-[0_0_0_2px_rgba(255,91,10,0.35)] max-[1023px]:order-3 max-[1023px]:w-full max-[1023px]:flex-[1_0_100%]">
        <span className="absolute left-2 grid h-[31px] w-[31px] place-items-center rounded-full bg-[#ff5b0a] text-white">
          <Icon name="search" className="h-[15px] w-[15px]" />
        </span>
        <input
          type="search"
          id={searchId}
          placeholder={placeholder}
          autoComplete="off"
          value={value}
          onChange={onChange}
          className="h-full w-full border-0 bg-transparent pl-[47px] pr-5 font-sans text-[14px] font-medium leading-6 text-[#231e1b] outline-none placeholder:text-[rgba(0,0,0,0.26)]"
        />
      </label>

      <div className="flex items-center gap-[23px] pr-[15px] max-[1023px]:ml-auto max-[1023px]:gap-[14px] max-[1023px]:pr-0">
        <div className="flex flex-col items-end">
          <p className="whitespace-nowrap text-[21px] font-semibold leading-6 text-[#ff5b0a] max-[1023px]:text-[18px]">Welcome, Angel</p>
          <p className="flex items-center text-[14px] font-medium leading-6 text-[#858081] max-[640px]:hidden"><Icon name="grad" className="h-6 w-6" />{studentProfile.roleLabel}</p>
        </div>
        <div className="h-[50px] w-[50px] shrink-0 overflow-hidden rounded-full border-2 border-[#ff5b0a] bg-white">
          <img src={assets.studentAvatar} alt={`Foto profil ${studentProfile.fullName}`} className="h-full w-full object-cover" />
        </div>
      </div>
    </header>
  )
}
