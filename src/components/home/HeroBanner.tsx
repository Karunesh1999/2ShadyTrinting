import { Link } from 'react-router-dom';
import { Calendar, ShieldCheck, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { ASSETS } from '../../data/assets';
import { BUSINESS } from '../../data/business';

export function HeroBanner() {
  return (
    <section className="px-4 pt-3">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-hero border border-brand-border bg-brand-black shadow-card"
      >
        <div className="relative h-[248px] w-full bg-[#111111]">
          <video
            src={ASSETS.videos.heroBg}
            poster={ASSETS.vehicles.ogHero}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />

          <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-red" />
            Since {BUSINESS.establishedYear}
          </div>

          <div className="absolute inset-x-4 bottom-4 z-10">
            <h1 className="font-display text-[22px] font-extrabold leading-[1.12] tracking-tight text-white">
              {BUSINESS.heroHeadline}
            </h1>
            <p className="mt-1.5 text-[12px] font-medium text-neutral-200">
              {BUSINESS.heroSubtitle}
            </p>
            <div className="mt-3.5 flex items-center gap-2.5">
              <Link
                to="/appointment"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-2.5 text-[13px] font-bold text-white shadow-button transition hover:bg-brand-red-dark active:scale-[0.98]"
              >
                <Calendar className="h-4 w-4" />
                BOOK SERVICE
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-btn bg-white/15 px-3.5 py-2.5 text-[13px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
              >
                <Phone className="h-4 w-4" />
                Call
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
