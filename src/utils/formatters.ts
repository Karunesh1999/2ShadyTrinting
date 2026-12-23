import { format, isSunday, isSaturday, parseISO } from 'date-fns';

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  try {
    return format(parseISO(isoDate), 'EEEE, MMM d, yyyy');
  } catch {
    return isoDate;
  }
}

export function isDateClosed(isoDate: string): boolean {
  if (!isoDate) return false;
  try {
    return isSunday(parseISO(isoDate));
  } catch {
    return false;
  }
}

export function isDateSaturday(isoDate: string): boolean {
  if (!isoDate) return false;
  try {
    return isSaturday(parseISO(isoDate));
  } catch {
    return false;
  }
}

export function formatPhoneDisplay(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  if (digits.length < 4) return digits;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}
