import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Users, Heart, Plus, Edit2, Trash2, CheckCircle2, Clock, 
  MessageCircle, Search, RefreshCw, X, Shield, DollarSign, Sparkles,
  Download, Image, HelpCircle, Settings, LogOut, ArrowRight, Video, Star, ExternalLink,
  ChevronRight, AlertCircle, FileText
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import siteConfig from '../config/siteConfig';
import { 
  getAdminStats, getPuppies, createPuppy, updatePuppy, deletePuppy, togglePuppyStatus,
  getEnquiries, updateEnquiry, deleteEnquiry, exportEnquiriesCSV,
  getBreeds, getTestimonials, createTestimonial, deleteTestimonial,
  getGallery, createGalleryItem, deleteGalleryItem,
  getFAQs, createFAQ, deleteFAQ,
  getSiteSettings, updateSiteSettings
} from '../api/client';

export default function AdminDashboardPage() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'puppies' | 'enquiries' | 'testimonials' | 'gallery' | 'faqs' | 'settings'
  const [stats, setStats] = useState(null);
  const [puppies, setPuppies] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [breeds, setBreeds] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  // Filters & Search
  const [puppySearch, setPuppySearch] = useState('');
  const [puppyStatusFilter, setPuppyStatusFilter] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('');

  // Selected Enquiry Detail Drawer
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  // Puppy Modal State
  const [isPuppyModalOpen, setIsPuppyModalOpen] = useState(false);
  const [editingPuppy, setEditingPuppy] = useState(null);
  const [puppyForm, setPuppyForm] = useState({
    name: '',
    breed_id: '',
    gender: 'male',
    age_months: 2.5,
    color: '',
    origin: 'local',
    price_aed: '',
    status: 'available',
    is_featured: false,
    has_video: false,
    video: '',
    description: '',
    microchip_id: '',
    image_urls: [''],
  });

  // Content Modal States
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);
  const [testimonialForm, setTestimonialForm] = useState({ client_name: '', location: 'Dubai Marina', puppy_name: '', rating: 5, quote: '', avatar_url: '' });

  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [galleryForm, setGalleryForm] = useState({ title: '', image_url: '', category: 'happy_family', puppy_name: '' });

  const [isFAQModalOpen, setIsFAQModalOpen] = useState(false);
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', category: 'adoption', order: 1 });

  const isAdmin = user?.role === 'admin' || user?.is_admin;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, navigate]);

  const refreshData = async () => {
    setLoading(true);
    try {
      const [stRes, pupRes, enqRes, brdRes, testRes, galRes, faqRes, setRes] = await Promise.all([
        getAdminStats().catch(() => ({ data: {} })),
        getPuppies({ search: puppySearch, status: puppyStatusFilter }),
        getEnquiries(enquiryStatusFilter ? { status: enquiryStatusFilter } : {}),
        getBreeds(),
        getTestimonials(),
        getGallery(),
        getFAQs(),
        getSiteSettings().catch(() => ({ data: siteConfig })),
      ]);

      setStats(stRes.data);
      setPuppies(pupRes.data.results || pupRes.data);
      setEnquiries(enqRes.data.results || enqRes.data);
      setBreeds(brdRes.data.results || brdRes.data);
      setTestimonials(testRes.data.results || testRes.data);
      setGallery(galRes.data.results || galRes.data);
      setFaqs(faqRes.data.results || faqRes.data);
      setSettings(setRes.data);
    } catch (err) {
      console.error("Dashboard refresh error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      refreshData();
    }
  }, [isAuthenticated, puppySearch, puppyStatusFilter, enquiryStatusFilter]);

  // Status toggle handler
  const handleToggleStatus = async (slug, newStatus) => {
    try {
      await togglePuppyStatus(slug, newStatus);
      refreshData();
    } catch (err) {
      console.error(err);
      alert("Failed to toggle status");
    }
  };

  // Open Create Puppy
  const handleOpenCreatePuppy = () => {
    setEditingPuppy(null);
    setPuppyForm({
      name: '',
      breed_id: breeds[0]?.id || '',
      gender: 'male',
      age_months: 2.5,
      color: '',
      origin: 'local',
      price_aed: 7500,
      status: 'available',
      is_featured: false,
      has_video: false,
      video: '',
      description: '',
      microchip_id: `981098${Math.floor(1000 + Math.random() * 9000)}`,
      image_urls: ['https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80'],
    });
    setIsPuppyModalOpen(true);
  };

  // Open Edit Puppy
  const handleOpenEditPuppy = (pup) => {
    setEditingPuppy(pup);
    setPuppyForm({
      name: pup.name,
      breed_id: pup.breed?.id || pup.breed,
      gender: pup.gender,
      age_months: pup.age_months,
      color: pup.color,
      origin: pup.origin,
      price_aed: pup.price_aed,
      status: pup.status,
      is_featured: pup.is_featured,
      has_video: pup.has_video,
      video: pup.video || '',
      description: pup.description,
      microchip_id: pup.health_info?.microchip_id || '',
      image_urls: [pup.primary_image, ...(pup.images?.map(i => i.display_url || i.image_url) || [])].filter(Boolean),
    });
    setIsPuppyModalOpen(true);
  };

  // Save Puppy
  const handleSavePuppy = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: puppyForm.name,
        breed_id: puppyForm.breed_id,
        gender: puppyForm.gender,
        age_months: parseFloat(puppyForm.age_months),
        color: puppyForm.color,
        origin: puppyForm.origin,
        price_aed: parseFloat(puppyForm.price_aed),
        status: puppyForm.status,
        is_featured: puppyForm.is_featured,
        has_video: puppyForm.has_video,
        video: puppyForm.video,
        description: puppyForm.description,
        health_info: {
          vaccinated: true,
          microchipped: true,
          dewormed: true,
          passport_ready: true,
          health_certified: true,
          microchip_id: puppyForm.microchip_id,
          warranty_months: 12
        }
      };

      if (editingPuppy) {
        await updatePuppy(editingPuppy.slug, payload);
      } else {
        await createPuppy(payload);
      }
      setIsPuppyModalOpen(false);
      refreshData();
    } catch (err) {
      console.error(err);
      alert("Error saving puppy profile.");
    }
  };

  // Delete Puppy (Role protected)
  const handleDeletePuppy = async (slug, name) => {
    if (!isAdmin) {
      alert("Permission Denied: Staff role cannot delete puppy records. Only Admin can delete.");
      return;
    }
    if (window.confirm(`Are you sure you want to delete ${name}? This action cannot be undone.`)) {
      try {
        await deletePuppy(slug);
        refreshData();
      } catch (err) {
        console.error(err);
        alert("Failed deleting puppy.");
      }
    }
  };

  // Update Enquiry Status
  const handleUpdateEnquiryStatus = async (id, newStatus) => {
    try {
      await updateEnquiry(id, { status: newStatus });
      refreshData();
      if (selectedEnquiry && selectedEnquiry.id === id) {
        setSelectedEnquiry(prev => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      console.error(err);
      alert("Failed updating enquiry status");
    }
  };

  // Delete Enquiry
  const handleDeleteEnquiry = async (id) => {
    if (!isAdmin) {
      alert("Permission Denied: Only Admin can delete enquiry records.");
      return;
    }
    if (window.confirm("Delete this customer lead?")) {
      try {
        await deleteEnquiry(id);
        setSelectedEnquiry(null);
        refreshData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Save Site Settings
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      await updateSiteSettings(settings);
      alert("Site settings updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed updating settings.");
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col lg:flex-row">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full lg:w-64 bg-brown-900 text-cream-200 p-6 flex flex-col justify-between shrink-0 border-r border-brown-800">
        <div className="space-y-6">
          {/* Brand & User Role */}
          <div>
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-apricot-500/20 text-apricot-400 flex items-center justify-center">
                <Heart className="w-5 h-5 fill-apricot-400" />
              </div>
              <span className="font-serif text-lg font-bold text-white">PawNest Admin</span>
            </Link>

            <div className="mt-4 p-3 rounded-xl bg-brown-800/80 border border-brown-700/60 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-white block">{user?.username}</span>
                <span className="text-[10px] text-apricot-300 capitalize">Role: {user?.role || 'Staff'}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isAdmin ? 'bg-cta-500 text-white' : 'bg-brown-700 text-cream-300'}`}>
                {isAdmin ? 'Admin' : 'Staff'}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1 text-xs">
            {[
              { id: 'overview', label: 'Dashboard Overview', icon: Sparkles },
              { id: 'puppies', label: `Puppies (${puppies.length})`, icon: Heart },
              { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: MessageCircle },
              { id: 'testimonials', label: 'Testimonials', icon: Star },
              { id: 'gallery', label: 'Gallery Showcase', icon: Image },
              { id: 'faqs', label: 'FAQs Manager', icon: HelpCircle },
              { id: 'settings', label: 'Site Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold transition-all ${
                    activeTab === item.id
                      ? 'bg-cta-500 text-white shadow-sm'
                      : 'text-cream-300 hover:bg-brown-800/60 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer actions */}
        <div className="pt-6 border-t border-brown-800 space-y-2 text-xs">
          <Link
            to="/"
            target="_blank"
            className="flex items-center gap-2 text-cream-300 hover:text-white py-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-apricot-400" />
            <span>Open Public Website</span>
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 text-red-400 hover:text-red-300 py-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-6 sm:p-10 space-y-8 overflow-y-auto">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brown-100">
          <div>
            <h1 className="font-serif text-3xl font-bold text-brown-900 capitalize">
              {activeTab === 'overview' ? 'Operations Overview' : activeTab} Management
            </h1>
            <p className="text-xs text-brown-500">PawNest Dubai Staff Console</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={refreshData}
              className="flex items-center gap-1.5 bg-white border border-brown-200 text-brown-700 text-xs font-bold px-3.5 py-2 rounded-xl shadow-sm hover:bg-cream-200"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
            {activeTab === 'puppies' && (
              <button
                onClick={handleOpenCreatePuppy}
                className="flex items-center gap-1.5 bg-cta-500 hover:bg-cta-600 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm"
              >
                <Plus className="w-4 h-4" /> Add New Puppy
              </button>
            )}
          </div>
        </div>

        {/* TAB 1: OVERVIEW & STAT CARDS */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stat Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white p-5 rounded-3xl border border-brown-100 shadow-soft">
                <span className="text-[10px] uppercase font-bold text-brown-400 block">Total Puppies</span>
                <span className="font-serif text-3xl font-bold text-brown-900">{stats?.total_puppies || puppies.length}</span>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-brown-100 shadow-soft">
                <span className="text-[10px] uppercase font-bold text-emerald-600 block">Available</span>
                <span className="font-serif text-3xl font-bold text-emerald-600">{stats?.available || 0}</span>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-brown-100 shadow-soft">
                <span className="text-[10px] uppercase font-bold text-amber-600 block">Reserved</span>
                <span className="font-serif text-3xl font-bold text-amber-600">{stats?.reserved || 0}</span>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-brown-100 shadow-soft">
                <span className="text-[10px] uppercase font-bold text-brown-400 block">Gone Home</span>
                <span className="font-serif text-3xl font-bold text-brown-700">{stats?.sold || 0}</span>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-brown-100 shadow-soft">
                <span className="text-[10px] uppercase font-bold text-cta-500 block">Total Enquiries</span>
                <span className="font-serif text-3xl font-bold text-cta-600">{enquiries.length}</span>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-brown-100 shadow-soft">
                <span className="text-[10px] uppercase font-bold text-brown-400 block">Live AED Value</span>
                <span className="font-serif text-xl font-bold text-cta-600 truncate block">
                  AED {Number(stats?.catalog_value_aed || 0).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Quick Summary Split */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Enquiries */}
              <div className="bg-white p-6 rounded-3xl border border-brown-100 shadow-soft space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-brown-50">
                  <h3 className="font-serif font-bold text-base text-brown-900">Recent Adoption Leads</h3>
                  <button onClick={() => setActiveTab('enquiries')} className="text-xs font-bold text-cta-500 hover:underline">
                    View All Enquiries →
                  </button>
                </div>
                <div className="space-y-3">
                  {enquiries.slice(0, 4).map((enq) => (
                    <div key={enq.id} className="p-3 bg-cream-50 rounded-2xl flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-brown-900 block">{enq.name}</span>
                        <span className="text-brown-500 text-[11px]">{enq.puppy_name || enq.breed_interest || 'General'} • {enq.phone}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        enq.status === 'new' ? 'bg-blue-100 text-blue-700' : 'bg-cream-200 text-brown-700'
                      }`}>
                        {enq.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Showroom Breeds Overview */}
              <div className="bg-white p-6 rounded-3xl border border-brown-100 shadow-soft space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-brown-50">
                  <h3 className="font-serif font-bold text-base text-brown-900">Showroom Breed Taxonomy</h3>
                  <button onClick={() => setActiveTab('puppies')} className="text-xs font-bold text-cta-500 hover:underline">
                    Manage Puppies →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {breeds.map((b) => (
                    <div key={b.id} className="p-3 bg-cream-50 rounded-2xl border border-brown-100 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-brown-900 block">{b.name}</span>
                        <span className="text-[10px] text-brown-500">{b.origin}</span>
                      </div>
                      <span className="font-serif font-bold text-cta-600 text-sm">
                        {b.puppy_count || 0}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PUPPIES MANAGEMENT */}
        {activeTab === 'puppies' && (
          <div className="space-y-4">
            {/* Filter & Search Bar */}
            <div className="bg-white p-4 rounded-2xl border border-brown-100 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="Search puppies by name, color..."
                  value={puppySearch}
                  onChange={(e) => setPuppySearch(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 pl-8 rounded-xl border border-brown-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cta-500"
                />
                <Search className="w-3.5 h-3.5 text-brown-400 absolute left-2.5 top-3" />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={puppyStatusFilter}
                  onChange={(e) => setPuppyStatusFilter(e.target.value)}
                  className="text-xs font-semibold px-3 py-2 rounded-xl border border-brown-200 bg-white"
                >
                  <option value="">All Statuses</option>
                  <option value="available">Available Only</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Gone Home (Sold)</option>
                </select>
              </div>
            </div>

            {/* Puppies Table */}
            <div className="bg-white rounded-3xl border border-brown-100 shadow-soft overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-cream-200/80 text-brown-700 uppercase font-bold text-[11px] border-b border-brown-100">
                    <tr>
                      <th className="p-4">Puppy</th>
                      <th className="p-4">Breed</th>
                      <th className="p-4">Origin</th>
                      <th className="p-4">Adoption Fee</th>
                      <th className="p-4">Status Toggle</th>
                      <th className="p-4">Featured</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brown-50">
                    {puppies.map((p) => (
                      <tr key={p.id} className="hover:bg-cream-50/70 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.primary_image}
                              alt={p.name}
                              width="40"
                              height="40"
                              className="w-10 h-10 rounded-xl object-cover border border-brown-200 shrink-0"
                            />
                            <div>
                              <span className="font-bold text-brown-900 block">{p.name}</span>
                              <span className="text-[10px] text-brown-500">{p.gender === 'male' ? 'Boy' : 'Girl'} • {p.age_months} Mos</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-semibold text-brown-800">{p.breed_name}</td>
                        <td className="p-4">
                          <span className="capitalize text-[11px] font-medium text-brown-600 bg-cream-200 px-2 py-0.5 rounded-md">
                            {p.origin}
                          </span>
                        </td>
                        <td className="p-4 font-serif font-bold text-brown-900">
                          AED {Number(p.price_aed).toLocaleString()}
                        </td>
                        <td className="p-4">
                          <select
                            value={p.status}
                            onChange={(e) => handleToggleStatus(p.slug, e.target.value)}
                            className={`text-xs font-bold px-2.5 py-1 rounded-xl border focus:outline-none ${
                              p.status === 'available'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : p.status === 'reserved'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-brown-100 text-brown-700 border-brown-200'
                            }`}
                          >
                            <option value="available">Available</option>
                            <option value="reserved">Reserved</option>
                            <option value="sold">Gone Home</option>
                          </select>
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => updatePuppy(p.slug, { is_featured: !p.is_featured }).then(refreshData)}
                            className="p-1 text-apricot-500 hover:text-cta-500"
                            title="Toggle featured status"
                          >
                            <Star className={`w-4 h-4 ${p.is_featured ? 'fill-cta-500 text-cta-500' : 'text-brown-300'}`} />
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenEditPuppy(p)}
                              className="p-1.5 text-brown-600 hover:text-cta-500 hover:bg-cream-200 rounded-lg transition-colors"
                              title="Edit puppy"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeletePuppy(p.slug, p.name)}
                              disabled={!isAdmin}
                              className={`p-1.5 rounded-lg transition-colors ${
                                isAdmin
                                  ? 'text-brown-600 hover:text-red-600 hover:bg-red-50'
                                  : 'text-brown-300 cursor-not-allowed'
                              }`}
                              title={isAdmin ? "Delete puppy" : "Staff cannot delete records"}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CUSTOMER ENQUIRIES PIPELINE */}
        {activeTab === 'enquiries' && (
          <div className="space-y-4">
            {/* Top Toolbar */}
            <div className="bg-white p-4 rounded-2xl border border-brown-100 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-brown-700">Filter Status:</span>
                {['', 'new', 'contacted', 'in_progress', 'closed'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setEnquiryStatusFilter(st)}
                    className={`text-xs px-3 py-1 rounded-xl transition-all capitalize ${
                      enquiryStatusFilter === st
                        ? 'bg-cta-500 text-white font-bold'
                        : 'bg-cream-200 text-brown-700 hover:bg-cream-300'
                    }`}
                  >
                    {st === '' ? 'All' : st.replace('_', ' ')}
                  </button>
                ))}
              </div>

              {/* CSV Export Button */}
              <a
                href={exportEnquiriesCSV()}
                download
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" /> Export CSV Spreadsheet
              </a>
            </div>

            {/* Enquiries Grid */}
            <div className="grid grid-cols-1 gap-4">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-white p-6 rounded-3xl border border-brown-100 shadow-soft space-y-4 hover:border-apricot-400 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brown-50 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif font-bold text-base text-brown-900">{enq.name}</h3>
                        <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                          enq.status === 'new' ? 'bg-blue-100 text-blue-700' : 'bg-cream-200 text-brown-700'
                        }`}>
                          {enq.status}
                        </span>
                      </div>
                      <div className="text-xs text-brown-500 mt-0.5">
                        {enq.email} • {enq.phone} • Source: {enq.source}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Status Selector */}
                      <select
                        value={enq.status}
                        onChange={(e) => handleUpdateEnquiryStatus(enq.id, e.target.value)}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-brown-200 bg-white"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="in_progress">In Progress</option>
                        <option value="closed">Closed</option>
                      </select>

                      {/* WhatsApp Direct Action */}
                      <a
                        href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${enq.name}, thank you for contacting ${siteConfig.businessName}.`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-sm"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </a>

                      {/* View Drawer */}
                      <button
                        onClick={() => setSelectedEnquiry(enq)}
                        className="bg-cream-200 hover:bg-cream-300 text-brown-800 text-xs font-bold px-3 py-1.5 rounded-xl"
                      >
                        Detail Drawer
                      </button>

                      {/* Delete */}
                      {isAdmin && (
                        <button
                          onClick={() => handleDeleteEnquiry(enq.id)}
                          className="p-1.5 text-brown-400 hover:text-red-600 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-brown-700 bg-cream-50 p-4 rounded-2xl leading-relaxed">
                    <strong>Interest:</strong> {enq.puppy_name ? `${enq.puppy_name} (${enq.puppy_breed})` : (enq.breed_interest || 'General Adoption')}
                    <br />
                    "{enq.message}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-brown-100">
              <span className="text-xs font-bold text-brown-700">{testimonials.length} Client Testimonials</span>
              <button
                onClick={() => setIsTestimonialModalOpen(true)}
                className="bg-cta-500 hover:bg-cta-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
              >
                <Plus className="w-4 h-4 inline mr-1" /> Add Testimonial
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-white p-6 rounded-3xl border border-brown-100 shadow-soft space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm text-brown-900">{t.client_name}</h4>
                      <span className="text-[11px] text-brown-500">{t.location} • {t.puppy_name}</span>
                    </div>
                    {isAdmin && (
                      <button onClick={() => deleteTestimonial(t.id).then(refreshData)} className="text-brown-400 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-brown-700 italic leading-relaxed">"{t.quote}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: GALLERY */}
        {activeTab === 'gallery' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-brown-100">
              <span className="text-xs font-bold text-brown-700">{gallery.length} Gallery Items</span>
              <button
                onClick={() => setIsGalleryModalOpen(true)}
                className="bg-cta-500 hover:bg-cta-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
              >
                <Plus className="w-4 h-4 inline mr-1" /> Add Gallery Photo
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {gallery.map((g) => (
                <div key={g.id} className="bg-white rounded-2xl overflow-hidden border border-brown-100 shadow-soft group">
                  <div className="aspect-[4/3] bg-brown-100 relative">
                    <img src={g.image_url} alt={g.title} className="w-full h-full object-cover" />
                    {isAdmin && (
                      <button
                        onClick={() => deleteGalleryItem(g.id).then(refreshData)}
                        className="absolute top-2 right-2 bg-brown-900/80 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  <div className="p-3">
                    <h5 className="font-bold text-xs text-brown-900 truncate">{g.title}</h5>
                    <span className="text-[10px] text-cta-600 uppercase font-semibold">{g.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: FAQS */}
        {activeTab === 'faqs' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-brown-100">
              <span className="text-xs font-bold text-brown-700">{faqs.length} FAQs</span>
              <button
                onClick={() => setIsFAQModalOpen(true)}
                className="bg-cta-500 hover:bg-cta-600 text-white text-xs font-bold px-4 py-2 rounded-xl"
              >
                <Plus className="w-4 h-4 inline mr-1" /> Add FAQ
              </button>
            </div>

            <div className="space-y-3">
              {faqs.map((f) => (
                <div key={f.id} className="bg-white p-5 rounded-2xl border border-brown-100 shadow-soft space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase font-bold text-cta-500 bg-apricot-50 px-2 py-0.5 rounded">
                      {f.category}
                    </span>
                    {isAdmin && (
                      <button onClick={() => deleteFAQ(f.id).then(refreshData)} className="text-brown-400 hover:text-red-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <h4 className="font-serif font-bold text-sm text-brown-900">{f.question}</h4>
                  <p className="text-xs text-brown-600 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: SITE SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-white p-8 rounded-3xl border border-brown-100 shadow-soft max-w-2xl space-y-6">
            <h3 className="font-serif text-xl font-bold text-brown-900">General Website & Showroom Settings</h3>
            
            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Business Name</label>
                <input
                  type="text"
                  value={settings?.business_name || ''}
                  onChange={(e) => setSettings({ ...settings, business_name: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-brown-200"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Tagline</label>
                <input
                  type="text"
                  value={settings?.tagline || ''}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-brown-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-brown-800 mb-1">Phone</label>
                  <input
                    type="text"
                    value={settings?.phone || ''}
                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-brown-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brown-800 mb-1">WhatsApp</label>
                  <input
                    type="text"
                    value={settings?.whatsapp || ''}
                    onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-brown-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Email</label>
                <input
                  type="email"
                  value={settings?.email || ''}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-brown-200"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Showroom Address</label>
                <input
                  type="text"
                  value={settings?.address || ''}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-brown-200"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-cta-500 hover:bg-cta-600 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-sm"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        )}

      </main>

      {/* DETAIL DRAWER FOR SELECTED ENQUIRY */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-scaleUp">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-brown-100">
                <div>
                  <span className="text-[10px] uppercase font-bold text-cta-500 tracking-wider">Adoption Lead Details</span>
                  <h3 className="font-serif text-xl font-bold text-brown-900">{selectedEnquiry.name}</h3>
                </div>
                <button onClick={() => setSelectedEnquiry(null)} className="p-1 rounded-full text-brown-400 hover:text-brown-800">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-brown-500 block text-[10px] uppercase font-bold">Phone / WhatsApp</span>
                  <span className="font-bold text-brown-900">{selectedEnquiry.phone}</span>
                </div>
                <div>
                  <span className="text-brown-500 block text-[10px] uppercase font-bold">Email Address</span>
                  <span className="font-bold text-brown-900">{selectedEnquiry.email}</span>
                </div>
                <div>
                  <span className="text-brown-500 block text-[10px] uppercase font-bold">Target Companion</span>
                  <span className="font-bold text-cta-600">{selectedEnquiry.puppy_name || selectedEnquiry.breed_interest || 'General'}</span>
                </div>
                <div>
                  <span className="text-brown-500 block text-[10px] uppercase font-bold">Lead Source</span>
                  <span className="font-medium text-brown-700 capitalize">{selectedEnquiry.source}</span>
                </div>
                <div>
                  <span className="text-brown-500 block text-[10px] uppercase font-bold">Submitted At</span>
                  <span className="text-brown-700">{new Date(selectedEnquiry.created_at).toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-brown-500 block text-[10px] uppercase font-bold mb-1">Customer Note</span>
                  <p className="bg-cream-100 p-3.5 rounded-2xl text-brown-800 leading-relaxed border border-brown-100">
                    "{selectedEnquiry.message}"
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-brown-100 space-y-2">
              <a
                href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${selectedEnquiry.name}, thank you for contacting ${siteConfig.businessName}.`)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" /> Message on WhatsApp
              </a>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="w-full bg-cream-200 text-brown-800 text-xs font-bold py-2.5 rounded-xl hover:bg-cream-300"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE / EDIT PUPPY MODAL (WITH MULTI-IMAGE & HEALTH CHECKS) */}
      {isPuppyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-brown-100">
            <div className="bg-brown-900 text-white p-6 flex items-center justify-between sticky top-0 z-10">
              <h3 className="font-serif text-lg font-bold">
                {editingPuppy ? `Edit Companion: ${editingPuppy.name}` : 'Add New Companion to Catalog'}
              </h3>
              <button onClick={() => setIsPuppyModalOpen(false)} className="text-cream-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePuppy} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brown-800 mb-1">Puppy Name *</label>
                  <input
                    type="text"
                    required
                    value={puppyForm.name}
                    onChange={(e) => setPuppyForm({ ...puppyForm, name: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brown-800 mb-1">Breed *</label>
                  <select
                    value={puppyForm.breed_id}
                    onChange={(e) => setPuppyForm({ ...puppyForm, breed_id: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200 bg-white"
                  >
                    {breeds.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-brown-800 mb-1">Gender *</label>
                  <select
                    value={puppyForm.gender}
                    onChange={(e) => setPuppyForm({ ...puppyForm, gender: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200 bg-white"
                  >
                    <option value="male">Male (Boy)</option>
                    <option value="female">Female (Girl)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-brown-800 mb-1">Age (Months) *</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1.5"
                    max="12"
                    required
                    value={puppyForm.age_months}
                    onChange={(e) => setPuppyForm({ ...puppyForm, age_months: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brown-800 mb-1">Origin *</label>
                  <select
                    value={puppyForm.origin}
                    onChange={(e) => setPuppyForm({ ...puppyForm, origin: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200 bg-white"
                  >
                    <option value="local">Showroom Local</option>
                    <option value="imported">Imported Lineage</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-brown-800 mb-1">Price (AED) *</label>
                  <input
                    type="number"
                    step="100"
                    required
                    value={puppyForm.price_aed}
                    onChange={(e) => setPuppyForm({ ...puppyForm, price_aed: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-brown-800 mb-1">Coat Color *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apricot Champagne"
                    value={puppyForm.color}
                    onChange={(e) => setPuppyForm({ ...puppyForm, color: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Microchip Number *</label>
                <input
                  type="text"
                  required
                  placeholder="981098..."
                  value={puppyForm.microchip_id}
                  onChange={(e) => setPuppyForm({ ...puppyForm, microchip_id: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Description / Bio *</label>
                <textarea
                  rows={3}
                  required
                  value={puppyForm.description}
                  onChange={(e) => setPuppyForm({ ...puppyForm, description: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                />
              </div>

              {/* Video preview */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 pt-4">
                  <input
                    type="checkbox"
                    id="has_video"
                    checked={puppyForm.has_video}
                    onChange={(e) => setPuppyForm({ ...puppyForm, has_video: e.target.checked })}
                    className="w-4 h-4 text-cta-500 rounded"
                  />
                  <label htmlFor="has_video" className="text-xs font-bold text-brown-800 cursor-pointer">
                    Enable Video Showcase
                  </label>
                </div>
                {puppyForm.has_video && (
                  <div>
                    <label className="block text-xs font-bold text-brown-800 mb-1">Video Embed URL</label>
                    <input
                      type="url"
                      placeholder="https://www.youtube.com/embed/..."
                      value={puppyForm.video}
                      onChange={(e) => setPuppyForm({ ...puppyForm, video: e.target.value })}
                      className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                    />
                  </div>
                )}
              </div>

              {/* Featured toggle */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="is_featured"
                  checked={puppyForm.is_featured}
                  onChange={(e) => setPuppyForm({ ...puppyForm, is_featured: e.target.checked })}
                  className="w-4 h-4 text-cta-500 rounded"
                />
                <label htmlFor="is_featured" className="text-xs font-bold text-brown-800 cursor-pointer">
                  Featured on Homepage Carousel
                </label>
              </div>

              <div className="pt-4 border-t border-brown-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsPuppyModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-brown-600 hover:bg-cream-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-cta-500 hover:bg-cta-600 text-white rounded-xl shadow-sm"
                >
                  Save Puppy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE TESTIMONIAL MODAL */}
      {isTestimonialModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-brown-100 space-y-4">
            <h3 className="font-serif text-lg font-bold text-brown-900">Add Testimonial</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              createTestimonial(testimonialForm).then(() => { setIsTestimonialModalOpen(false); refreshData(); });
            }} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Client Name</label>
                <input
                  type="text"
                  required
                  value={testimonialForm.client_name}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, client_name: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Location / Community</label>
                <input
                  type="text"
                  required
                  value={testimonialForm.location}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, location: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Puppy Name</label>
                <input
                  type="text"
                  required
                  value={testimonialForm.puppy_name}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, puppy_name: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Review Quote</label>
                <textarea
                  rows={3}
                  required
                  value={testimonialForm.quote}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, quote: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsTestimonialModalOpen(false)} className="px-3 py-1.5 text-xs font-bold text-brown-600">Cancel</button>
                <button type="submit" className="px-4 py-2 text-xs font-bold bg-cta-500 text-white rounded-xl">Save Review</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE GALLERY MODAL */}
      {isGalleryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-brown-100 space-y-4">
            <h3 className="font-serif text-lg font-bold text-brown-900">Add Gallery Image</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              createGalleryItem(galleryForm).then(() => { setIsGalleryModalOpen(false); refreshData(); });
            }} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={galleryForm.title}
                  onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Image URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={galleryForm.image_url}
                  onChange={(e) => setGalleryForm({ ...galleryForm, image_url: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Category</label>
                <select
                  value={galleryForm.category}
                  onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200 bg-white"
                >
                  <option value="happy_family">Happy Families</option>
                  <option value="gone_home">Gone Home</option>
                  <option value="sanctuary">Sanctuary Lounge</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsGalleryModalOpen(false)} className="px-3 py-1.5 text-xs font-bold text-brown-600">Cancel</button>
                <button type="submit" className="px-4 py-2 text-xs font-bold bg-cta-500 text-white rounded-xl">Save Photo</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE FAQ MODAL */}
      {isFAQModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brown-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-brown-100 space-y-4">
            <h3 className="font-serif text-lg font-bold text-brown-900">Add FAQ</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              createFAQ(faqForm).then(() => { setIsFAQModalOpen(false); refreshData(); });
            }} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Question</label>
                <input
                  type="text"
                  required
                  value={faqForm.question}
                  onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Category</label>
                <select
                  value={faqForm.category}
                  onChange={(e) => setFaqForm({ ...faqForm, category: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200 bg-white"
                >
                  <option value="adoption">Adoption Process</option>
                  <option value="health">Health & Guarantee</option>
                  <option value="delivery">Delivery & Logistics</option>
                  <option value="general">General Care</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-brown-800 mb-1">Answer</label>
                <textarea
                  rows={3}
                  required
                  value={faqForm.answer}
                  onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-brown-200"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setIsFAQModalOpen(false)} className="px-3 py-1.5 text-xs font-bold text-brown-600">Cancel</button>
                <button type="submit" className="px-4 py-2 text-xs font-bold bg-cta-500 text-white rounded-xl">Save FAQ</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
