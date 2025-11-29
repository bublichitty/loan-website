import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, ArrowLeft, ChevronDown } from 'lucide-react';
import { PortalType } from '../types';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [portal, setPortal] = useState<string>(PortalType.BORROWER);

  useEffect(() => {
    // Pre-select portal based on navigation state
    const state = location.state as { portal?: string };
    if (state?.portal) {
      setPortal(state.portal);
    }
  }, [location]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Logging in to:', portal, 'with', email);
    // Simulate login
    setTimeout(() => {
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#f6f9fc]">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        
        {/* Header */}
        <div className="bg-blue-600 p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500 to-blue-700 opacity-50"></div>
          <div className="relative z-10">
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
              <Shield size={32} className="text-white" fill="currentColor" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">Welcome Back</h2>
            <p className="text-blue-100 text-sm">Sign in to continue to LoanFlow</p>
          </div>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Portal Selector */}
            <div className="relative">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Select Portal
              </label>
              <div className="relative">
                <select
                  value={portal}
                  onChange={(e) => setPortal(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none cursor-pointer"
                >
                  {Object.values(PortalType).map((type) => (
                    <option key={type} value={type}>{type} Portal</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-400">
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              Sign In
            </button>
          </form>

          {/* Demo Credentials Box */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-100 rounded-xl">
            <h4 className="text-xs font-bold text-blue-800 uppercase mb-2">Demo Credentials</h4>
            <div className="grid grid-cols-2 gap-4 text-xs text-blue-700">
                <div>
                    <span className="opacity-70 block">Email</span>
                    <span className="font-mono">demo@loanflow.com</span>
                </div>
                <div>
                    <span className="opacity-70 block">Password</span>
                    <span className="font-mono">password123</span>
                </div>
            </div>
          </div>

          {/* Back to Home */}
          <div className="mt-6 text-center">
            <button 
                onClick={() => navigate('/')}
                className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors"
            >
                <ArrowLeft size={16} className="mr-1" /> Back to Home
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;