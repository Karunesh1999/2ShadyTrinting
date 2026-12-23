import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone } from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { BUSINESS } from '../../data/business';
import type { ReactNode } from 'react';

interface AppHeaderProps {
  variant?: 'home' | 'secondary';
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  rightAction?: ReactNode;
  backTo?: string;
}

export function AppHeader({
  variant = 'secondary',
  title,
  subtitle,
  showBack = true,
  rightAction,
  backTo,
}: AppHeaderProps) {
  const navigate = useNavigate();

  if (variant === 'home') {
    return (
      <header className="sticky top-0 z-30 border-b border-brand-border/80 bg-brand-surface/95 backdrop-blur-md safe-pt">
        <div className="flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
            <img
              src={ASSETS.logo.main}
              alt="2Shady Tinting & Detailing logo"
              className="h-10 w-auto object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[13px] font-extrabold tracking-tight text-brand-black">
                2Shady Tinting
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-brand-muted">
                <MapPin className="h-3 w-3 text-brand-red" />
                {BUSINESS.cityState}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <a
              href={BUSINESS.phoneHref}
              aria-label={`Call ${BUSINESS.phone}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-brand-bg text-brand-black transition hover:border-brand-red/40 hover:text-brand-red"
            >
              <Phone className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 border-b border-brand-border/80 bg-brand-surface/95 backdrop-blur-md safe-pt">
      <div className="flex h-14 items-center justify-between gap-2 px-3">
        <div className="flex min-w-0 items-center gap-2">
          {showBack && (
            <button
              type="button"
              onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
              aria-label="Go back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-brand-black transition hover:bg-neutral-100"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="truncate font-display text-[17px] font-bold text-brand-black">
              {title}
            </h1>
            {subtitle && (
              <p className="truncate text-[11px] text-brand-muted">{subtitle}</p>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">{rightAction}</div>
      </div>
    </header>
  );
}
