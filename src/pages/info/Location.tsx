import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { BUSINESS } from '../../data/business';

export default function Location() {
  return (
    <SecondaryLayout title="Location & Directions" subtitle="Brockton, MA">
      <div className="space-y-4 px-4 pt-4">
        <div className="overflow-hidden rounded-hero border border-brand-border bg-brand-surface shadow-card">
          <iframe
            title="2Shady Tinting & Detailing Location Map"
            src="https://www.google.com/maps?q=516+Montello+St+Unit+1,+Brockton,+MA+02302&output=embed"
            className="h-64 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
            <div>
              <h2 className="text-[16px] font-bold text-brand-black">
                {BUSINESS.name}
              </h2>
              <p className="mt-0.5 text-[13px] text-brand-charcoal">
                {BUSINESS.addressLine1}
              </p>
              <p className="text-[13px] text-brand-muted">
                {BUSINESS.addressLine2}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-3 border-t border-brand-border/70 pt-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
            <div className="text-[12px] text-brand-charcoal">
              <p>{BUSINESS.hoursSummary.weekdays}</p>
              <p>{BUSINESS.hoursSummary.saturday}</p>
              <p className="text-brand-muted">{BUSINESS.hoursSummary.sunday}</p>
            </div>
          </div>
        </div>

        <div className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
          <h3 className="text-[14px] font-bold text-brand-black">
            Areas We Serve
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {BUSINESS.serviceAreas.map((area) => (
              <span
                key={area}
                className="rounded-full bg-brand-bg px-3 py-1 text-[11px] font-semibold text-brand-charcoal"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-3 text-[13px] font-bold text-white shadow-button"
          >
            <Navigation className="h-4 w-4" />
            Google Maps
          </a>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-btn bg-brand-black px-4 py-3 text-[13px] font-bold text-white"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </div>
      </div>
    </SecondaryLayout>
  );
}
