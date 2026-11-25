import React, { useState, useEffect } from 'react';
import { Search, ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';
import { getFAQs } from '../api/client';
import siteConfig from '../config/siteConfig';
import SEOHead from '../components/common/SEOHead';

export default function FAQPage() {
  const [faqs, setFaqs] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const res = await getFAQs();
        setFaqs(res.data.results || res.data);
      } catch (err) {
        console.error("Failed loading FAQs", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFAQs();
  }, []);

  const categories = [
    { key: 'all', label: 'All Questions' },
    { key: 'adoption', label: 'Adoption Process' },
    { key: 'health', label: 'Health & Guarantee' },
    { key: 'delivery', label: 'Delivery & Logistics' },
    { key: 'general', label: 'General Care' },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <SEOHead
        title="Frequently Asked Questions"
        description="Everything you need to know about puppy adoption, vaccinations, UAE microchipping, 1-year health guarantee, and doorstep delivery."
      />

      {/* Header */}
      <div className="text-center space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-cta-500">
          Knowledge Base
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brown-900">
          Frequently Asked Questions
        </h1>
        <p className="text-brown-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Clear answers regarding Dubai Municipality health protocols, adoption criteria, viewing appointments, and pet logistics.
        </p>
      </div>

      {/* Live Search & Filter Bar */}
      <div className="space-y-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search questions (e.g. vaccinations, delivery, hypoallergenic)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs px-4 py-3 pl-10 rounded-2xl border border-brown-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-cta-500"
          />
          <Search className="w-4 h-4 text-brown-400 absolute left-3.5 top-3.5" />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`text-xs px-3.5 py-1.5 rounded-full font-semibold transition-all ${
                selectedCategory === cat.key
                  ? 'bg-cta-500 text-white shadow-sm'
                  : 'bg-white text-brown-700 border border-brown-200 hover:bg-cream-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grouped Accordion List */}
      <div className="space-y-3">
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-16 bg-white rounded-2xl animate-pulse border border-brown-100"></div>
            ))}
          </div>
        ) : filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, idx) => (
            <div
              key={faq.id || idx}
              className="bg-white rounded-2xl border border-brown-100 shadow-soft overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-5 text-left font-serif font-bold text-sm text-brown-900 flex items-center justify-between hover:text-cta-500 transition-colors"
                aria-expanded={openIndex === idx}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-cta-500 transition-transform ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-5 pb-5 text-xs text-brown-700 leading-relaxed border-t border-brown-50 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="bg-white p-8 text-center rounded-2xl border border-brown-100 text-xs text-brown-600">
            No questions matching "{search}". Message our WhatsApp concierge directly for instant answers.
          </div>
        )}
      </div>

    </div>
  );
}
