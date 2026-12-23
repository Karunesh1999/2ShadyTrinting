import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { ServiceCard } from '../../components/services/ServiceCard';
import { SERVICES } from '../../data/services';

export default function TechRepair() {
  const items = SERVICES.filter((s) => s.category === 'tech-repair');

  return (
    <SecondaryLayout
      title="Tech & Repair"
      subtitle="Remote start, PDR & undercoating"
    >
      <div className="space-y-3.5 px-4 pt-4">
        <p className="text-[13px] text-brand-muted">
          Practical upgrades and protective services designed for New England driving
          conditions.
        </p>
        {items.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </SecondaryLayout>
  );
}
