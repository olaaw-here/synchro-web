import Icon from '@/components/ui/Icon'
import { assets } from '@/utils/assets'

const cardBase =
  'flex w-[303px] shrink-0 snap-start flex-col gap-4 rounded-[24px] border-[0.8px] border-[#e6e0db] bg-white p-4 transition-transform duration-200 hover:-translate-y-[3px] [filter:drop-shadow(0_4px_3px_rgba(0,0,0,0.1))_drop-shadow(0_2px_2px_rgba(0,0,0,0.1))]'

const metaIcon = 'h-4 w-4 text-[#cc2b02]'

export default function CompetitionCard({ competition, onOpen, variant = 'row' }) {
  const isGrid = variant === 'grid'

  return (
    <article className={[cardBase, isGrid ? 'max-[640px]:w-full' : ''].filter(Boolean).join(' ')}>
      <div className={['h-[351px] overflow-hidden rounded-[16px] border-[0.8px] border-[#e6e0db] bg-[#f3efec]', isGrid ? 'max-[640px]:h-auto' : ''].filter(Boolean).join(' ')}>
        <img
          src={assets.competitionPoster}
          alt={`Poster ${competition.title}`}
          loading="lazy"
          className={['h-[350px] w-[270px] max-w-none rounded-[20px] object-cover', isGrid ? 'max-[640px]:h-auto max-[640px]:w-full' : ''].filter(Boolean).join(' ')}
        />
      </div>
      <div className="flex flex-col gap-3 px-1">
        <h3 className="whitespace-nowrap font-display text-[22px] font-semibold leading-[28px] text-[#231e1b]">{competition.title}</h3>
        <ul className="flex flex-col gap-2">
          <li className="flex items-center gap-3 whitespace-nowrap text-[14px] leading-[20px] text-[#4a433e]"><Icon name="users" className={metaIcon} /><span>{competition.audience}</span></li>
          <li className="flex items-center gap-3 whitespace-nowrap text-[14px] leading-[20px] text-[#4a433e]"><Icon name="dollar" className={metaIcon} /><span>{competition.price}</span></li>
          <li className="flex items-center gap-3 whitespace-nowrap text-[14px] leading-[20px] text-[#4a433e]"><Icon name="pin" className={metaIcon} /><span>{competition.mode}</span></li>
          <li className="flex items-center gap-3 whitespace-nowrap text-[14px] leading-[20px] text-[#4a433e]"><Icon name="calendar" className={metaIcon} /><span>{competition.date}</span></li>
        </ul>
      </div>
      <div className="flex items-center gap-3 border-t-[0.8px] border-[#e6e0db] px-1 pt-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] border-[0.8px] border-[#f5dde7] bg-[#fbf1f5] font-display text-[14px] font-medium leading-[20px] text-[#7b2a55]">{competition.organizerShort}</div>
        <div>
          <small className="block font-sans text-[12px] font-medium leading-[16px] text-[#756c65]">Diselenggarakan oleh</small>
          <strong className="block font-sans text-[14px] font-medium leading-[20px] text-[#231e1b]">{competition.organizer}</strong>
        </div>
      </div>
      <a
        href={`/kompetisi/${competition.id}`}
        className="flex h-11 w-full items-center justify-center rounded-full bg-[#ff5b0a] font-sans text-[16px] font-bold leading-[24px] text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-transform duration-150 hover:-translate-y-px hover:bg-[#f05000]"
        onClick={onOpen}
      >
        Lihat detail
      </a>
    </article>
  )
}
