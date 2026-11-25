import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Phone, Mail, Clock, ShieldCheck, MessageCircle, ArrowRight } from 'lucide-react';
import siteConfig from '../../config/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-brown-900 text-cream-200 pt-16 pb-24 sm:pb-12 border-t border-brown-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-apricot-500/20 border border-apricot-500/40 flex items-center justify-center text-apricot-400">
                <Heart className="w-5 h-5 fill-apricot-400" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                PawNest<span className="text-cta-500 font-sans ml-1 text-lg">Dubai</span>
              </span>
            </div>
            <p className="text-xs text-cream-300 leading-relaxed">
              Dubai's premium ethical puppy adoption hub. Every companion is family, raised in compliant environments with registered microchips, vet clearances, and transparent AED pricing.
            </p>
            <div className="pt-2">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello PawNest Dubai, I am inquiring about adopting a puppy.")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3.5 py-2 rounded-xl transition-colors font-medium shadow-sm"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp VIP Concierge
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-semibold text-base tracking-wide">Explore Sanctuary</h4>
            <ul className="space-y-2 text-xs text-cream-300">
              <li>
                <Link to="/puppies" className="hover:text-apricot-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-cta-500" /> Available Puppies (AED)
                </Link>
              </li>
              <li>
                <Link to="/happy-families" className="hover:text-apricot-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-cta-500" /> Happy Families Gallery
                </Link>
              </li>
              <li>
                <Link to="/gone-home" className="hover:text-apricot-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-cta-500" /> Gone Home (Adopted)
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-apricot-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-cta-500" /> 3-Step Adoption Journey
                </Link>
              </li>
              <li>
                <Link to="/how-it-works#delivery" className="hover:text-apricot-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-cta-500" /> White-Glove UAE Delivery
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-apricot-400 transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-cta-500" /> FAQ & Health Guarantee
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Breeds */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-semibold text-base tracking-wide">Popular Breeds</h4>
            <ul className="space-y-2 text-xs text-cream-300">
              {siteConfig.shortcutBreeds.map((breed) => (
                <li key={breed.slug}>
                  <Link to={`/puppies?breed=${breed.slug}`} className="hover:text-apricot-400 transition-colors">
                    {breed.name} Puppies
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom & Clinic */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-semibold text-base tracking-wide">Sanctuary Lounge</h4>
            <ul className="space-y-2.5 text-xs text-cream-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-apricot-400 mt-0.5 shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-apricot-400 shrink-0" />
                <span>{siteConfig.phone} / {siteConfig.whatsappDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-apricot-400 shrink-0" />
                <span>{siteConfig.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-apricot-400 shrink-0" />
                <span>{siteConfig.openingHours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal & Compliance Bottom Bar */}
        <div className="pt-8 border-t border-brown-800 text-xs text-brown-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-cream-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Compliant with Dubai Municipality Animal Welfare Regulations & MOCCAE Standards.</span>
          </div>
          <div>
            © {new Date().getFullYear()} {siteConfig.businessName} FZ-LLC. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
