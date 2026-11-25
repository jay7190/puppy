import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Video } from 'lucide-react';
import siteConfig from '../../config/siteConfig';

export default function PuppyCard({ puppy, onEnquire }) {
  const isAvailable = puppy.status === 'available';
  const isReserved = puppy.status === 'reserved';
  const isSold = puppy.status === 'sold';

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-brown-200/70 shadow-soft hover:shadow-soft-hover hover:-translate-y-1 hover:rotate-[0.5deg] transition-all duration-300 group flex flex-col">
      
      {/* Image & Wash Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-apricot-200/60 p-2">
        <div className="w-full h-full rounded-2xl overflow-hidden relative">
          <img
            src={puppy.primary_image || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"}
            alt={`${puppy.name} - ${puppy.gender === 'male' ? 'Male' : 'Female'} ${puppy.breed_name} puppy in Dubai`}
            width="400"
            height="300"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Status & Origin Pills */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
            <span
              className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm uppercase tracking-wider backdrop-blur-md ${
                isAvailable
                  ? 'bg-emerald-600/90 text-white'
                  : isReserved
                  ? 'bg-amber-600/90 text-white'
                  : 'bg-brown-800/90 text-white'
              }`}
            >
              {isAvailable ? 'Available' : isReserved ? 'Reserved' : 'Gone Home'}
            </span>

            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cream-100/95 text-brown-800 shadow-sm backdrop-blur-sm border border-brown-200/50">
              {puppy.origin === 'local' ? 'Showroom Local' : 'Imported Companion'}
            </span>
          </div>

          {/* Video Icon Badge if available */}
          {puppy.has_video && (
            <div className="absolute top-2.5 right-2.5 bg-brown-900/85 text-white px-2 py-1 rounded-xl shadow backdrop-blur-sm flex items-center gap-1">
              <Video className="w-3.5 h-3.5 text-apricot-400" />
              <span className="font-hand text-[11px] text-apricot-300">with video</span>
            </div>
          )}

          {/* Adoption Fee Box */}
          <div className="absolute bottom-2.5 right-2.5 bg-brown-900/95 text-white px-3 py-1.5 rounded-2xl shadow-md border border-brown-700/60 backdrop-blur-md">
            <span className="text-[9px] uppercase tracking-wider text-cream-300 block font-semibold leading-none">
              Adoption Fee
            </span>
            <span className="font-serif font-bold text-apricot-400 text-sm">
              AED {Number(puppy.price_aed).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Card Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-brown-500 mb-1">
            <span className="font-bold text-cta-500 uppercase tracking-wider text-[11px]">
              {puppy.breed_name}
            </span>
            <span className="font-sans font-medium">
              {puppy.gender === 'male' ? 'Boy' : 'Girl'} • {puppy.age_months} Months
            </span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-brown-900 group-hover:text-cta-500 transition-colors">
            {puppy.name}
          </h3>

          <p className="text-xs text-brown-600 line-clamp-2 mt-1.5 mb-3 leading-relaxed">
            {puppy.description}
          </p>

          {/* Health Badges */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-brown-100 text-[11px] text-brown-700">
            <span className="flex items-center gap-1 bg-cream-200/90 px-2 py-0.5 rounded-md">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Microchipped
            </span>
            <span className="flex items-center gap-1 bg-cream-200/90 px-2 py-0.5 rounded-md">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Vet Clear
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-3">
          <Link
            to={`/puppies/${puppy.slug}`}
            aria-label={`Meet ${puppy.name}, ${puppy.age_months} month old ${puppy.breed_name}`}
            className="text-center py-2 px-3 text-xs font-semibold rounded-xl border border-brown-300 text-brown-800 hover:bg-cream-200 transition-colors focus-visible:ring-2 focus-visible:ring-cta-500 focus-visible:outline-none"
          >
            Meet {puppy.name}
          </Link>
          <button
            onClick={() => onEnquire && onEnquire(puppy)}
            disabled={!isAvailable}
            aria-label={isAvailable ? `Enquire about ${puppy.name}` : `${puppy.name} is ${puppy.status}`}
            className={`py-2 px-3 text-xs font-bold rounded-xl transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-cta-500 focus-visible:outline-none ${
              isAvailable
                ? 'bg-cta-500 hover:bg-cta-600 text-white'
                : 'bg-brown-100 text-brown-400 cursor-not-allowed'
            }`}
          >
            {isAvailable ? 'Enquire' : 'Unavailable'}
          </button>
        </div>
      </div>

    </div>
  );
}
