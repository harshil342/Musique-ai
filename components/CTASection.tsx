'use client';

import { useRouter } from 'next/navigation';

export default function CTASection() {
  const router = useRouter();

  const handleStartCreating = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJoinDiscord = () => {
    // Discord community link can be added here
  };

  return (
    <div className="text-center py-24 bg-background-dark text-white rounded-[3rem] shadow-3xl shadow-primary/20 relative overflow-hidden mb-12">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,#1978e533,transparent)]"></div>
      <div className="relative z-10 px-6">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Ready to orchestrate the future?</h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={handleStartCreating}
            className="bg-primary text-white font-bold px-12 py-5 rounded-2xl shadow-2xl shadow-primary/40 hover:scale-105 transition-transform text-lg"
          >
            Start Creating Free
          </button>
          <button 
            onClick={handleJoinDiscord}
            className="px-12 py-5 rounded-2xl font-bold border-2 border-white/10 hover:bg-white hover:text-background-dark transition-all text-lg"
          >
            Join Discord Community
          </button>
        </div>
        <p className="mt-8 text-white/40 text-sm">Join over 500,000 artists creating with musique.ai</p>
      </div>
    </div>
  );
}
