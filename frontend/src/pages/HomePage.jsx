import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, ShieldCheck, Award, Sparkles, CheckCircle2, ChevronRight, 
  MapPin, Star, Clock, ArrowRight, MessageCircle, Search, HelpCircle, Users
} from 'lucide-react';
import { getFeaturedPuppies, getTestimonials } from '../api/client';
import PuppyCard from '../components/PuppyCard';
import EnquiryModal from '../components/EnquiryModal';

export default function HomePage() {
  const [featuredPuppies, setFeaturedPuppies] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPuppy, setSelectedPuppy] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [faqOpenIndex, setFaqOpenIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [puppiesRes, testimonialsRes] = await Promise.all([
          getFeaturedPuppies(),
          getTestimonials(),
        ]);
        setFeaturedPuppies(puppiesRes.data);
        setTestimonials(testimonialsRes.data.results || testimonialsRes.data);
      } catch (err) {
        console.error("Failed loading home data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const openEnquiry = (puppy) => {
    setSelectedPuppy(puppy);
    setIsModalOpen(true);
  };

  const faqs = [
    {
      q: "Are your puppies certified by Dubai Municipality and vaccinated?",
      a: "Yes, 100%. Every puppy at PawNest Dubai undergoes comprehensive veterinary inspection, microchipping, DHPPi & Rabies vaccination protocols, deworming, and receives a stamped UAE Pet Passport and Dubai Municipality health certification."
    },
    {
      q: "Can we visit your Dubai viewing lounge to meet the puppies in person?",
      a: "Absolutely. Our climate-controlled VIP Sanctuary and socialization lounge is located in Al Quoz Creative Zone 3, Dubai. We welcome families by appointment 7 days a week from 10:00 AM to 8:00 PM."
    },
    {
      q: "What does the 1-Year Genetic Health Guarantee cover?",
      a: "We provide an uncompromised 1-year genetic health warranty covering congenital conditions. In the rare event of an inherited medical condition, we provide complete veterinary coverage or companion replacement."
    },
    {
      q: "Do you deliver across Abu Dhabi and other Emirates?",
      a: "Yes. We offer chauffeur-driven, air-conditioned white-glove pet transport across all 7 Emirates, including Abu Dhabi, Sharjah, Ajman, and Ras Al Khaimah, with a handover consultation by a certified canine specialist."
    }
  ];

  return (
    <div className="space-y-20 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-sand-900 text-white min-h-[620px] flex items-center">
        {/* Background gradient & decorative shapes */}
        <div className="absolute inset-0 bg-[radial-gradient(#C79A42_1px,transparent_1px)] [background-size:24px_24px] opacity-15"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/20 border border-gold-500/30 text-gold-300 text-xs font-semibold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-gold-400" /> Dubai's Premier Ethical Puppy Hub
              </div>
              
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white tracking-tight">
                Where Pure Hearts Find <span className="gold-text-gradient italic">Forever Homes</span> In Dubai.
              </h1>

              <p className="text-sand-300 text-base sm:text-lg max-w-xl leading-relaxed">
                Ethically raised, microchipped, and veterinary-certified puppy companions. Transparent UAE pricing, full health guarantees, and a luxury adoption experience tailored for UAE households.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  to="/puppies"
                  className="bg-gold-500 hover:bg-gold-600 text-white font-medium px-8 py-3.5 rounded-full shadow-lg hover:shadow-gold-500/20 text-center transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>Browse Available Puppies</span>
                </Link>
                <Link
                  to="/contact"
                  className="bg-sand-800/80 hover:bg-sand-800 text-sand-100 border border-sand-700/80 font-medium px-7 py-3.5 rounded-full text-center transition-colors flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-gold-400" />
                  <span>Book Private Lounge Visit</span>
                </Link>
              </div>

              {/* Trust Badges Bar */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-sand-800/80 text-sand-300 text-xs">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0" />
                  <span>100% Dubai Vet Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-gold-400 shrink-0" />
                  <span>1-Year Health Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0" />
                  <span>UAE Passport & Microchip</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden border-2 border-gold-500/30 shadow-2xl bg-sand-800">
                  <img
                    src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1000&q=85"
                    alt="Puppy in Dubai"
                    className="w-full h-[460px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sand-900/90 via-transparent to-transparent"></div>
                  
                  {/* Floating Info Pill */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-sand-900/90 border border-sand-700/80 backdrop-blur-md text-white shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-gold-400 tracking-wider">Featured Companion</span>
                        <h4 className="font-serif font-bold text-lg text-white">Milo • Frenchie</h4>
                        <p className="text-xs text-sand-300">Lilac Fawn • 9 Weeks • Al Quoz Lounge</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-sand-400">Adoption Fee</span>
                        <p className="font-serif font-bold text-gold-400 text-lg">AED 8,500</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Rating Pill */}
                <div className="absolute -top-4 -left-4 bg-white text-sand-900 p-3 rounded-2xl shadow-xl border border-sand-200 hidden sm:flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-100 flex items-center justify-center text-gold-600">
                    <Star className="w-5 h-5 fill-gold-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-xs font-bold text-sand-900">
                      <span>4.9 / 5.0</span>
                      <span className="text-slate-400 font-normal">(280+ Reviews)</span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium">Dubai's #1 Rated Sanctuary</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED PUPPIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-gold-600 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" /> Available In Dubai
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-sand-900">
              Featured Companions Ready for Home
            </h2>
            <p className="text-slate-500 text-sm mt-1 max-w-xl">
              Meet our newest, healthy companions available for viewing at our Al Quoz sanctuary lounge or home delivery across the UAE.
            </p>
          </div>
          <Link
            to="/puppies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-600 hover:text-gold-700 group shrink-0"
          >
            <span>View All Available Puppies</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl h-80 animate-pulse border border-sand-200"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPuppies.slice(0, 6).map((puppy) => (
              <PuppyCard
                key={puppy.id}
                puppy={puppy}
                onEnquire={openEnquiry}
              />
            ))}
          </div>
        )}
      </section>

      {/* WHY PAWNEST DUBAI PILLARS */}
      <section className="bg-sand-100 py-16 border-y border-sand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
              Uncompromising Standards
            </span>
            <h2 className="font-serif text-3xl font-bold text-sand-900 mt-1">
              Why Discerning UAE Families Choose PawNest
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              We operate strictly under UAE animal welfare laws with an ethical-first commitment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div className="bg-white p-6 rounded-2xl border border-sand-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-600 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-sand-900 mb-2">
                100% Vet Certified
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Full 42-point clinical examination by certified UAE veterinarians. Comprehensive fecal, blood, and genetic screening before adoption.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-sand-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-600 flex items-center justify-center mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-sand-900 mb-2">
                1-Year Health Guarantee
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Every puppy is backed by our legally binding 1-year genetic health guarantee for your total peace of mind.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-sand-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-600 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-sand-900 mb-2">
                Microchip & UAE Passport
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Official ISO-compliant 15-digit microchip, Dubai Municipality tag, and up-to-date UAE vaccination passport.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-sand-200/80 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-gold-100 text-gold-600 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-sand-900 mb-2">
                Lifetime Support & Advice
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Ongoing guidance from our certified canine behaviorists, nutritionists, and Dubai clinic partners throughout your dog's life.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4-STEP ADOPTION JOURNEY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">Seamless Experience</span>
          <h2 className="font-serif text-3xl font-bold text-sand-900 mt-1">
            The PawNest 4-Step Adoption Journey
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            From initial enquiry to welcome home, we make welcoming your companion effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {[
            {
              num: "01",
              title: "Discover & Enquire",
              desc: "Browse our online catalog, filter by breed, size, and hypoallergenic profile, and submit your adoption request.",
            },
            {
              num: "02",
              title: "VIP Lounge Meet",
              desc: "Visit our peaceful Al Quoz sanctuary lounge for a private bonding session with your puppy and our specialists.",
            },
            {
              num: "03",
              title: "Veterinary Clearance",
              desc: "Our veterinary partners conduct a final comprehensive health sign-off and issue your puppy's official UAE passport.",
            },
            {
              num: "04",
              title: "Chauffeured Handover",
              desc: "Delivered to your residence in Dubai, Abu Dhabi or Northern Emirates with a starter luxury kit and training guide.",
            },
          ].map((step, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-sand-200 shadow-sm relative overflow-hidden group hover:border-gold-300 transition-all">
              <div className="text-3xl font-serif font-bold text-gold-400/40 mb-3 group-hover:text-gold-500 transition-colors">
                {step.num}
              </div>
              <h3 className="font-serif font-bold text-lg text-sand-900 mb-2">{step.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-sand-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400">Happy UAE Families</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-1">
              Loved Across Dubai & Abu Dhabi
            </h2>
            <p className="text-sand-300 text-sm mt-2">
              Read real stories from families who welcomed their companions through PawNest.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-sand-800/90 border border-sand-700/80 p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-gold-400 mb-4">
                    {[...Array(t.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400" />
                    ))}
                  </div>
                  <p className="text-xs text-sand-200 italic leading-relaxed mb-6">
                    "{t.comment}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-sand-700/60">
                  <img
                    src={t.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
                    alt={t.customer_name}
                    className="w-10 h-10 rounded-full object-cover border border-gold-500/40"
                  />
                  <div>
                    <h4 className="font-semibold text-sm text-white">{t.customer_name}</h4>
                    <p className="text-[11px] text-sand-400">{t.location} • {t.puppy_name} ({t.breed_name})</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 text-gold-600 text-xs font-bold uppercase tracking-wider mb-2">
            <HelpCircle className="w-4 h-4" /> Got Questions?
          </div>
          <h2 className="font-serif text-3xl font-bold text-sand-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-sand-200 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setFaqOpenIndex(faqOpenIndex === idx ? -1 : idx)}
                className="w-full p-5 text-left font-serif font-bold text-sand-900 flex items-center justify-between hover:text-gold-600 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronRight
                  className={`w-5 h-5 text-gold-500 transition-transform ${
                    faqOpenIndex === idx ? 'rotate-90' : ''
                  }`}
                />
              </button>
              {faqOpenIndex === idx && (
                <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-sand-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* VIP SANCTUARY INVITATION CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="luxury-gradient rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl border border-sand-800">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Private Lounge Appointments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Visit Our Al Quoz Viewing Sanctuary
            </h2>
            <p className="text-sand-300 text-sm leading-relaxed">
              Experience the warmth of our climate-controlled puppy playroom. Meet with our veterinarians and companion counselors over fresh Arabic coffee in total privacy.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                to="/contact"
                className="bg-gold-500 hover:bg-gold-600 text-white font-medium text-sm px-6 py-3 rounded-full text-center transition-colors"
              >
                Schedule Private Appointment
              </Link>
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noreferrer"
                className="bg-sand-800 hover:bg-sand-700 text-sand-200 border border-sand-700 text-sm font-medium px-6 py-3 rounded-full text-center transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" /> WhatsApp Concierge
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        puppy={selectedPuppy}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}
