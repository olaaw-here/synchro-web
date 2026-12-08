import { NavLink } from 'react-router-dom';
import {
  logoSynchroIcon,
  logoutIcon,
  navDasborIcon,
  navDasborInactiveIcon,
  navLombaSayaActiveIcon,
  navLombaSayaIcon,
  navProfilActiveIcon,
  navProfilIcon,
  navVerifikasiCheckActiveIcon,
  navVerifikasiCheckIcon,
  navVerifikasiShieldActiveIcon,
  navVerifikasiShieldIcon,
  sidebarCollapseIcon,
} from '@/assets';
import { ROUTE_PATHS } from '@/routes/routePaths';
import { cn } from '@/utils';

export interface OrganizationSidebarProps {
  isOpen: boolean;
  isMobileOpen: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
  onLogoutClick?: () => void;
}

export function OrganizationSidebar({
  isOpen,
  isMobileOpen,
  onToggle,
  onNavigate,
  onLogoutClick,
}: OrganizationSidebarProps) {
  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 h-screen overflow-y-auto backdrop-blur-[24px] bg-[rgba(255,255,255,0.7)] border-r border-[rgba(255,255,255,0.7)] flex flex-col justify-between shrink-0 py-[24px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] transition-all duration-200 w-[240px] pl-[24px] pr-[25px] lg:sticky lg:inset-y-auto lg:left-auto lg:top-0 lg:z-auto',
        isOpen ? 'lg:w-[240px] lg:pl-[24px] lg:pr-[25px]' : 'lg:w-[84px] lg:px-[16px] lg:items-center',
        isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      )}
      data-node-id="341:2526"
    >
      <div
        className={cn('flex flex-col gap-[48px] pt-[18px] w-full', !isOpen && 'items-center')}
        data-node-id="341:2527"
      >
        <div
          className={cn(
            'flex items-center w-full',
            isOpen ? 'justify-between' : 'justify-center',
          )}
          data-node-id="341:2528"
        >
          {isOpen && (
            <NavLink
              to={ROUTE_PATHS.ORGANIZATION_DASHBOARD}
              className="h-[39px] relative shrink-0 w-[152px] block"
              data-node-id="341:2529"
              aria-label="Synchro Beranda"
              onClick={onNavigate}
            >
              <img alt="Synchro" className="block size-full" src={logoSynchroIcon} />
            </NavLink>
          )}
          <button
            type="button"
            onClick={onToggle}
            className="h-[15px] relative shrink-0 w-[35.518px] cursor-pointer hover:opacity-75 transition-opacity"
            data-node-id="341:2531"
            aria-label={isOpen ? 'Tutup sidebar' : 'Buka sidebar'}
            title={isOpen ? 'Tutup sidebar' : 'Buka sidebar'}
          >
            <img
              alt=""
              className={cn('block size-full transition-transform', !isOpen && 'rotate-180')}
              src={sidebarCollapseIcon}
            />
          </button>
        </div>

        <nav
          className={cn('flex flex-col gap-[16px] w-full', !isOpen && 'items-center')}
          aria-label="Navigasi utama"
          data-node-id="341:2534"
        >
          <NavLink
            to={ROUTE_PATHS.ORGANIZATION_DASHBOARD}
            end
            title="Dasbor"
            aria-label="Dasbor"
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex h-[44px] items-center rounded-[12px] transition-colors',
                isOpen ? 'gap-[12px] px-[12px] w-full' : 'w-[44px] justify-center px-0',
                isActive
                  ? 'bg-[#ff5b0a] text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]'
                  : 'text-[#756c65] hover:bg-[#fefbfa]',
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className="relative shrink-0 size-[20px]">
                  <img
                    alt=""
                    className="block size-full"
                    src={isActive ? navDasborIcon : navDasborInactiveIcon}
                  />
                </span>
                {isOpen && (
                  <span className="font-medium text-[14px] leading-[20px] whitespace-nowrap">
                    Dasbor
                  </span>
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to={ROUTE_PATHS.ORGANIZATION_COMPETITIONS}
            title="Lomba saya"
            aria-label="Lomba saya"
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex h-[44px] items-center rounded-[12px] transition-colors',
                isOpen ? 'gap-[12px] px-[12px] w-full' : 'w-[44px] justify-center px-0',
                isActive
                  ? 'bg-[#ff5b0a] text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]'
                  : 'text-[#756c65] hover:bg-[#fefbfa]',
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className="relative shrink-0 size-[20px]">
                  <img
                    alt=""
                    className="block size-full"
                    src={isActive ? navLombaSayaActiveIcon : navLombaSayaIcon}
                  />
                </span>
                {isOpen && (
                  <span className="font-medium text-[14px] leading-[20px] whitespace-nowrap">
                    Lomba saya
                  </span>
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to={ROUTE_PATHS.ORGANIZATION_VERIFICATION}
            title="Status verifikasi"
            aria-label="Status verifikasi"
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex h-[44px] items-center rounded-[12px] transition-colors',
                isOpen ? 'gap-[12px] px-[12px] w-full' : 'w-[44px] justify-center px-0',
                isActive
                  ? 'bg-[#ff5b0a] text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]'
                  : 'bg-[#fefbfa] text-[#756c65] hover:bg-white',
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className="overflow-hidden relative shrink-0 size-[20px]">
                  <span className="absolute aspect-[24/24] left-[-10%] right-[-10%] top-[-2px]">
                    <span className="absolute inset-[8.33%_12.39%]">
                      <img
                        alt=""
                        className="block size-full"
                        src={isActive ? navVerifikasiShieldActiveIcon : navVerifikasiShieldIcon}
                      />
                    </span>
                    <span className="absolute inset-[34.55%_30.39%_35.78%_30.39%]">
                      <img
                        alt=""
                        className="block size-full"
                        src={isActive ? navVerifikasiCheckActiveIcon : navVerifikasiCheckIcon}
                      />
                    </span>
                  </span>
                </span>
                {isOpen && (
                  <span className="font-medium text-[14px] leading-[20px] whitespace-nowrap">
                    Status verifikasi
                  </span>
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to={ROUTE_PATHS.ORGANIZATION_PROFILE}
            title="Profil"
            aria-label="Profil"
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex h-[44px] items-center rounded-[12px] transition-colors',
                isOpen ? 'gap-[12px] px-[12px] w-full' : 'w-[44px] justify-center px-0',
                isActive
                  ? 'bg-[#ff5b0a] text-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]'
                  : 'text-[#756c65] hover:bg-[#fefbfa]',
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className="relative shrink-0 size-[20px]">
                  <img
                    alt=""
                    className="block size-full"
                    src={isActive ? navProfilActiveIcon : navProfilIcon}
                  />
                </span>
                {isOpen && (
                  <span className="font-medium text-[14px] leading-[20px] whitespace-nowrap">
                    Profil
                  </span>
                )}
              </>
            )}
          </NavLink>
        </nav>
      </div>

      <div
        className={cn(
          'border-t border-[rgba(255,255,255,0.6)] pt-[17px] w-full',
          !isOpen && 'flex justify-center',
        )}
        data-node-id="341:2574"
      >
        <button
          type="button"
          onClick={onLogoutClick}
          title="Logout"
          aria-label="Logout"
          className={cn(
            'backdrop-blur-[12px] bg-[rgba(255,255,255,0.85)] border border-[rgba(255,255,255,0.8)] h-[44px] rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex items-center justify-center cursor-pointer hover:bg-white transition-colors',
            isOpen ? 'w-full gap-[12px] px-[17px]' : 'w-[44px] px-0',
          )}
          data-node-id="341:2575"
        >
          <span className="relative shrink-0 size-[24px]">
            <img alt="" className="block size-full" src={logoutIcon} />
          </span>
          {isOpen && (
            <span className="font-medium text-[#4a433e] text-[14px] leading-[20px]">
              Logout
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
