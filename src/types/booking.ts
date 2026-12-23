export type PreferredContactMethod = 'phone' | 'email' | 'text';

export interface QuoteFormData {
  services: string[];
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleTrim: string;
  vehicleType: 'Sedan / Coupe' | 'SUV / Crossover' | 'Truck' | 'Van' | 'Other';
  tintFilmType?: string;
  tintShade?: string;
  detailingPackage?: string;
  detailingAddon?: boolean;
  ppfCoverage?: string;
  additionalPreferences?: string;
  fullName: string;
  phone: string;
  email: string;
  preferredContact: PreferredContactMethod;
  message?: string;
  preferredDate?: string;
  attachmentNames?: string[];
}

export interface AppointmentFormData {
  service: string;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  preferredDate: string;
  preferredTime: string;
  fullName: string;
  phone: string;
  email: string;
  notes?: string;
}

export interface SubmissionResult {
  success: boolean;
  mode: 'live' | 'demo';
  referenceId: string;
  message: string;
  submittedAt: string;
}

export type BookingStatus =
  | 'Pending'
  | 'Confirmed'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

export interface SavedBooking extends AppointmentFormData {
  id: string;
  referenceId: string;
  status: BookingStatus;
  createdAt: string;
}
