import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LoadingState } from '../components/common/LoadingState';

import Splash from '../pages/main/Splash';
import Onboarding from '../pages/main/Onboarding';
import Home from '../pages/main/Home';
import Services from '../pages/services/Services';
import Gallery from '../pages/gallery/Gallery';
import Reviews from '../pages/reviews/Reviews';
import Quote from '../pages/booking/Quote';

const WindowTinting = lazy(() => import('../pages/services/WindowTinting'));
const PaintProtection = lazy(() => import('../pages/services/PaintProtection'));
const AutoDetailing = lazy(() => import('../pages/services/AutoDetailing'));
const VehicleEnhancement = lazy(() => import('../pages/services/VehicleEnhancement'));
const TechRepair = lazy(() => import('../pages/services/TechRepair'));
const ServiceDetail = lazy(() => import('../pages/services/ServiceDetail'));
const GalleryDetail = lazy(() => import('../pages/gallery/GalleryDetail'));
const ReviewDetail = lazy(() => import('../pages/reviews/ReviewDetail'));
const Appointment = lazy(() => import('../pages/booking/Appointment'));
const MyBookings = lazy(() => import('../pages/booking/MyBookings'));
const BookingConfirmation = lazy(() => import('../pages/booking/BookingConfirmation'));
const About = lazy(() => import('../pages/info/About'));
const OurProcess = lazy(() => import('../pages/info/OurProcess'));
const Contact = lazy(() => import('../pages/info/Contact'));
const Location = lazy(() => import('../pages/info/Location'));
const FAQ = lazy(() => import('../pages/info/FAQ'));
const Privacy = lazy(() => import('../pages/info/Privacy'));
const Settings = lazy(() => import('../pages/info/Settings'));
const Profile = lazy(() => import('../pages/info/Profile'));

export function AppRouter() {
  return (
    <Suspense
      fallback={
        <div className="app-shell flex items-center justify-center">
          <LoadingState />
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/home" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/window-tinting" element={<WindowTinting />} />
        <Route path="/paint-protection" element={<PaintProtection />} />
        <Route path="/auto-detailing" element={<AutoDetailing />} />
        <Route path="/vehicle-enhancement" element={<VehicleEnhancement />} />
        <Route path="/tech-repair" element={<TechRepair />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery/:id" element={<GalleryDetail />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/reviews/:id" element={<ReviewDetail />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/booking-confirmation" element={<BookingConfirmation />} />
        <Route path="/about" element={<About />} />
        <Route path="/our-process" element={<OurProcess />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/location" element={<Location />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Suspense>
  );
}
