import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, ShieldCheck, Award, CheckCircle2, ArrowLeft, MessageCircle, 
  MapPin, Calendar, Activity, Check, Sparkles, AlertCircle, Share2, Phone
} from 'lucide-react';
import { getPuppy } from '../api/client';
import EnquiryModal from '../components/EnquiryModal';

export default function PuppyDetailPage() {
  const { id } = useParams();
  const [puppy, setPuppy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchPuppy = async () => {
      setLoading(true);
      try {
        const res = await getPuppy(id);
        setPuppy(res.data);
        setActiveImage(res.data.image || res.data.primary_image);
      } catch (err) {
        console.error("Failed loading puppy detail", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPuppy();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-sm text-slate-500">Loading companion dossier...</p>
      </div>
    );
  }

  if (!puppy) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-sand-900">Puppy Not Found</h2>
        <p className="text-sm text-slate-500">This companion listing may have been adopted or homed.</p>
        <Link to="/puppies" className="inline-block bg-gold-500 text-white px-5 py-2.5 rounded-full text-xs font-semibold">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const isAvailable = puppy.status === 'Available';

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello PawNest Dubai, I am inquiring about adopting ${puppy.name} (${puppy.breed?.name || ''}), Microchip: ${puppy.microchip_id}, AED ${puppy.price_aed}.`
    );
    window.open(`https://wa.me/971501234567?text=${text}`, '_blank');
  };

  const allImages = [
    puppy.image || puppy.primary_image,
    ...(puppy.gallery_images?.map((g) => g.image || g.image_url) || [])
  ].filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Top Breadcrumb & Share */}
      <div className="flex items-center justify-between">
        <Link
          to="/puppies"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-gold-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Puppies
        </Link>
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 bg-white border border-sand-200 px-3 py-1.5 rounded-xl shadow-sm transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{copied ? 'Link Copied!' : 'Share Companion'}</span>
        </button>
      </div>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Gallery & Bio (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Active Main Showcase Image */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-sand-100 border border-sand-200 shadow-md">
            <img
              src={activeImage}
              alt={puppy.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span
                className={`text-xs font-bold px-3 py-1.5 rounded-full shadow-md backdrop-blur-md uppercase tracking-wider ${
                  isAvailable
                    ? 'bg-emerald-500 text-white'
                    : 'bg-amber-500 text-white'
                }`}
              >
                {puppy.status}
              </span>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImage === img ? 'border-gold-500 ring-2 ring-gold-500/30' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Description & Personality */}
          <div className="bg-white p-8 rounded-3xl border border-sand-200 shadow-sm space-y-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-sand-900 mb-3">
                About {puppy.name}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {puppy.description}
              </p>
            </div>

            {/* Personality Traits Badges */}
            {puppy.personality_traits && (
              <div className="pt-4 border-t border-sand-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Personality & Temperament
                </h4>
                <div className="flex flex-wrap gap-2">
                  {puppy.personality_traits.split(',').map((trait, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full bg-gold-50 text-gold-700 border border-gold-200/60"
                    >
                      ✨ {trait.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Breed Insights */}
            {puppy.breed && (
              <div className="pt-4 border-t border-sand-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Breed Characteristics • {puppy.breed.name}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-3">
                  {puppy.breed.description}
                </p>
                <div className="grid grid-cols-3 gap-3 text-xs text-slate-600">
                  <div className="bg-sand-50 p-2.5 rounded-xl text-center">
                    <span className="block text-slate-400 text-[10px] uppercase font-bold">Adult Size</span>
                    <span className="font-semibold text-sand-900">{puppy.breed.size}</span>
                  </div>
                  <div className="bg-sand-50 p-2.5 rounded-xl text-center">
                    <span className="block text-slate-400 text-[10px] uppercase font-bold">Shedding</span>
                    <span className="font-semibold text-sand-900">
                      {puppy.breed.hypoallergenic ? 'Hypoallergenic' : 'Standard'}
                    </span>
                  </div>
                  <div className="bg-sand-50 p-2.5 rounded-xl text-center">
                    <span className="block text-slate-400 text-[10px] uppercase font-bold">Breed Origin</span>
                    <span className="font-semibold text-sand-900">{puppy.breed.origin || 'Europe'}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Pricing Box & Action Sidebar (5 cols) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          
          {/* Main Card */}
          <div className="bg-white p-8 rounded-3xl border border-sand-200 shadow-lg space-y-6">
            
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">
                  {puppy.breed?.name}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Microchip: #{puppy.microchip_id || '981098104423101'}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-sand-900">
                {puppy.name}
              </h1>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-sand-50 border border-sand-200/80 text-xs">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Age</span>
                <span className="font-bold text-slate-800">{puppy.age_weeks} Weeks Old</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Gender</span>
                <span className="font-bold text-slate-800">{puppy.gender}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Color</span>
                <span className="font-bold text-slate-800">{puppy.color}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Sanctuary Location</span>
                <span className="font-bold text-slate-800">Al Quoz, Dubai</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-sand-900 text-white p-6 rounded-2xl border border-sand-800 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase text-sand-300 tracking-wider font-semibold">
                  Adoption Contribution
                </span>
                <span className="text-xs text-emerald-400 font-medium">All UAE Fees Included</span>
              </div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-gold-400">
                AED {Number(puppy.price_aed).toLocaleString()}
              </div>
              <p className="text-[11px] text-sand-300 leading-relaxed border-t border-sand-800 pt-2">
                Includes 5% UAE VAT, official Dubai Municipality registration, microchipping, health clearance, and 1-year genetic warranty.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => setIsModalOpen(true)}
                disabled={!isAvailable}
                className={`w-full py-3.5 px-6 rounded-full font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
                  isAvailable
                    ? 'bg-gold-500 hover:bg-gold-600 text-white hover:shadow-gold-500/20 transform hover:-translate-y-0.5'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>{isAvailable ? `Apply to Adopt ${puppy.name}` : 'Currently Reserved / Homed'}</span>
              </button>

              <button
                onClick={handleWhatsApp}
                className="w-full py-3.5 px-6 rounded-full font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat with Dubai Concierge (WhatsApp)</span>
              </button>
            </div>

            {/* Inclusions Checklist */}
            <div className="pt-4 border-t border-sand-100 space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Included with {puppy.name}
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Full Dubai Veterinary Health Examination Certificate</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>ISO 15-digit Microchip Registered with Dubai Municipality</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Official UAE Pet Passport with Up-to-date Vaccines</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>1-Year Congenital & Genetic Health Warranty</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Complimentary Starter Kit (Premium Food, Cuddle Bed & Toy)</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Sanctuary Physical Visit Card */}
          <div className="bg-sand-100 p-5 rounded-2xl border border-sand-200 text-xs text-slate-600 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-sand-900 block font-serif text-sm mb-0.5">
                Visit {puppy.name} in Al Quoz, Dubai
              </strong>
              <span>
                Want to bond before adopting? Book an exclusive private appointment at our climate-controlled lounge. Call +971 4 399 2211.
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Adoption Enquiry Modal */}
      <EnquiryModal
        puppy={puppy}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}
