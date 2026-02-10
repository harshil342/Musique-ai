'use client';

import { useState } from 'react';
import { generateMusic, refineLyrics } from '@/lib/api';
import { LYRICS_REFINEMENT_PROMPT } from '@/lib/prompts/lyricsSystemPrompt';
import { saveTrack } from '@/lib/storage';

interface BentoGridProps {
  onMusicGenerated: (url: string) => void;
}

export default function BentoGrid({ onMusicGenerated }: BentoGridProps) {
  const [prompt, setPrompt] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [refinedLyrics, setRefinedLyrics] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generationProgress, setGenerationProgress] = useState(0);

  const genres = ['Lo-fi', 'Synthwave', 'Jazz', 'Ambient', 'Electronic', 'Hip-Hop'];

  const handleGenreClick = (genre: string) => {
    setPrompt(`A ${genre.toLowerCase()} track with atmospheric soundscapes and smooth production`);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    setGenerationProgress(0);
    
    const progressInterval = setInterval(() => {
      setGenerationProgress(prev => Math.min(prev + 5, 90));
    }, 1000);
    
    try {
      const { audioUrl } = await generateMusic(prompt);
      clearInterval(progressInterval);
      setGenerationProgress(100);
      
      const track = {
        id: `track_${Date.now()}`,
        title: prompt.slice(0, 50) || 'Generated Track',
        genre: 'AI Generated',
        duration: '1:35',
        audioUrl,
        coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWpfzc1X4tT80zmDKsyEQEuoK0qQ-RBNshpOqMxLv8Ivc_wSkAVfWfUy90RuR_F_LSF-AwGGmMYQ4D6kPAjiqnQRTxPnrru47ptwElrIX5LvUpbSnwWf_2jmmzL8EuKA7jloQwwyIHAAA8WIWxCshREuBgseTf17N20D8UJQOIlccJGjRncGwy2STvEn-lIlUzlWUwjGai_Bkj-QuIA_weOMud9BvEvlf4vwN6Z9D0JkxdtdBMDPSL0_YNPaT3-0sZ2TSSLp9VHiQ',
        lyrics: refinedLyrics || lyrics || undefined,
        createdAt: Date.now(),
      };
      
      saveTrack(track);
      onMusicGenerated(audioUrl);
      setPrompt('');
    } catch (err: any) {
      clearInterval(progressInterval);
      setError(err.message || 'Failed to generate music');
    } finally {
      setIsGenerating(false);
      setTimeout(() => setGenerationProgress(0), 1000);
    }
  };

  const handleRefine = async () => {
    if (!lyrics.trim()) return;
    
    setIsRefining(true);
    setError(null);
    
    try {
      const { refinedLyrics: refined } = await refineLyrics(lyrics, LYRICS_REFINEMENT_PROMPT);
      setRefinedLyrics(refined);
    } catch (err: any) {
      console.error('Refinement error:', err);
      setError('Failed to refine lyrics');
    } finally {
      setIsRefining(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(240px,auto)] mb-32">
      <div className="md:col-span-8 md:row-span-2 bento-card border border-card-border rounded-3xl p-8 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="material-icons-round text-primary">auto_awesome</span>
            <h2 className="text-2xl font-bold tracking-tight">Studio Workspace</h2>
          </div>
          <div className="relative mb-8 group">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-2xl p-8 text-2xl focus:ring-2 focus:ring-primary/20 min-h-[220px] placeholder:text-slate-300 resize-none outline-none"
              placeholder="A synthwave track with heavy bass and retro futuristic vibes..."
            />
            <div className="absolute bottom-6 right-6 flex items-center gap-3">
              <span className="text-[10px] text-slate-400 font-bold bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-100">HQ LOSSLESS</span>
              <span className="text-[10px] text-slate-400 font-bold bg-white px-3 py-1.5 rounded-full shadow-sm border border-slate-100">4-MIN LIMIT</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-50">
          <div className="flex flex-wrap gap-2">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => handleGenreClick(genre)}
                className="px-4 py-2 rounded-full bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 hover:bg-primary/10 hover:text-primary transition-all"
              >
                {genre}
              </button>
            ))}
          </div>
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="bg-primary text-white font-bold px-10 py-4 rounded-2xl flex items-center gap-3 hover:shadow-2xl hover:shadow-primary/30 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{isGenerating ? 'Synthesizing...' : 'Generate Masterpiece'}</span>
            <span className="material-icons-round">bolt</span>
          </button>
        </div>
        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-start gap-3">
            <span className="material-icons-round text-lg">error</span>
            <div className="flex-1">
              <p className="font-bold mb-1">Generation Failed</p>
              <p>{error}</p>
            </div>
            <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600">
              <span className="material-icons-round text-sm">close</span>
            </button>
          </div>
        )}
        {isGenerating && (
          <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-primary">Generating your track...</span>
              <span className="text-xs text-slate-500">{generationProgress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-purple-600 transition-all duration-500 ease-out"
                style={{ width: `${generationProgress}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">This may take 10-30 seconds</p>
          </div>
        )}
      </div>

      <div className="md:col-span-4 md:row-span-2 bento-card border border-card-border rounded-3xl p-8 flex flex-col">
        <div className="flex items-center gap-3 mb-8">
          <span className="material-icons-round text-primary">edit_note</span>
          <h2 className="text-xl font-bold">Lyric Refiner</h2>
        </div>
        <div className="flex-1 space-y-6">
          <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3">Your Draft</span>
            <textarea
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              className="w-full bg-transparent border-none text-sm italic text-slate-500 font-light leading-relaxed resize-none focus:outline-none"
              placeholder="I am feeling fast today, driving down the road in May."
              rows={3}
            />
          </div>
          <div className="flex justify-center py-2">
            <span className="material-icons-round text-primary/30 text-3xl">keyboard_double_arrow_down</span>
          </div>
          <div className="bg-primary/5 p-6 rounded-2xl border-l-4 border-primary min-h-[100px]">
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-3">AI Transformation</span>
            {refinedLyrics ? (
              <p className="text-sm font-medium leading-relaxed text-slate-700 whitespace-pre-wrap">
                {refinedLyrics}
              </p>
            ) : (
              <p className="text-sm font-medium leading-relaxed text-slate-500 italic">
                {lyrics ? 'Click "Refine" to improve your lyrics' : 'Enter lyrics above to see AI refinement'}
              </p>
            )}
          </div>
        </div>
        <button
          onClick={handleRefine}
          disabled={isRefining || !lyrics.trim()}
          className="w-full mt-8 py-4 border-2 border-primary/20 text-primary rounded-2xl font-bold hover:bg-primary hover:text-white hover:border-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRefining ? 'Refining...' : 'Refine Lyrics'}
        </button>
      </div>
    </div>
  );
}
