import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, FileText, Shield, Sun, EyeOff, Sparkles } from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { ASSETS } from '../../data/assets';
import { TINT_FILM_OPTIONS, VLT_SHADE_OPTIONS } from '../../data/services';

export default function WindowTinting() {
  const [selectedVlt, setSelectedVlt] = useState(35);
  const [selectedFilm, setSelectedFilm] = useState(
    TINT_FILM_OPTIONS.find((f) => f.badge)?.id ?? TINT_FILM_OPTIONS[0].id
  );

  const activeShade =
    VLT_SHADE_OPTIONS.find((s) => s.vlt === selectedVlt) ?? VLT_SHADE_OPTIONS[2];

  const bottomBar = (
    <div className="flex gap-2.5">
      <Link
        to="/appointment?service=Window%20Tinting"
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-btn border border-brand-border bg-brand-surface px-4 py-3 text-[13px] font-bold text-brand-black transition hover:bg-neutral-50"
      >
        <Calendar className="h-4 w-4" />
        Book Now
      </Link>
      <Link
        to={`/quote?service=Window%20Tinting&film=${encodeURIComponent(selectedFilm)}&vlt=${selectedVlt}`}
        className="inline-flex flex-[1.4] items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-3 text-[13px] font-bold text-white shadow-button"
      >
        <FileText className="h-4 w-4" />
        Get a Quote
      </Link>
    </div>
  );

  return (
    <SecondaryLayout
      title="Window Tinting"
      subtitle="Lifetime Warranty · Brockton, MA"
      bottomBar={bottomBar}
    >
      <div className="space-y-5">
        <div className="relative h-56 w-full overflow-hidden bg-neutral-100">
          <img
            src={ASSETS.windowTinting.mercedesDarkTint}
            alt="Black Mercedes sedan with dark tinted windows by 2Shady Tinting"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="rounded-full bg-brand-red px-2.5 py-0.5 text-[10px] font-bold text-white">
              Professional Installation
            </span>
            <h2 className="mt-1.5 font-display text-[22px] font-extrabold text-white">
              Automotive Window Tinting
            </h2>
         
          </div>
        </div>

        <div className="space-y-5 px-4">
          {/* Key Benefits Grid */}
          <section className="grid grid-cols-2 gap-2.5">
            {[
              { icon: Sun, title: 'Heat Rejection', desc: 'Up to 60% solar heat blocked' },
              { icon: Shield, title: 'UV Protection', desc: '99% UV rays eliminated' },
              { icon: EyeOff, title: 'Privacy', desc: 'Reduce visibility from outside' },
              { icon: Sparkles, title: 'Glare Reduction', desc: 'Safer, cooler driving' },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-card border border-brand-border bg-brand-surface p-3.5 shadow-card"
              >
                <Icon className="h-4 w-4 text-brand-red" />
                <h3 className="mt-2 text-[13px] font-bold text-brand-black">{title}</h3>
               
              </div>
            ))}
          </section>

          {/* Film Options */}
          <section className="space-y-3">
            <h3 className="text-[18px] font-bold text-brand-black">Film Options</h3>
            {TINT_FILM_OPTIONS.map((film) => {
              const isSelected = selectedFilm === film.id;
              return (
                <button
                  key={film.id}
                  type="button"
                  onClick={() => setSelectedFilm(film.id)}
                  className={`w-full rounded-card border bg-brand-surface p-4 text-left shadow-card transition-colors ${
                    isSelected
                      ? 'border-brand-red/60 ring-1 ring-brand-red/20'
                      : 'border-brand-border hover:border-brand-charcoal/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-[15px] font-bold text-brand-black">{film.name}</h4>
                    {film.badge && (
                      <span className="rounded-full bg-brand-red/10 px-2.5 py-0.5 text-[10px] font-bold text-brand-red">
                        {film.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 flex flex-nowrap gap-1">
                    {film.highlights.map((h) => (
                      <span
                        key={h}
                        className="whitespace-nowrap rounded-full bg-brand-bg px-2 py-1 text-[10px] font-semibold text-brand-charcoal"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </section>

          {/* Interactive VLT Selector */}
          <section className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
            <h3 className="text-[17px] font-bold text-brand-black">
              VLT Shade Selection
            </h3>
            <p className="mt-1 text-[12px] text-brand-muted">
              VLT (Visible Light Transmission) determines how dark your tint appears.
              Lower VLT means a darker tint.
            </p>

            <div className="relative mt-4 h-24 overflow-hidden rounded-xl border border-brand-border">
              <img
                src={ASSETS.windowTinting.tint0785}
                alt="Tint darkness preview"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-black transition-opacity duration-300"
                style={{ opacity: activeShade.opacity }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <span className="font-display text-[26px] font-extrabold drop-shadow">
                  {activeShade.label}
                </span>
                <span className="text-[11px] font-semibold drop-shadow">
                  {activeShade.description}
                </span>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {VLT_SHADE_OPTIONS.map((shade) => {
                const active = shade.vlt === selectedVlt;
                return (
                  <button
                    key={shade.vlt}
                    type="button"
                    onClick={() => setSelectedVlt(shade.vlt)}
                    className={`rounded-xl border py-2 text-[12px] font-bold transition ${
                      active
                        ? 'border-brand-red bg-brand-red text-white'
                        : 'border-brand-border bg-brand-bg text-brand-charcoal'
                    }`}
                  >
                    {shade.label}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </SecondaryLayout>
  );
}
