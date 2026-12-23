import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Clock, Info, Calendar } from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { DatePicker } from '../../components/ui/date-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { APPOINTMENT_SERVICE_OPTIONS } from '../../data/services';
import { BUSINESS } from '../../data/business';
import { appointmentSchema } from '../../utils/validation';
import { isDateClosed, isDateSaturday } from '../../utils/formatters';
import { submitAppointmentRequest } from '../../services/api';
import type { AppointmentFormData } from '../../types/booking';

export default function Appointment() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      service: '',
      vehicleYear: '',
      vehicleMake: '',
      vehicleModel: '',
      preferredDate: '',
      preferredTime: '',
      fullName: '',
      phone: '',
      email: '',
      notes: '',
    },
    mode: 'onTouched',
  });

  const preferredDate = watch('preferredDate');
  const closed = isDateClosed(preferredDate);
  const saturday = isDateSaturday(preferredDate);

  const availableTimeSlots = useMemo(() => {
    if (closed) return [];
    return saturday ? BUSINESS.saturdayTimeSlots : BUSINESS.timeSlots;
  }, [closed, saturday]);

  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const onSubmit = async (data: AppointmentFormData) => {
    setSubmitting(true);
    try {
      const result = await submitAppointmentRequest(data);
      toast.success(
        result.mode === 'live'
          ? 'Appointment request received!'
          : 'Appointment request preview ready (Demo Mode).'
      );
      navigate('/booking-confirmation', {
        state: { booking: data, result },
      });
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : 'Unable to submit appointment request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SecondaryLayout
      title="Book Appointment"
      subtitle="Request a visit · Confirmed within 24 hrs"
    >
      <div className="space-y-4 px-4 pt-4">
        <div className="flex items-start gap-3 rounded-card border border-brand-border bg-brand-surface p-3.5 shadow-card">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
          <div className="text-[12px] leading-relaxed text-brand-charcoal">
            <p className="font-semibold text-brand-black">
              Appointment Request Policy
            </p>
            <p className="mt-0.5 text-brand-muted">
              {BUSINESS.confirmationPolicy}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 rounded-card border border-brand-border bg-brand-surface p-4 shadow-card"
          noValidate
        >
          <div>
            <label className="mb-1 block text-[12px] font-semibold text-brand-black">
              Select Service *
            </label>
            <Select
              value={watch('service') || ''}
              onValueChange={(val) => setValue('service', val, { shouldValidate: true })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose a service..." />
              </SelectTrigger>
              <SelectContent>
                {APPOINTMENT_SERVICE_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.service && (
              <p className="mt-1 text-[11px] text-brand-red">
                {errors.service.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                Year *
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="2024"
                {...register('vehicleYear')}
                className="w-full rounded-xl border border-brand-border bg-brand-bg px-2.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
              />
              {errors.vehicleYear && (
                <p className="mt-1 text-[10px] text-brand-red">
                  {errors.vehicleYear.message}
                </p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                Make *
              </label>
              <input
                type="text"
                placeholder="Honda"
                {...register('vehicleMake')}
                className="w-full rounded-xl border border-brand-border bg-brand-bg px-2.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
              />
              {errors.vehicleMake && (
                <p className="mt-1 text-[10px] text-brand-red">
                  {errors.vehicleMake.message}
                </p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                Model *
              </label>
              <input
                type="text"
                placeholder="Civic"
                {...register('vehicleModel')}
                className="w-full rounded-xl border border-brand-border bg-brand-bg px-2.5 py-2.5 text-sm focus:border-brand-red focus:outline-none"
              />
              {errors.vehicleModel && (
                <p className="mt-1 text-[10px] text-brand-red">
                  {errors.vehicleModel.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 flex items-center gap-1 text-[12px] font-semibold text-brand-black">
                <Calendar className="h-3.5 w-3.5 text-brand-red" />
                Preferred Date *
              </label>
              <DatePicker
                value={watch('preferredDate') || ''}
                minDate={new Date(minDate + 'T00:00:00')}
                onChange={(val) => {
                  setValue('preferredDate', val, { shouldValidate: true });
                  setValue('preferredTime', '');
                }}
                placeholder="Select date..."
              />
              {errors.preferredDate && (
                <p className="mt-1 text-[11px] text-brand-red">
                  {errors.preferredDate.message}
                </p>
              )}
            </div>
            <div>
              <label className="mb-1 flex items-center gap-1 text-[12px] font-semibold text-brand-black">
                <Clock className="h-3.5 w-3.5 text-brand-red" />
                Preferred Time *
              </label>
              <Select
                value={watch('preferredTime') || ''}
                onValueChange={(val) => setValue('preferredTime', val, { shouldValidate: true })}
                disabled={closed}
              >
                <SelectTrigger>
                  <SelectValue
                    placeholder={closed ? 'Closed on Sunday' : 'Select time...'}
                  />
                </SelectTrigger>
                <SelectContent>
                  {availableTimeSlots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.preferredTime && (
                <p className="mt-1 text-[11px] text-brand-red">
                  {errors.preferredTime.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold text-brand-black">
              Full Name *
            </label>
            <input
              type="text"
              placeholder="Your name"
              {...register('fullName')}
              className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
            />
            {errors.fullName && (
              <p className="mt-1 text-[11px] text-brand-red">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                Phone *
              </label>
              <input
                type="tel"
                placeholder="(617) 555-0199"
                {...register('phone')}
                className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-[11px] text-brand-red">
                  {errors.phone.message}
                </p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                Email *
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                {...register('email')}
                className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-[11px] text-brand-red">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[12px] font-semibold text-brand-black">
              Additional Notes
            </label>
            <textarea
              rows={3}
              placeholder="Tint shade preference, drop-off timing, etc."
              {...register('notes')}
              className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
            />
          </div>

          <div className="rounded-xl bg-brand-bg p-3 text-[11px] leading-relaxed text-brand-muted">
            <strong className="text-brand-charcoal">Deposit Policy:</strong>{' '}
            {BUSINESS.depositNotice}
          </div>

          <PrimaryButton fullWidth size="lg" type="submit" loading={submitting}>
            Request Appointment
          </PrimaryButton>
        </form>

        {/* Business Hours Card */}
        <div className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
          <h3 className="text-[14px] font-bold text-brand-black">
            Shop Business Hours
          </h3>
          <ul className="mt-2.5 space-y-1.5 text-[12px]">
            {BUSINESS.hours.map((h) => (
              <li
                key={h.day}
                className="flex items-center justify-between text-brand-charcoal"
              >
                <span className="font-medium">{h.day}</span>
                <span className={h.open ? 'text-brand-muted' : 'font-semibold text-brand-red'}>
                  {h.hours}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SecondaryLayout>
  );
}
