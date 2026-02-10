'use client';

import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  const handleLogin = () => {
    router.push('/auth');
  };

  const handleSignUp = () => {
    router.push('/auth');
  };

  const handleExplore = () => {
    const element = document.getElementById('recent-masterpieces');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };


  return (
    <nav className="fixed top-0 z-50 w-full bg-background-dark/90 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => router.push('/')}>
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <span className="material-icons-round text-white text-2xl">music_note</span>
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">musique.ai</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-white/70">
          <button onClick={handleExplore} className="hover:text-white transition-colors">Explore</button>
          <button onClick={handleFeatures} className="hover:text-white transition-colors">Features</button>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={handleLogin} className="text-sm font-bold text-white/90 hover:text-white transition-colors">
            Log In
          </button>
          <button onClick={handleSignUp} className="bg-primary text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-primary/90 transition-all">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}
