import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search services...',
  ariaLabel = 'Search',
}: SearchBarProps) {
  return (
    <div className="relative">
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
        aria-hidden="true"
      />
      <input
        type="text"
        inputMode="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded-card border border-brand-border bg-brand-surface py-3 pl-10 pr-10 text-sm text-brand-black placeholder:text-brand-muted/80 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/15"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-brand-muted hover:bg-neutral-100 hover:text-brand-black"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
