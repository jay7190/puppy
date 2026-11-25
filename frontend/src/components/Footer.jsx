import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Phone, Mail, Clock, ShieldCheck, Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sand-900 text-sand-200 pt-16 pb-12 border-t border-sand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand & Story */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400">
                <Heart className="w-5 h-5 fill-gold-400" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                PawNest<span className="text-gold-400 font-sans ml-1 text-lg">Dubai</span>
              </span>
            </div>
            <p className="text-sm text-sand-400 leading-relaxed">
              Dubai's premier ethical puppy adoption sanctuary. We raise vet-certified, microchipped, and cherished canine companions in compliant luxury environments.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3.5 py-2 rounded-lg transition-colors font-medium"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp VIP Concierge
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-semibold text-base tracking-wide">Explore Sanctuary</h4>
            <ul className="space-y-2 text-sm text-sand-300">
              <li>
                <Link to="/puppies" className="hover:text-gold-400 transition-colors">Available Puppies (AED)</Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-gold-400 transition-colors">4-Step Adoption Process</Link>
              </li>
              <li>
                <Link to="/health-guarantee" className="hover:text-gold-400 transition-colors">1-Year Health Guarantee</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gold-400 transition-colors">Our Ethical Philosophy</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold-400 transition-colors">Book Private Viewing</Link>
              </li>
            </ul>
          </div>

          {/* Popular Breeds */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-semibold text-base tracking-wide">Popular Breeds</h4>
            <ul className="space-y-2 text-sm text-sand-300">
              <li>
                <Link to="/puppies?breed=french-bulldog" className="hover:text-gold-400 transition-colors">French Bulldog Puppies</Link>
              </li>
              <li>
                <Link to="/puppies?breed=maltipoo" className="hover:text-gold-400 transition-colors">Hypoallergenic Maltipoos</Link>
              </li>
              <li>
                <Link to="/puppies?breed=golden-retriever" className="hover:text-gold-400 transition-colors">Golden Retrievers</Link>
              </li>
              <li>
                <Link to="/puppies?breed=pomeranian" className="hover:text-gold-400 transition-colors">Teacup Pomeranians</Link>
              </li>
              <li>
                <Link to="/puppies?breed=cavapoo" className="hover:text-gold-400 transition-colors">Ruby Cavapoos</Link>
              </li>
            </ul>
          </div>

          {/* Dubai Physical Sanctuary Location */}
          <div className="space-y-3">
            <h4 className="text-white font-serif font-semibold text-base tracking-wide">Sanctuary & Clinic</h4>
            <ul className="space-y-2.5 text-sm text-sand-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 mt-1 shrink-0" />
                <span>Warehouse 14, Al Quoz Creative Zone 3, Dubai, United Arab Emirates</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span>+971 4 399 2211 / +971 50 123 4567</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>adoptions@pawnest.ae</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Mon – Sun: 10:00 AM – 8:00 PM (GST)</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal & Compliance Strip */}
        <div className="pt-8 border-t border-sand-800 text-xs text-sand-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Licensed by Dubai Municipality & Ministry of Climate Change and Environment (MOCCAE).</span>
          </div>
          <div>
            © {new Date().getFullYear()} PawNest Dubai FZ-LLC. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
