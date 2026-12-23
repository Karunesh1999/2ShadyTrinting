import { z } from 'zod';
import { isDateClosed } from './formatters';

const phoneRegex = /^(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;

export const quoteSchema = z.object({
  services: z.array(z.string()).min(1, 'Please select at least one service.'),
  vehicleYear: z
    .string()
    .trim()
    .regex(/^\d{4}$/, 'Enter a valid 4-digit year (e.g., 2024).'),
  vehicleMake: z.string().trim().min(1, 'Enter your vehicle make.'),
  vehicleModel: z.string().trim().min(1, 'Enter your vehicle model.'),
  vehicleTrim: z.string().trim(),
  vehicleType: z.enum([
    'Sedan / Coupe',
    'SUV / Crossover',
    'Truck',
    'Van',
    'Other',
  ]),
  tintFilmType: z.string().optional(),
  tintShade: z.string().optional(),
  detailingPackage: z.string().optional(),
  detailingAddon: z.boolean().optional(),
  ppfCoverage: z.string().optional(),
  additionalPreferences: z.string().optional(),
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Enter a valid 10-digit US phone number.'),
  email: z.string().trim().email('Enter a valid email address.'),
  preferredContact: z.enum(['phone', 'email', 'text']),
  message: z.string().optional(),
  preferredDate: z.string().optional(),
  attachmentNames: z.array(z.string()).optional(),
});

export const appointmentSchema = z.object({
  service: z.string().min(1, 'Please select a service.'),
  vehicleYear: z
    .string()
    .trim()
    .regex(/^\d{4}$/, 'Enter a valid 4-digit year.'),
  vehicleMake: z.string().trim().min(1, 'Enter vehicle make.'),
  vehicleModel: z.string().trim().min(1, 'Enter vehicle model.'),
  preferredDate: z
    .string()
    .min(1, 'Please select a preferred date.')
    .refine((d) => !isDateClosed(d), {
      message: 'We are closed on Sundays. Please choose Monday–Saturday.',
    }),
  preferredTime: z.string().min(1, 'Please select a preferred time.'),
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Enter a valid 10-digit US phone number.'),
  email: z.string().trim().email('Enter a valid email address.'),
  notes: z.string().optional(),
});
