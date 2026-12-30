/**
 * ============================================================
 * FRONTEND APP - ROOT COMPONENT
 * ============================================================
 * Purpose: Main router configuration for the public-facing
 * Next Level Game arcade website.
 * ============================================================
 */

import React, { lazy } from 'react';
// Each page's code loads only when someone opens it (see Layout's Suspense),
// so the first visit downloads far less JavaScript.
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ScrollToTop } from '../components/ScrollToTop';
import { Layout } from '../components/Layout';
import { Home } from '../pages/HomePage/HomePage';
const Services = lazy(() => import('../pages/ServicesPage/ServicesPage').then((m) => ({ default: m.Services })));
const Catalog = lazy(() => import('../pages/CatalogPage/CatalogPage').then((m) => ({ default: m.Catalog })));
const Sponsorship = lazy(() => import('../pages/SponsorshipPage/SponsorshipPage').then((m) => ({ default: m.Sponsorship })));
const BuildYourEvent = lazy(() => import('../pages/BuildEventPage/BuildEventPage').then((m) => ({ default: m.BuildYourEvent })));
const ProductDetails = lazy(() => import('../pages/ProductDetailsPage/ProductDetailsPage').then((m) => ({ default: m.ProductDetails })));
const AboutUs = lazy(() => import('../pages/AboutPage/AboutPage').then((m) => ({ default: m.AboutUs })));
const ArcadeRental = lazy(() => import('../pages/landing/ArcadeRentalPage').then((m) => ({ default: m.ArcadeRental })));
const BuyMachines = lazy(() => import('../pages/landing/BuyMachinesPage').then((m) => ({ default: m.BuyMachines })));
const FestivalSupply = lazy(() => import('../pages/landing/FestivalSupplyPage').then((m) => ({ default: m.FestivalSupply })));
const RevenueShare = lazy(() => import('../pages/landing/RevenueSharePage').then((m) => ({ default: m.RevenueShare })));
const CustomGamesPage = lazy(() => import('../pages/landing/CustomGamesPage').then((m) => ({ default: m.CustomGamesPage })));
const ReviewPage = lazy(() => import('../pages/ReviewPage/ReviewPage').then((m) => ({ default: m.ReviewPage })));
const UniversityEvents = lazy(() => import('../pages/landing/UniversityEventsPage').then((m) => ({ default: m.UniversityEvents })));
const SchoolEvents = lazy(() => import('../pages/landing/SchoolEventsPage').then((m) => ({ default: m.SchoolEvents })));
const StoreOpenings = lazy(() => import('../pages/landing/StoreOpeningsPage').then((m) => ({ default: m.StoreOpenings })));
const BirthdayParties = lazy(() => import('../pages/landing/BirthdayPartiesPage').then((m) => ({ default: m.BirthdayParties })));
const NgoEvents = lazy(() => import('../pages/landing/NgoEventsPage').then((m) => ({ default: m.NgoEvents })));
const TripoliArea = lazy(() => import('../pages/landing/TripoliAreaPage').then((m) => ({ default: m.TripoliArea })));
const KouraArea = lazy(() => import('../pages/landing/KouraAreaPage').then((m) => ({ default: m.KouraArea })));
const BeirutArea = lazy(() => import('../pages/landing/BeirutAreaPage').then((m) => ({ default: m.BeirutArea })));
const CoastArea = lazy(() => import('../pages/landing/CoastAreaPage').then((m) => ({ default: m.CoastArea })));
const ArabicHome = lazy(() => import('../pages/landing/ArabicHomePage').then((m) => ({ default: m.ArabicHome })));
const NotFound = lazy(() => import('../pages/NotFoundPage/NotFoundPage').then((m) => ({ default: m.NotFound })));

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/services" element={<Services />} />
          {/* Service detail pages — one search intent each */}
          <Route path="/services/arcade-rental" element={<ArcadeRental />} />
          <Route path="/services/buy-arcade-machines" element={<BuyMachines />} />
          <Route path="/services/festival-supply" element={<FestivalSupply />} />
          <Route path="/services/revenue-share" element={<RevenueShare />} />
          <Route path="/services/custom-games" element={<CustomGamesPage />} />
          {/* Event-type pages — one audience each */}
          <Route path="/events/universities" element={<UniversityEvents />} />
          <Route path="/events/schools" element={<SchoolEvents />} />
          <Route path="/events/store-openings" element={<StoreOpenings />} />
          <Route path="/events/birthdays" element={<BirthdayParties />} />
          <Route path="/events/ngo" element={<NgoEvents />} />
          {/* Area pages — only where there is recorded work */}
          <Route path="/areas/tripoli" element={<TripoliArea />} />
          <Route path="/areas/koura" element={<KouraArea />} />
          <Route path="/areas/beirut" element={<BeirutArea />} />
          <Route path="/areas/jounieh-batroun" element={<CoastArea />} />
          <Route path="/ar" element={<ArabicHome />} />
          <Route path="/sponsorship" element={<Sponsorship />} />
          <Route path="/build-your-event" element={<BuildYourEvent />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}