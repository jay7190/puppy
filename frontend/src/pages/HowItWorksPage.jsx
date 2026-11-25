import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  CheckCircle2, Truck, ShieldCheck, Heart, MapPin, 
  Calendar, Clock, Sparkles, Award, ArrowRight 
} from 'lucide-react';
import siteConfig from '../config/siteConfig';
import SEOHead from '../components/common/SEOHead';

export default function HowItWorksPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const elem = document.querySelector(location.hash);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      <SEOHead
        title="How It Works"
        description="Learn about the PawNest 3-step adoption journey and our climate-controlled white-glove pet delivery service across all 7 Emirates."
      />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-cta-500">
          Transparent & Thoughtful
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brown-900">
          How Adoption Works at PawNest
        </h1>
        <p className="text-brown-600 text-xs sm:text-sm leading-relaxed">
          From the moment you browse our catalog to the day your puppy is comfortably home, we maintain complete transparency, clinical standards, and personal care.
        </p>
      </div>

      {/* 3-Step Journey */}
      <div className="max-w-4xl mx-auto space-y-6">
        {[
          {
            step: "01",
            title: "Discover Your Companion Online",
            subtitle: "Browse photos, videos, origin types, and transparent AED fees",
            desc: "Explore our real-time catalog of available puppies. Filter by breed, size, and origin (showroom local vs imported). Once a puppy catches your heart, submit an online enquiry or message our concierge directly on WhatsApp.",
          },
          {
            step: "02",
            title: "Private Lounge Meet & Bonding Session",
            subtitle: "Visit our peaceful Al Quoz sanctuary lounge",
            desc: "Spend unhurried, private time bonding with your puppy in our clean, air-conditioned playrooms. Our staff and veterinary partners will answer every question regarding feeding, training, and routine care.",
          },
          {
            step: "03",
            title: "Veterinary Clearance & Handover",
            subtitle: "42-point clinical inspection, microchip, and luxury starter kit",
            desc: "Before your puppy departs, a licensed UAE veterinarian performs a final wellness examination, updates the official UAE pet passport, and confirms microchip registration with Dubai Municipality.",
          },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl border border-brown-100 shadow-soft flex flex-col md:flex-row gap-6 items-start">
            <div className="w-14 h-14 rounded-2xl bg-brown-900 text-apricot-400 flex items-center justify-center font-serif text-2xl font-bold shrink-0">
              {item.step}
            </div>
            <div className="space-y-2 flex-1">
              <h3 className="font-serif text-xl font-bold text-brown-900">{item.title}</h3>
              <p className="text-xs font-bold text-cta-500">{item.subtitle}</p>
              <p className="text-xs text-brown-600 leading-relaxed pt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* SPECIFIC #DELIVERY ANCHOR SECTION */}
      <section id="delivery" className="bg-cream-200/80 p-8 sm:p-14 rounded-3xl border border-brown-200 max-w-5xl mx-auto space-y-8 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-cta-600 text-xs font-bold uppercase tracking-wider">
              <Truck className="w-4 h-4" /> White-Glove UAE Logistics
            </div>
            <h2 className="font-serif text-3xl font-bold text-brown-900">
              Climate-Controlled Delivery Across All 7 Emirates
            </h2>
            <p className="text-xs sm:text-sm text-brown-700 max-w-2xl leading-relaxed">
              We understand the UAE heat. Every puppy traveling to Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Umm Al Quwain, or Fujairah travels in a dedicated, air-conditioned luxury vehicle attended by a certified animal handler.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-white p-6 rounded-2xl border border-brown-100 shadow-sm space-y-2">
            <Clock className="w-6 h-6 text-cta-500 mb-2" />
            <h4 className="font-serif font-bold text-base text-brown-900">Rapid Handover</h4>
            <p className="text-xs text-brown-600 leading-relaxed">
              Showroom local puppies can be delivered directly to your doorstep within 24 to 48 hours of reservation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brown-100 shadow-sm space-y-2">
            <ShieldCheck className="w-6 h-6 text-cta-500 mb-2" />
            <h4 className="font-serif font-bold text-base text-brown-900">Doorstep Consultation</h4>
            <p className="text-xs text-brown-600 leading-relaxed">
              Our handler introduces the puppy to your family and conducts a full review of vaccination dates and dietary schedules.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brown-100 shadow-sm space-y-2">
            <Sparkles className="w-6 h-6 text-cta-500 mb-2" />
            <h4 className="font-serif font-bold text-base text-brown-900">Luxury Starter Kit</h4>
            <p className="text-xs text-brown-600 leading-relaxed">
              Includes premium food, mother-scented blanket, orthopedic bed, stainless bowls, leash, and training pads.
            </p>
          </div>
        </div>
      </section>

      {/* Action Footer */}
      <div className="text-center pt-4">
        <Link
          to="/puppies"
          className="bg-cta-500 hover:bg-cta-600 text-white font-bold text-xs px-8 py-3.5 rounded-full shadow-md transition-colors"
        >
          Find Your Companion Now
        </Link>
      </div>
    </div>
  );
}
