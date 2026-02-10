'use client';

import { useRouter } from 'next/navigation';

export default function DashboardSidebar() {
  const router = useRouter();

  return (
    <aside className="w-20 border-r border-slate-200 flex flex-col items-center py-6 gap-8 bg-white sticky top-0 h-screen z-50">
      <div className="flex flex-col items-center gap-1">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20">
          <span className="material-symbols-outlined font-variation-fill-1 text-2xl">graphic_eq</span>
        </div>
        <span className="text-[9px] font-bold text-primary tracking-widest uppercase mt-1">musique</span>
      </div>
      
      <nav className="flex flex-col gap-5">
        <button 
          onClick={() => router.push('/dashboard')}
          className="w-12 h-12 flex items-center justify-center rounded-2xl bg-primary/5 text-primary group"
        >
          <span className="material-symbols-outlined font-variation-fill-1">dashboard</span>
        </button>
      </nav>
      
      <div className="mt-auto">
        <div className="p-1 rounded-full border border-slate-200">
          <img 
            alt="User" 
            className="w-10 h-10 rounded-full grayscale hover:grayscale-0 transition-all cursor-pointer" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8sL6qARwtemJW7gqamc7fOgDHGUTMlrI4-OKV77_u7hBlUkW4KTNWwXGApRRrl0MsEY33TPbriOBUc9bXE7NOrQyMubVZYwN-h-tCgOEEyVjmydKm2IgidRAtHZPMpApIktgGMiYUxJ2AlNyFEngp0xiOyL7HJ8vf9DNila9Mb36P7g3hBcUs5l-oIG2KHgYcP3eXLrMVJhdwDVxF6jQ213mTy7FtShrIp9GCoRfiGNaY2nQYNLqETHiPoEESyR8QqhDmBGgDmV8"
          />
        </div>
      </div>
    </aside>
  );
}
