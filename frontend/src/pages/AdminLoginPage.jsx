import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, User, AlertCircle, Sparkles, ArrowLeft, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import siteConfig from '../config/siteConfig';

export default function AdminLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login(username, password);
      navigate('/admin');
    } catch (err) {
      console.error(err);
      setError("Invalid administrative credentials. Please verify your username and password.");
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = (userType) => {
    if (userType === 'admin') {
      setUsername('admin');
      setPassword('Admin@123');
    } else {
      setUsername('staff');
      setPassword('Staff@123');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-3xl border border-brown-100 shadow-soft-hover overflow-hidden">
        
        {/* Header */}
        <div className="bg-brown-900 text-white p-8 text-center space-y-2 border-b border-brown-800">
          <div className="w-12 h-12 bg-apricot-500/20 text-apricot-400 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-apricot-500/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-white">Staff Management Portal</h2>
          <p className="text-xs text-cream-300">{siteConfig.businessName} Staff & Operations Console</p>
        </div>

        {/* Form Body */}
        <div className="p-8 space-y-6">
          {error && (
            <div className="p-3.5 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2 border border-red-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-brown-800 uppercase tracking-wider mb-1">
                Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="admin or staff"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 pl-9 rounded-xl border border-brown-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cta-500"
                />
                <User className="w-4 h-4 text-brown-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-brown-800 uppercase tracking-wider mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 pl-9 rounded-xl border border-brown-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-cta-500"
                />
                <Lock className="w-4 h-4 text-brown-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-cta-500 hover:bg-cta-600 text-white font-bold py-3 rounded-xl shadow-md transition-all text-xs disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Sign In with JWT'}
            </button>
          </form>

          {/* Quick Demo Credentials Autofill */}
          <div className="pt-4 border-t border-brown-50 space-y-2">
            <p className="text-[11px] text-brown-500 text-center font-medium">Evaluation Demo Roles:</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleFillDemo('admin')}
                className="text-[11px] text-brown-800 font-semibold bg-cream-200 hover:bg-cream-300 p-2 rounded-xl border border-brown-200 transition-colors text-center"
              >
                ★ Admin (Can Delete)
              </button>
              <button
                type="button"
                onClick={() => handleFillDemo('staff')}
                className="text-[11px] text-brown-800 font-semibold bg-cream-200 hover:bg-cream-300 p-2 rounded-xl border border-brown-200 transition-colors text-center"
              >
                👤 Staff (Delete Protected)
              </button>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link to="/" className="text-xs text-brown-500 hover:text-cta-500 inline-flex items-center gap-1 font-semibold">
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Website
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
