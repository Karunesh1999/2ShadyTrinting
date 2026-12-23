import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { BUSINESS } from '../../data/business';

export default function Privacy() {
  return (
    <SecondaryLayout title="Privacy Policy" subtitle={BUSINESS.name}>
      <div className="space-y-4 px-4 pt-4">
        <div className="space-y-4 rounded-card border border-brand-border bg-brand-surface p-5 shadow-card text-[13px] leading-relaxed text-brand-charcoal">
          <section>
            <h2 className="text-[15px] font-bold text-brand-black">
              Privacy Overview
            </h2>
            <p className="mt-1.5 text-brand-muted">
              A dedicated standalone privacy policy document is not published on
              the public 2Shady Tinting website. This screen outlines how this
              mobile application handles information you enter.
            </p>
          </section>

          <section>
            <h3 className="text-[14px] font-bold text-brand-black">
              Information Entered in Forms
            </h3>
            <p className="mt-1 text-brand-muted">
              Quote and appointment forms ask for your vehicle details and contact
              information so the shop can respond to your request. When no backend
              server is configured, submissions remain strictly in your browser
              preview (demo mode) and are not transmitted externally.
            </p>
          </section>

          <section>
            <h3 className="text-[14px] font-bold text-brand-black">
              Local Device Storage
            </h3>
            <p className="mt-1 text-brand-muted">
              The app stores only a simple flag in localStorage to remember that
              you have completed or skipped the onboarding slides.
            </p>
          </section>

          <section>
            <h3 className="text-[14px] font-bold text-brand-black">
              Questions?
            </h3>
            <p className="mt-1 text-brand-muted">
              For questions about customer privacy, contact {BUSINESS.name} at{' '}
              <a
                href={BUSINESS.emailHref}
                className="font-semibold text-brand-red underline"
              >
                {BUSINESS.email}
              </a>{' '}
              or call{' '}
              <a
                href={BUSINESS.phoneHref}
                className="font-semibold text-brand-red underline"
              >
                {BUSINESS.phone}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </SecondaryLayout>
  );
}
