import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ASSETS } from '../../data/assets';
import { BUSINESS } from '../../data/business';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const done = window.localStorage.getItem('2shady_onboarding_done');
      navigate(done === 'true' ? '/home' : '/onboarding', { replace: true });
    }, 1700);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="app-shell flex flex-col items-center justify-center bg-brand-surface px-8 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="flex flex-col items-center"
      >
        <img
          src={ASSETS.logo.main}
          alt="2Shady Tinting & Detailing"
          className="h-auto w-64 max-w-full object-contain"
        />
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 64 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-5 h-1 rounded-full bg-brand-red"
        />
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.45 }}
          className="mt-4 font-display text-[13px] font-bold uppercase tracking-[0.18em] text-brand-charcoal"
        >
          {BUSINESS.tagline}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.4 }}
          className="mt-1.5 text-[11px] font-medium text-brand-muted"
        >
          {BUSINESS.cityState} · Est. {BUSINESS.establishedYear}
        </motion.p>
      </motion.div>
    </div>
  );
}
