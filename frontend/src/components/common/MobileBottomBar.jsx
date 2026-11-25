import React from 'react';
import { MessageCircle, Phone, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import siteConfig from '../../config/siteConfig';

export default function MobileBottomBar() {
  const handleWhatsApp = () => {
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello PawNest Dubai, I am inquiring about adopting a puppy.")}`, '_blank');
  };

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-brown-100 px-4 py-2.5 shadow-lg flex items-center justify-between gap-3">
      {/* Call CTA */}
      <a
        href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-brown-200 text-brown-900 font-semibold text-xs hover:bg-cream-200 transition-colors"
      >
        <Phone className="w-4 h-4 text-brown-700" />
        <span>Call Lounge</span>
      </a>

      {/* Direct WhatsApp CTA */}
      <button
        onClick={handleWhatsApp}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </button>

      {/* View Catalog */}
      <Link
        to="/puppies"
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-cta-500 hover:bg-cta-600 text-white font-semibold text-xs shadow-sm transition-colors"
      >
        <Heart className="w-3.5 h-3.5 fill-white" />
        <span>Pups (AED)</span>
      </Link>
    </div>
  );
}
