import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../data/assets';
import { PrimaryButton } from '../../components/common/PrimaryButton';

const SLIDES = [
  {
    id: 'tinting',
    title: 'Premium Window Tinting',
    description:
      'Precision-cut ceramic, carbon, dye, and clear UV films installed with a lifetime warranty for comfort, style, and privacy.',
    image: ASSETS.windowTinting.mercedesDarkTint,
    imageAlt: 'Black Mercedes sedan with dark tinted windows by 2Shady Tinting',
    tag: 'Heat & UV Rejection',
  },
  {
    id: 'protection',
    title: 'Paint Protection & Ceramic Coating',
    description:
      'Keep your finish glossy and shielded from rock chips, UV rays, and road debris with 9H ceramic coatings and self-healing PPF.',
    image: ASSETS.ceramicCoating.redGloss,
    imageAlt: 'Glossy red vehicle protected with ceramic coating at 2Shady Tinting',
    tag: 'Showroom Gloss',
  },
  {
    id: 'detailing',
    title: 'Professional Auto Detailing',
    description:
      'From thorough maintenance cleans to full multi-stage paint correction and steam sanitation — tailored packages starting at $250.',
    image: ASSETS.detailing.blackLexus,
    imageAlt: 'Freshly detailed black Lexus sedan at 2Shady Tinting',
    tag: 'Inside & Out',
  },
];

export default function Onboarding() {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const finish = () => {
    window.localStorage.setItem('2shady_onboarding_done', 'true');
    navigate('/home', { replace: true });
  };

  const handleNext = () => {
    if (index < SLIDES.length - 1) {
      setIndex((i) => i + 1);
    } else {
      finish();
    }
  };

  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  return (
    <div className="app-shell flex flex-col bg-brand-surface">
      <div className="flex items-center justify-between px-5 pt-4 safe-pt">
        <img
          src={ASSETS.logo.main}
          alt="2Shady Tinting"
          className="h-8 w-auto object-contain"
        />
        <button
          type="button"
          onClick={finish}
          className="rounded-full px-3 py-1.5 text-[13px] font-semibold text-brand-muted transition hover:bg-neutral-100 hover:text-brand-black"
        >
          Skip
        </button>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-6 pt-4 safe-pb">
        <div className="relative flex-1 overflow-hidden rounded-hero border border-brand-border bg-neutral-100 shadow-card">
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="h-full min-h-[340px] w-full object-cover"
            />
          </AnimatePresence>
          <span className="absolute left-3.5 top-3.5 rounded-full bg-brand-black/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            {slide.tag}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-6 text-center"
          >
            <h1 className="font-display text-[24px] font-extrabold leading-tight text-brand-black">
              {slide.title}
            </h1>
            <p className="mt-2.5 text-[13px] leading-relaxed text-brand-muted">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-7 bg-brand-red' : 'w-2 bg-brand-border'
              }`}
            />
          ))}
        </div>

        <div className="mt-6">
          <PrimaryButton
            fullWidth
            size="lg"
            onClick={handleNext}
            icon={isLast ? undefined : <ArrowRight className="h-4 w-4" />}
          >
            {isLast ? 'Get Started' : 'Next'}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
