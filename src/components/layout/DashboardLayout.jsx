import Sidebar from './Sidebar'
import { SidebarProvider, useSidebar } from './SidebarProvider'

function Shell({ children, variant, active, contentClassName = '', contentStyle, rootClassName = '', logoVariant = 'dark' }) {
  const { open, collapsed, closeSidebar } = useSidebar()

  const shell = (
    <div className="min-h-screen" id="app">
      <Sidebar variant={variant} active={active} logoVariant={logoVariant} />
      <div
        className={[
          'fixed inset-0 z-20 hidden bg-[rgba(35,30,27,0.35)] transition-opacity duration-300 max-[1023px]:block',
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
        id="scrim"
        onClick={closeSidebar}
      />
      <div
        className={[
          'relative overflow-hidden bg-[linear-gradient(146deg,#FFF5EC_0%,#FBF1F5_50%,#FFEFD1_100%)] bg-fixed bg-no-repeat transition-[margin] duration-300',
          collapsed ? 'ml-[76px] max-[1023px]:ml-0' : 'ml-60 max-[1023px]:ml-0',
        ].join(' ')}
      >
        <div className={['min-h-screen', contentClassName].filter(Boolean).join(' ')} style={contentStyle}>{children}</div>
      </div>
    </div>
  )

  return (
    <div className={['min-h-screen bg-[linear-gradient(146deg,#FFF5EC_0%,#FBF1F5_50%,#FFEFD1_100%)] font-sans text-[#231e1b] antialiased', rootClassName].filter(Boolean).join(' ')}>
      {shell}
    </div>
  )
}

export default function DashboardLayout({ children, variant = 'student', active = 'dashboard', contentClassName, contentStyle, rootClassName, logoVariant = 'dark' }) {
  return (
    <SidebarProvider>
      <Shell variant={variant} active={active} contentClassName={contentClassName} contentStyle={contentStyle} rootClassName={rootClassName} logoVariant={logoVariant}>
        {children}
      </Shell>
    </SidebarProvider>
  )
}
