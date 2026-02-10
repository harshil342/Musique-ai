'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberDevice, setRememberDevice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      router.push('/dashboard');
    }
  };

  return (
    <div className="bg-background-light min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-2xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          {/* Top Section: Logo & Welcome */}
          <div className="md:col-span-6 bg-white p-8 rounded-xl border border-primary/10 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-xl mb-4">
              <span className="material-icons-round text-white text-3xl">equalizer</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">musique.ai</h1>
            <p className="text-slate-500 mt-2">Generate symphonies, refine lyrics, craft your sound.</p>
            <div className="flex bg-primary/5 p-1 rounded-full mt-8 w-fit">
              <button 
                onClick={() => setIsLogin(true)}
                className={`px-6 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isLogin 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'text-slate-600 hover:text-primary'
                }`}
              >
                Login
              </button>
              <button 
                onClick={() => setIsLogin(false)}
                className={`px-6 py-1.5 rounded-full text-sm font-medium transition-all ${
                  !isLogin 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'text-slate-600 hover:text-primary'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* Middle Section: Input Fields */}
          <div className="md:col-span-6 bg-white p-8 rounded-xl border border-primary/10 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email Address</label>
                <div className="relative">
                  <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                    alternate_email
                  </span>
                  <input 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-primary/50 text-slate-900 transition-all outline-none" 
                    placeholder="name@company.com" 
                    type="email"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Password</label>
                <div className="relative">
                  <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                    lock_open
                  </span>
                  <input 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-primary/50 text-slate-900 transition-all outline-none" 
                    placeholder="••••••••" 
                    type="password"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 group"
              >
                Continue
                <span className="material-icons-round text-lg group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </form>
          </div>

          {/* Bottom Left: Utilities */}
          <div className="md:col-span-3 bg-white p-6 rounded-xl border border-primary/10 shadow-sm flex flex-col justify-center space-y-4">
            <label className="flex items-center space-x-3 cursor-pointer group">
              <div className="relative">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                />
                <div className="w-10 h-5 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
              </div>
              <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
                Remember device
              </span>
            </label>
            <a className="text-sm font-medium text-primary hover:underline underline-offset-4 cursor-pointer">
              Forgot password?
            </a>
          </div>

          {/* Bottom Right: Social Login */}
          <div className="md:col-span-3 bg-white p-6 rounded-xl border border-primary/10 shadow-sm flex flex-col justify-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Or join with</span>
            <div className="flex items-center space-x-3">
              <button className="flex-1 py-3 bg-slate-50 rounded-lg flex items-center justify-center hover:bg-primary/10 transition-colors border border-transparent hover:border-primary/20">
                <img 
                  alt="Google" 
                  className="w-5 h-5" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSaMSEM59itzw6YNt6a7TsDa_0kKCpkrzGx1EwbzFSJSBmcDb2bnSzTrnZR76iIYOEXacX1FL43tcPAtgjeV6vyjEZ-uolbStol3uOrugpol6hYuQI_NPbeGDI1PNWKhk_pjxiRYfFs4KWR6ZEDf-5WTA48V1m1ejIoMV629_1jETN1OF8DWI-RuruMTYTC40FbMcgaC6ahBbOcnFOPgdZet4h4klfUeJ6d7E3lGwFM14d3tfqXp_sfdrXWrvX1d_BwUxWc8oy_LU"
                />
              </button>
              <button className="flex-1 py-3 bg-slate-50 rounded-lg flex items-center justify-center hover:bg-primary/10 transition-colors border border-transparent hover:border-primary/20">
                <span className="material-icons-round text-slate-900">apple</span>
              </button>
              <button className="flex-1 py-3 bg-slate-50 rounded-lg flex items-center justify-center hover:bg-primary/10 transition-colors border border-transparent hover:border-primary/20">
                <svg className="w-5 h-5 fill-[#5865F2]" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="md:col-span-6 flex flex-col sm:flex-row justify-between items-center px-2 py-4 gap-4">
            <p className="text-xs text-slate-400">© 2024 musique.ai</p>
            <div className="flex space-x-6">
              <a className="text-xs text-slate-400 hover:text-primary transition-colors cursor-pointer">Privacy Policy</a>
              <a className="text-xs text-slate-400 hover:text-primary transition-colors cursor-pointer">Terms of Service</a>
              <button 
                onClick={() => router.push('/')}
                className="text-xs text-slate-400 hover:text-primary transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="fixed top-0 left-0 -z-10 w-full h-full overflow-hidden pointer-events-none opacity-40">
          <div className="absolute top-[10%] right-[15%] w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[20%] left-[10%] w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
}
