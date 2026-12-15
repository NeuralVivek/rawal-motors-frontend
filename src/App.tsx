'use client';

import { useEffect, useRef } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { BrowserRouter, MemoryRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { WhatsAppButton } from './components/WhatsAppButton.tsx';
import { AuthProvider } from './context/AuthContext.tsx';
import { SiteProvider, useSite } from './context/SiteContext.tsx';
import { AdminPage } from './screens/AdminPage.tsx';
import { AccidentCarScrapBuyersPage } from './screens/AccidentCarScrapBuyersPage.tsx';
import { CarDetailPage } from './screens/CarDetailPage.tsx';
import { CategoryDetailPage } from './screens/CategoryDetailPage.tsx';
import { ContactPage } from './screens/ContactPage.tsx';
import { HomePage } from './screens/HomePage.tsx';
import { GurugramScrapBuyersPage } from './screens/GurugramScrapBuyersPage.tsx';
import { NewPartsPage } from './screens/NewPartsPage.tsx';
import { ProductDetailPage } from './screens/ProductDetailPage.tsx';
import { ProductsPage } from './screens/ProductsPage.tsx';
import { ScrapPurchasePage } from './screens/ScrapPurchasePage.tsx';
import { ScrapCarBuyersNearMePage } from './screens/ScrapCarBuyersNearMePage.tsx';
import { ServiceDetailPage } from './screens/ServiceDetailPage.tsx';
import { UsedPartsPage } from './screens/UsedPartsPage.tsx';
import type { SiteBootstrapData } from './types/index.ts';

function AnimatedMain() {
  const location = useLocation();
  const { applySeoPage } = useSite();
  const hasMounted = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    hasMounted.current = true;
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    applySeoPage('current');
  }, [location.pathname, location.search, applySeoPage]);

  return (
    <motion.main
      key={location.pathname}
      initial={hasMounted.current && !shouldReduceMotion ? { y: 6 } : false}
      animate={{ y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1"
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories/:slug" element={<CategoryDetailPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductDetailPage />} />
        <Route path="/cars/:slug" element={<CarDetailPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/used-parts" element={<UsedPartsPage />} />
        <Route path="/new-parts" element={<NewPartsPage />} />
        <Route path="/scrap-sell" element={<ScrapPurchasePage />} />
        <Route path="/scrap-car-buyers-near-me" element={<ScrapCarBuyersNearMePage />} />
        <Route path="/car-scrap-buyers-in-gurugram" element={<GurugramScrapBuyersPage />} />
        <Route path="/accident-car-scrap-buyers" element={<AccidentCarScrapBuyersPage />} />
        <Route path="/scrap-purchase" element={<Navigate to="/scrap-sell/" replace />} />
        <Route path="/car-scrap-buyers-in-delhi" element={<Navigate to="/scrap-sell/" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </motion.main>
  );
}

export default function App({
  initialSiteData,
  initialPath,
  siteOrigin,
}: {
  initialSiteData: SiteBootstrapData;
  initialPath: string;
  siteOrigin?: string;
}) {
  const content = (
    <AuthProvider>
      <SiteProvider initialData={initialSiteData} siteOrigin={siteOrigin}>
        <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-[#141619]">
          <Header />
          <AnimatedMain />
          <Footer />
          <WhatsAppButton />
        </div>
      </SiteProvider>
    </AuthProvider>
  );

  return (
    <MotionConfig reducedMotion="user">
      {typeof window === 'undefined' ? (
        <MemoryRouter initialEntries={[initialPath]}>{content}</MemoryRouter>
      ) : (
        <BrowserRouter>{content}</BrowserRouter>
      )}
    </MotionConfig>
  );
}
