import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import HomePage from './pages/HomePage';
import PuppiesPage from './pages/PuppiesPage';
import PuppyDetailPage from './pages/PuppyDetailPage';
import AboutPage from './pages/AboutPage';
import AdoptionProcessPage from './pages/AdoptionProcessPage';
import HealthGuaranteePage from './pages/HealthGuaranteePage';
import ContactPage from './pages/ContactPage';

// Admin Pages
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 space-y-4">
      <span className="text-gold-500 font-serif text-6xl font-bold">404</span>
      <h1 className="font-serif text-2xl font-bold text-sand-900">Page Not Found</h1>
      <p className="text-xs text-slate-500 max-w-sm">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="bg-gold-500 hover:bg-gold-600 text-white font-medium text-xs px-6 py-2.5 rounded-full shadow transition-all"
      >
        Return to PawNest Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-sand-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/puppies" element={<PuppiesPage />} />
          <Route path="/puppies/:id" element={<PuppyDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/process" element={<AdoptionProcessPage />} />
          <Route path="/health-guarantee" element={<HealthGuaranteePage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin Routes */}
          <Route path="/admin-portal/login" element={<AdminLoginPage />} />
          <Route path="/admin-portal" element={<AdminDashboardPage />} />

          {/* Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
