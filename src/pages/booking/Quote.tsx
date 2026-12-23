import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Paperclip,
  Phone,
} from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { FormStepper } from '../../components/forms/FormStepper';
import { PrimaryButton } from '../../components/common/PrimaryButton';
import { DatePicker } from '../../components/ui/date-picker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import {
  DETAILING_ADDON,
  DETAILING_PACKAGES,
  QUOTE_SERVICE_OPTIONS,
  TINT_FILM_OPTIONS,
  VLT_SHADE_OPTIONS,
} from '../../data/services';
import { BUSINESS } from '../../data/business';
import { quoteSchema } from '../../utils/validation';
import { submitQuoteRequest } from '../../services/api';
import type { QuoteFormData, SubmissionResult } from '../../types/booking';

const STEPS = ['Service', 'Vehicle', 'Options', 'Contact', 'Details'];

const VEHICLE_TYPES: QuoteFormData['vehicleType'][] = [
  'Sedan / Coupe',
  'SUV / Crossover',
  'Truck',
  'Van',
  'Other',
];

export default function Quote() {
  const [searchParams] = useSearchParams();
  const prefillService = searchParams.get('service');
  const prefillPackage = searchParams.get('package');
  const prefillFilm = searchParams.get('film');
  const prefillVlt = searchParams.get('vlt');

  const matchedFilm = prefillFilm
    ? TINT_FILM_OPTIONS.find(
        (f) => f.id === prefillFilm || f.name === prefillFilm
      )?.name ?? ''
    : '';
  const matchedVltObj = prefillVlt
    ? VLT_SHADE_OPTIONS.find((v) => String(v.vlt) === prefillVlt)
    : undefined;
  const matchedVlt = matchedVltObj
    ? `${matchedVltObj.label} (${matchedVltObj.description})`
    : '';

  const [step, setStep] = useState(prefillService || prefillPackage ? 1 : 0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [attachedFiles, setAttachedFiles] = useState<string[]>([]);

  const initialServices = prefillService
    ? [prefillService]
    : prefillPackage
    ? ['Auto Detailing']
    : [];

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      services: initialServices,
      vehicleYear: '',
      vehicleMake: '',
      vehicleModel: '',
      vehicleTrim: '',
      vehicleType: 'Sedan / Coupe',
      tintFilmType: matchedFilm,
      tintShade: matchedVlt,
      detailingPackage: prefillPackage ?? '',
      detailingAddon: false,
      ppfCoverage: '',
      additionalPreferences: '',
      fullName: '',
      phone: '',
      email: '',
      preferredContact: 'phone',
      message: '',
      preferredDate: '',
      attachmentNames: [],
    },
    mode: 'onTouched',
  });

  useEffect(() => {
    if (prefillPackage) {
      setValue('detailingPackage', prefillPackage);
    }
  }, [prefillPackage, setValue]);

  const selectedServices = watch('services') ?? [];
  const wantsTint = selectedServices.some((s) =>
    s.toLowerCase().includes('tint')
  );
  const wantsDetailing = selectedServices.some((s) =>
    s.toLowerCase().includes('detail')
  );
  const wantsPpf = selectedServices.some(
    (s) =>
      s.toLowerCase().includes('protection') ||
      s.toLowerCase().includes('ceramic') ||
      s.toLowerCase().includes('paint')
  );

  const toggleService = (service: string) => {
    const next = selectedServices.includes(service)
      ? selectedServices.filter((s) => s !== service)
      : [...selectedServices, service];
    setValue('services', next, { shouldValidate: true });
  };

  const handleNext = async () => {
    let valid = true;
    if (step === 0) {
      valid = await trigger(['services']);
    } else if (step === 1) {
      valid = await trigger([
        'vehicleYear',
        'vehicleMake',
        'vehicleModel',
        'vehicleType',
      ]);
    } else if (step === 3) {
      valid = await trigger(['fullName', 'phone', 'email', 'preferredContact']);
    }

    if (valid) {
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      toast.error('Please complete the required fields to continue.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).map((f) => f.name);
    setAttachedFiles(files);
    setValue('attachmentNames', files);
  };

  const onSubmit = async (data: QuoteFormData) => {
    setSubmitting(true);
    try {
      const res = await submitQuoteRequest(data);
      setResult(res);
      toast.success('Quote request submitted!');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : 'Unable to submit quote request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <MainLayout
        headerVariant="secondary"
        title="Quote Summary"
        showBack={false}
      >
        <div className="space-y-4 px-4 pt-6">
          <div className="rounded-hero border border-brand-border bg-brand-surface p-6 text-center shadow-card">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-brand-success">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="font-display text-[22px] font-extrabold text-brand-black">
              Quote Request Received!
            </h2>
            <p className="mt-1 text-[12px] font-semibold text-brand-muted">
              Reference: {result.referenceId.replace(/^DEMO-/, '')}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-brand-charcoal">
              {result.mode === 'live'
                ? result.message
                : 'Thank you! Your quote request has been received. A 2Shady Tinting specialist will review your vehicle details and get back to you shortly.'}
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-3 text-[13px] font-bold text-white shadow-button"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phone}
              </a>
              <Link
                to="/home"
                className="inline-flex w-full items-center justify-center rounded-btn border border-brand-border bg-brand-bg px-4 py-3 text-[13px] font-bold text-brand-black"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout
      headerVariant="secondary"
      title="Get a Free Quote"
      subtitle="No-obligation estimate from Brockton's pros"
      showBack
    >
      <div className="space-y-4 px-4 pt-4">
        <FormStepper steps={STEPS} currentStep={step} />

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.2 }}
              className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card"
            >
              {step === 0 && (
                <div className="space-y-3">
                  <div>
                    <h2 className="text-[17px] font-bold text-brand-black">
                      Select Service(s)
                    </h2>
                    <p className="text-[12px] text-brand-muted">
                      Choose one or more services you are interested in.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {QUOTE_SERVICE_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-3 text-left text-[12px] font-semibold transition ${
                            active
                              ? 'border-brand-red bg-brand-red/[0.06] text-brand-red'
                              : 'border-brand-border bg-brand-bg text-brand-charcoal hover:border-brand-red/30'
                          }`}
                        >
                          <span className="leading-snug">{service}</span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p className="text-[12px] font-medium text-brand-red">
                      {errors.services.message}
                    </p>
                  )}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-3.5">
                  <div>
                    <h2 className="text-[17px] font-bold text-brand-black">
                      Vehicle Information
                    </h2>
                    <p className="text-[12px] text-brand-muted">
                      Tell us about the vehicle we&apos;ll be working on.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                        Year *
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={4}
                        placeholder="e.g. 2024"
                        {...register('vehicleYear')}
                        className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
                      />
                      {errors.vehicleYear && (
                        <p className="mt-1 text-[11px] text-brand-red">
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
                        placeholder="e.g. BMW"
                        {...register('vehicleMake')}
                        className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
                      />
                      {errors.vehicleMake && (
                        <p className="mt-1 text-[11px] text-brand-red">
                          {errors.vehicleMake.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                        Model *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. M3"
                        {...register('vehicleModel')}
                        className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
                      />
                      {errors.vehicleModel && (
                        <p className="mt-1 text-[11px] text-brand-red">
                          {errors.vehicleModel.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                        Trim
                      </label>
                      <input
                        type="text"
                        placeholder="Optional"
                        {...register('vehicleTrim')}
                        className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                      Vehicle Type *
                    </label>
                    <Select
                      value={watch('vehicleType') || ''}
                      onValueChange={(val) =>
                        setValue(
                          'vehicleType',
                          val as (typeof VEHICLE_TYPES)[number],
                          { shouldValidate: true }
                        )
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select vehicle type" />
                      </SelectTrigger>
                      <SelectContent>
                        {VEHICLE_TYPES.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <h2 className="text-[17px] font-bold text-brand-black">
                      Service Preferences
                    </h2>
                    <p className="text-[12px] text-brand-muted">
                      Customize options for your selected services.
                    </p>
                  </div>

                  {wantsTint && (
                    <div className="space-y-3 rounded-xl bg-brand-bg p-3">
                      <h3 className="text-[13px] font-bold text-brand-black">
                        Window Tint Preferences
                      </h3>
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-brand-charcoal">
                          Film Type
                        </label>
                        <Select
                          value={watch('tintFilmType') || ''}
                          onValueChange={(val) => setValue('tintFilmType', val)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Not sure yet" />
                          </SelectTrigger>
                          <SelectContent>
                            {TINT_FILM_OPTIONS.map((f) => (
                              <SelectItem key={f.id} value={f.name}>
                                {f.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold text-brand-charcoal">
                          Preferred VLT Shade
                        </label>
                        <Select
                          value={watch('tintShade') || ''}
                          onValueChange={(val) => setValue('tintShade', val)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Recommend a legal shade" />
                          </SelectTrigger>
                          <SelectContent>
                            {VLT_SHADE_OPTIONS.map((v) => (
                              <SelectItem key={v.vlt} value={`${v.label} (${v.description})`}>
                                {v.label} — {v.description}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  {wantsDetailing && (
                    <div className="space-y-3 rounded-xl bg-brand-bg p-3">
                      <h3 className="text-[13px] font-bold text-brand-black">
                        Detailing Package
                      </h3>
                      <Select
                        value={watch('detailingPackage') || ''}
                        onValueChange={(val) => setValue('detailingPackage', val)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a package (optional)" />
                        </SelectTrigger>
                        <SelectContent>
                          {DETAILING_PACKAGES.map((p) => (
                            <SelectItem key={p.id} value={p.name}>
                              {p.name} — {p.priceLabel}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <label className="flex items-center gap-2.5 text-[12px] font-medium text-brand-charcoal">
                        <input
                          type="checkbox"
                          {...register('detailingAddon')}
                          className="h-4 w-4 rounded accent-brand-red"
                        />
                        Add {DETAILING_ADDON.title} ({DETAILING_ADDON.priceLabel})
                      </label>
                    </div>
                  )}

                  {wantsPpf && (
                    <div className="space-y-2 rounded-xl bg-brand-bg p-3">
                      <h3 className="text-[13px] font-bold text-brand-black">
                        Protection Coverage
                      </h3>
                      <Select
                        value={watch('ppfCoverage') || ''}
                        onValueChange={(val) => setValue('ppfCoverage', val)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Not sure yet" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Full Front (Bumper, Hood, Mirrors)">
                            Full Front (Bumper, Hood, Mirrors)
                          </SelectItem>
                          <SelectItem value="Full Body PPF">Full Body PPF</SelectItem>
                          <SelectItem value="Ceramic Coating">Ceramic Coating</SelectItem>
                          <SelectItem value="Paint Correction + Ceramic">
                            Paint Correction + Ceramic
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                      Additional Preferences
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Any specific goals, concerns, or requests?"
                      {...register('additionalPreferences')}
                      className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3.5">
                  <div>
                    <h2 className="text-[17px] font-bold text-brand-black">
                      Contact Information
                    </h2>
                    <p className="text-[12px] text-brand-muted">
                      Where should we send your free estimate?
                    </p>
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      {...register('fullName')}
                      className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[11px] text-brand-red">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                      Phone Number *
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
                      Email Address *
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

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                      Preferred Contact Method
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['phone', 'text', 'email'] as const).map((method) => {
                        const active = watch('preferredContact') === method;
                        return (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setValue('preferredContact', method)}
                            className={`rounded-xl border py-2 text-[12px] font-semibold capitalize transition ${
                              active
                                ? 'border-brand-red bg-brand-red/10 text-brand-red'
                                : 'border-brand-border bg-brand-bg text-brand-charcoal'
                            }`}
                          >
                            {method}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-3.5">
                  <div>
                    <h2 className="text-[17px] font-bold text-brand-black">
                      Additional Information
                    </h2>
                    <p className="text-[12px] text-brand-muted">
                      Share any notes, optional photos, or a preferred date.
                    </p>
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                      Preferred Date (Optional)
                    </label>
                    <DatePicker
                      value={watch('preferredDate') || ''}
                      onChange={(val) => setValue('preferredDate', val)}
                      placeholder="Select preferred date..."
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Add any extra details about your vehicle or schedule..."
                      {...register('message')}
                      className="w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2.5 text-sm focus:border-brand-red focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-brand-black">
                      Photo Attachments (Optional)
                    </label>
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-brand-border bg-brand-bg px-4 py-4 text-[12px] font-semibold text-brand-charcoal hover:border-brand-red/40">
                      <Paperclip className="h-4 w-4 text-brand-red" />
                      <span>
                        {attachedFiles.length > 0
                          ? `${attachedFiles.length} file(s) attached`
                          : 'Tap to attach vehicle photos'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <p className="rounded-xl bg-brand-bg p-3 text-[11px] leading-relaxed text-brand-muted">
                    Note: Unless a live backend URL is configured, submitting
                    this form runs in demo mode so you can preview the full
                    confirmation flow without transmitting data.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex gap-2.5">
            {step > 0 && (
              <PrimaryButton
                variant="outline"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                icon={<ArrowLeft className="h-4 w-4" />}
              >
                Back
              </PrimaryButton>
            )}
            {step < STEPS.length - 1 ? (
              <PrimaryButton
                fullWidth
                onClick={handleNext}
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Next Step
              </PrimaryButton>
            ) : (
              <PrimaryButton
                fullWidth
                type="submit"
                loading={submitting}
              >
                REQUEST FREE QUOTE
              </PrimaryButton>
            )}
          </div>
        </form>
      </div>
    </MainLayout>
  );
}
