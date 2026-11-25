import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, Award, Sparkles, MapPin, CheckCircle2, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Hero */}
      <div className="bg-sand-900 text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl border border-sand-800">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Our Mission & Heritage
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
            Elevating Ethical Canine Adoption Across the UAE
          </h1>
          <p className="text-sand-300 text-base leading-relaxed">
            Founded in Dubai with a singular purpose: to replace commercial puppy mills and unregulated pet sales with a transparent, luxury, and welfare-first adoption sanctuary.
          </p>
        </div>
      </div>

      {/* Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5 text-slate-600 text-sm leading-relaxed">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
            The PawNest Philosophy
          </span>
          <h2 className="font-serif text-3xl font-bold text-sand-900">
            Compassion, Quality & Dubai Municipality Compliance
          </h2>
          <p>
            For years, welcoming a healthy puppy in Dubai felt complicated and uncertain. Commercial brokers often operated without clinical veterinary records, clear pedigrees, or long-term health accountability.
          </p>
          <p>
            <strong>PawNest Dubai</strong> changed the narrative. Every companion in our care is nurtured in climate-controlled, hygienic nursery environments. We partner exclusively with certified ethical breeding sanctuaries and top-tier UAE veterinary hospitals like Dubai Central Veterinary Clinic.
          </p>
          <p>
            From socialization protocols to early leash readiness, our canine behavioral experts ensure that when your puppy steps through your door, they are emotionally confident, healthy, and ready to love.
          </p>

          <div className="pt-2 grid grid-cols-2 gap-4">
            <div className="p-4 bg-sand-100 rounded-2xl border border-sand-200">
              <span className="font-serif text-2xl font-bold text-sand-900 block">100%</span>
              <span className="text-xs text-slate-500">Ethical Sourcing Guarantee</span>
            </div>
            <div className="p-4 bg-sand-100 rounded-2xl border border-sand-200">
              <span className="font-serif text-2xl font-bold text-sand-900 block">500+</span>
              <span className="text-xs text-slate-500">Happy UAE Families Homed</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-sand-200">
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80"
              alt="Puppies playing together"
              className="w-full h-[450px] object-cover"
            />
          </div>
        </div>
      </div>

      {/* Pillars */}
      <div className="bg-sand-100 p-8 sm:p-12 rounded-3xl border border-sand-200">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-serif text-3xl font-bold text-sand-900">
            Our Core Guarantees to You
          </h2>
          <p className="text-slate-500 text-xs mt-1">
            Setting the benchmark for pet welfare across the Middle East.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-sand-200">
            <ShieldCheck className="w-8 h-8 text-gold-500 mb-3" />
            <h3 className="font-serif font-bold text-lg text-sand-900 mb-2">Zero Puppy Mills</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              We enforce strict audit inspections. We never support high-volume puppy farms, substandard cages, or unethical breeding practices.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-sand-200">
            <Award className="w-8 h-8 text-gold-500 mb-3" />
            <h3 className="font-serif font-bold text-lg text-sand-900 mb-2">1-Year Warranty</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every companion comes with our ironclad 12-month genetic warranty covering congenital disorders, backed by legal UAE contract.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-sand-200">
            <Users className="w-8 h-8 text-gold-500 mb-3" />
            <h3 className="font-serif font-bold text-lg text-sand-900 mb-2">Lifetime Support</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Adoption doesn't end at delivery. Our pet nutritionists and certified trainers remain at your disposal for the life of your companion.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
