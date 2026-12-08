import Icon from '@/components/ui/Icon'
import { assets } from '@/utils/assets'

const chipClass = 'rounded-[7px] bg-[#ffe8d9] px-[7px] py-[5px] text-[8px] font-semibold text-[#dc5308]'

export default function RecruitmentCard({ team, saved = false, onSave, onJoin }) {
  return (
    <article className="min-h-[210px] rounded-[18px] border border-[#dedad3] bg-white p-[17px_18px] max-[640px]:min-h-[220px]">
      <div className="flex items-center gap-2 border-b border-[#ebe7e1] pb-3">
        <img src={assets.studentAvatar} alt={team.leader} className="h-[38px] w-[38px] shrink-0 rounded-full object-cover" />
        <div className="flex min-w-0 flex-col">
          <strong className="font-team text-[8.5px] font-bold leading-[13px]">{team.leader}</strong>
          <small className="text-[7px] text-[#777]">{team.campus}</small>
        </div>
        <span className="ml-auto whitespace-nowrap border-l-2 border-[#ff5b0a] pl-2 text-[8px] font-bold">{team.slots}</span>
      </div>

      <h3 className="mb-[2px] mt-[10px] flex items-center gap-[6px] font-team text-[11.5px] font-bold leading-4 text-[#ff5b0a]">
        <Icon name="trophy" className="h-[14px] w-[14px]" />
        {team.competition}
      </h3>
      <p className="mb-2 mt-0 text-[9.5px] text-[#666]">{team.team}</p>
      <span className="mb-[5px] block text-[8.5px] text-[#777]">Role yang dibutuhkan:</span>
      <div className="flex gap-[6px]">
        {team.roles.map((role) => <span key={role} className={chipClass}>{role}</span>)}
      </div>
      <p className="my-[9px] flex items-center gap-[5px] text-[8.5px] text-[#777]">
        <Icon name="calendar" className="h-[13px] w-[13px]" />
        {team.deadline}
      </p>
      <div className="flex gap-2">
        <button className="h-[35px] flex-1 rounded-[8px] bg-[#ff5b0a] text-[9px] font-bold text-white" type="button" onClick={onJoin}>Ajukan Bergabung</button>
        <button
          className={[
            'grid h-[35px] w-[35px] place-items-center rounded-[8px] border',
            saved ? 'border-[#ff5b0a] bg-[#ff5b0a] text-white' : 'border-[#ddd] bg-white',
          ].filter(Boolean).join(' ')}
          type="button"
          aria-pressed={saved}
          aria-label="Simpan tim"
          onClick={onSave}
        >
          <Icon name="bookmark" className={['h-[13px] w-[13px]', saved ? 'fill-current' : ''].filter(Boolean).join(' ')} />
        </button>
      </div>
    </article>
  )
}
