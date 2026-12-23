import { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Grid2x2, Images, User } from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', to: '/home', icon: Home },
  { label: 'Services', to: '/services', icon: Grid2x2 },
  { label: 'Gallery', to: '/gallery', icon: Images },
  { label: 'Profile', to: '/profile', icon: User },
] as const;

let lastActiveLeftPercent: number | null = null;

export function BottomNavigation() {
  const { pathname } = useLocation();
  const activeIndex = NAV_ITEMS.findIndex((item) => pathname.startsWith(item.to));
  const hasActiveTab = activeIndex !== -1;

  // Each tab occupies 25% of the floating bar width
  const leftPercent = (hasActiveTab ? activeIndex : 0) * 25 + 12.5;
  const initialLeftPercent = lastActiveLeftPercent ?? leftPercent;

  useEffect(() => {
    if (hasActiveTab) {
      lastActiveLeftPercent = leftPercent;
    }
  }, [hasActiveTab, leftPercent]);

  return (
    <div className="pointer-events-none fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 px-2 pb-3 safe-pb md:max-w-[460px] xl:max-w-[440px]">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto relative h-[58px] w-full select-none"
      >
        {/* Background floating dark pill with curved notch cutout when a tab is active */}
        {hasActiveTab ? (
          <div
            className="absolute inset-0 flex items-stretch overflow-hidden rounded-[26px]"
            style={{
              filter:
                'drop-shadow(0 10px 24px rgba(17, 17, 17, 0.28)) drop-shadow(0 2px 6px rgba(17, 17, 17, 0.16))',
            }}
          >
            {/* Left solid black fill */}
            <motion.div
              className="h-full shrink-0 bg-[#111111]"
              style={{
                borderTopLeftRadius: 26,
                borderBottomLeftRadius: 26,
              }}
              initial={{ width: `max(0px, calc(${initialLeftPercent}% - 33px))` }}
              animate={{ width: `max(0px, calc(${leftPercent}% - 33px))` }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            />

            {/* Seamless curved SVG notch piece (66px wide) */}
            <svg
              width="66"
              height="58"
              viewBox="0 0 66 58"
              fill="none"
              className="h-full w-[66px] shrink-0"
              aria-hidden="true"
            >
              <path
                d="M0,0 C11,0 12,26 33,26 C54,26 55,0 66,0 L66,58 L0,58 Z"
                fill="#111111"
              />
            </svg>

            {/* Right solid black fill */}
            <div
              className="h-full min-w-0 flex-1 bg-[#111111]"
              style={{
                borderTopRightRadius: 26,
                borderBottomRightRadius: 26,
              }}
            />
          </div>
        ) : (
          <div
            className="absolute inset-0 rounded-[26px] bg-[#111111]"
            style={{
              filter:
                'drop-shadow(0 10px 24px rgba(17, 17, 17, 0.28)) drop-shadow(0 2px 6px rgba(17, 17, 17, 0.16))',
            }}
          />
        )}

        {/* Floating circular active bubble sitting inside the curved notch */}
        {hasActiveTab && (
          <motion.div
            className="pointer-events-none absolute -top-[20px] z-10 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white ring-2 ring-brand-red/15"
            style={{
              marginLeft: '-23px',
              boxShadow:
                '0 8px 20px rgba(217, 35, 50, 0.22), 0 4px 10px rgba(17, 17, 17, 0.18)',
            }}
            initial={{ left: `${initialLeftPercent}%` }}
            animate={{ left: `${leftPercent}%` }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          />
        )}

        {/* Interactive 4 nav items */}
        <div className="relative z-20 grid h-full grid-cols-4">
          {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              aria-label={label}
              className="flex h-full items-center justify-center focus:outline-none"
            >
              {({ isActive }) => (
                <div className="flex flex-col items-center justify-center gap-0.5">
                  <motion.div
                    animate={{
                      y: isActive ? -22 : 0,
                      scale: isActive ? 1.08 : 1,
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="flex items-center justify-center"
                  >
                    <Icon
                      className={`h-[19px] w-[19px] transition-colors ${
                        isActive
                          ? 'stroke-[2.3] text-brand-red'
                          : 'stroke-[1.9] text-white/75 hover:text-white'
                      }`}
                    />
                  </motion.div>
                  <span
                    className={`text-[10px] leading-none transition-colors ${
                      isActive
                        ? 'font-bold text-white'
                        : 'font-medium text-white/70'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
