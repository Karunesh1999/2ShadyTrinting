import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { PackageCard } from '../../components/services/PackageCard';
import { DETAILING_ADDON, DETAILING_PACKAGES } from '../../data/services';
import { ASSETS } from '../../data/assets';
import type { DetailingPackage } from '../../types/service';

export default function AutoDetailing() {
  const [vehicleMode, setVehicleMode] = useState<'cars' | 'trucks'>('cars');
  const navigate = useNavigate();

  const handleSelectPackage = (pkg: DetailingPackage) => {
    navigate(
      `/quote?service=Auto%20Detailing&package=${encodeURIComponent(pkg.name)}`
    );
  };

  return (
    <SecondaryLayout title="Auto Detailing" subtitle="Packages starting at $250">
      <div className="space-y-5">
        <div className="relative h-52 w-full overflow-hidden bg-neutral-100">
          <img
            src={ASSETS.detailing.blackLexus}
            alt="Freshly detailed black Lexus sedan at 2Shady Tinting"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="rounded-full bg-brand-red px-2.5 py-0.5 text-[10px] font-bold text-white">
              Interior &amp; Exterior
            </span>
            <h2 className="mt-1.5 font-display text-[22px] font-extrabold text-white">
              Detailing Packages
            </h2>
            <p className="mt-1 text-[12px] text-neutral-200">
              Restore your vehicle inside and out with transparent pricing.
            </p>
          </div>
        </div>

        <div className="space-y-4 px-4">
          {/* Segmented Selector */}
          <div className="grid grid-cols-2 rounded-card border border-brand-border bg-brand-surface p-1 shadow-card">
            {(['cars', 'trucks'] as const).map((mode) => {
              const active = vehicleMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setVehicleMode(mode)}
                  className={`rounded-xl py-2.5 text-[13px] font-bold capitalize transition ${
                    active
                      ? 'bg-brand-black text-white shadow-sm'
                      : 'text-brand-muted hover:text-brand-black'
                  }`}
                >
                  {mode === 'cars' ? 'Cars' : 'Trucks'}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            {DETAILING_PACKAGES.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                vehicleMode={vehicleMode}
                onSelect={handleSelectPackage}
              />
            ))}
          </div>

          {/* Add-on card */}
          <div className="flex items-start justify-between gap-3 rounded-card border border-dashed border-brand-red/50 bg-red-50/40 p-4">
            <div className="flex items-start gap-3">
              <PlusCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
              <div>
                <h3 className="text-[14px] font-bold text-brand-black">
                  Add-On: {DETAILING_ADDON.title}
                </h3>
                <p className="mt-0.5 text-[12px] text-brand-muted">
                  {DETAILING_ADDON.description}
                </p>
              </div>
            </div>
            <span className="shrink-0 font-display text-[16px] font-extrabold text-brand-red">
              {DETAILING_ADDON.priceLabel}
            </span>
          </div>
        </div>
      </div>
    </SecondaryLayout>
  );
}
