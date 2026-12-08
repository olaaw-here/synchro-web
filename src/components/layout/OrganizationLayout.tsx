import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { logoSynchroIcon } from '@/assets';
import { ROUTE_PATHS } from '@/routes/routePaths';
import { OrganizationSidebar } from './OrganizationSidebar';

const SIDEBAR_STORAGE_KEY = 'synchro_sidebar_open';

export interface OrganizationLayoutProps {
  children: ReactNode;
  onLogoutClick?: () => void;
}

export function OrganizationLayout({ children, onLogoutClick }: OrganizationLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() => {
    const saved = sessionStorage.getItem(SIDEBAR_STORAGE_KEY);
    return saved === null ? true : saved === 'true';
  });
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleSidebar = () => {
    if (window.matchMedia('(max-width: 1023px)').matches) {
      setIsMobileOpen((prev) => !prev);
      return;
    }
    setIsSidebarOpen((prev) => {
      const next = !prev;
      sessionStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      return next;
    });
  };

  const closeMobile = () => setIsMobileOpen(false);

  return (
    <div
      className="min-h-screen w-full flex"
      data-node-id="341:2523"
      style={{
        backgroundImage:
          'linear-gradient(146.1346850443196deg, rgb(255, 245, 236) 0%, rgb(251, 241, 245) 50%, rgb(255, 239, 209) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)',
      }}
    >
      <div
        className={[
          'fixed inset-0 z-30 bg-[rgba(35,30,27,0.35)] transition-opacity lg:hidden',
          isMobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        ].join(' ')}
        aria-hidden="true"
        onClick={closeMobile}
      />

      <OrganizationSidebar
        isOpen={isSidebarOpen}
        isMobileOpen={isMobileOpen}
        onToggle={toggleSidebar}
        onNavigate={closeMobile}
        onLogoutClick={onLogoutClick}
      />

      <main className="flex-1 min-w-0 flex flex-col" data-node-id="341:2581">
        <div
          className="w-full max-w-[1200px] mx-auto px-[28px] lg:px-[44px] pt-[28px] pb-[56px] flex flex-col gap-[24px]"
          data-node-id="341:2583"
        >
          <div className="flex items-center justify-between lg:hidden">
            <button
              type="button"
              aria-label="Buka navigasi"
              className="grid h-10 w-10 place-items-center rounded-xl border border-[#e6e0db] bg-white/90 text-[18px] text-[#231e1b]"
              onClick={() => setIsMobileOpen(true)}
            >
              ☰
            </button>
            <Link
              to={ROUTE_PATHS.ORGANIZATION_DASHBOARD}
              aria-label="Synchro Beranda"
              className="h-[30px] w-[116px] block shrink-0"
            >
              <img alt="Synchro" className="block size-full" src={logoSynchroIcon} />
            </Link>
          </div>

          {!isSidebarOpen && (
            <div className="hidden lg:flex items-center w-fit">
              <Link
                to={ROUTE_PATHS.ORGANIZATION_DASHBOARD}
                aria-label="Synchro Beranda"
                className="h-[34px] w-[132px] block shrink-0"
              >
                <img alt="Synchro" className="block size-full" src={logoSynchroIcon} />
              </Link>
            </div>
          )}

          {children}
        </div>
      </main>
    </div>
  );
}
