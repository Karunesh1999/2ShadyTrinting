import type {
  AppointmentFormData,
  QuoteFormData,
  SubmissionResult,
} from '../types/booking';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)
  ?.trim()
  .replace(/\/$/, '');

function createDemoReference(prefix: string): string {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${rand}`;
}

async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function submitQuoteRequest(
  payload: QuoteFormData
): Promise<SubmissionResult> {
  if (API_BASE_URL) {
    const res = await fetch(`${API_BASE_URL}/quotes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error('Unable to submit quote request. Please call us directly.');
    }
    const data = (await res.json()) as Partial<SubmissionResult>;
    return {
      success: true,
      mode: 'live',
      referenceId: data.referenceId ?? createDemoReference('QT'),
      message:
        data.message ??
        'Your quote request has been received. Our team will reach out shortly.',
      submittedAt: new Date().toISOString(),
    };
  }

  await delay(850);
  return {
    success: true,
    mode: 'demo',
    referenceId: createDemoReference('DEMO-QT'),
    message:
      'Demo mode: no backend server is connected yet, so this quote request was not transmitted to 2Shady Tinting. Please call (617) 828-0887 or email sales@2shadytinting.com for a real quote.',
    submittedAt: new Date().toISOString(),
  };
}

export async function submitAppointmentRequest(
  payload: AppointmentFormData
): Promise<SubmissionResult> {
  if (API_BASE_URL) {
    const res = await fetch(`${API_BASE_URL}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(
        'Unable to submit appointment request. Please call us directly.'
      );
    }
    const data = (await res.json()) as Partial<SubmissionResult>;
    return {
      success: true,
      mode: 'live',
      referenceId: data.referenceId ?? createDemoReference('APT'),
      message:
        data.message ??
        'Appointment request received. We will confirm by phone or email within 24 hours.',
      submittedAt: new Date().toISOString(),
    };
  }

  await delay(850);
  return {
    success: true,
    mode: 'demo',
    referenceId: createDemoReference('DEMO-APT'),
    message:
      'Demo mode: this appointment request is shown for preview only and has not been sent to 2Shady Tinting. Call (617) 828-0887 to confirm a real slot.',
    submittedAt: new Date().toISOString(),
  };
}

export const IS_LIVE_API = Boolean(API_BASE_URL);
