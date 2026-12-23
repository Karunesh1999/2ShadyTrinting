import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { ServiceCard } from '../../components/services/ServiceCard';
import { SERVICES } from '../../data/services';

export default function VehicleEnhancement() {
  const items = SERVICES.filter((s) => s.category === 'vehicle-enhancement');

  return (
    <SecondaryLayout
      title="Vehicle Enhancement"
      subtitle="Customize & restore every detail"
    >
      <div className="space-y-3.5 px-4 pt-4">
        <p className="text-[13px] text-brand-muted">
          From custom vinyl graphics and decals to headlight restoration and wheel
          refinishing — tailored to make your vehicle stand out.
        </p>
        {items.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </SecondaryLayout>
  );
}
