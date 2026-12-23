import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const SLIDES = [
  {
    id: 'tinting',
    title: 'Premium Window Tinting',
    description:
      'Precision-cut ceramic, carbon, dye, and clear UV films installed with a lifetime warranty for comfort, style, and privacy.',
    image: '/images/onboarding/onboarding-tinting.jpg',
    imageAlt: 'Black Mercedes sedan with dark tinted windows by 2Shady Tinting',
    tag: 'Heat & UV Rejection',
  },
  {
    id: 'protection',
    title: 'Paint Protection & Ceramic Coating',
    description:
      'Keep your finish glossy and shielded from rock chips, UV rays, and road debris with 9H ceramic coatings and self-healing PPF.',
    image: '/images/onboarding/onboarding-protection.jpg',
    imageAlt: 'Glossy red vehicle protected with ceramic coating at 2Shady Tinting',
    tag: 'Showroom Gloss',
  },
  {
    id: 'detailing',
    title: 'Professional Auto Detailing',
    description:
      'From thorough maintenance cleans to full multi-stage paint correction and steam sanitation — tailored packages starting at $250.',
    image: '/images/onboarding/onboarding-detailing.jpg',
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
    <div className="app-shell relative flex min-h-dvh flex-col overflow-hidden bg-brand-charcoal text-white">
      {/* Full-bleed background image */}
      <AnimatePresence mode="wait">
        <motion.img
          key={slide.id}
          src={slide.image}
          alt={slide.imageAlt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </AnimatePresence>

      {/* Top-to-bottom dark gradient overlay for legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/85 via-black/35 to-black/75" />

      {/* Top bar with Skip on non-final slides */}
      <div className="relative z-10 flex items-center justify-end px-5 pt-4 safe-pt">
        {!isLast ? (
          <button
            type="button"
            onClick={finish}
            className="rounded-full px-3 py-1.5 text-[14px] font-semibold text-white/90 transition hover:bg-white/10 hover:text-white"
          >
            Skip
          </button>
        ) : (
          <div className="h-[33px]" />
        )}
      </div>

      {/* Top-left headline & description */}
      <div className="relative z-10 px-6 pt-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <h1 className="font-display text-[30px] font-extrabold leading-[1.15] tracking-tight text-white">
              {slide.title}
            </h1>
            <p className="mt-3 max-w-[320px] text-[14px] leading-relaxed text-white/85">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom progress bars & full-width pill CTA */}
      <div className="relative z-10 px-6 pb-8 pt-4 safe-pb">
        <div className="mb-5 flex items-center justify-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-7 bg-brand-red' : 'w-5 bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="flex w-full items-center justify-center rounded-full bg-brand-red py-3.5 text-[15px] font-semibold text-white shadow-lg transition hover:bg-brand-red-hover active:scale-[0.99]"
        >
          {isLast ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
}
