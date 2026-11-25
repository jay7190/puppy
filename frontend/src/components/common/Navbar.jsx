import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X, Phone, Sparkles, User } from 'lucide-react';
import siteConfig from '../../config/siteConfig';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Meet the Pups', path: '/puppies' },
    { name: 'Happy Families', path: '/happy-families' },
    { name: 'Gone Home', path: '/gone-home' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-cta-500 focus:text-white focus:rounded-md focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Top Banner Bar */}
      <div className="bg-brown-900 text-cream-200 text-xs py-2 px-4 border-b border-brown-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-apricot-400 font-medium">
              <Sparkles className="w-3.5 h-3.5" /> Dubai Municipality Compliant & Vet Certified
            </span>
            <span className="hidden md:inline text-brown-600">|</span>
            <span className="hidden md:inline text-brown-300">Viewing Lounge in Al Quoz, Dubai</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <a
              href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`}
              className="hover:text-apricot-400 transition-colors flex items-center gap-1"
            >
              <Phone className="w-3 h-3 text-apricot-400" /> {siteConfig.phone}
            </a>
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link to="/admin" className="text-apricot-400 font-bold hover:underline flex items-center gap-1">
                  <User className="w-3 h-3" /> Staff Portal ({user?.username})
                </Link>
                <button onClick={logout} className="text-brown-400 hover:text-white underline">
                  Sign out
                </button>
              </div>
            ) : (
              <Link to="/admin/login" className="text-brown-400 hover:text-cream-200 transition-colors">
                Staff Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-30 bg-cream-100/95 backdrop-blur-md border-b border-brown-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-cta-500 rounded-xl p-1">
            <div className="w-11 h-11 rounded-2xl bg-brown-900 flex items-center justify-center text-apricot-400 shadow-md group-hover:scale-105 transition-transform">
              <Heart className="w-6 h-6 fill-apricot-500 stroke-apricot-500" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-brown-900 group-hover:text-cta-500 transition-colors">
                PawNest<span className="text-cta-500 font-sans font-medium text-lg ml-1">Dubai</span>
              </span>
              <p className="text-[10px] tracking-widest uppercase text-brown-500 font-semibold">
                {siteConfig.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-cta-500 relative py-2 focus:outline-none focus:ring-2 focus:ring-cta-500 rounded-lg px-1 ${
                  isActive(link.path)
                    ? 'text-cta-500 font-bold'
                    : 'text-brown-700'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-cta-500 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Primary CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/puppies"
              className="bg-cta-500 hover:bg-cta-600 text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-2 focus:outline-none focus:ring-4 focus:ring-cta-500/30"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Adopt a Puppy</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl text-brown-800 hover:bg-apricot-50 focus:outline-none focus:ring-2 focus:ring-cta-500"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="lg:hidden bg-cream-100 border-b border-brown-200 px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-apricot-100 text-cta-600 font-bold'
                    : 'text-brown-800 hover:bg-cream-200'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                to="/puppies"
                onClick={() => setIsOpen(false)}
                className="w-full text-center block bg-cta-500 hover:bg-cta-600 text-white font-bold py-3 rounded-xl shadow"
              >
                Browse Puppies in Dubai (AED)
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
