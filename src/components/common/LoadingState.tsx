import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = 'Loading...' }: LoadingStateProps) {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 text-brand-muted">
      <Loader2 className="h-6 w-6 animate-spin text-brand-red" />
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
}
