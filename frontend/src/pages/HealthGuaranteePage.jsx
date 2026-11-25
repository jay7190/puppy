import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, FileText, CheckCircle2, AlertTriangle, Phone } from 'lucide-react';

export default function HealthGuaranteePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="bg-sand-900 text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl border border-sand-800 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-1.5 text-gold-400 text-xs font-bold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-4 h-4" /> Comprehensive Protection
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
          Our 1-Year Genetic Health Guarantee
        </h1>
        <p className="text-sand-300 text-sm max-w-2xl mx-auto leading-relaxed">
          We stand by the health, bloodline purity, and vitality of every puppy raised under the PawNest Dubai banner with a binding legal warranty.
        </p>
      </div>

      {/* Coverage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        
        <div className="bg-white p-8 rounded-3xl border border-sand-200 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-sand-900">What Is Covered</h3>
          <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              <span><strong>14-Day Viral Guarantee:</strong> Complete coverage against Parvovirus, Distemper, and Hepatitis upon handover.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              <span><strong>1-Year Congenital Guarantee:</strong> Life-threatening hereditary defects including severe hip dysplasia, congenital cardiac defects, and organ malformations.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              <span><strong>Veterinary Consultation:</strong> Free follow-up clinical examination at our partner Dubai veterinary hospital within 7 days of adoption.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-sand-200 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-gold-100 text-gold-600 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-xl font-bold text-sand-900">Official Documentation</h3>
          <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-gold-500 font-bold">✓</span>
              <span><strong>Official UAE Pet Passport:</strong> Stamped with all age-appropriate vaccines and deworming treatments.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gold-500 font-bold">✓</span>
              <span><strong>Dubai Municipality Microchip:</strong> Registered with the Dubai Central Veterinary Database.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gold-500 font-bold">✓</span>
              <span><strong>Health Certificate:</strong> Signed by a licensed UAE Ministry veterinarian prior to transfer.</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Adopter Responsibilities */}
      <div className="max-w-4xl mx-auto bg-sand-100 p-8 rounded-3xl border border-sand-200 space-y-4 text-xs text-slate-600">
        <h4 className="font-serif text-lg font-bold text-sand-900">Adopter Care Commitment</h4>
        <p className="leading-relaxed">
          To maintain the validity of your guarantee, adopters are requested to complete the puppy's final booster vaccination rounds according to the schedule in their UAE Pet Passport, provide quality nutrition, and maintain regular veterinary wellness checkups.
        </p>
      </div>

    </div>
  );
}
