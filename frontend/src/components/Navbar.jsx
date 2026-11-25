import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X, Phone, ShieldCheck, UserCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, adminUser, logout } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Puppies Catalog', path: '/puppies' },
    { name: 'Adoption Process', path: '/process' },
    { name: 'Health Guarantee', path: '/health-guarantee' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top UAE Luxury Announcement Bar */}
      <div className="bg-sand-900 text-sand-200 text-xs py-2 px-4 border-b border-sand-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gold-400 font-medium">
              <Sparkles className="w-3.5 h-3.5" /> Dubai Municipality Compliant & Vet Certified
            </span>
            <span className="hidden md:inline text-sand-400">|</span>
            <span className="hidden md:inline">VIP Viewing Lounge in Al Quoz, Dubai</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+97143992211" className="hover:text-gold-400 transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3 text-gold-500" /> +971 4 399 2211
            </a>
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link to="/admin-portal" className="text-gold-400 font-semibold hover:underline flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" /> Staff Portal ({adminUser?.username})
                </Link>
                <button onClick={logout} className="text-sand-400 hover:text-white text-xs underline">
                  Sign out
                </button>
              </div>
            ) : (
              <Link to="/admin-portal" className="text-sand-400 hover:text-sand-200 text-xs">
                Staff Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sand-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-sand-900 flex items-center justify-center text-gold-400 shadow-md group-hover:scale-105 transition-transform">
              <Heart className="w-6 h-6 fill-gold-500 stroke-gold-500" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-sand-900 group-hover:text-gold-600 transition-colors">
                PawNest<span className="text-gold-500 font-sans font-medium text-lg ml-1">Dubai</span>
              </span>
              <p className="text-[10px] tracking-widest uppercase text-slate-500 font-semibold">
                Ethical Puppy Sanctuary
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-gold-600 relative py-2 ${
                  isActive(link.path)
                    ? 'text-gold-600 font-semibold'
                    : 'text-slate-600'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Action CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/puppies"
              className="bg-gold-500 hover:bg-gold-600 text-white font-medium text-sm px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Adopt a Puppy</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-sand-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-sand-200 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-gold-50 text-gold-600 font-bold'
                    : 'text-slate-700 hover:bg-sand-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                to="/puppies"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center block bg-gold-500 hover:bg-gold-600 text-white font-medium py-3 rounded-xl shadow"
              >
                Find Your Puppy (AED)
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
