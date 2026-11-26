import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import MobileBottomBar from './components/common/MobileBottomBar';
import IntroCurtain from './components/common/IntroCurtain';
import ErrorBoundary from './components/common/ErrorBoundary';

// Route-level code-splitting with React.lazy
const HomePage = lazy(() => import('./pages/HomePage'));
const PuppiesPage = lazy(() => import('./pages/PuppiesPage'));
const PuppyDetailPage = lazy(() => import('./pages/PuppyDetailPage'));
const HappyFamiliesPage = lazy(() => import('./pages/HappyFamiliesPage'));
const GoneHomePage = lazy(() => import('./pages/GoneHomePage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

// Admin Pages
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));

function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-cta-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 space-y-4">
      <span className="text-cta-500 font-serif text-6xl font-bold">404</span>
      <h1 className="font-serif text-3xl font-bold text-brown-900">Page Not Found</h1>
      <p className="text-xs text-brown-600 max-w-sm">
        The companion or page you are looking for does not exist or may have been homed.
      </p>
      <Link
        to="/"
        className="bg-cta-500 hover:bg-cta-600 text-white font-bold text-xs px-6 py-3 rounded-full shadow transition-all"
      >
        Return to PawNest Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#2A170E] selection:bg-[#F2BE6B] selection:text-[#2A170E]">
        <IntroCurtain />
        <Navbar />
        
        <div id="main-content" className="flex-1 pt-[var(--header-h)]">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public Pages */}
              <Route path="/" element={<HomePage />} />
              <Route path="/puppies" element={<PuppiesPage />} />
              <Route path="/puppies/:slug" element={<PuppyDetailPage />} />
              <Route path="/happy-families" element={<HappyFamiliesPage />} />
              <Route path="/gone-home" element={<GoneHomePage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Admin Management Routes */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin-portal" element={<AdminDashboardPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />

              {/* 404 Fallback */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </div>

        <Footer />
        <FloatingWhatsApp />
        <MobileBottomBar />
      </div>
    </ErrorBoundary>
  );
}
