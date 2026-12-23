import { Link, useLocation } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Home,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { BUSINESS } from '../../data/business';
import { formatReadableDate } from '../../utils/formatters';
import type { AppointmentFormData, SubmissionResult } from '../../types/booking';

interface ConfirmationState {
  booking?: AppointmentFormData;
  result?: SubmissionResult;
}

export default function BookingConfirmation() {
  const location = useLocation();
  const state = (location.state as ConfirmationState | null) ?? {};
  const booking = state.booking;
  const result = state.result;

  return (
    <SecondaryLayout title="Confirmation" backTo="/home">
      <div className="space-y-4 px-4 pt-6">
        <div className="rounded-hero border border-brand-border bg-brand-surface p-6 text-center shadow-card">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-brand-success">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800">
            Awaiting Confirmation
          </span>
          <h2 className="mt-2 font-display text-[22px] font-extrabold text-brand-black">
            Appointment Request Received
          </h2>
          {result?.referenceId && (
            <p className="mt-1 text-[12px] font-semibold text-brand-muted">
              Reference: {result.referenceId}
            </p>
          )}
          <p className="mt-2.5 text-[13px] leading-relaxed text-brand-charcoal">
            {BUSINESS.confirmationPolicy}
          </p>

          {result?.mode === 'demo' && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-left text-[12px] text-amber-900">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                Demo preview: no live backend is connected, so this request was
                not sent to the shop. Please call {BUSINESS.phone} to reserve an
                actual appointment.
              </span>
            </div>
          )}
        </div>

        {booking && (
          <div className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
            <h3 className="mb-3 flex items-center gap-2 text-[14px] font-bold text-brand-black">
              <Calendar className="h-4 w-4 text-brand-red" />
              Request Details
            </h3>
            <dl className="space-y-2.5 text-[13px]">
              <div className="flex justify-between gap-2 border-b border-brand-border/60 pb-2">
                <dt className="text-brand-muted">Service</dt>
                <dd className="text-right font-semibold text-brand-black">
                  {booking.service}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-brand-border/60 pb-2">
                <dt className="text-brand-muted">Vehicle</dt>
                <dd className="text-right font-semibold text-brand-black">
                  {booking.vehicleYear} {booking.vehicleMake} {booking.vehicleModel}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-brand-border/60 pb-2">
                <dt className="text-brand-muted">Preferred Date</dt>
                <dd className="text-right font-semibold text-brand-black">
                  {formatReadableDate(booking.preferredDate)}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-brand-border/60 pb-2">
                <dt className="text-brand-muted">Preferred Time</dt>
                <dd className="text-right font-semibold text-brand-black">
                  {booking.preferredTime}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-brand-border/60 pb-2">
                <dt className="text-brand-muted">Customer</dt>
                <dd className="text-right font-semibold text-brand-black">
                  {booking.fullName}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-brand-muted">Contact</dt>
                <dd className="text-right text-[12px] font-medium text-brand-charcoal">
                  {booking.phone}
                  <br />
                  {booking.email}
                </dd>
              </div>
            </dl>
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-3 text-[13px] font-bold text-white shadow-button"
          >
            <Phone className="h-4 w-4" />
            Call Business
          </a>
          <Link
            to="/home"
            className="inline-flex w-full items-center justify-center gap-2 rounded-btn border border-brand-border bg-brand-surface px-4 py-3 text-[13px] font-bold text-brand-black"
          >
            <Home className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </div>
    </SecondaryLayout>
  );
}
