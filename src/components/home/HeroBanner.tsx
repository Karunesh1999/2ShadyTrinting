import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { ASSETS } from '../../data/assets';
import { BUSINESS } from '../../data/business';

export function HeroBanner() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-b-3xl bg-brand-black shadow-card"
      >
        <div className="relative h-[280px] w-full bg-[#111111]">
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />

          <div className="absolute inset-x-4 bottom-5 z-10">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-brand-black shadow-sm backdrop-blur-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-red" />
              Since {BUSINESS.establishedYear}
            </div>

            <h1 className="mt-2.5 font-display text-[23px] font-extrabold leading-[1.12] tracking-tight text-white">
              {BUSINESS.heroHeadline}
            </h1>
            <p className="mt-1.5 text-[12px] font-medium text-neutral-200">
              {BUSINESS.heroSubtitle}
            </p>

            <div className="mt-4 flex items-center justify-between">
              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-2.5 text-[13px] font-bold text-white shadow-button transition hover:bg-brand-red-dark active:scale-[0.98]"
              >
                Book Service
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-4 rounded-full bg-white" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
