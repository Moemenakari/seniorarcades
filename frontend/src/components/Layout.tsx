import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { CookieConsent } from './CookieConsent';

export function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Outlet />
      </Suspense>
      <Footer />
      <CookieConsent />
    </div>
  );
}
