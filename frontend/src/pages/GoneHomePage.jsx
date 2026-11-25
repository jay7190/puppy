import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Heart, ArrowRight } from 'lucide-react';
import { getPuppies } from '../api/client';
import siteConfig from '../config/siteConfig';
import SEOHead from '../components/common/SEOHead';
import PuppyCard from '../components/puppies/PuppyCard';
import { PuppyGridSkeleton } from '../components/common/Skeletons';

export default function GoneHomePage() {
  const [soldPuppies, setSoldPuppies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSold = async () => {
      try {
        const res = await getPuppies({ status: 'sold' });
        setSoldPuppies(res.data.results || res.data);
      } catch (err) {
        console.error("Failed loading sold puppies", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSold();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <SEOHead
        title="Gone Home"
        description="Celebrating companions who have found their forever families across Dubai, Abu Dhabi, and the UAE."
      />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-cta-500">
          Happy Endings
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brown-900">
          Gone Home
        </h1>
        <p className="text-brown-600 text-xs sm:text-sm leading-relaxed">
          These sweet companions have successfully completed their adoption journeys and are thriving in loving UAE households.
        </p>
      </div>

      {/* Sold Puppies Grid */}
      {loading ? (
        <PuppyGridSkeleton count={3} />
      ) : soldPuppies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {soldPuppies.map((pup) => (
            <div key={pup.id} className="relative group">
              <PuppyCard puppy={pup} />
              <div className="absolute inset-0 bg-brown-900/10 pointer-events-none rounded-3xl"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white p-12 text-center rounded-3xl border border-brown-100 space-y-3">
          <p className="text-xs text-brown-600">All current companions are actively looking for homes!</p>
          <Link to="/puppies" className="inline-block bg-cta-500 text-white px-5 py-2 rounded-full text-xs font-bold">
            Browse Available Pups
          </Link>
        </div>
      )}

      {/* Footer CTA */}
      <div className="bg-brown-900 text-white p-8 rounded-3xl border border-brown-800 text-center max-w-3xl mx-auto space-y-3">
        <h3 className="font-serif text-2xl font-bold">Looking for a Companion Like These?</h3>
        <p className="text-cream-300 text-xs max-w-lg mx-auto">
          We welcome new ethical litters every month. Speak with our Al Quoz adoption specialists to submit a breed reservation.
        </p>
        <Link to="/puppies" className="inline-flex items-center gap-2 bg-cta-500 hover:bg-cta-600 text-white font-bold text-xs px-6 py-2.5 rounded-full transition-colors">
          <span>View Available Litters</span> <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
