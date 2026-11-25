import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Filter, Search, SlidersHorizontal, RotateCcw, AlertCircle, 
  Sparkles, Check, ChevronDown 
} from 'lucide-react';
import { getPuppies, getBreeds } from '../api/client';
import PuppyCard from '../components/PuppyCard';
import EnquiryModal from '../components/EnquiryModal';

export default function PuppiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [puppies, setPuppies] = useState([]);
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // Filter States
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedBreed, setSelectedBreed] = useState(searchParams.get('breed') || '');
  const [selectedGender, setSelectedGender] = useState(searchParams.get('gender') || '');
  const [selectedSize, setSelectedSize] = useState(searchParams.get('size') || '');
  const [hypoallergenicOnly, setHypoallergenicOnly] = useState(searchParams.get('hypoallergenic') === 'true');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('max_price') || '15000');
  const [sortBy, setSortBy] = useState('-featured');

  // Modal State
  const [selectedPuppy, setSelectedPuppy] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const loadBreeds = async () => {
      try {
        const res = await getBreeds();
        setBreeds(res.data.results || res.data);
      } catch (err) {
        console.error("Failed loading breeds", err);
      }
    };
    loadBreeds();
  }, []);

  const fetchPuppies = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (selectedBreed) params.breed = selectedBreed;
      if (selectedGender) params.gender = selectedGender;
      if (selectedSize) params.size = selectedSize;
      if (hypoallergenicOnly) params.hypoallergenic = true;
      if (selectedStatus) params.status = selectedStatus;
      if (maxPrice) params.max_price = maxPrice;
      if (sortBy) params.ordering = sortBy;

      const res = await getPuppies(params);
      const results = res.data.results || res.data;
      setPuppies(results);
      setTotalCount(res.data.count || results.length);
    } catch (err) {
      console.error("Failed loading puppies", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPuppies();
  }, [selectedBreed, selectedGender, selectedSize, hypoallergenicOnly, selectedStatus, maxPrice, sortBy]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchPuppies();
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBreed('');
    setSelectedGender('');
    setSelectedSize('');
    setHypoallergenicOnly(false);
    setSelectedStatus('');
    setMaxPrice('15000');
    setSortBy('-featured');
    setSearchParams({});
  };

  const openEnquiry = (puppy) => {
    setSelectedPuppy(puppy);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-sand-900 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-lg border border-sand-800">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 text-gold-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Dubai Puppy Catalog
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Meet Your Next Family Member
          </h1>
          <p className="text-sand-300 text-sm leading-relaxed">
            All puppies are vet certified, vaccinated, microchipped, and presented with transparent pricing in UAE Dirhams (AED).
          </p>
        </div>
      </div>

      {/* Main Grid: Filters Sidebar + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* DESKTOP FILTERS SIDEBAR */}
        <aside className="hidden lg:block bg-white p-6 rounded-2xl border border-sand-200 shadow-sm sticky top-28 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-sand-100">
            <h3 className="font-serif font-bold text-lg text-sand-900 flex items-center gap-2">
              <Filter className="w-4 h-4 text-gold-500" /> Filters
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs text-slate-500 hover:text-gold-600 flex items-center gap-1 font-medium transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          {/* Search bar */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Search by Name / Keyword
            </label>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="e.g. Milo, Cavapoo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 pl-9 rounded-xl border border-sand-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </form>
          </div>

          {/* Breed Filter */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Breed
            </label>
            <select
              value={selectedBreed}
              onChange={(e) => setSelectedBreed(e.target.value)}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-sand-300 bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/50"
            >
              <option value="">All Breeds</option>
              {breeds.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name} ({b.puppy_count || 0})
                </option>
              ))}
            </select>
          </div>

          {/* Max Price Range Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Max Price
              </label>
              <span className="text-xs font-bold text-gold-600 font-serif">
                AED {Number(maxPrice).toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min="4000"
              max="15000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full accent-gold-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>AED 4,000</span>
              <span>AED 15,000</span>
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Gender
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['', 'Male', 'Female'].map((gender) => (
                <button
                  key={gender}
                  type="button"
                  onClick={() => setSelectedGender(gender)}
                  className={`py-2 text-xs font-medium rounded-xl border transition-all ${
                    selectedGender === gender
                      ? 'bg-gold-500 text-white border-gold-500 shadow-sm'
                      : 'bg-white text-slate-600 border-sand-200 hover:border-sand-300'
                  }`}
                >
                  {gender === '' ? 'All' : gender}
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Adult Size
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {['', 'Small', 'Medium', 'Large'].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`py-2 text-[11px] font-medium rounded-xl border transition-all ${
                    selectedSize === size
                      ? 'bg-gold-500 text-white border-gold-500 shadow-sm'
                      : 'bg-white text-slate-600 border-sand-200 hover:border-sand-300'
                  }`}
                >
                  {size === '' ? 'All' : size}
                </button>
              ))}
            </div>
          </div>

          {/* Hypoallergenic Checkbox */}
          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hypoallergenicOnly}
                onChange={(e) => setHypoallergenicOnly(e.target.checked)}
                className="w-4 h-4 text-gold-500 rounded border-sand-300 focus:ring-gold-500"
              />
              <span className="text-xs font-medium text-slate-700">
                Hypoallergenic Only (Low Shedding)
              </span>
            </label>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Availability
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-sand-300 bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/50"
            >
              <option value="">All Statuses</option>
              <option value="Available">Available Only</option>
              <option value="Reserved">Reserved</option>
              <option value="Adopted">Adopted / Homed</option>
            </select>
          </div>

        </aside>

        {/* RESULTS SECTION */}
        <main className="lg:col-span-3 space-y-6">
          
          {/* Top Sort & Count Bar */}
          <div className="bg-white p-4 rounded-2xl border border-sand-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-600 font-medium">
              Showing <span className="font-bold text-sand-900">{puppies.length}</span> companions in Dubai
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-sand-100 rounded-xl text-slate-700 hover:bg-sand-200"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> Filter
              </button>

              {/* Sorting */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs font-medium py-1.5 px-3 rounded-xl border border-sand-200 bg-white focus:outline-none focus:ring-2 focus:ring-gold-500"
                >
                  <option value="-featured">Featured First</option>
                  <option value="price_aed">Price: Low to High</option>
                  <option value="-price_aed">Price: High to Low</option>
                  <option value="age_weeks">Age: Youngest</option>
                  <option value="-created_at">Recently Added</option>
                </select>
              </div>
            </div>
          </div>

          {/* Puppies Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-sand-200"></div>
              ))}
            </div>
          ) : puppies.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {puppies.map((puppy) => (
                <PuppyCard
                  key={puppy.id}
                  puppy={puppy}
                  onEnquire={openEnquiry}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="bg-white rounded-3xl p-12 text-center border border-sand-200 space-y-4">
              <div className="w-16 h-16 rounded-full bg-sand-100 text-gold-500 flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-sand-900">
                No matching puppies found
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                We couldn't find any companions matching your exact filters. Try adjusting your price range, clearing breed preferences, or resetting all filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-gold-500 hover:bg-gold-600 text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow transition-all"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </main>

      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        puppy={selectedPuppy}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </div>
  );
}
