import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, ShieldCheck, Award, CheckCircle2, ArrowLeft, MessageCircle, 
  MapPin, Calendar, Activity, Check, Sparkles, AlertCircle, Share2, 
  Phone, Video, Maximize2, CheckCheck
} from 'lucide-react';
import { getPuppy, getRelatedPuppies } from '../api/client';
import siteConfig from '../config/siteConfig';
import SEOHead from '../components/common/SEOHead';
import EnquiryModal from '../components/forms/EnquiryModal';
import LightboxGallery from '../components/puppies/LightboxGallery';
import PuppyCard from '../components/puppies/PuppyCard';

export default function PuppyDetailPage() {
  const { slug } = useParams();
  const [puppy, setPuppy] = useState(null);
  const [relatedPuppies, setRelatedPuppies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Gallery state
  const [activeImage, setActiveImage] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchDossier = async () => {
      setLoading(true);
      setError(null);
      try {
        const [pupRes, relRes] = await Promise.all([
          getPuppy(slug),
          getRelatedPuppies(slug).catch(() => ({ data: [] })),
        ]);
        setPuppy(pupRes.data);
        setActiveImage(pupRes.data.primary_image);
        setRelatedPuppies(relRes.data);
      } catch (err) {
        console.error("Failed loading puppy details", err);
        setError("Companion not found or listing has been archived.");
      } finally {
        setLoading(false);
      }
    };
    fetchDossier();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-12 h-12 border-4 border-cta-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-xs text-brown-500 font-medium">Opening companion dossier...</p>
      </div>
    );
  }

  if (error || !puppy) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-brown-900">Puppy Not Found</h2>
        <p className="text-xs text-brown-600">The companion you are searching for may have found their forever home.</p>
        <Link to="/puppies" className="inline-block bg-cta-500 text-white px-5 py-2.5 rounded-full text-xs font-bold shadow">
          Return to Puppy Catalog
        </Link>
      </div>
    );
  }

  const isAvailable = puppy.status === 'available';
  const allImages = [
    { display_url: puppy.primary_image },
    ...(puppy.images || []),
  ].filter(Boolean);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${siteConfig.businessName}! I am inquiring about adopting ${puppy.name} (${puppy.breed_name}), AED ${puppy.price_aed}.\nProfile: ${window.location.href}`
    );
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, '_blank');
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "name": `${puppy.name} - ${puppy.breed_name}`,
        "image": puppy.primary_image,
        "description": puppy.description,
        "sku": `PUP-${puppy.id}`,
        "brand": {
          "@type": "Brand",
          "name": siteConfig.businessName
        },
        "offers": {
          "@type": "Offer",
          "price": puppy.price_aed,
          "priceCurrency": siteConfig.currency,
          "availability": isAvailable ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
          "url": typeof window !== 'undefined' ? window.location.href : `https://pawnest.ae/puppies/${puppy.slug}`,
          "seller": {
            "@type": "PetStore",
            "name": siteConfig.businessName
          }
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://pawnest.ae"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Puppies",
            "item": "https://pawnest.ae/puppies"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": puppy.name,
            "item": typeof window !== 'undefined' ? window.location.href : `https://pawnest.ae/puppies/${puppy.slug}`
          }
        ]
      }
    ]
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <SEOHead
        title={`${puppy.name} (${puppy.breed_name})`}
        description={puppy.description.substring(0, 160)}
        ogImage={puppy.primary_image}
        jsonLd={jsonLd}
      />

      {/* Top Breadcrumb & Share */}
      <div className="flex items-center justify-between">
        <Link
          to="/puppies"
          className="inline-flex items-center gap-2 text-xs font-semibold text-brown-600 hover:text-cta-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Catalog
        </Link>
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 text-xs text-brown-700 bg-white border border-brown-200 px-3 py-1.5 rounded-xl shadow-sm hover:bg-cream-200 transition-colors"
        >
          <Share2 className="w-3.5 h-3.5 text-cta-500" />
          <span>{copied ? 'Link Copied!' : 'Share Puppy'}</span>
        </button>
      </div>

      {/* Main Grid: Gallery & Bio (7 cols) + Action Box (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Gallery & Details */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Showcase Image */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-brown-100 border border-brown-200 shadow-soft group">
            <img
              src={activeImage || puppy.primary_image}
              alt={`${puppy.name} portrait`}
              width="800"
              height="600"
              className="w-full h-full object-cover"
            />

            {/* Status Pill */}
            <div className="absolute top-4 left-4">
              <span
                className={`text-xs font-bold px-3 py-1.5 rounded-full shadow-md uppercase tracking-wider ${
                  isAvailable
                    ? 'bg-emerald-600 text-white'
                    : 'bg-amber-600 text-white'
                }`}
              >
                {puppy.status}
              </span>
            </div>

            {/* Expand Fullscreen Lightbox Button */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 bg-brown-900/80 hover:bg-brown-900 text-white p-2.5 rounded-xl backdrop-blur-sm shadow-md transition-all opacity-90 hover:opacity-100"
              aria-label="Open image fullscreen lightbox"
            >
              <Maximize2 className="w-4 h-4 text-apricot-400" />
            </button>
          </div>

          {/* Thumbnails */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img.display_url || img.image_url)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImage === (img.display_url || img.image_url)
                      ? 'border-cta-500 ring-2 ring-cta-500/30'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.display_url || img.image_url}
                    alt={`Thumb ${idx + 1}`}
                    width="80"
                    height="80"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Optional Video Showcase Preview */}
          {puppy.has_video && puppy.video && (
            <div className="bg-white p-6 rounded-3xl border border-brown-100 shadow-soft space-y-3">
              <h4 className="font-serif font-bold text-base text-brown-900 flex items-center gap-2">
                <Video className="w-5 h-5 text-cta-500" /> Video Showcase Preview
              </h4>
              <div className="aspect-video rounded-2xl overflow-hidden bg-brown-900">
                <iframe
                  src={puppy.video}
                  title={`${puppy.name} video`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}

          {/* Description & Temperament */}
          <div className="bg-white p-8 rounded-3xl border border-brown-100 shadow-soft space-y-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-brown-900 mb-3">
                About {puppy.name}
              </h3>
              <p className="text-xs sm:text-sm text-brown-700 leading-relaxed whitespace-pre-line">
                {puppy.description}
              </p>
            </div>

            {/* Health & Welfare Checkpoints */}
            <div className="pt-4 border-t border-brown-50">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brown-500 mb-3">
                Welfare & Clinical Checklist
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-brown-700">
                <div className="bg-cream-200/60 p-3 rounded-xl flex items-center gap-2">
                  <CheckCheck className="w-4 h-4 text-emerald-600" />
                  <span>Vaccinated</span>
                </div>
                <div className="bg-cream-200/60 p-3 rounded-xl flex items-center gap-2">
                  <CheckCheck className="w-4 h-4 text-emerald-600" />
                  <span>Dewormed</span>
                </div>
                <div className="bg-cream-200/60 p-3 rounded-xl flex items-center gap-2">
                  <CheckCheck className="w-4 h-4 text-emerald-600" />
                  <span>Vet Health Certified</span>
                </div>
                <div className="bg-cream-200/60 p-3 rounded-xl flex items-center gap-2">
                  <CheckCheck className="w-4 h-4 text-emerald-600" />
                  <span>UAE Passport Ready</span>
                </div>
                <div className="bg-cream-200/60 p-3 rounded-xl flex items-center gap-2">
                  <CheckCheck className="w-4 h-4 text-emerald-600" />
                  <span>1-Year Warranty</span>
                </div>
                <div className="bg-cream-200/60 p-3 rounded-xl flex items-center gap-2">
                  <CheckCheck className="w-4 h-4 text-emerald-600" />
                  <span>Microchip Implanted</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Pricing Box & Action Sidebar */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          
          <div className="bg-white p-8 rounded-3xl border border-brown-100 shadow-soft space-y-6">
            
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-cta-500 uppercase tracking-wider">
                  {puppy.breed?.name || puppy.breed_name}
                </span>
                <span className="text-[11px] text-brown-400 font-mono">
                  Microchip: #{puppy.health_info?.microchip_id || '9810981001'}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900">
                {puppy.name}
              </h1>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-cream-200/70 border border-brown-200/60 text-xs">
              <div>
                <span className="text-brown-500 text-[10px] uppercase font-bold block">Age</span>
                <span className="font-bold text-brown-900">{puppy.age_months} Months Old</span>
              </div>
              <div>
                <span className="text-brown-500 text-[10px] uppercase font-bold block">Gender</span>
                <span className="font-bold text-brown-900">{puppy.gender === 'male' ? 'Boy (Male)' : 'Girl (Female)'}</span>
              </div>
              <div>
                <span className="text-brown-500 text-[10px] uppercase font-bold block">Coat Color</span>
                <span className="font-bold text-brown-900">{puppy.color}</span>
              </div>
              <div>
                <span className="text-brown-500 text-[10px] uppercase font-bold block">Origin Type</span>
                <span className="font-bold text-brown-900">
                  {puppy.origin === 'local' ? 'Local Showroom' : 'Imported Companion'}
                </span>
              </div>
            </div>

            {/* Pricing Box */}
            <div className="bg-brown-900 text-white p-6 rounded-2xl border border-brown-800 space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase text-cream-300 tracking-wider font-semibold">
                  Adoption Contribution
                </span>
                <span className="text-xs text-emerald-400 font-medium">All UAE Fees Included</span>
              </div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-apricot-400">
                AED {Number(puppy.price_aed).toLocaleString()}
              </div>
              <p className="text-[11px] text-cream-300 leading-relaxed pt-1">
                Includes 5% UAE VAT, microchipping, official UAE Pet Passport, health warranty, and PawNest Starter Kit.
              </p>
            </div>

            {/* Action CTAs */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => setIsModalOpen(true)}
                disabled={!isAvailable}
                className={`w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
                  isAvailable
                    ? 'bg-cta-500 hover:bg-cta-600 text-white hover:shadow-cta-500/20 transform hover:-translate-y-0.5'
                    : 'bg-brown-100 text-brown-400 cursor-not-allowed'
                }`}
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>{isAvailable ? `Enquire to Adopt ${puppy.name}` : 'Currently Reserved / Homed'}</span>
              </button>

              <button
                onClick={handleWhatsApp}
                className="w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask on WhatsApp (Prefilled)</span>
              </button>
            </div>

            {/* Showroom Visit Info */}
            <div className="pt-4 border-t border-brown-50 text-xs text-brown-600 space-y-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cta-500 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-brown-900 block font-serif">Al Quoz Showroom Lounge</strong>
                  <span>Visit {puppy.name} in person 7 days a week. Call {siteConfig.phone} to schedule a private bonding session.</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* RELATED PUPPIES */}
      {relatedPuppies.length > 0 && (
        <section className="pt-10 border-t border-brown-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-cta-500">More Companions</span>
              <h3 className="font-serif text-2xl font-bold text-brown-900">You May Also Love</h3>
            </div>
            <Link to="/puppies" className="text-xs font-bold text-cta-500 hover:underline">
              View All Puppies →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedPuppies.map((rel) => (
              <PuppyCard
                key={rel.id}
                puppy={rel}
                onEnquire={() => {
                  setPuppy(rel);
                  setIsModalOpen(true);
                }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Component */}
      <LightboxGallery
        images={allImages}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />

      {/* Adoption Enquiry Modal */}
      <EnquiryModal
        puppy={puppy}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}
