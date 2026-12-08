import { Link } from 'react-router-dom'
import Icon from '@/components/ui/Icon'
import { assets } from '@/utils/assets'
import { useSidebar } from './SidebarProvider'

const studentNavigation = [
  { key: 'dashboard', label: 'Beranda', icon: 'home', to: '/dashboard' },
  { key: 'competitions', label: 'Kompetisi', icon: 'trophy', to: '/kompetisi' },
  { key: 'find-team', label: 'Cari tim', icon: 'search', to: '/rekrutmen' },
  { key: 'my-team', label: 'Tim saya', icon: 'users', to: '/tim-saya' },
  { key: 'applications', label: 'Lamaran', icon: 'file', to: '/lamaran' },
  { key: 'profile', label: 'Profil', icon: 'user', to: '/profil' },
]

const organizationNavigation = [
  { key: 'home', label: 'Beranda', icon: 'home', href: '/organisasi', soft: true },
  { key: 'competitions', label: 'Kompetisi', icon: 'trophy', href: '/organisasi#kompetisi', soft: true },
  { key: 'find-team', label: 'Cari tim', icon: 'search', href: '/rekrutmen' },
  { key: 'my-team', label: 'Tim saya', icon: 'users', href: '#', soft: true },
  { key: 'applications', label: 'Lamaran', icon: 'file', href: '#', soft: true, current: true },
  { key: 'profile', label: 'Profil', icon: 'user', href: '#' },
]

function NavigationLink({ item, active, collapsed, onNavigate }) {
  const isActive = active === item.key && !item.soft
  const stateClass = isActive
    ? 'bg-[#ff5b0a] text-white [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.05))]'
    : item.current
      ? 'bg-[#fefbfa]'
      : 'hover:bg-[rgba(255,91,10,0.08)]'

  const className = [
    'flex h-11 items-center gap-3 rounded-[12px] px-3 text-[14px] font-medium leading-5 transition-colors duration-200',
    item.soft ? 'text-[#756c65]' : 'text-[#4a433e]',
    stateClass,
    collapsed ? 'justify-center px-0 max-[1023px]:justify-start max-[1023px]:px-3' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <Icon name={item.icon} />
      <span className={collapsed ? 'hidden max-[1023px]:inline' : ''}>{item.label}</span>
    </>
  )

  if (item.to) {
    return (
      <Link to={item.to} className={className} aria-current={active === item.key ? 'page' : undefined} onClick={onNavigate}>
        {content}
      </Link>
    )
  }

  return (
    <a href={item.href} className={className} aria-current={item.current ? 'page' : undefined} onClick={onNavigate}>
      {content}
    </a>
  )
}

export default function Sidebar({ variant = 'student', active = 'dashboard', logoVariant = 'dark' }) {
  const { open, collapsed, closeSidebar, toggleCollapse } = useSidebar()
  const navigation = variant === 'organization' ? organizationNavigation : studentNavigation
  const isOrganization = variant === 'organization'
  const logoSrc = isOrganization || logoVariant === 'orange' ? assets.logoOrange : assets.logoMark
  const logoWidth = isOrganization ? 152 : 114
  const logoHeight = isOrganization ? 39 : 29

  const handleToggle = () => {
    if (window.matchMedia('(max-width: 1023px)').matches) {
      closeSidebar()
    } else {
      toggleCollapse()
    }
  }

  const sidebarClassName = [
    'fixed inset-y-0 left-0 z-30 flex flex-col justify-between border-r border-[rgba(255,255,255,0.7)] backdrop-blur-[24px] transition-transform duration-300',
    isOrganization
      ? 'bg-[rgba(255,255,255,0.7)] shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
      : 'bg-white max-[1023px]:bg-[rgba(255,255,255,0.92)]',
    collapsed
      ? 'w-[76px] px-3 py-6 max-[1023px]:w-60 max-[1023px]:px-6 max-[1023px]:pr-[25px]'
      : 'w-60 px-6 py-[24px] pr-[25px]',
    open ? 'max-[1023px]:translate-x-0' : 'max-[1023px]:-translate-x-full',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <aside className={sidebarClassName} id="sidebar" aria-label="Navigasi utama">
      <div className="flex flex-col gap-12 pt-[18px]">
        <div className={['flex min-h-[29px] items-center', collapsed ? 'justify-center max-[1023px]:justify-between' : 'justify-between'].join(' ')}>
          <Link
            to={isOrganization ? '/organisasi' : '/dashboard'}
            className={['block', collapsed ? 'hidden max-[1023px]:block' : ''].filter(Boolean).join(' ')}
            aria-label="Synchro"
          >
            <img src={logoSrc} alt="Synchro" width={logoWidth} height={logoHeight} />
          </Link>
          <button
            className={[
              'grid h-[15px] place-items-center opacity-90',
              collapsed ? 'absolute right-3 top-6 max-[1023px]:static max-[1023px]:right-auto max-[1023px]:top-auto' : '',
            ].filter(Boolean).join(' ')}
            id="collapseBtn"
            type="button"
            aria-label={open ? 'Tutup sidebar' : 'Buka sidebar'}
            aria-expanded={!collapsed}
            onClick={handleToggle}
          >
            {isOrganization ? (
              <img src={assets.placeholderIcon} alt="" width={36} height={15} />
            ) : (
              <span aria-hidden="true">{collapsed ? '››' : '‹‹'}</span>
            )}
          </button>
        </div>

        <nav className="flex flex-col gap-4">
          {navigation.map((item) => (
            <NavigationLink key={item.key} item={item} active={active} collapsed={collapsed} onNavigate={closeSidebar} />
          ))}
        </nav>
      </div>

      <div className="border-t border-[rgba(255,255,255,0.6)] pt-[17px]">
        <a
          href="/login"
          className={[
            'flex h-11 items-center justify-center gap-3 rounded-[12px] border border-[rgba(255,255,255,0.8)] bg-[rgba(255,255,255,0.85)] px-[17px] text-[14px] font-medium leading-5 text-[#4a433e] shadow-[0_1px_2px_rgba(0,0,0,0.05)] backdrop-blur-[12px] hover:bg-white',
            collapsed ? 'mx-auto w-11 px-0 max-[1023px]:mx-0 max-[1023px]:w-auto max-[1023px]:px-[17px]' : '',
          ].filter(Boolean).join(' ')}
        >
          <Icon name="logout" className="h-6 w-6" />
          <span className={collapsed ? 'hidden max-[1023px]:inline' : ''}>Logout</span>
        </a>
      </div>
    </aside>
  )
}
