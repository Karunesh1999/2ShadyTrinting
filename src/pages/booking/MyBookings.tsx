import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  FileText,
  XCircle,
} from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { EmptyState } from '../../components/common/EmptyState';
import { getBookings, updateBookingStatus } from '../../utils/bookingsStorage';
import type { BookingStatus, SavedBooking } from '../../types/booking';

type FilterTab = 'all' | 'upcoming' | 'completed' | 'cancelled';

const STATUS_BADGE_STYLES: Record<BookingStatus, string> = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
  Completed: 'bg-neutral-100 text-brand-charcoal border-brand-border',
  Cancelled: 'bg-red-50 text-brand-red border-red-200',
};

const PROGRESS_STEPS: BookingStatus[] = ['Pending', 'Confirmed', 'In Progress', 'Completed'];

export default function MyBookings() {
  const [bookings, setBookings] = useState<SavedBooking[]>(() => getBookings());
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const filteredBookings = useMemo(() => {
    switch (activeTab) {
      case 'upcoming':
        return bookings.filter(
          (b) => b.status === 'Pending' || b.status === 'Confirmed' || b.status === 'In Progress'
        );
      case 'completed':
        return bookings.filter((b) => b.status === 'Completed');
      case 'cancelled':
        return bookings.filter((b) => b.status === 'Cancelled');
      default:
        return bookings;
    }
  }, [bookings, activeTab]);

  const handleCancelBooking = (id: string) => {
    const updated = updateBookingStatus(id, 'Cancelled');
    setBookings(updated);
    toast.success('Booking cancelled.');
  };

  return (
    <SecondaryLayout
      title="My Bookings"
      subtitle="Track your appointments & status"
    >
      <div className="space-y-4 px-4 pb-8 pt-4">
        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'upcoming', label: 'Upcoming' },
              { id: 'completed', label: 'Completed' },
              { id: 'cancelled', label: 'Cancelled' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition ${
                  active
                    ? 'bg-brand-red text-white shadow-sm'
                    : 'border border-brand-border bg-brand-surface text-brand-charcoal hover:bg-neutral-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {filteredBookings.length === 0 ? (
          <EmptyState
            title="No bookings found"
            description="You don't have any appointments in this category yet."
            action={
              <Link to="/appointment">
                <PrimaryButton className="px-5 py-2.5 text-[13px]">
                  Book Appointment
                </PrimaryButton>
              </Link>
            }
          />
        ) : (
          <div className="space-y-3.5">
            {filteredBookings.map((booking) => {
              const currentStepIndex = PROGRESS_STEPS.indexOf(booking.status);
              const isCancelled = booking.status === 'Cancelled';
              const isCompleted = booking.status === 'Completed';

              return (
                <div
                  key={booking.id}
                  className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-[15px] font-extrabold text-brand-black">
                        {booking.service}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-medium text-brand-muted">
                        Ref: #{booking.referenceId}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                        STATUS_BADGE_STYLES[booking.status]
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  {/* Progress Tracker for non-cancelled bookings */}
                  {!isCancelled && (
                    <div className="mt-3.5 border-y border-brand-border/60 py-3">
                      <div className="flex items-center justify-between gap-1">
                        {PROGRESS_STEPS.map((step, idx) => {
                          const reached = currentStepIndex >= idx;
                          return (
                            <div key={step} className="flex flex-1 flex-col items-center gap-1">
                              <div className="flex w-full items-center">
                                <div
                                  className={`h-0.5 flex-1 ${
                                    idx === 0
                                      ? 'bg-transparent'
                                      : reached
                                      ? 'bg-brand-red'
                                      : 'bg-brand-border'
                                  }`}
                                />
                                <CheckCircle2
                                  className={`h-4 w-4 shrink-0 ${
                                    reached ? 'text-brand-red' : 'text-brand-border'
                                  }`}
                                />
                                <div
                                  className={`h-0.5 flex-1 ${
                                    idx === PROGRESS_STEPS.length - 1
                                      ? 'bg-transparent'
                                      : currentStepIndex > idx
                                      ? 'bg-brand-red'
                                      : 'bg-brand-border'
                                  }`}
                                />
                              </div>
                              <span
                                className={`text-[9px] font-semibold ${
                                  reached ? 'text-brand-black' : 'text-brand-muted'
                                }`}
                              >
                                {step === 'Pending' ? 'Requested' : step}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Details */}
                  <div className="mt-3 space-y-1.5 text-[12px] text-brand-charcoal">
                    <div className="flex items-center gap-2">
                      <Car className="h-3.5 w-3.5 shrink-0 text-brand-muted" />
                      <span className="font-medium text-brand-black">
                        {booking.vehicleYear} {booking.vehicleMake} {booking.vehicleModel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-brand-muted" />
                      <span>{booking.preferredDate}</span>
                      <span className="text-brand-muted">·</span>
                      <Clock className="h-3.5 w-3.5 shrink-0 text-brand-muted" />
                      <span>{booking.preferredTime}</span>
                    </div>
                    {booking.notes && (
                      <div className="flex items-start gap-2">
                        <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-muted" />
                        <span className="text-brand-muted">{booking.notes}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  {!isCancelled && !isCompleted && (
                    <div className="mt-3.5 flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleCancelBooking(booking.id)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-brand-border bg-white px-3 py-2 text-[12px] font-semibold text-brand-charcoal transition hover:border-brand-red/40 hover:text-brand-red"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Cancel
                      </button>
                      <Link
                        to={`/appointment?service=${encodeURIComponent(booking.service)}`}
                        className="flex flex-1 items-center justify-center rounded-xl bg-brand-red px-3 py-2 text-[12px] font-semibold text-white transition hover:bg-brand-red-dark"
                      >
                        Book Another
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </SecondaryLayout>
  );
}
