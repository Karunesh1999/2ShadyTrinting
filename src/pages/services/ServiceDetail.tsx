import { Link, useParams } from 'react-router-dom';
import { getServiceBySlug } from '../../data/services';
import { ServiceDetailLayout } from '../../components/services/ServiceDetailLayout';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { EmptyState } from '../../components/common/EmptyState';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return (
      <SecondaryLayout title="Service Not Found" backTo="/services">
        <div className="px-4 pt-10">
          <EmptyState
            title="Service unavailable"
            description="We could not find the service you requested."
            action={
              <Link
                to="/services"
                className="rounded-btn bg-brand-red px-4 py-2.5 text-[12px] font-bold text-white"
              >
                Browse All Services
              </Link>
            }
          />
        </div>
      </SecondaryLayout>
    );
  }

  return <ServiceDetailLayout service={service} />;
}
