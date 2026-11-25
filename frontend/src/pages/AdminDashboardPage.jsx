import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, Heart, Plus, Edit2, Trash2, CheckCircle2, Clock, 
  MessageCircle, Search, RefreshCw, X, Shield, DollarSign, Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { 
  getAdminOverview, getPuppies, getEnquiries, updateEnquiry, 
  createPuppy, updatePuppy, deletePuppy, getBreeds 
} from '../api/client';

export default function AdminDashboardPage() {
  const { isAuthenticated, adminUser, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('puppies'); // 'puppies' | 'enquiries'
  const [overview, setOverview] = useState(null);
  const [puppies, setPuppies] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search in admin tables
  const [puppySearch, setPuppySearch] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('');

  // Puppy Modal State
  const [isPuppyModalOpen, setIsPuppyModalOpen] = useState(false);
  const [editingPuppy, setEditingPuppy] = useState(null);
  const [puppyForm, setPuppyForm] = useState({
    name: '',
    breed_id: '',
    gender: 'Male',
    age_weeks: 10,
    color: '',
    price_aed: '',
    status: 'Available',
    featured: false,
    microchip_id: '',
    vaccinated: true,
    dewormed: true,
    health_certified: true,
    passport_ready: true,
    primary_image: '',
    description: '',
    personality_traits: '',
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin-portal/login');
    }
  }, [isAuthenticated, navigate]);

  const refreshAllData = async () => {
    setLoading(true);
    try {
      const [overRes, pupsRes, enqRes, brdRes] = await Promise.all([
        getAdminOverview(),
        getPuppies({ search: puppySearch }),
        getEnquiries(enquiryStatusFilter ? { status: enquiryStatusFilter } : {}),
        getBreeds(),
      ]);
      setOverview(overRes.data);
      setPuppies(pupsRes.data.results || pupsRes.data);
      setEnquiries(enqRes.data.results || enqRes.data);
      setBreeds(brdRes.data.results || brdRes.data);
    } catch (err) {
      console.error("Failed loading dashboard data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      refreshAllData();
    }
  }, [isAuthenticated, puppySearch, enquiryStatusFilter]);

  const handleOpenCreatePuppy = () => {
    setEditingPuppy(null);
    setPuppyForm({
      name: '',
      breed_id: breeds[0]?.id || '',
      gender: 'Male',
      age_weeks: 10,
      color: '',
      price_aed: '',
      status: 'Available',
      featured: false,
      microchip_id: `981098${Math.floor(100000000 + Math.random() * 900000000)}`,
      vaccinated: true,
      dewormed: true,
      health_certified: true,
      passport_ready: true,
      primary_image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
      description: '',
      personality_traits: 'Playful, Loving, Healthy',
    });
    setIsPuppyModalOpen(true);
  };

  const handleOpenEditPuppy = (pup) => {
    setEditingPuppy(pup);
    setPuppyForm({
      name: pup.name,
      breed_id: pup.breed?.id || pup.breed,
      gender: pup.gender,
      age_weeks: pup.age_weeks,
      color: pup.color,
      price_aed: pup.price_aed,
      status: pup.status,
      featured: pup.featured,
      microchip_id: pup.microchip_id,
      vaccinated: pup.vaccinated,
      dewormed: pup.dewormed,
      health_certified: pup.health_certified,
      passport_ready: pup.passport_ready,
      primary_image: pup.primary_image || pup.image,
      description: pup.description,
      personality_traits: pup.personality_traits || '',
    });
    setIsPuppyModalOpen(true);
  };

  const handleSavePuppy = async (e) => {
    e.preventDefault();
    try {
      if (editingPuppy) {
        await updatePuppy(editingPuppy.id, puppyForm);
      } else {
        await createPuppy(puppyForm);
      }
      setIsPuppyModalOpen(false);
      refreshAllData();
    } catch (err) {
      console.error(err);
      alert("Error saving puppy. Please ensure all required fields are filled.");
    }
  };

  const handleDeletePuppy = async (id, name) => {
    if (window.confirm(`Are you sure you want to remove ${name} from the catalog?`)) {
      try {
        await deletePuppy(id);
        refreshAllData();
      } catch (err) {
        console.error(err);
        alert("Failed to delete puppy.");
      }
    }
  };

  const handleUpdateEnquiryStatus = async (id, newStatus) => {
    try {
      await updateEnquiry(id, { status: newStatus });
      refreshAllData();
    } catch (err) {
      console.error(err);
      alert("Failed updating enquiry status");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-sand-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
              PawNest Dubai Console
            </span>
            <span className="text-xs bg-sand-100 text-slate-700 px-2 py-0.5 rounded-full font-mono">
              Staff: {adminUser?.username}
            </span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-sand-900 mt-1">
            Sanctuary & Operations Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={refreshAllData}
            className="flex items-center gap-1.5 bg-white border border-sand-200 hover:bg-sand-50 text-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
          <button
            onClick={handleOpenCreatePuppy}
            className="flex items-center gap-1.5 bg-gold-500 hover:bg-gold-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Add New Puppy
          </button>
        </div>
      </div>

      {/* KPI METRIC CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        
        <div className="bg-white p-4 rounded-2xl border border-sand-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Puppies</span>
          <span className="font-serif text-2xl font-bold text-sand-900">
            {overview?.total_puppies || 0}
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-sand-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-emerald-500 block">Available</span>
          <span className="font-serif text-2xl font-bold text-emerald-600">
            {overview?.available || 0}
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-sand-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-amber-500 block">Reserved</span>
          <span className="font-serif text-2xl font-bold text-amber-600">
            {overview?.reserved || 0}
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-sand-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Adopted</span>
          <span className="font-serif text-2xl font-bold text-slate-700">
            {overview?.adopted || 0}
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-sand-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-blue-500 block">New Enquiries</span>
          <span className="font-serif text-2xl font-bold text-blue-600">
            {overview?.new_enquiries || 0}
          </span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-sand-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-gold-500 block">Live AED Value</span>
          <span className="font-serif text-lg font-bold text-gold-600 truncate block">
            AED {Number(overview?.catalog_value_aed || 0).toLocaleString()}
          </span>
        </div>

      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-sand-200">
        <button
          onClick={() => setActiveTab('puppies')}
          className={`pb-3 px-6 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === 'puppies'
              ? 'border-gold-500 text-gold-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Puppies Directory ({puppies.length})
        </button>
        <button
          onClick={() => setActiveTab('enquiries')}
          className={`pb-3 px-6 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'enquiries'
              ? 'border-gold-500 text-gold-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <span>Customer Enquiries</span>
          {overview?.new_enquiries > 0 && (
            <span className="bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
              {overview.new_enquiries} New
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: PUPPIES MANAGEMENT */}
      {activeTab === 'puppies' && (
        <div className="space-y-4">
          
          {/* Table Header Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-sand-200">
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                placeholder="Search puppies by name..."
                value={puppySearch}
                onChange={(e) => setPuppySearch(e.target.value)}
                className="w-full text-xs px-3 py-2 pl-8 rounded-xl border border-sand-300 focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>

            <span className="text-xs text-slate-500">
              Showing {puppies.length} puppies in database
            </span>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-sand-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-sand-50 text-slate-600 uppercase font-semibold border-b border-sand-200">
                  <tr>
                    <th className="p-4">Puppy</th>
                    <th className="p-4">Breed</th>
                    <th className="p-4">Age / Gender</th>
                    <th className="p-4">Adoption Fee</th>
                    <th className="p-4">Microchip</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sand-100">
                  {puppies.map((p) => (
                    <tr key={p.id} className="hover:bg-sand-50/60 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image || p.primary_image}
                            alt={p.name}
                            className="w-10 h-10 rounded-xl object-cover border border-sand-200 shrink-0"
                          />
                          <div>
                            <span className="font-bold text-sand-900 block">{p.name}</span>
                            {p.featured && (
                              <span className="text-[10px] text-gold-600 font-semibold">★ Featured</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-700 font-medium">
                        {p.breed_name || p.breed?.name}
                      </td>
                      <td className="p-4 text-slate-600">
                        {p.age_weeks} wks • {p.gender}
                      </td>
                      <td className="p-4 font-serif font-bold text-sand-900">
                        AED {Number(p.price_aed).toLocaleString()}
                      </td>
                      <td className="p-4 font-mono text-[11px] text-slate-500">
                        {p.microchip_id || '—'}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            p.status === 'Available'
                              ? 'bg-emerald-100 text-emerald-700'
                              : p.status === 'Reserved'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenEditPuppy(p)}
                            className="p-1.5 text-slate-600 hover:text-gold-600 hover:bg-gold-50 rounded-lg transition-colors"
                            title="Edit details"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeletePuppy(p.id, p.name)}
                            className="p-1.5 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete puppy"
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

      {/* TAB 2: ENQUIRIES MANAGEMENT */}
      {activeTab === 'enquiries' && (
        <div className="space-y-4">
          
          {/* Status Filter */}
          <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-sand-200">
            <span className="text-xs font-semibold text-slate-600">Filter Status:</span>
            {['', 'New', 'Contacted', 'In Progress', 'Closed'].map((st) => (
              <button
                key={st}
                onClick={() => setEnquiryStatusFilter(st)}
                className={`text-xs px-3 py-1 rounded-xl transition-all ${
                  enquiryStatusFilter === st
                    ? 'bg-gold-500 text-white font-bold'
                    : 'bg-sand-100 text-slate-600 hover:bg-sand-200'
                }`}
              >
                {st === '' ? 'All Enquiries' : st}
              </button>
            ))}
          </div>

          {/* Enquiries List */}
          <div className="grid grid-cols-1 gap-4">
            {enquiries.map((enq) => (
              <div
                key={enq.id}
                className="bg-white p-6 rounded-2xl border border-sand-200 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sand-100 pb-3">
                  <div>
                    <h3 className="font-serif font-bold text-base text-sand-900">
                      {enq.customer_name}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                      <span>{enq.email}</span>
                      <span>•</span>
                      <span>{enq.phone}</span>
                      <span>•</span>
                      <span>{enq.city}</span>
                    </div>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-3">
                    <select
                      value={enq.status}
                      onChange={(e) => handleUpdateEnquiryStatus(enq.id, e.target.value)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-sand-300 bg-sand-50 focus:outline-none"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Closed">Closed</option>
                    </select>

                    <a
                      href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(enq.customer_name)}%2C%20thank%20you%20for%20contacting%20PawNest%20Dubai.`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors font-medium"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Customer
                    </a>
                  </div>
                </div>

                {/* Message body */}
                <div className="text-xs text-slate-700 bg-sand-50 p-4 rounded-xl leading-relaxed">
                  <div className="font-semibold text-sand-900 mb-1">
                    Inquiring about: {enq.puppy_name ? `${enq.puppy_name} (${enq.puppy_breed})` : 'General Inquiry'}
                  </div>
                  "{enq.message}"
                </div>

                <div className="text-[10px] text-slate-400">
                  Received on: {new Date(enq.created_at).toLocaleString()} • Preferred Contact: {enq.preferred_contact}
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* CREATE / EDIT PUPPY MODAL */}
      {isPuppyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-sand-200">
            
            <div className="bg-sand-900 text-white p-6 flex items-center justify-between sticky top-0 z-10">
              <h3 className="font-serif text-lg font-bold">
                {editingPuppy ? `Edit Companion: ${editingPuppy.name}` : 'Add New Companion to Catalog'}
              </h3>
              <button
                onClick={() => setIsPuppyModalOpen(false)}
                className="text-sand-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePuppy} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Puppy Name *</label>
                  <input
                    type="text"
                    required
                    value={puppyForm.name}
                    onChange={(e) => setPuppyForm({ ...puppyForm, name: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Breed *</label>
                  <select
                    value={puppyForm.breed_id}
                    onChange={(e) => setPuppyForm({ ...puppyForm, breed_id: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300 bg-white"
                  >
                    {breeds.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Gender *</label>
                  <select
                    value={puppyForm.gender}
                    onChange={(e) => setPuppyForm({ ...puppyForm, gender: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300 bg-white"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Age (Weeks) *</label>
                  <input
                    type="number"
                    min="8"
                    max="52"
                    required
                    value={puppyForm.age_weeks}
                    onChange={(e) => setPuppyForm({ ...puppyForm, age_weeks: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Price (AED) *</label>
                  <input
                    type="number"
                    step="100"
                    required
                    value={puppyForm.price_aed}
                    onChange={(e) => setPuppyForm({ ...puppyForm, price_aed: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Color *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apricot Champagne"
                    value={puppyForm.color}
                    onChange={(e) => setPuppyForm({ ...puppyForm, color: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    value={puppyForm.status}
                    onChange={(e) => setPuppyForm({ ...puppyForm, status: e.target.value })}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300 bg-white"
                  >
                    <option value="Available">Available</option>
                    <option value="Reserved">Reserved</option>
                    <option value="Adopted">Adopted</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={puppyForm.primary_image}
                  onChange={(e) => setPuppyForm({ ...puppyForm, primary_image: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Personality Traits</label>
                <input
                  type="text"
                  placeholder="e.g. Cuddly, Hypoallergenic, Child-Friendly"
                  value={puppyForm.personality_traits}
                  onChange={(e) => setPuppyForm({ ...puppyForm, personality_traits: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Bio / Description *</label>
                <textarea
                  rows={3}
                  required
                  value={puppyForm.description}
                  onChange={(e) => setPuppyForm({ ...puppyForm, description: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-sand-300"
                />
              </div>

              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={puppyForm.featured}
                    onChange={(e) => setPuppyForm({ ...puppyForm, featured: e.target.checked })}
                    className="w-4 h-4 text-gold-500 rounded"
                  />
                  <span>Feature on Homepage</span>
                </label>
              </div>

              <div className="pt-4 border-t border-sand-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsPuppyModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-sand-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-gold-500 hover:bg-gold-600 text-white rounded-xl shadow"
                >
                  Save Companion
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
