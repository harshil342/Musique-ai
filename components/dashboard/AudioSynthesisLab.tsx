'use client';

import { useState } from 'react';

interface AudioSynthesisLabProps {
  onMusicGenerated: (url: string) => void;
}

export default function AudioSynthesisLab({ onMusicGenerated }: AudioSynthesisLabProps) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generationProgress, setGenerationProgress] = useState('');

  const genres = [
    { icon: 'album', label: 'Lo-fi Jazz' },
    { icon: 'movie', label: 'Cinematic' },
    { icon: 'terminal', label: 'Cyber Industrial' },
    { icon: 'grass', label: 'Acoustic Folk' },
  ];

  const handleSynthesis = async () => {
    if (!prompt.trim()) {
      setError('Please describe the sonic atmosphere');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGenerationProgress('Initializing synthesis...');

    try {
      const response = await fetch('/api/generate-music', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate music');
      }

      setGenerationProgress('Generation complete!');
      onMusicGenerated(data.audioUrl);
    } catch (err: any) {
      setError(err.message || 'Failed to generate audio');
    } finally {
      setIsGenerating(false);
      setGenerationProgress('');
    }
  };

  const selectGenre = (genre: string) => {
    setPrompt(`Create a ${genre} track with atmospheric soundscapes`);
  };

  return (
    <div className="col-span-12 md:col-span-8 row-span-2 bento-tile p-8 flex flex-col justify-center eleven-labs-card border-l-4 border-l-primary/30">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-xl">science</span>
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Audio Synthesis Lab</h2>
            <p className="text-xs text-slate-500 font-medium">Sonauto Engine v3.5-Turbo</p>
          </div>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded-full border border-primary/10">
            PREMIUM MODEL
          </span>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
          <span className="material-symbols-outlined">psychology</span>
        </div>
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSynthesis()}
          className="w-full bg-white border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-2xl py-6 pl-14 pr-44 text-lg transition-all outline-none placeholder:text-slate-300 font-medium"
          placeholder="Describe the sonic atmosphere..."
          type="text"
        />
        <div className="absolute right-2 top-2 bottom-2 flex gap-2">
          <button
            onClick={handleSynthesis}
            disabled={isGenerating || !prompt.trim()}
            className="bg-slate-900 text-white px-8 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg disabled:opacity-50"
          >
            {isGenerating ? 'Synthesizing...' : 'Synthesis'}
            <span className="material-symbols-outlined text-sm">auto_awesome</span>
          </button>
        </div>
      </div>

      {isGenerating && generationProgress && (
        <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-xl text-primary text-sm flex items-center gap-3">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
          <span className="font-medium">{generationProgress}</span>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-4 mt-6 overflow-x-auto custom-scrollbar pb-2">
        {genres.map((genre, index) => (
          <div
            key={index}
            onClick={() => selectGenre(genre.label)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer group"
          >
            <span className="material-symbols-outlined text-sm text-slate-500 group-hover:text-primary">
              {genre.icon}
            </span>
            <span className="text-xs font-bold text-slate-600">{genre.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
