import type { AppointmentFormData, BookingStatus, SavedBooking, SubmissionResult } from '../types/booking';

const BOOKINGS_STORAGE_KEY = '2shady_bookings_v1';

const DEFAULT_DEMO_BOOKINGS: SavedBooking[] = [
  {
    id: 'demo-booking-1',
    referenceId: '2S-2026-4812',
    service: 'Car Window Tinting',
    vehicleYear: '2023',
    vehicleMake: 'BMW',
    vehicleModel: 'M340i',
    preferredDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    preferredTime: '10:00 AM',
    fullName: 'Jordan Davis',
    phone: '(508) 555-0194',
    email: 'jordan.davis@example.com',
    notes: 'Ceramic 35% all around',
    status: 'Confirmed',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
];

export function getBookings(): SavedBooking[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(DEFAULT_DEMO_BOOKINGS));
      return DEFAULT_DEMO_BOOKINGS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBooking(
  data: AppointmentFormData,
  result: SubmissionResult
): SavedBooking {
  const bookings = getBookings();
  const newBooking: SavedBooking = {
    ...data,
    id: `booking-${Date.now()}`,
    referenceId: result.referenceId,
    status: 'Pending',
    createdAt: result.submittedAt || new Date().toISOString(),
  };
  const updated = [newBooking, ...bookings];
  try {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota errors
  }
  return newBooking;
}

export function updateBookingStatus(id: string, status: BookingStatus): SavedBooking[] {
  const bookings = getBookings();
  const updated = bookings.map((b) => (b.id === id ? { ...b, status } : b));
  try {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage quota errors
  }
  return updated;
}
