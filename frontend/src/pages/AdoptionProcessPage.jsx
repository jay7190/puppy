import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, MapPin, Heart, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AdoptionProcessPage() {
  const steps = [
    {
      num: "01",
      title: "Explore Catalog & Enquire Online",
      subtitle: "Filter by breed, hypoallergenic status, and size",
      description: "Browse our active directory of vet-cleared puppies with transparent pricing in AED. Submit an enquiry online or contact our concierge via WhatsApp with any questions regarding puppy personalities or villa compatibility.",
      time: "Instant"
    },
    {
      num: "02",
      title: "VIP Sanctuary Meet & Greet",
      subtitle: "Private session at our Al Quoz lounge",
      description: "Visit our state-of-the-art climate-controlled adoption lounge in Al Quoz Creative Zone 3, Dubai. Spend unhurried time bonding with your puppy in a relaxing private playroom with our senior counselors.",
      time: "Step 2"
    },
    {
      num: "03",
      title: "Veterinary Clearance & Documentation",
      subtitle: "42-point clinical examination & UAE passport",
      description: "Prior to departure, a certified UAE veterinary doctor conducts a comprehensive final health inspection, confirms microchip ID registration with Dubai Municipality, and issues the official UAE Pet Passport.",
      time: "24 - 48 Hours"
    },
    {
      num: "04",
      title: "Chauffeured Delivery & Starter Kit",
      subtitle: "White-glove delivery across all 7 Emirates",
      description: "Your puppy travels in our temperature-controlled luxury vehicle straight to your doorstep in Dubai, Abu Dhabi, or the Northern Emirates, complete with our signature Starter Luxury Kit and 1-Year Genetic Health Warranty.",
      time: "Home Arrival"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
          Transparent & Thoughtful
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-sand-900">
          The 4-Step Adoption Process
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          We believe bringing home a companion should be an exciting, trustworthy, and stress-free journey. Here is how our white-glove adoption works.
        </p>
      </div>

      {/* Steps List */}
      <div className="max-w-4xl mx-auto space-y-8">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="bg-white p-8 rounded-3xl border border-sand-200 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="w-16 h-16 rounded-2xl bg-sand-900 text-gold-400 flex items-center justify-center font-serif text-2xl font-bold shrink-0">
              {step.num}
            </div>
            <div className="space-y-2 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h3 className="font-serif text-xl font-bold text-sand-900">{step.title}</h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gold-50 text-gold-700 w-fit">
                  {step.time}
                </span>
              </div>
              <p className="text-xs font-medium text-gold-600">{step.subtitle}</p>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Starter Kit Included Box */}
      <div className="max-w-4xl mx-auto bg-sand-900 text-white p-8 sm:p-10 rounded-3xl border border-sand-800">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold text-white">
              Complimentary PawNest Luxury Starter Kit
            </h3>
            <p className="text-xs text-sand-300 max-w-xl leading-relaxed">
              Every adopted companion arrives with premium Royal Canin puppy food, a memory-foam orthopedic bed, blanket with mother's scent, food & water stainless bowls, chew toys, leash, and harness.
            </p>
          </div>
          <Link
            to="/puppies"
            className="bg-gold-500 hover:bg-gold-600 text-white font-medium text-xs px-6 py-3 rounded-full transition-colors shrink-0"
          >
            Browse Available Puppies
          </Link>
        </div>
      </div>

    </div>
  );
}
