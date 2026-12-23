import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, ChevronRight } from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { ASSETS } from '../../data/assets';
import { SERVICES } from '../../data/services';

export default function PaintProtection() {
  const items = SERVICES.filter((s) => s.category === 'paint-protection');

  const bottomBar = (
    <Link
      to="/quote?service=Paint%20Protection"
      className="inline-flex w-full items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-3 text-[13px] font-bold text-white shadow-button"
    >
      <FileText className="h-4 w-4" />
      Get a Protection Quote
    </Link>
  );

  return (
    <SecondaryLayout
      title="Paint Protection"
      subtitle="Ceramic Coating · Correction · PPF"
      bottomBar={bottomBar}
    >
      <div className="space-y-5">
        <div className="relative h-56 w-full overflow-hidden bg-neutral-100">
          <img
            src={ASSETS.ceramicCoating.redGloss}
            alt="Glossy red vehicle with ceramic coating at 2Shady Tinting"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="rounded-full bg-brand-red px-2.5 py-0.5 text-[10px] font-bold text-white">
              Preserve Your Paint
            </span>
            <h2 className="mt-1.5 font-display text-[22px] font-extrabold text-white">
              Coatings, Correction &amp; PPF
            </h2>
            <p className="mt-1 text-[12px] text-neutral-200">
              Showroom gloss and long-term defense against UV, chips, and contaminants.
            </p>
          </div>
        </div>

        <div className="space-y-5 px-4">
          <section className="space-y-3.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-card border border-brand-border bg-brand-surface shadow-card"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-40 w-full object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[17px] font-extrabold text-brand-black">
                      {item.title}
                    </h3>
                    {item.badge && (
                      <span className="rounded-full bg-brand-red/10 px-2.5 py-0.5 text-[10px] font-bold text-brand-red">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-brand-muted">
                    {item.fullDescription}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {item.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-[12px] text-brand-charcoal"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-success" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex gap-2">
                    <Link
                      to={`/services/${item.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-btn border border-brand-border bg-brand-bg py-2.5 text-[12px] font-bold text-brand-black"
                    >
                      Details
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={`/quote?service=${encodeURIComponent(item.title)}`}
                      className="inline-flex flex-1 items-center justify-center rounded-btn bg-brand-red py-2.5 text-[12px] font-bold text-white"
                    >
                      Get a Quote
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Process Summary */}
          <section className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-[16px] font-bold text-brand-black">Our Process</h3>
              <Link to="/our-process" className="text-[12px] font-semibold text-brand-red">
                Full Timeline
              </Link>
            </div>
            <div className="mt-3 space-y-2.5">
              {[
                { n: '01', t: 'Vehicle Inspection', d: 'Assess paint condition and recommend the right package.' },
                { n: '02', t: 'Prep & Correction', d: 'Decontaminate and polish surfaces for maximum adhesion.' },
                { n: '03', t: 'Application & Cure', d: 'Hand-applied in a controlled environment and allowed to bond.' },
              ].map((s) => (
                <div key={s.n} className="flex gap-3 rounded-xl bg-brand-bg p-3">
                  <span className="font-display text-[13px] font-extrabold text-brand-red">
                    {s.n}
                  </span>
                  <div>
                    <h4 className="text-[13px] font-bold text-brand-black">{s.t}</h4>
                    <p className="text-[11px] text-brand-muted">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </SecondaryLayout>
  );
}
