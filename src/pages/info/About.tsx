import { Link } from 'react-router-dom';
import { Award, Clock, ShieldCheck, Sparkles, ChevronRight } from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { ASSETS } from '../../data/assets';
import { BUSINESS } from '../../data/business';

export default function About() {
  return (
    <SecondaryLayout
      title="About Us"
      subtitle={`Serving Brockton Since ${BUSINESS.establishedYear}`}
    >
      <div className="space-y-5">
        <div className="relative h-52 w-full overflow-hidden bg-neutral-100">
          <img
            src={ASSETS.vehicles.ogHero}
            alt="2Shady Tinting & Detailing Brockton shop showcase"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="rounded-full bg-brand-red px-2.5 py-0.5 text-[10px] font-bold text-white">
              Locally Owned &amp; Operated
            </span>
            <h2 className="mt-1.5 font-display text-[22px] font-extrabold text-white">
              The 2Shady Difference
            </h2>
          </div>
        </div>

        <div className="space-y-4 px-4">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-card border border-brand-border bg-brand-surface p-3 text-center shadow-card">
              <span className="font-display text-[20px] font-extrabold text-brand-red">
                {BUSINESS.establishedYear}
              </span>
              <span className="block text-[10px] font-medium text-brand-muted">
                Established
              </span>
            </div>
            <div className="rounded-card border border-brand-border bg-brand-surface p-3 text-center shadow-card">
              <span className="font-display text-[20px] font-extrabold text-brand-black">
                {BUSINESS.vehiclesCompleted}
              </span>
              <span className="block text-[10px] font-medium text-brand-muted">
                Vehicles Done
              </span>
            </div>
            <div className="rounded-card border border-brand-border bg-brand-surface p-3 text-center shadow-card">
              <span className="font-display text-[20px] font-extrabold text-brand-black">
                4.9★
              </span>
              <span className="block text-[10px] font-medium text-brand-muted">
                Google Rating
              </span>
            </div>
          </div>

          <section className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
            <h3 className="text-[16px] font-bold text-brand-black">Our Story</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-brand-charcoal">
              2Shady was built right here in the community by people who are as
              passionate about cars as the customers we serve. We started as a
              small shop with a big commitment to quality, and that commitment
              hasn&apos;t wavered.
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-brand-charcoal">
              Every vehicle that comes through our doors gets the same level of
              care and attention — whether it&apos;s a daily driver or a weekend
              show car.
            </p>
          </section>

          <section className="space-y-2.5">
            <h3 className="text-[16px] font-bold text-brand-black">
              What Sets Us Apart
            </h3>
            {[
              {
                icon: Award,
                title: 'Expert Installers',
                desc: 'Experienced technicians delivering precise, professional installations every time.',
              },
              {
                icon: Sparkles,
                title: 'Premium Materials',
                desc: 'Top-tier ceramic films and coatings sourced from industry-leading brands.',
              },
              {
                icon: ShieldCheck,
                title: 'Lifetime Warranty',
                desc: 'All window film installations are backed by a lifetime warranty.',
              },
              {
                icon: Clock,
                title: 'Fast Turnaround',
                desc: 'Most services are completed same-day or next-day.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex gap-3 rounded-card border border-brand-border bg-brand-surface p-3.5 shadow-card"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-brand-black">
                    {title}
                  </h4>
                  <p className="mt-0.5 text-[12px] text-brand-muted">{desc}</p>
                </div>
              </div>
            ))}
          </section>

          <div className="flex flex-col gap-2">
            <Link
              to="/our-process"
              className="flex items-center justify-between rounded-card border border-brand-border bg-brand-surface px-4 py-3.5 text-[13px] font-bold text-brand-black shadow-card"
            >
              <span>See Our Process</span>
              <ChevronRight className="h-4 w-4 text-brand-red" />
            </Link>
            <Link
              to="/contact"
              className="flex items-center justify-between rounded-card border border-brand-border bg-brand-surface px-4 py-3.5 text-[13px] font-bold text-brand-black shadow-card"
            >
              <span>Contact &amp; Directions</span>
              <ChevronRight className="h-4 w-4 text-brand-red" />
            </Link>
          </div>
        </div>
      </div>
    </SecondaryLayout>
  );
}
