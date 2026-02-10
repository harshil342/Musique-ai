'use client';

import { useState, useEffect } from 'react';
import { getTracks, saveTrack, type Track } from '@/lib/storage';

const PLACEHOLDER_TRACKS: Track[] = [
  {
    id: 'placeholder_1',
    title: 'Midnight Jazz Session',
    genre: 'Lo-fi Jazz',
    duration: '1:35',
    audioUrl: '',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZEB4nBPgCBS0p2rbmH2h27dJlSMhAJLygMugJJ0YQ0JtsDFnnRexCBJqpFUC8KQjxQgd8LinXgPXjVtAtDSQoboEN2cOt43-TtaBYJW_GfTHoU9zMJ1VENewsPQDr_GYvtCz9UEOnFJgtMm2dN6bghtwCiTBA70BNRJH8XxSMf4DJZPWTC8ID_tQMycu-1DC3EpQILAKSER4JvCjFaQyKQl7KniVAm0SDrcWaa-e-gKDpUV_EMs3dd6YF0BdveO8trqve7jIarYM',
    createdAt: Date.now(),
  },
  {
    id: 'placeholder_2',
    title: 'Neon Pulse',
    genre: 'Synthwave',
    duration: '1:35',
    audioUrl: '',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxjgES5EczDQO2F0521T1fJioEPbP8N6O8gPsN79EHz0x0bEu5KKCPAxLv1QTXQI5ZqqqNk7KJ6IA4KIjlskeubRGM7ThqKfsDQGkP_UMCp2cGuNDbv_t6sQhgBK4_UDcaTKJjv7ZTy-quAEwwp04BwvYI0TxjfDKV9PjkO4gFbplVg9v8JTjEv18iJ2ncuPTFbv2quIe4hzP5xByzHl4jQxFexIWI7tZgkuGVmBKPlCsl03DtFigUiRLvsPoJneLaDFYrqOuIkRU',
    createdAt: Date.now(),
  },
  {
    id: 'placeholder_3',
    title: 'Electric Ocean Drifting',
    genre: 'Ambient',
    duration: '1:35',
    audioUrl: '',
    coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWpfzc1X4tT80zmDKsyEQEuoK0qQ-RBNshpOqMxLv8Ivc_wSkAVfWfUy90RuR_F_LSF-AwGGmMYQ4D6kPAjiqnQRTxPnrru47ptwElrIX5LvUpbSnwWf_2jmmzL8EuKA7jloQwwyIHAAA8WIWxCshREuBgseTf17N20D8UJQOIlccJGjRncGwy2STvEn-lIlUzlWUwjGai_Bkj-QuIA_weOMud9BvEvlf4vwN6Z9D0JkxdtdBMDPSL0_YNPaT3-0sZ2TSSLp9VHiQ',
    createdAt: Date.now(),
  },
];

export default function RecentMasterpieces() {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [generatingIndex, setGeneratingIndex] = useState<number | null>(null);
  const [generationProgress, setGenerationProgress] = useState(0);

  useEffect(() => {
    const loadTracks = () => {
      const storedTracks = getTracks();
      if (storedTracks.length === 0) {
        setTracks(PLACEHOLDER_TRACKS);
      } else {
        setTracks(storedTracks.slice(0, 3));
      }
    };
    
    loadTracks();
    
    const interval = setInterval(loadTracks, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleGenerateTrack = async (index: number) => {
    const placeholder = PLACEHOLDER_TRACKS[index];
    setGeneratingIndex(index);
    setGenerationProgress(0);

    const progressInterval = setInterval(() => {
      setGenerationProgress(prev => Math.min(prev + 3, 95));
    }, 1000);

    try {
      const prompts = [
        'A relaxing lo-fi jazz track with smooth piano and soft drums',
        'An energetic synthwave track with heavy bass and retro futuristic vibes',
        'A peaceful ambient electronic track with ethereal pads and gentle melodies',
      ];

      const response = await fetch('/api/generate-music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompts[index] }),
      });

      if (!response.ok) throw new Error('Generation failed');

      const { audioUrl } = await response.json();
      
      clearInterval(progressInterval);
      setGenerationProgress(100);

      const newTrack: Track = {
        ...placeholder,
        id: `track_${Date.now()}_${index}`,
        audioUrl,
        createdAt: Date.now(),
      };

      saveTrack(newTrack);
      
      setTimeout(() => {
        const updatedTracks = getTracks();
        setTracks(updatedTracks.slice(0, 3));
        setGeneratingIndex(null);
        setGenerationProgress(0);
      }, 500);
    } catch (error) {
      clearInterval(progressInterval);
      console.error('Failed to generate track:', error);
      setGeneratingIndex(null);
      setGenerationProgress(0);
    }
  };

  const handlePlay = (index: number, track: Track) => {
    if (!track.audioUrl) {
      handleGenerateTrack(index);
      return;
    }
    setPlayingIndex(playingIndex === index ? null : index);
    const audio = new Audio(track.audioUrl);
    audio.play().catch(err => console.error('Playback error:', err));
  };

  const handleExploreGallery = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="recent-masterpieces" className="mb-32">
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-4xl font-bold mb-4 tracking-tight">Your Recent Tracks</h2>
          <p className="text-slate-500">Your AI-generated music collection</p>
        </div>
        <button 
          onClick={handleExploreGallery}
          className="text-sm font-bold text-primary flex items-center gap-2 group"
        >
          Back to Top <span className="material-icons-round text-base group-hover:translate-y-[-2px] transition-transform">arrow_upward</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tracks.map((track, index) => (
          <div key={track.id} className="update-card p-4 rounded-2xl bg-white border border-card-border cursor-pointer group relative">
            <div 
              onClick={() => handlePlay(index, track)}
              className="aspect-video bg-slate-200 rounded-xl mb-6 overflow-hidden relative cursor-pointer"
            >
              <img alt="Track Cover" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={track.coverUrl}/>
              
              {generatingIndex === index ? (
                <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-3"></div>
                  <p className="text-white text-sm font-bold mb-2">Generating...</p>
                  <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-300"
                      style={{ width: `${generationProgress}%` }}
                    />
                  </div>
                  <p className="text-white/70 text-xs mt-2">{generationProgress}%</p>
                </div>
              ) : !track.audioUrl ? (
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-xl mb-2">
                    <span className="material-icons-round text-3xl">auto_awesome</span>
                  </div>
                  <p className="text-white text-xs font-bold bg-primary/80 px-3 py-1 rounded-full">
                    Click to Generate
                  </p>
                </div>
              ) : (
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary shadow-xl">
                    <span className="material-icons-round text-3xl translate-x-0.5">
                      {playingIndex === index ? 'pause' : 'play_arrow'}
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-lg mb-1 truncate">{track.title}</h4>
                <p className="text-sm text-slate-500">{track.genre} • {track.duration}</p>
              </div>
              {track.audioUrl ? (
                <span className="text-[10px] font-bold text-green-500 bg-green-50 px-2 py-1 rounded ml-2">
                  READY
                </span>
              ) : (
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded ml-2">
                  NOT GENERATED
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
