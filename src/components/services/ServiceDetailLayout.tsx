import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  Phone,
  Sparkles,
  FileText,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ServiceItem } from '../../types/service';
import { GALLERY_ITEMS } from '../../data/gallery';
import { FAQS } from '../../data/faq';
import { BUSINESS } from '../../data/business';
import { SecondaryLayout } from '../layout/SecondaryLayout';

interface ServiceDetailLayoutProps {
  service: ServiceItem;
}

export function ServiceDetailLayout({ service }: ServiceDetailLayoutProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const relatedGallery = GALLERY_ITEMS.filter((g) =>
    service.galleryCategories.includes(g.category)
  ).slice(0, 4);

  const relatedFaqs = FAQS.filter((f) => service.faqIds?.includes(f.id));

  const bottomBar = (
    <div className="flex gap-2.5">
      <a
        href={BUSINESS.phoneHref}
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-btn border border-brand-border bg-brand-surface px-4 py-3 text-[13px] font-bold text-brand-black transition hover:bg-neutral-50"
      >
        <Phone className="h-4 w-4" />
        Call Now
      </a>
      <Link
        to={`/quote?service=${encodeURIComponent(service.title)}`}
        className="inline-flex flex-[1.4] items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-3 text-[13px] font-bold text-white shadow-button transition hover:bg-brand-red-dark"
      >
        <FileText className="h-4 w-4" />
        Get a Quote
      </Link>
    </div>
  );

  return (
    <SecondaryLayout
      title={service.title}
      subtitle={service.categoryLabel}
      bottomBar={bottomBar}
    >
      <div className="space-y-5">
        <div className="relative h-56 w-full overflow-hidden bg-neutral-100">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
            <div>
              <span className="inline-block rounded-full bg-brand-red px-2.5 py-0.5 text-[10px] font-bold text-white">
                {service.categoryLabel}
              </span>
              <h2 className="mt-1.5 font-display text-[22px] font-extrabold leading-tight text-white">
                {service.title}
              </h2>
            </div>
            {service.startingPrice && (
              <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[12px] font-bold text-brand-black">
                {service.startingPrice}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-5 px-4">
          <section className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
            <h3 className="text-[15px] font-bold text-brand-black">Overview</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-brand-charcoal">
              {service.fullDescription}
            </p>
          </section>

          <section className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand-red" />
              <h3 className="text-[15px] font-bold text-brand-black">
                Key Benefits
              </h3>
            </div>
            <ul className="space-y-2">
              {service.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2.5 text-[13px] text-brand-charcoal"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-success" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
            <h3 className="mb-3 text-[15px] font-bold text-brand-black">
              Service Features
            </h3>
            <ul className="space-y-2">
              {service.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 rounded-xl bg-brand-bg px-3 py-2 text-[12px] font-medium text-brand-charcoal"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>

          {relatedGallery.length > 0 && (
            <section>
              <div className="mb-2.5 flex items-center justify-between">
                <h3 className="text-[16px] font-bold text-brand-black">
                  Related Projects
                </h3>
                <Link
                  to="/gallery"
                  className="text-[12px] font-semibold text-brand-red"
                >
                  View All
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {relatedGallery.map((g) => (
                  <Link
                    key={g.id}
                    to={`/gallery/${g.id}`}
                    className="overflow-hidden rounded-card border border-brand-border bg-neutral-100 shadow-card"
                  >
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className="h-28 w-full object-cover"
                    />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {relatedFaqs.length > 0 && (
            <section className="space-y-2">
              <h3 className="text-[16px] font-bold text-brand-black">
                Frequently Asked Questions
              </h3>
              {relatedFaqs.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-card border border-brand-border bg-brand-surface shadow-card"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left"
                    >
                      <span className="text-[13px] font-bold text-brand-black">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-brand-muted transition ${
                          isOpen ? 'rotate-180 text-brand-red' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-brand-border/70 px-4 pb-4 pt-3 text-[12px] leading-relaxed text-brand-muted">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </section>
          )}
        </div>
      </div>
    </SecondaryLayout>
  );
}
