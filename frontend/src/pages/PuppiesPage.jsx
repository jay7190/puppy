import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Filter, Search, SlidersHorizontal, RotateCcw, AlertCircle, 
  Sparkles, Check, ChevronDown, ChevronLeft, ChevronRight
} from 'lucide-react';
import { getPuppies, getBreeds } from '../api/client';
import siteConfig from '../config/siteConfig';
import SEOHead from '../components/common/SEOHead';
import PuppyCard from '../components/puppies/PuppyCard';
import EnquiryModal from '../components/forms/EnquiryModal';
import { PuppyGridSkeleton } from '../components/common/Skeletons';

export default function PuppiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Sync state with URL query parameters
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedBreed, setSelectedBreed] = useState(searchParams.get('breed') || '');
  const [selectedGender, setSelectedGender] = useState(searchParams.get('gender') || '');
  const [selectedOrigin, setSelectedOrigin] = useState(searchParams.get('origin') || '');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || 'available');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || '-is_featured');
  const [page, setPage] = useState(parseInt(searchParams.get('page') || '1', 10));

  const [puppies, setPuppies] = useState([]);
  const [breeds, setBreeds] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal State
  const [selectedPuppy, setSelectedPuppy] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Load breeds list for dropdown
  useEffect(() => {
    const fetchBreeds = async () => {
      try {
        const res = await getBreeds();
        setBreeds(res.data.results || res.data);
      } catch (err) {
        console.error("Failed loading breeds", err);
      }
    };
    fetchBreeds();
  }, []);

  // Fetch puppies whenever filter state changes
  useEffect(() => {
    const fetchCatalog = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = { page };
        if (searchQuery) params.search = searchQuery;
        if (selectedBreed) params.breed = selectedBreed;
        if (selectedGender) params.gender = selectedGender;
        if (selectedOrigin) params.origin = selectedOrigin;
        if (selectedStatus) params.status = selectedStatus;
        if (sortBy) params.ordering = sortBy;

        // Update URL query parameters
        const urlParams = {};
        if (searchQuery) urlParams.search = searchQuery;
        if (selectedBreed) urlParams.breed = selectedBreed;
        if (selectedGender) urlParams.gender = selectedGender;
        if (selectedOrigin) urlParams.origin = selectedOrigin;
        if (selectedStatus && selectedStatus !== 'available') urlParams.status = selectedStatus;
        if (sortBy && sortBy !== '-is_featured') urlParams.sort = sortBy;
        if (page > 1) urlParams.page = page;
        setSearchParams(urlParams, { replace: true });

        const res = await getPuppies(params);
        const results = res.data.results || res.data;
        setPuppies(results);
        const count = res.data.count || results.length;
        setTotalCount(count);
        setTotalPages(Math.ceil(count / 9) || 1);
      } catch (err) {
        console.error("Error loading puppies catalog", err);
        setError("Failed to load companion catalog. Please verify your connection.");
      } finally {
        setLoading(false);
      }
    };
    fetchCatalog();
  }, [selectedBreed, selectedGender, selectedOrigin, selectedStatus, sortBy, page, searchQuery]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBreed('');
    setSelectedGender('');
    setSelectedOrigin('');
    setSelectedStatus('available');
    setSortBy('-is_featured');
    setPage(1);
    setSearchParams({});
  };

  const openEnquiry = (puppy) => {
    setSelectedPuppy(puppy);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SEOHead
        title="Meet the Pups"
        description="Browse available puppies for adoption in Dubai. Filter by breed, gender, origin (local vs imported), and status with transparent AED pricing."
      />

      {/* Page Header Banner */}
      <div className="bg-brown-900 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-lg border border-brown-800">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 text-apricot-400 text-sm font-hand tracking-wide">
            <Sparkles className="w-4 h-4 text-apricot-400" />
            <span>from Teddy's sketchbook</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Available puppies
          </h1>
          <p className="text-cream-300 text-xs sm:text-sm leading-relaxed">
            Every listing shows real photos of the actual puppy. Open a profile to see them all, then ask us about them on WhatsApp.
          </p>
        </div>
      </div>

      {/* Main Grid: Filters Sidebar + Catalog */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* DESKTOP FILTERS SIDEBAR */}
        <aside className="hidden lg:block bg-white p-6 rounded-3xl border border-brown-100 shadow-soft sticky top-28 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-brown-50">
            <h3 className="font-serif font-bold text-base text-brown-900 flex items-center gap-2">
              <Filter className="w-4 h-4 text-cta-500" /> Filters
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs text-brown-500 hover:text-cta-500 flex items-center gap-1 font-semibold transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          {/* Search Bar */}
          <div>
            <label className="block text-[11px] font-bold text-brown-800 uppercase tracking-wider mb-1.5">
              Search by Keyword
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Name, color, traits..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
                className="w-full text-xs px-3.5 py-2.5 pl-8 rounded-xl border border-brown-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cta-500"
              />
              <Search className="w-3.5 h-3.5 text-brown-400 absolute left-2.5 top-3" />
            </div>
          </div>

          {/* Breed Dropdown */}
          <div>
            <label className="block text-[11px] font-bold text-brown-800 uppercase tracking-wider mb-1.5">
              Breed
            </label>
            <select
              value={selectedBreed}
              onChange={(e) => { setSelectedBreed(e.target.value); setPage(1); }}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-brown-200 bg-white focus:outline-none focus:ring-2 focus:ring-cta-500"
            >
              <option value="">All Breeds</option>
              {breeds.map((b) => (
                <option key={b.slug} value={b.slug}>{b.name}</option>
              ))}
            </select>
          </div>

          {/* Origin: Showroom Local vs Imported */}
          <div>
            <label className="block text-[11px] font-bold text-brown-800 uppercase tracking-wider mb-1.5">
              Origin
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: 'All', value: '' },
                { label: 'Local', value: 'local' },
                { label: 'Import', value: 'imported' },
              ].map((originOpt) => (
                <button
                  key={originOpt.value}
                  type="button"
                  onClick={() => { setSelectedOrigin(originOpt.value); setPage(1); }}
                  className={`py-2 text-[11px] font-semibold rounded-xl border transition-all ${
                    selectedOrigin === originOpt.value
                      ? 'bg-cta-500 text-white border-cta-500 shadow-sm'
                      : 'bg-white text-brown-700 border-brown-200 hover:border-brown-300'
                  }`}
                >
                  {originOpt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-[11px] font-bold text-brown-800 uppercase tracking-wider mb-1.5">
              Gender
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: 'All', value: '' },
                { label: 'Boy', value: 'male' },
                { label: 'Girl', value: 'female' },
              ].map((g) => (
                <button
                  key={g.value}
                  type="button"
                  onClick={() => { setSelectedGender(g.value); setPage(1); }}
                  className={`py-2 text-[11px] font-semibold rounded-xl border transition-all ${
                    selectedGender === g.value
                      ? 'bg-cta-500 text-white border-cta-500 shadow-sm'
                      : 'bg-white text-brown-700 border-brown-200 hover:border-brown-300'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-[11px] font-bold text-brown-800 uppercase tracking-wider mb-1.5">
              Availability
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setPage(1); }}
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-brown-200 bg-white focus:outline-none focus:ring-2 focus:ring-cta-500"
            >
              <option value="">All Statuses</option>
              <option value="available">Available Only</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Gone Home (Sold)</option>
            </select>
          </div>
        </aside>

        {/* RESULTS SECTION */}
        <main className="lg:col-span-3 space-y-6">
          
          {/* Top Sort & Count Bar */}
          <div className="bg-white p-4 rounded-2xl border border-brown-100 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-brown-700 font-medium">
              Showing <span className="font-bold text-brown-900">{totalCount}</span> companions in Dubai
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-cream-200 text-brown-800 rounded-xl"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-cta-500" /> Filter
              </button>

              {/* Sorting */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-brown-500">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs font-semibold py-1.5 px-3 rounded-xl border border-brown-200 bg-white focus:outline-none focus:ring-2 focus:ring-cta-500"
                >
                  <option value="-is_featured">Featured First</option>
                  <option value="price_aed">Price: Low to High</option>
                  <option value="-price_aed">Price: High to Low</option>
                  <option value="age_months">Age: Youngest</option>
                  <option value="-created_at">Recently Added</option>
                </select>
              </div>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="p-4 bg-red-50 text-red-700 rounded-2xl border border-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Puppies Grid */}
          {loading ? (
            <PuppyGridSkeleton count={6} />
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
            <div className="bg-white rounded-3xl p-12 text-center border border-brown-100 shadow-soft space-y-4">
              <div className="w-16 h-16 rounded-full bg-cream-200 text-cta-500 flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-brown-900">
                No matching companions found
              </h3>
              <p className="text-xs text-brown-600 max-w-sm mx-auto leading-relaxed">
                We couldn't find any puppies matching your exact filters. Try clearing breed or origin selections to view other companions.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-cta-500 hover:bg-cta-600 text-white text-xs font-bold px-5 py-2.5 rounded-full shadow transition-all"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="p-2 rounded-xl border border-brown-200 bg-white text-brown-800 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-cream-200 transition-colors"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setPage(idx + 1)}
                  className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                    page === idx + 1
                      ? 'bg-cta-500 text-white shadow-sm'
                      : 'bg-white border border-brown-200 text-brown-800 hover:bg-cream-200'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="p-2 rounded-xl border border-brown-200 bg-white text-brown-800 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-cream-200 transition-colors"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </main>

      </div>

      {/* Adoption Enquiry Modal */}
      <EnquiryModal
        puppy={selectedPuppy}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
