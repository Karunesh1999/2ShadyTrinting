import { Link } from 'react-router-dom';
import {
  Clock,
  FileText,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { BUSINESS } from '../../data/business';

export default function Contact() {
  return (
    <SecondaryLayout title="Contact Us" subtitle="2Shady Tinting & Detailing">
      <div className="space-y-4 px-4 pt-4">
        <div className="space-y-3 rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
          <a
            href={BUSINESS.phoneHref}
            className="flex items-center gap-3 rounded-xl bg-brand-bg p-3 transition hover:bg-neutral-200/70"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red text-white">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <span className="block text-[11px] font-medium text-brand-muted">
                Phone
              </span>
              <span className="text-[14px] font-bold text-brand-black">
                {BUSINESS.phone}
              </span>
            </div>
          </a>

          <a
            href={BUSINESS.emailHref}
            className="flex items-center gap-3 rounded-xl bg-brand-bg p-3 transition hover:bg-neutral-200/70"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-black text-white">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <span className="block text-[11px] font-medium text-brand-muted">
                Email
              </span>
              <span className="text-[14px] font-bold text-brand-black">
                {BUSINESS.email}
              </span>
            </div>
          </a>

          <Link
            to="/location"
            className="flex items-start gap-3 rounded-xl bg-brand-bg p-3 transition hover:bg-neutral-200/70"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-surface text-brand-red border border-brand-border">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <span className="block text-[11px] font-medium text-brand-muted">
                Address
              </span>
              <span className="block text-[14px] font-bold text-brand-black">
                {BUSINESS.addressLine1}
              </span>
              <span className="text-[12px] text-brand-muted">
                {BUSINESS.addressLine2}
              </span>
            </div>
          </Link>
        </div>

        <div className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
          <h2 className="mb-3 flex items-center gap-2 text-[15px] font-bold text-brand-black">
            <Clock className="h-4 w-4 text-brand-red" />
            Business Hours
          </h2>
          <ul className="space-y-1.5 text-[12px]">
            {BUSINESS.hours.map((h) => (
              <li key={h.day} className="flex items-center justify-between">
                <span className="font-medium text-brand-charcoal">{h.day}</span>
                <span
                  className={
                    h.open
                      ? 'text-brand-muted'
                      : 'font-semibold text-brand-red'
                  }
                >
                  {h.hours}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-3 text-[13px] font-bold text-white shadow-button"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href={BUSINESS.emailHref}
            className="inline-flex items-center justify-center gap-2 rounded-btn bg-brand-black px-4 py-3 text-[13px] font-bold text-white"
          >
            <Mail className="h-4 w-4" />
            Send Email
          </a>
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-btn border border-brand-border bg-brand-surface px-4 py-3 text-[13px] font-bold text-brand-black"
          >
            <Navigation className="h-4 w-4" />
            Directions
          </a>
          <Link
            to="/quote"
            className="inline-flex items-center justify-center gap-2 rounded-btn border border-brand-border bg-brand-surface px-4 py-3 text-[13px] font-bold text-brand-black"
          >
            <FileText className="h-4 w-4" />
            Free Quote
          </Link>
        </div>
      </div>
    </SecondaryLayout>
  );
}
