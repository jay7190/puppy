import React, { useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import siteConfig from '../../config/siteConfig';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenChat = (breedName = '') => {
    const message = breedName
      ? `Hello ${siteConfig.businessName}! I am interested in inquiring about available ${breedName} puppies.`
      : `Hello ${siteConfig.businessName}! I would like to inquire about adopting a puppy.`;
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end">
      {/* Expanded Quick Breed Shortcut Popup */}
      {isOpen && (
        <div className="mb-3 w-72 bg-white rounded-2xl shadow-xl border border-brown-100 p-4 animate-scaleUp">
          <div className="flex items-center justify-between pb-2 border-b border-brown-50">
            <div className="flex items-center gap-1.5 text-xs font-bold text-brown-900">
              <Sparkles className="w-4 h-4 text-cta-500" />
              <span>WhatsApp Pet Concierge</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-brown-400 hover:text-brown-700 p-1 rounded-full transition-colors"
              aria-label="Close WhatsApp shortcuts"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] text-brown-600 my-2 leading-relaxed">
            Chat instantly with our Al Quoz adoption specialists:
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {siteConfig.shortcutBreeds.map((breed) => (
              <button
                key={breed.slug}
                onClick={() => handleOpenChat(breed.name)}
                className="text-[11px] font-medium bg-apricot-50 text-apricot-700 hover:bg-apricot-100 px-2.5 py-1 rounded-full border border-apricot-200 transition-colors"
              >
                {breed.name}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleOpenChat()}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" /> Open Direct Chat
          </button>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-13 h-13 sm:w-14 sm:h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 transform hover:scale-105 relative focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-cta-500 border-2 border-white rounded-full animate-pulse"></span>
      </button>
    </div>
  );
}
