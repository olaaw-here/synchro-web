import Icon from '@/components/ui/Icon'
import { useSidebar } from './SidebarProvider'

export default function MenuButton() {
  const { openSidebar } = useSidebar()
  return (
    <button
      className="hidden h-11 w-11 shrink-0 place-items-center rounded-[12px] border border-white bg-[rgba(255,255,255,0.92)] max-[1023px]:grid"
      id="menuBtn"
      type="button"
      aria-label="Buka menu"
      onClick={openSidebar}
    >
      <Icon name="menu" className="h-6 w-6" />
    </button>
  )
}
