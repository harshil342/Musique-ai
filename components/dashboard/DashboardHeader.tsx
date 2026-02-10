'use client';

export default function DashboardHeader() {
  return (
    <header className="flex justify-between items-end mb-10">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] font-black text-white bg-slate-900 px-2 py-0.5 rounded tracking-[0.2em] uppercase">
            Advanced Studio
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <span className="text-xs text-slate-400 font-medium tracking-tight">
            Project: Midnight_Reflections_v2
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Research &amp; Design</h1>
        <p className="text-slate-500 mt-1 font-medium">
          State-of-the-art AI generation meets professional grade refining tools.
        </p>
      </div>
      {/* Download button removed - not needed in header */}
    </header>
  );
}
