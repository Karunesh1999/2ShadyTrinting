import { Link } from 'react-router-dom';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { ASSETS } from '../../data/assets';

const STEPS = [
  {
    number: '01',
    title: 'Vehicle Inspection',
    description:
      'Bring your vehicle in and our team inspects glass, paint, and surface condition to recommend the right service package.',
    source: 'Official Process',
    image: ASSETS.windowTinting.mercedesDarkTint,
  },
  {
    number: '02',
    title: 'Surface Preparation',
    description:
      'Every install begins with thorough cleaning, decontamination, and paint correction where needed so film and coatings bond cleanly.',
    source: 'Official Process',
    image: ASSETS.paintProtection.ppfInstall,
  },
  {
    number: '03',
    title: 'Precision Application',
    description:
      'Window film, PPF, or ceramic coating is applied carefully with clean edges and no shortcuts, bubbles, or guesswork.',
    source: 'Official Process',
    image: ASSETS.ceramicCoating.redGloss,
  },
  {
    number: '04',
    title: 'Final Quality Inspection',
    description:
      'General step: Each finished vehicle is inspected under shop lighting for clean edges and smooth finish before your keys are handed back.',
    source: 'General Info',
    image: ASSETS.detailing.blackLexus,
  },
];

export default function OurProcess() {
  return (
    <SecondaryLayout title="Our Process" subtitle="How we deliver clean results">
      <div className="space-y-4 px-4 pt-4">
        {/* Original shop process videos from 2shadytinting.com */}
        <section className="rounded-card border border-brand-border bg-brand-surface p-3 shadow-card">
          <h2 className="mb-2 px-1 text-[15px] font-bold text-brand-black">
            Inside the Shop
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <video
              src={ASSETS.videos.howWeDoIt1}
              controls
              playsInline
              preload="metadata"
              className="aspect-[9/16] w-full rounded-xl bg-black object-cover"
            />
            <video
              src={ASSETS.videos.howWeDoIt2}
              controls
              playsInline
              preload="metadata"
              className="aspect-[9/16] w-full rounded-xl bg-black object-cover"
            />
          </div>
          <p className="mt-2 px-1 text-[10px] text-brand-muted">
            Original workshop videos from 2shadytinting.com.
          </p>
        </section>

        {/* Timeline */}
        <section className="space-y-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="overflow-hidden rounded-card border border-brand-border bg-brand-surface shadow-card"
            >
              <img
                src={step.image}
                alt={step.title}
                loading="lazy"
                className="h-32 w-full object-cover"
              />
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[13px] font-extrabold text-brand-red">
                    STEP {step.number}
                  </span>
                  <span className="rounded-full bg-brand-bg px-2 py-0.5 text-[10px] font-semibold text-brand-muted">
                    {step.source}
                  </span>
                </div>
                <h3 className="mt-1 text-[16px] font-bold text-brand-black">
                  {step.title}
                </h3>
                <p className="mt-1 text-[12px] leading-relaxed text-brand-muted">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </section>

        <Link
          to="/appointment"
          className="block w-full rounded-btn bg-brand-red px-4 py-3 text-center text-[13px] font-bold text-white shadow-button"
        >
          Book Your Visit
        </Link>
      </div>
    </SecondaryLayout>
  );
}
