# 2Shady Tinting & Detailing — Mobile Web App

A mobile-first customer-facing application for **2Shady Tinting & Detailing** (Brockton, MA), built with React 18, Vite, TypeScript, Tailwind CSS, React Router DOM, Lucide React, Framer Motion, React Hook Form + Zod, date-fns, and Sonner.

## Original Assets

All automotive photographs, the company logo, PPF install imagery, and workshop videos were downloaded directly from the official website (`https://www.2shadytinting.com/`) and stored under `public/assets/`. Centralized references live in `src/data/assets.ts`.

No stock photography (Unsplash, Pexels, Pixabay) or AI-generated car images are used.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Type check:

```bash
npm run lint
```

## Backend Integration (Optional)

By default, the quote request and appointment request forms run in **demo mode** and clearly inform the user that submissions are not transmitted to a live server.

To connect a live backend:

1. Copy `.env.example` to `.env`.
2. Set `VITE_API_BASE_URL` to your API base URL (e.g., `https://api.example.com`).
3. Implement the following endpoints:
   - `POST /quotes` — accepts `QuoteFormData`, returns `{ referenceId, message }`
   - `POST /appointments` — accepts `AppointmentFormData`, returns `{ referenceId, message }`

See `src/services/api.ts` and `src/types/booking.ts` for the exact TypeScript interfaces.

## Business Details

- **2Shady Tinting & Detailing**
- 516 Montello St Unit 1, Brockton, MA 02302
- Phone: (617) 828-0887
- Email: sales@2shadytinting.com
- Hours: Mon–Fri 9 AM–6 PM · Sat 10 AM–4 PM · Sun Closed
- Website: https://www.2shadytinting.com/
