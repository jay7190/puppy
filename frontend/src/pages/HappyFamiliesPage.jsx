import React, { useState, useEffect } from 'react';
import { Heart, Star, Sparkles, MapPin } from 'lucide-react';
import { getGallery, getTestimonials } from '../api/client';
import siteConfig from '../config/siteConfig';
import SEOHead from '../components/common/SEOHead';

export default function HappyFamiliesPage() {
  const [gallery, setGallery] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [galRes, testRes] = await Promise.all([
          getGallery({ category: 'happy_family' }),
          getTestimonials(),
        ]);
        setGallery(galRes.data.results || galRes.data);
        setTestimonials(testRes.data.results || testRes.data);
      } catch (err) {
        console.error("Failed loading happy families", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <SEOHead
        title="Happy Families Gallery"
        description="Real stories and moments of joy from families across Dubai and the UAE who welcomed their companions through PawNest Dubai."
      />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-cta-500">
          Joy Across the UAE
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brown-900">
          Happy Families & Forever Homes
        </h1>
        <p className="text-brown-600 text-xs sm:text-sm leading-relaxed">
          Every puppy that leaves our Al Quoz sanctuary becomes a cherished family member. Here are genuine moments of companionship from Palm Jumeirah to Downtown Dubai.
        </p>
      </div>

      {/* Photo Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {gallery.map((item) => (
          <div 
            key={item.id} 
            className="bg-white rounded-3xl overflow-hidden border border-brown-100 shadow-soft group hover:shadow-soft-hover transition-all"
          >
            <div className="aspect-[4/3] overflow-hidden bg-brown-100 relative">
              <img
                src={item.image_url}
                alt={item.title}
                width="600"
                height="450"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {item.puppy_name && (
                <span className="absolute bottom-3 left-3 text-[10px] font-bold bg-brown-900/80 text-white px-2.5 py-1 rounded-full backdrop-blur-sm">
                  {item.puppy_name}
                </span>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-serif font-bold text-base text-brown-900">{item.title}</h3>
              <p className="text-xs text-brown-500 mt-1 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-cta-500 fill-cta-500" /> Welcomed in the UAE
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Testimonials Review Strip */}
      <div className="bg-cream-200/60 p-8 sm:p-12 rounded-3xl border border-brown-100 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-brown-900">
            Adopter Words from the Heart
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-brown-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-apricot-500 mb-3">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-apricot-500" />
                  ))}
                </div>
                <p className="text-xs text-brown-700 italic leading-relaxed mb-4">
                  "{t.quote}"
                </p>
              </div>
              <div className="pt-3 border-t border-brown-50 flex items-center gap-2 text-xs">
                <span className="font-bold text-brown-900">{t.client_name}</span>
                <span className="text-brown-400">•</span>
                <span className="text-brown-500">{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
