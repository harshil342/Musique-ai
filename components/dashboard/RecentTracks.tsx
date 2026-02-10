'use client';

export default function RecentTracks() {
  const tracks = [
    {
      title: 'Midnight Reflections',
      duration: '2:45',
      genre: 'Lo-fi Jazz',
      coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9BsfCLfSP3qI-C_vA2RBeOIKQy6gMEeq_gPxrjLcHkM5Kz5MJyZUTmw3ryLNrGdO5G_o6B9rvj4QAiLDa5Cx8rSFLU1lDrtvMPXQ7d0Zy3yi2Vxdo2UjOEMRs9WzOjYKwn90_0EH_H1XDIXQB5ZMhClvsG10YwA8SbD3SOx5Xr8OnfByvVEPJVrQAtk9ECl8J4OsaUwBOK8-iDHUXJAAr6hvYoK4-mXCKXcgW9b4fC8O4L1d3NTPgvYn3CqEtVY38aswtV4jP5zw',
    },
    {
      title: 'Neon Pulse',
      duration: '3:12',
      genre: 'Synthwave',
      coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1UQ4csXWcZ9rNw8wzj4SS5GzoJ8w4v_SHkknf3mWJxA6w7mELR6Ea43XWA2bVKYT7CTao7nwBrEfUF83JJHG1cy18putrnb7Uq7hgNuszsN2uRAzpp1l5mk2YZ0kHzCktOGEzGKNz_xHjDeOhjs3680QI8Ruqpa26-8ePTOC4ilucPDHbVw2AWaWu_r1U84fL_BS-Sd3Jcu29M3lEPJn7K3BLpjNHfIjLhhngFARlaOHWN69Xbke-c4YF7-eIQ1sK8xYnu1CrIyw',
    },
    {
      title: 'Acoustic Dream',
      duration: '1:58',
      genre: 'Indie Folk',
      coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAxHs8CHLNyPKW-UsAAEk3FT5RS3WZN9i6wU7DSUdVybQvgBZynt0E3tznG0PcvPadAWOaXTHO98a5KYRtqKtp_r3DTwA0iwoc_2uxESNTXei__GXFSyR1lAId0YXRzbQ1adkRjo7L8tvp1LoanVhtNI7az_pYWVOz6BFUW8noe3Mchy3W8izoM2AzkCpU48-svcvQqxQxXahFElKtyFaDiTi9u29uaQ9UU_OyqPE3ynYOUtAKHsHZUxKknsrIQ6n6omx5io50a0wk',
    },
  ];

  const handlePlayTrack = (title: string) => {
    alert(`Playing: ${title}`);
  };

  const handleMoreOptions = (title: string) => {
    alert(`Options for: ${title}`);
  };

  return (
    <div className="col-span-12 md:col-span-4 row-span-6 bento-tile flex flex-col">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h2 className="text-base font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-xl">history</span>
          Recent Tracks
        </h2>
        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">24 sessions</span>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1">
        {tracks.map((track, index) => (
          <div key={index} className="group flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-all cursor-pointer">
            <div className="relative w-12 h-12 flex-shrink-0">
              <img alt="cover" className="w-full h-full object-cover rounded-lg shadow-sm" src={track.coverUrl} />
              <div 
                onClick={() => handlePlayTrack(track.title)}
                className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 rounded-lg flex items-center justify-center transition-opacity"
              >
                <span className="material-symbols-outlined text-white font-variation-fill-1">play_arrow</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold truncate group-hover:text-primary transition-colors">{track.title}</h4>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span className="font-medium">{track.duration}</span>
                <span>•</span>
                <span className="uppercase tracking-tighter">{track.genre}</span>
              </div>
            </div>
            <button 
              onClick={() => handleMoreOptions(track.title)}
              className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-600 p-1"
            >
              <span className="material-symbols-outlined text-xl">more_horiz</span>
            </button>
          </div>
        ))}
      </div>
      
      <div className="p-6 bg-slate-50 border-t border-slate-100">
        <button 
          onClick={() => alert('Opening global library...')}
          className="w-full py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-white hover:border-primary/20 hover:text-primary transition-all shadow-sm"
        >
          Open Global Library
        </button>
      </div>
    </div>
  );
}
