import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, User, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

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
      navigate('/admin-portal');
    } catch (err) {
      console.error(err);
      setError("Invalid administrative credentials. Please verify your username and password.");
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = () => {
    setUsername('admin');
    setPassword('Admin@123');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-sand-200 shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-sand-900 text-white p-8 text-center space-y-2 border-b border-sand-800">
          <div className="w-12 h-12 bg-gold-500/20 text-gold-400 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-gold-500/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-white">Staff Management Portal</h2>
          <p className="text-xs text-sand-300">PawNest Dubai Administration Console</p>
        </div>

        {/* Form */}
        <div className="p-8 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2 border border-red-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Admin Username
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 pl-9 rounded-xl border border-sand-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                />
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 pl-9 rounded-xl border border-sand-300 focus:outline-none focus:ring-2 focus:ring-gold-500/50"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold-500 hover:bg-gold-600 text-white font-semibold py-3 rounded-xl shadow-md transition-all text-xs disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Sign In to Staff Console'}
            </button>
          </form>

          {/* Quick Demo Credentials Autofill */}
          <div className="pt-4 border-t border-sand-100 text-center">
            <p className="text-[11px] text-slate-500 mb-2">Evaluation or Demo Testing?</p>
            <button
              type="button"
              onClick={handleFillDemo}
              className="inline-flex items-center gap-1.5 text-xs text-gold-600 hover:text-gold-700 font-semibold bg-gold-50 px-3 py-1.5 rounded-lg border border-gold-200"
            >
              <Sparkles className="w-3.5 h-3.5" /> Fill Demo Admin (admin / Admin@123)
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
