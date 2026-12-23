import { NavLink, useLocation } from 'react-router-dom';
import { Home, Grid2x2, Images, Star, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', to: '/home', icon: Home },
  { label: 'Services', to: '/services', icon: Grid2x2 },
  { label: 'Gallery', to: '/gallery', icon: Images },
  { label: 'Reviews', to: '/reviews', icon: Star },
  { label: 'Quote', to: '/quote', icon: FileText },
] as const;

export function BottomNavigation() {
  const { pathname } = useLocation();
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => pathname.startsWith(item.to))
  );

  // Each tab occupies 20% of the floating bar width
  const leftPercent = activeIndex * 20 + 10;

  return (
    <div className="pointer-events-none fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 px-2 pb-3 safe-pb md:max-w-[460px] xl:max-w-[440px]">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto relative h-[58px] w-full select-none"
      >
        {/* Background floating dark pill with curved notch cutout */}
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

        {/* Floating circular active bubble sitting inside the curved notch */}
        <motion.div
          className="pointer-events-none absolute -top-[20px] z-10 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white ring-2 ring-brand-red/15"
          style={{
            marginLeft: '-23px',
            boxShadow:
              '0 8px 20px rgba(217, 35, 50, 0.22), 0 4px 10px rgba(17, 17, 17, 0.18)',
          }}
          animate={{ left: `${leftPercent}%` }}
          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
        />

        {/* Interactive 5 nav items */}
        <div className="relative z-20 grid h-full grid-cols-5">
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
