import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, ShieldCheck, Award, Sparkles, CheckCircle2, ChevronRight, 
  MapPin, Star, Clock, ArrowRight, MessageCircle, Search, HelpCircle, 
  Home, Plane, Calendar
} from 'lucide-react';
import { getFeaturedPuppies, getTestimonials, getFAQs } from '../api/client';
import siteConfig from '../config/siteConfig';
import SEOHead from '../components/common/SEOHead';
import PuppySlider from '../components/puppies/PuppySlider';
import PuppyCard from '../components/puppies/PuppyCard';
import EnquiryModal from '../components/forms/EnquiryModal';
import { PuppyGridSkeleton } from '../components/common/Skeletons';

export default function HomePage() {
  const [featuredPuppies, setFeaturedPuppies] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqPreview, setFaqPreview] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPuppy, setSelectedPuppy] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [puppiesRes, testimonialsRes, faqsRes] = await Promise.all([
          getFeaturedPuppies(),
          getTestimonials(),
          getFAQs(),
        ]);
        setFeaturedPuppies(puppiesRes.data.results || puppiesRes.data);
        setTestimonials(testimonialsRes.data.results || testimonialsRes.data);
        setFaqPreview((faqsRes.data.results || faqsRes.data).slice(0, 4));
      } catch (err) {
        console.error("Failed loading home data", err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  const openEnquiry = (puppy) => {
    setSelectedPuppy(puppy);
    setIsModalOpen(true);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PetStore",
    "name": siteConfig.businessName,
    "description": siteConfig.description,
    "url": siteConfig.domain,
    "telephone": siteConfig.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteConfig.address,
      "addressLocality": "Dubai",
      "addressCountry": "AE"
    },
    "priceRange": "AED 4500 - AED 14000"
  };

  return (
    <div className="space-y-24 pb-20">
      <SEOHead 
        title="Home"
        description="Discover healthy, vet-certified, microchipped puppies in Dubai. Transparent pricing in AED, 1-year health guarantee, and luxury Al Quoz viewing lounge."
        jsonLd={jsonLd}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-brown-900 text-cream-100 min-h-[640px] flex items-center">
        <div className="absolute inset-0 bg-[radial-gradient(#DE885B_1px,transparent_1px)] [background-size:28px_28px] opacity-10"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-apricot-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-apricot-500/20 border border-apricot-500/30 text-apricot-300 text-xs font-semibold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-apricot-400" />
                <span>Dubai's Premier Ethical Puppy Sanctuary</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white tracking-tight">
                Where Pure Hearts Find <span className="text-apricot-400 italic">Forever Homes</span> In Dubai.
              </h1>

              <p className="text-cream-300 text-base sm:text-lg max-w-xl leading-relaxed">
                Healthy, vaccinated, and microchipped companions connecting with loving UAE families. Transparent AED pricing, full health guarantees, and zero puppy mills.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  to="/puppies"
                  className="bg-cta-500 hover:bg-cta-600 text-white font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-cta-500/20 text-center transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Browse Available Puppies</span>
                </Link>
                <Link
                  to="/contact"
                  className="bg-brown-800/90 hover:bg-brown-800 text-cream-100 border border-brown-700 font-semibold px-7 py-3.5 rounded-full text-center transition-colors flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-apricot-400" />
                  <span>Book Private Lounge Visit</span>
                </Link>
              </div>

              {/* Trust Badges Bar */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-brown-800/80 text-cream-300 text-xs">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-apricot-400 shrink-0" />
                  <span>100% Dubai Vet Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-apricot-400 shrink-0" />
                  <span>1-Year Health Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-apricot-400 shrink-0" />
                  <span>UAE Passport & Microchip</span>
                </div>
              </div>
            </div>

            {/* Right Hero Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden border-2 border-apricot-500/30 shadow-2xl bg-brown-800">
                  <img
                    src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1000&q=85"
                    alt="Puppy at PawNest Dubai Lounge"
                    width="600"
                    height="460"
                    className="w-full h-[460px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brown-950/90 via-transparent to-transparent"></div>

                  {/* Floating Companion Pill */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-brown-900/90 border border-brown-700/80 backdrop-blur-md text-white shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-apricot-400 tracking-wider">Showroom Companion</span>
                        <h4 className="font-serif font-bold text-lg text-white">Milo • Frenchie</h4>
                        <p className="text-xs text-cream-300">Lilac Fawn • 2.5 Months • Al Quoz Lounge</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-cream-400">Adoption Fee</span>
                        <p className="font-serif font-bold text-apricot-400 text-lg">AED 8,500</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rating Card */}
                <div className="absolute -top-4 -left-4 bg-white text-brown-900 p-3 rounded-2xl shadow-xl border border-brown-100 hidden sm:flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-apricot-100 flex items-center justify-center text-cta-500">
                    <Star className="w-5 h-5 fill-cta-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-xs font-bold text-brown-900">
                      <span>4.9 / 5.0</span>
                      <span className="text-brown-400 font-normal">(280+ Reviews)</span>
                    </div>
                    <p className="text-[11px] text-brown-500 font-medium">Dubai's #1 Rated Sanctuary</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED PUPPIES SLIDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-cta-500 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" /> Available In Dubai
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown-900">
              Featured Companions
            </h2>
            <p className="text-brown-600 text-sm mt-1 max-w-xl">
              Meet our newest, healthy companions available for viewing at our Al Quoz sanctuary lounge or white-glove UAE home delivery.
            </p>
          </div>
          <Link
            to="/puppies"
            className="inline-flex items-center gap-2 text-sm font-bold text-cta-500 hover:text-cta-600 group shrink-0"
          >
            <span>View All Puppies ({featuredPuppies.length})</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <PuppyGridSkeleton count={3} />
        ) : (
          <PuppySlider
            puppies={featuredPuppies}
            onEnquire={openEnquiry}
          />
        )}
      </section>

      {/* TWO WAYS TO MEET SECTION */}
      <section className="bg-cream-200/60 py-16 border-y border-brown-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-cta-500">Tailored to You</span>
            <h2 className="font-serif text-3xl font-bold text-brown-900 mt-1">
              Two Ways to Meet Your Companion
            </h2>
            <p className="text-brown-600 text-xs sm:text-sm mt-2">
              Whether bonding in person at our Dubai lounge or requesting a curated European import.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Showroom Local */}
            <div className="bg-white p-8 rounded-3xl border border-brown-200 shadow-soft space-y-4 hover:border-apricot-400 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-apricot-100 text-cta-600 flex items-center justify-center">
                <Home className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-brown-900">
                1. Local Showroom Bonding
              </h3>
              <p className="text-xs text-brown-600 leading-relaxed">
                Visit our private climate-controlled playroom in Al Quoz, Dubai. Meet available puppies in person, observe their individual temperaments, and speak directly with our senior veterinarians.
              </p>
              <ul className="text-xs text-brown-700 space-y-2 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Immediate in-person cuddle & play sessions
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Same-day or next-day UAE home delivery
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/puppies?origin=local"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-cta-500 hover:text-cta-600"
                >
                  Browse Showroom Pups <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Imported Companion */}
            <div className="bg-white p-8 rounded-3xl border border-brown-200 shadow-soft space-y-4 hover:border-apricot-400 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-cream-200 text-brown-800 flex items-center justify-center">
                <Plane className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-brown-900">
                2. European Imported Lineage
              </h3>
              <p className="text-xs text-brown-600 leading-relaxed">
                Carefully selected from ethical champion European bloodlines with full travel manifests, airline climate care, export pedigree papers, and complete quarantine veterinary sign-off.
              </p>
              <ul className="text-xs text-brown-700 space-y-2 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Full FCI export pedigree and genetic screening
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 1-Year congenital & genetic warranty included
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/puppies?origin=imported"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-cta-500 hover:text-cta-600"
                >
                  Browse Imported Pups <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-STEP ADOPTION JOURNEY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-cta-500">Simple & Joyful</span>
          <h2 className="font-serif text-3xl font-bold text-brown-900 mt-1">
            Your 3-Step Adoption Journey
          </h2>
          <p className="text-brown-600 text-xs sm:text-sm mt-2">
            We make welcoming your companion effortless, transparent, and memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              num: "01",
              title: "Discover & Enquire",
              desc: "Browse our active Dubai directory, review transparent AED fees, and enquire online or on WhatsApp.",
            },
            {
              num: "02",
              title: "Meet & Vet Clear",
              desc: "Bond with your puppy in our private Al Quoz lounge while our clinical partners conduct final health sign-offs.",
            },
            {
              num: "03",
              title: "Welcome Home",
              desc: "Chauffeur delivery straight to your villa or apartment with our luxury starter kit and 1-year warranty.",
            },
          ].map((step, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-brown-100 shadow-soft relative overflow-hidden group hover:border-apricot-400 transition-all">
              <span className="text-4xl font-serif font-bold text-apricot-300 block mb-3 group-hover:text-cta-500 transition-colors">
                {step.num}
              </span>
              <h3 className="font-serif font-bold text-xl text-brown-900 mb-2">{step.title}</h3>
              <p className="text-xs text-brown-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST TILES */}
      <section className="bg-brown-900 text-cream-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-apricot-400">Our Unshakable Pledge</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1">
              Why Discerning UAE Families Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-brown-800/80 p-6 rounded-2xl border border-brown-700/80 space-y-2">
              <ShieldCheck className="w-8 h-8 text-apricot-400 mb-2" />
              <h4 className="font-serif font-bold text-base text-white">Dubai Vet Certified</h4>
              <p className="text-xs text-cream-300 leading-relaxed">
                Complete clinical examination, parasite screening, and vaccination protocols by licensed UAE vets.
              </p>
            </div>

            <div className="bg-brown-800/80 p-6 rounded-2xl border border-brown-700/80 space-y-2">
              <Award className="w-8 h-8 text-apricot-400 mb-2" />
              <h4 className="font-serif font-bold text-base text-white">1-Year Guarantee</h4>
              <p className="text-xs text-cream-300 leading-relaxed">
                Full legal warranty covering hereditary and congenital medical conditions for total peace of mind.
              </p>
            </div>

            <div className="bg-brown-800/80 p-6 rounded-2xl border border-brown-700/80 space-y-2">
              <CheckCircle2 className="w-8 h-8 text-apricot-400 mb-2" />
              <h4 className="font-serif font-bold text-base text-white">Registered Microchip</h4>
              <p className="text-xs text-cream-300 leading-relaxed">
                ISO 15-digit microchip registered with Dubai Municipality and stamped official UAE pet passport.
              </p>
            </div>

            <div className="bg-brown-800/80 p-6 rounded-2xl border border-brown-700/80 space-y-2">
              <Heart className="w-8 h-8 text-apricot-400 mb-2" />
              <h4 className="font-serif font-bold text-base text-white">Zero Puppy Mills</h4>
              <p className="text-xs text-cream-300 leading-relaxed">
                Strict ethical sourcing only. We never support commercial mills or caged mass-breeding operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-cta-500">Verified UAE Adopters</span>
          <h2 className="font-serif text-3xl font-bold text-brown-900 mt-1">
            Loved Across Dubai & Abu Dhabi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-brown-100 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-apricot-500 mb-3">
                  {[...Array(t.rating || 5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-apricot-500" />
                  ))}
                </div>
                <p className="text-xs text-brown-700 italic leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-brown-50">
                <img
                  src={t.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                  alt={t.client_name}
                  width="40"
                  height="40"
                  className="w-10 h-10 rounded-full object-cover border border-apricot-300"
                />
                <div>
                  <h4 className="font-bold text-xs text-brown-900">{t.client_name}</h4>
                  <p className="text-[10px] text-brown-500">{t.location} • {t.puppy_name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cta-500">Answers</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brown-900">Frequently Asked Questions</h2>
          </div>
          <Link to="/faq" className="text-xs font-bold text-cta-500 hover:underline">
            View All FAQs →
          </Link>
        </div>

        <div className="space-y-3">
          {faqPreview.map((faq, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-brown-100 shadow-sm space-y-2">
              <h4 className="font-serif font-bold text-sm text-brown-900">{faq.question}</h4>
              <p className="text-xs text-brown-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brown-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl border border-brown-800">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-apricot-400">
              Private Lounge Appointments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Ready to Meet Your New Family Member?
            </h2>
            <p className="text-cream-300 text-xs sm:text-sm leading-relaxed">
              Book an unhurried private appointment at our climate-controlled Al Quoz showroom. Relax over Arabic coffee while bonding with your companion.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                to="/puppies"
                className="bg-cta-500 hover:bg-cta-600 text-white font-bold text-xs px-6 py-3 rounded-full text-center transition-colors"
              >
                Browse All Puppies (AED)
              </Link>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Hello PawNest Dubai, I would like to book a private viewing.")}`}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-6 py-3 rounded-full text-center transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Adoption Enquiry Modal */}
      <EnquiryModal
        puppy={selectedPuppy}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
