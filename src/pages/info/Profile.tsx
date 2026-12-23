import { Link } from 'react-router-dom';
import {
  Car,
  ChevronRight,
  ExternalLink,
  FileText,
  Globe,
  HelpCircle,
  Info,
  Mail,
  MapPin,
  Phone,
  Shield,
  Star,
} from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { ASSETS } from '../../data/assets';
import { BUSINESS } from '../../data/business';

const DUMMY_USER = {
  name: 'Jordan Davis',
  initials: 'JD',
  email: 'jordan.davis@example.com',
  phone: '(508) 555-0194',
  vehicle: '2023 BMW M340i · Ceramic 35%',
  memberSince: 'Member since 2024',
};

export default function Profile() {
  return (
    <MainLayout
      headerVariant="secondary"
      title="Profile"
      subtitle="Account, Reviews & Settings"
    >
      <div className="space-y-4 px-4 pb-6 pt-4">
        {/* Dummy User Profile Card */}
        <section className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-red text-[18px] font-extrabold text-white shadow-sm">
              {DUMMY_USER.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="truncate font-display text-[17px] font-extrabold text-brand-black">
                  {DUMMY_USER.name}
                </h2>
                <span className="shrink-0 rounded-full bg-brand-red/10 px-2.5 py-0.5 text-[10px] font-bold text-brand-red">
                  VIP Member
                </span>
              </div>
              <p className="mt-0.5 text-[11px] font-medium text-brand-muted">
                {DUMMY_USER.memberSince}
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-brand-border/70 pt-3 text-[12px] text-brand-charcoal">
            <div className="flex items-center gap-2.5">
              <Mail className="h-3.5 w-3.5 shrink-0 text-brand-muted" />
              <span className="truncate">{DUMMY_USER.email}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-3.5 w-3.5 shrink-0 text-brand-muted" />
              <span>{DUMMY_USER.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Car className="h-3.5 w-3.5 shrink-0 text-brand-red" />
              <span className="font-medium text-brand-black">{DUMMY_USER.vehicle}</span>
            </div>
          </div>
        </section>

        {/* Reviews & Quote Section */}
        <section className="space-y-2">
          <h3 className="text-[13px] font-bold uppercase tracking-wide text-brand-muted">
            Reviews &amp; Quote
          </h3>
          <div className="overflow-hidden rounded-card border border-brand-border bg-brand-surface shadow-card">
            <Link
              to="/reviews"
              className="flex items-center justify-between px-4 py-3.5 text-[13px] font-semibold text-brand-black transition hover:bg-neutral-50"
            >
              <span className="flex items-center gap-3">
                <Star className="h-4 w-4 text-brand-muted" />
                <span>
                  Reviews
                  <span className="ml-2 text-[11px] font-normal text-brand-muted">
                    4.9★ · 518+ Reviews
                  </span>
                </span>
              </span>
              <ChevronRight className="h-4 w-4 text-brand-muted" />
            </Link>

            <Link
              to="/quote"
              className="flex items-center justify-between border-t border-brand-border/70 px-4 py-3.5 text-[13px] font-semibold text-brand-black transition hover:bg-neutral-50"
            >
              <span className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-brand-muted" />
                <span>
                  Get a Quote
                  <span className="ml-2 text-[11px] font-normal text-brand-muted">
                    Free custom estimate
                  </span>
                </span>
              </span>
              <ChevronRight className="h-4 w-4 text-brand-muted" />
            </Link>
          </div>
        </section>

        {/* Settings & Info Links */}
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
    </MainLayout>
  );
}
