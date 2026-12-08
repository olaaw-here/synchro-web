import Icon from '@/components/ui/Icon'
import { assets } from '@/utils/assets'

export default function TeamCard({ team, saved = false, onSave, onJoin }) {
  return (
    <article className="flex min-h-[306px] flex-col justify-center gap-[7px] rounded-[25px] border border-[#dcd9d0] bg-white p-[23px_24px] transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.18)]">
      <div className="flex items-center justify-between gap-2 border-b border-[#e5e2da] pb-[17px]">
        <div className="flex min-w-0 items-center gap-3">
          <div className="h-[46px] w-[46px] shrink-0 overflow-hidden rounded-full border border-[#dcd9d0] bg-white">
            <img src={assets.studentAvatar} alt={`Foto profil ${team.leader}`} className="h-full w-full object-cover" />
          </div>
          <div>
            <b className="-mb-[7px] block whitespace-nowrap font-team text-[11px] font-bold leading-[22.48px] tracking-[-0.232px] text-[#141413]">{team.leader}</b>
            <span className="block whitespace-nowrap font-sans text-[9px] font-normal leading-[18.13px] text-[#575652]">{team.campus}</span>
          </div>
        </div>
        <div className="whitespace-nowrap border-l-2 border-[#ff5b0a] pl-[10px] font-sans text-[11px] font-semibold leading-normal text-[#141413]">{team.slots}</div>
      </div>

      <div>
        <div className="flex items-center gap-2 font-team text-[17px] font-bold leading-[24px] tracking-[-0.5px] text-[#ff5b0a]">
          <Icon name="trophy" className="h-[18px] w-[18px]" />
          <span>{team.competition}</span>
        </div>
        <p className="-mt-1 font-sans text-[14px] font-medium leading-[20.3px] text-[#575652]">{team.team}</p>
      </div>

      <div className="mt-[3px] flex flex-col gap-[7.99px]">
        <span className="font-sans text-[11px] font-medium leading-[18.13px] text-[#575652]">Role yang dibutuhkan :</span>
        <div className="flex flex-wrap gap-2">
          {team.roles.map((role) => (
            <span key={role} className="whitespace-nowrap rounded-[8px] bg-[#ffe7da] px-3 py-[6px] font-sans text-[11px] font-semibold leading-[16.9px] text-[#e24b00]">{role}</span>
          ))}
        </div>
      </div>

      <div className="mt-1 flex items-center gap-[5px] font-sans text-[11px] font-semibold leading-[18.13px] text-[#6a6a6a]">
        <Icon name="calendar" className="h-4 w-4" />
        <span>{team.deadline}</span>
      </div>

      <div className="mt-2 flex items-center justify-between gap-[9px] pt-[2px]">
        <button
          className="h-[37px] max-w-[206px] flex-1 basis-0 rounded-[11px] bg-[#ff5b0a] font-sans text-[11px] font-semibold leading-normal text-white hover:bg-[#f05000]"
          type="button"
          onClick={onJoin}
        >
          Ajukan Bergabung
        </button>
        <button
          className={[
            'grid h-[41px] w-[41px] place-items-center rounded-[8px] border transition-colors duration-200',
            saved ? 'border-[#ff5b0a] bg-[#ff5b0a] text-white' : 'border-[#dcd9d0] bg-white text-[#231e1b]',
          ].filter(Boolean).join(' ')}
          type="button"
          aria-pressed={saved}
          aria-label="Simpan rekrutmen tim"
          onClick={onSave}
        >
          <Icon name="bookmark" className={['h-[15px] w-[15px]', saved ? 'fill-current' : ''].filter(Boolean).join(' ')} />
        </button>
      </div>
    </article>
  )
}
