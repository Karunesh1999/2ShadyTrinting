import { Check } from 'lucide-react';
import type { DetailingPackage } from '../../types/service';
import { PrimaryButton } from '../common/PrimaryButton';

interface PackageCardProps {
  pkg: DetailingPackage;
  vehicleMode: 'cars' | 'trucks';
  onSelect: (pkg: DetailingPackage) => void;
}

export function PackageCard({ pkg, vehicleMode, onSelect }: PackageCardProps) {
  const displayPrice =
    pkg.id === 'basic'
      ? vehicleMode === 'trucks' && pkg.truckPrice
        ? `$${pkg.truckPrice}`
        : `$${pkg.carPrice}`
      : `$${pkg.carPrice}`;

  return (
    <div
      className={`overflow-hidden rounded-card border bg-brand-surface p-4 shadow-card ${
        pkg.id === 'standard'
          ? 'border-brand-red ring-1 ring-brand-red/20'
          : 'border-brand-border'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-display text-[18px] font-extrabold text-brand-black">
              {pkg.name}
            </h3>
            {pkg.badge && (
              <span className="rounded-full bg-brand-red/10 px-2.5 py-0.5 text-[10px] font-bold text-brand-red">
                {pkg.badge}
              </span>
            )}
          </div>
          <p className="mt-1 text-[12px] leading-relaxed text-brand-muted">
            {pkg.description}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <span className="block text-[10px] font-medium uppercase tracking-wide text-brand-muted">
            Starting at
          </span>
          <span className="font-display text-[22px] font-extrabold text-brand-black">
            {displayPrice}
          </span>
          {pkg.id === 'basic' && (
            <span className="block text-[10px] text-brand-muted">
              {vehicleMode === 'trucks' ? 'Trucks' : 'Cars'}
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-brand-border/80 pt-3.5 sm:grid-cols-2">
        <div>
          <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-brand-charcoal">
            Interior
          </h4>
          <ul className="space-y-1.5">
            {pkg.interiorFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2 text-[12px] text-brand-charcoal">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-success" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-brand-charcoal">
            Exterior
          </h4>
          <ul className="space-y-1.5">
            {pkg.exteriorFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2 text-[12px] text-brand-charcoal">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-success" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4">
        <PrimaryButton
          fullWidth
          variant={pkg.id === 'standard' ? 'primary' : 'secondary'}
          onClick={() => onSelect(pkg)}
        >
          Get a Quote
        </PrimaryButton>
      </div>
    </div>
  );
}
