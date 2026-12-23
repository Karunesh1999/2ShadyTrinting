import type { ReactNode } from 'react';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-brand-border bg-brand-surface px-6 py-10 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-bg text-brand-muted">
        {icon ?? <SearchX className="h-6 w-6" />}
      </div>
      <h3 className="text-[15px] font-bold text-brand-black">{title}</h3>
      <p className="mt-1 max-w-[260px] text-[13px] text-brand-muted">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
