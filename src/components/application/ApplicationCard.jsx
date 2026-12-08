import Icon from '@/components/ui/Icon'

const statusLabel = {
  pending: 'Menunggu',
  accepted: 'Diterima',
  rejected: 'Ditolak',
  withdrawn: 'Dibatalkan',
  cancelled: 'Dibatalkan',
}

const statusStyles = {
  pending: 'bg-[#fff0e9] text-[#cc642e]',
  accepted: 'bg-[#eaf8ed] text-[#30885a]',
  rejected: 'bg-[#f8e9e7] text-[#b44d43]',
}

export default function ApplicationCard({ application, onWithdraw }) {
  const visualStatus = application.status === 'withdrawn' || application.status === 'cancelled' ? 'pending' : application.status

  return (
    <article className="grid min-h-[112px] grid-cols-[58px_minmax(0,1fr)_190px] items-center gap-3 rounded-[15px] border border-[#dedad3] bg-white p-[14px] max-[1023px]:grid-cols-[58px_1fr] max-[640px]:grid-cols-[44px_1fr]">
      <div className="grid h-[58px] w-[58px] place-items-center rounded-[9px] bg-[linear-gradient(135deg,#2f65e8,#0e2d7d)] font-display text-[22px] font-bold text-white max-[640px]:h-11 max-[640px]:w-11">◌</div>

      <div>
        <h3 className="mb-1 font-display text-[12px] font-bold leading-4">{application.team}</h3>
        <p className="my-[2px] flex items-center gap-[5px] text-[8.5px] leading-[13px] text-[#777]">Ketua: {application.leader}</p>
        <p className="my-[2px] flex items-center gap-[5px] text-[8.5px] leading-[13px] text-[#777]"><Icon name="trophy" className="h-[11px] w-[11px]" />{application.competition}</p>
        <p className="my-[2px] flex items-center gap-[5px] text-[8.5px] leading-[13px] text-[#777]"><Icon name="grad" className="h-[11px] w-[11px]" />{application.campus}</p>
        <div className="mt-[5px] inline-flex text-[7.5px] text-[#777]">Melamar {application.role} <span className="ml-[5px] rounded-full bg-[#fff1dc] px-[6px] py-[2px] text-[#b77a37]">{application.matchLabel}</span></div>
      </div>

      <div className="flex flex-col items-end gap-[18px] max-[1023px]:col-span-full max-[1023px]:flex-row max-[1023px]:items-center max-[1023px]:justify-between max-[640px]:items-start">
        <span className={['rounded-full px-2 py-1 text-[7.5px]', statusStyles[visualStatus]].join(' ')}>{statusLabel[application.status]}</span>
        <div className="flex gap-[7px]">
          <button className="h-7 rounded-[7px] border border-[#ffd1bd] bg-white px-2 text-[7.5px] text-[#dc5b29]" type="button">Detail Tim ◌</button>
          <button
            className="h-7 rounded-[7px] border border-[#ddd] bg-white px-2 text-[7.5px] text-[#777]"
            type="button"
            onClick={onWithdraw}
            disabled={application.status === 'withdrawn'}
          >
            {application.status === 'withdrawn' ? 'Lamaran dibatalkan' : 'Batalkan Lamaran'}
          </button>
        </div>
      </div>
    </article>
  )
}
