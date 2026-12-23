import { Check } from 'lucide-react';

interface FormStepperProps {
  steps: string[];
  currentStep: number;
}

export function FormStepper({ steps, currentStep }: FormStepperProps) {
  return (
    <div className="rounded-card border border-brand-border bg-brand-surface p-3 shadow-card">
      <div className="flex items-center justify-between gap-1">
        {steps.map((label, index) => {
          const completed = index < currentStep;
          const active = index === currentStep;
          return (
            <div key={label} className="flex flex-1 flex-col items-center">
              <div className="flex w-full items-center">
                {index > 0 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors ${
                      index <= currentStep ? 'bg-brand-red' : 'bg-brand-border'
                    }`}
                  />
                )}
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                    completed
                      ? 'bg-brand-success text-white'
                      : active
                      ? 'bg-brand-red text-white shadow-sm'
                      : 'bg-brand-bg text-brand-muted'
                  }`}
                >
                  {completed ? <Check className="h-3.5 w-3.5" /> : index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors ${
                      index < currentStep ? 'bg-brand-red' : 'bg-brand-border'
                    }`}
                  />
                )}
              </div>
              <span
                className={`mt-1 text-center text-[10px] font-semibold leading-tight ${
                  active ? 'text-brand-red' : 'text-brand-muted'
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
