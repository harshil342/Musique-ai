'use client';

import { useState } from 'react';

export default function LyricLabPro() {
  const [lyrics, setLyrics] = useState(`City lights reflecting in the rain,
Walking down this boulevard of pain.
The neon signs are whispering your name,
And nothing feels quite the same...`);
  const [isRefining, setIsRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRewrite = async () => {
    if (!lyrics.trim()) return;

    setIsRefining(true);
    setError(null);

    try {
      const response = await fetch('/api/refine-lyrics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ lyrics: lyrics.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to refine lyrics');
      }

      setLyrics(data.refinedLyrics);
    } catch (err: any) {
      setError(err.message || 'Failed to refine lyrics');
    } finally {
      setIsRefining(false);
    }
  };

  const handleSettings = () => {
    alert('Lyric Lab settings - Coming soon');
  };

  const rhymeSuggestions = ['Chain', 'Train', 'Brain', 'Lane'];

  return (
    <div className="col-span-12 md:col-span-5 row-span-2 bento-tile flex flex-col">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">edit_square</span>
          <h3 className="font-bold text-sm tracking-tight">Lyric Lab Pro</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-black bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full uppercase tracking-tighter">
            Analyzer v2
          </span>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        <div className="flex-1 p-6 flex flex-col">
          <div className="relative flex-1">
            <textarea
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              className="w-full h-full bg-transparent resize-none border-none focus:ring-0 text-base leading-relaxed text-slate-700 font-medium custom-scrollbar p-0 outline-none"
              placeholder="Write your lyrics here..."
            />
          </div>
          {error && (
            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-red-600 text-xs">
              {error}
            </div>
          )}
        </div>

        <div className="w-40 border-l border-slate-100 p-4 space-y-4 bg-slate-50/30">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Metrics</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200">
                <span className="text-[10px] font-medium text-slate-500">Syllables</span>
                <span className="text-xs font-bold text-primary">{lyrics.split(' ').length}</span>
              </div>
              <div className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200">
                <span className="text-[10px] font-medium text-slate-500">Rhyme Scheme</span>
                <span className="text-xs font-bold text-slate-700 uppercase">AABB</span>
              </div>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Rhyme Assist</p>
            <div className="flex flex-wrap gap-1">
              {rhymeSuggestions.map((word, index) => (
                <span
                  key={index}
                  onClick={() => setLyrics(lyrics + ' ' + word.toLowerCase())}
                  className="px-2 py-1 bg-white border border-slate-200 text-[10px] font-bold rounded hover:border-primary transition-colors cursor-pointer"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white border-t border-slate-100 flex gap-3">
        <button
          onClick={handleRewrite}
          disabled={isRefining || !lyrics.trim()}
          className="flex-1 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-sm">auto_fix_high</span>
          {isRefining ? 'Rewriting...' : 'Rewrite Stanza'}
        </button>
        <button
          onClick={handleSettings}
          className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold hover:border-primary transition-all"
        >
          Settings
        </button>
      </div>
    </div>
  );
}
