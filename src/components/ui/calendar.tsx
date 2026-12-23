import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'flex flex-col space-y-3',
        month: 'space-y-3',
        month_caption: 'relative flex items-center justify-center pt-1',
        caption_label: 'text-[13px] font-bold text-brand-black',
        nav: 'flex items-center justify-between',
        button_previous:
          'absolute left-1 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-brand-border bg-brand-surface text-brand-charcoal hover:bg-brand-bg',
        button_next:
          'absolute right-1 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-brand-border bg-brand-surface text-brand-charcoal hover:bg-brand-bg',
        month_grid: 'w-full border-collapse space-y-1',
        weekdays: 'flex',
        weekday: 'w-8 text-center text-[11px] font-semibold text-brand-muted',
        week: 'mt-1.5 flex w-full',
        day: 'relative h-8 w-8 p-0 text-center text-[12px] focus-within:relative focus-within:z-20',
        day_button:
          'inline-flex h-8 w-8 items-center justify-center rounded-lg font-medium text-brand-black transition-colors hover:bg-brand-bg aria-selected:bg-brand-red aria-selected:font-bold aria-selected:text-white',
        selected:
          'bg-brand-red text-white rounded-lg hover:bg-brand-red hover:text-white',
        today: 'bg-brand-bg font-bold text-brand-red rounded-lg',
        outside: 'text-brand-muted/50',
        disabled: 'text-brand-muted/40 pointer-events-none',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === 'left' ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
      {...props}
    />
  );
}
