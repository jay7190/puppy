import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, CheckCircle2, Award } from 'lucide-react';

export default function PuppyCard({ puppy, onEnquire }) {
  const isAvailable = puppy.status === 'Available';
  const isReserved = puppy.status === 'Reserved';

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-sand-200/80 hover:border-gold-300 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        <img
          src={puppy.image || puppy.primary_image}
          alt={puppy.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Status badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-md uppercase tracking-wider ${
              isAvailable
                ? 'bg-emerald-500/90 text-white'
                : isReserved
                ? 'bg-amber-500/90 text-white'
                : 'bg-slate-600/90 text-white'
            }`}
          >
            {puppy.status}
          </span>
          {puppy.hypoallergenic && (
            <span className="bg-sand-900/80 text-gold-300 text-[11px] font-medium px-2 py-0.5 rounded-full shadow backdrop-blur-sm">
              Hypoallergenic
            </span>
          )}
        </div>

        {/* Price tag */}
        <div className="absolute bottom-3 right-3 bg-sand-900/90 text-white backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-sand-700/50">
          <span className="text-[10px] uppercase text-sand-300 tracking-wider block font-semibold leading-none">
            Adoption Fee
          </span>
          <span className="font-serif font-bold text-gold-400 text-base">
            AED {Number(puppy.price_aed).toLocaleString()}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gold-600 uppercase tracking-wider">
              {puppy.breed_name}
            </span>
            <span className="text-xs text-slate-500">
              {puppy.gender} • {puppy.age_weeks} Weeks
            </span>
          </div>

          <h3 className="font-serif text-xl font-bold text-sand-900 group-hover:text-gold-600 transition-colors">
            {puppy.name}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 mb-3 leading-relaxed">
            {puppy.description}
          </p>

          {/* Health check icons */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-sand-100 text-[11px] text-slate-600">
            <span className="flex items-center gap-1 bg-sand-50 px-2 py-1 rounded-md">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Microchipped
            </span>
            <span className="flex items-center gap-1 bg-sand-50 px-2 py-1 rounded-md">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Vet Certified
            </span>
            <span className="flex items-center gap-1 bg-sand-50 px-2 py-1 rounded-md">
              <Award className="w-3.5 h-3.5 text-gold-500" /> UAE Passport
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-3">
          <Link
            to={`/puppies/${puppy.id}`}
            className="text-center py-2 px-3 text-xs font-semibold rounded-xl border border-sand-300 text-slate-700 hover:bg-sand-50 hover:border-slate-400 transition-colors"
          >
            View Details
          </Link>
          <button
            onClick={() => onEnquire && onEnquire(puppy)}
            disabled={!isAvailable}
            className={`py-2 px-3 text-xs font-semibold rounded-xl transition-all ${
              isAvailable
                ? 'bg-gold-500 hover:bg-gold-600 text-white shadow-sm'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isAvailable ? 'Enquire Now' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
}
