'use client';

interface CopyrightLicensingProps {
  audioUrl: string | null;
}

export default function CopyrightLicensing({ audioUrl }: CopyrightLicensingProps) {
  const handleExport = async () => {
    if (!audioUrl) {
      alert('No audio available to export. Please generate music first.');
      return;
    }

    try {
      // Fetch the audio file
      const response = await fetch(audioUrl);
      const blob = await response.blob();
      
      // Create a download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `musique-ai-${Date.now()}.mp3`;
      document.body.appendChild(a);
      a.click();
      
      // Cleanup
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export audio. Please try again.');
    }
  };

  return (
    <div className="col-span-12 md:col-span-3 row-span-2 bento-tile bg-white border-2 border-primary/20 flex flex-col">
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <span className="material-symbols-outlined font-variation-fill-1">gavel</span>
          </div>
          <div className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded uppercase">
            Active License
          </div>
        </div>
        
        <h3 className="text-lg font-bold tracking-tight mb-2">Copyright &amp; Licensing</h3>
        <p className="text-xs text-slate-500 font-medium leading-relaxed mb-6">
          This project is currently covered under your <span className="text-slate-900 font-bold">Commercial Plus</span> plan.
        </p>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-emerald-500 text-lg">check_circle</span>
            <span className="text-xs font-bold text-slate-700">Monetization Allowed</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-emerald-500 text-lg">check_circle</span>
            <span className="text-xs font-bold text-slate-700">Full Royalties Retained</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-emerald-500 text-lg">check_circle</span>
            <span className="text-xs font-bold text-slate-700">Distribute Anywhere</span>
          </div>
        </div>
        
        <button
          onClick={handleExport}
          disabled={!audioUrl}
          className="w-full mt-auto py-3 bg-primary text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined text-lg">download</span>
          Export as MP3
        </button>
      </div>
    </div>
  );
}
