import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ExternalLink,
  Globe,
  HelpCircle,
  Info,
  MapPin,
  Phone,
  Shield,
} from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { ASSETS } from '../../data/assets';
import { BUSINESS } from '../../data/business';

export default function Settings() {
  return (
    <SecondaryLayout title="Settings & Info" subtitle="About this app">
      <div className="space-y-4 px-4 pt-4">
        <div className="flex items-center gap-3.5 rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
          <img
            src={ASSETS.logo.main}
            alt="2Shady Tinting logo"
            className="h-12 w-auto object-contain"
          />
          <div>
            <h2 className="font-display text-[16px] font-extrabold text-brand-black">
              {BUSINESS.name}
            </h2>
            <p className="text-[12px] text-brand-muted">
              Version {BUSINESS.appVersion} · Brockton, MA
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-card border border-brand-border bg-brand-surface shadow-card">
          {[
            { label: 'About Us', to: '/about', icon: Info },
            { label: 'Our Process', to: '/our-process', icon: Shield },
            { label: 'Contact Us', to: '/contact', icon: Phone },
            { label: 'Location & Directions', to: '/location', icon: MapPin },
            { label: 'Frequently Asked Questions', to: '/faq', icon: HelpCircle },
            { label: 'Privacy Policy', to: '/privacy', icon: Shield },
          ].map(({ label, to, icon: Icon }, idx) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center justify-between px-4 py-3.5 text-[13px] font-semibold text-brand-black transition hover:bg-neutral-50 ${
                idx > 0 ? 'border-t border-brand-border/70' : ''
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-brand-muted" />
                {label}
              </span>
              <ChevronRight className="h-4 w-4 text-brand-muted" />
            </Link>
          ))}
        </div>

        <a
          href={BUSINESS.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-card border border-brand-border bg-brand-surface px-4 py-3.5 text-[13px] font-semibold text-brand-black shadow-card transition hover:border-brand-red/30"
        >
          <span className="flex items-center gap-3">
            <Globe className="h-4 w-4 text-brand-red" />
            Visit Official Website
          </span>
          <ExternalLink className="h-4 w-4 text-brand-muted" />
        </a>

        <p className="pt-2 text-center text-[11px] text-brand-muted">
          © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
        </p>
      </div>
    </SecondaryLayout>
  );
}
