'use client';

import { useRef, useState, useEffect } from 'react';

interface WaveformPlayerProps {
  audioUrl: string | null;
}

export default function WaveformPlayer({ audioUrl }: WaveformPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (audioUrl && audioRef.current) {
      audioRef.current.load();
      
      // Set up event listeners
      const audio = audioRef.current;
      
      const handleLoadedMetadata = () => {
        setDuration(audio.duration);
      };
      
      const handleEnded = () => {
        setIsPlaying(false);
        setCurrentTime(0);
      };
      
      audio.addEventListener('loadedmetadata', handleLoadedMetadata);
      audio.addEventListener('ended', handleEnded);
      
      return () => {
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.removeEventListener('ended', handleEnded);
      };
    }
  }, [audioUrl]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      const updateTime = () => {
        if (audioRef.current) {
          setCurrentTime(audioRef.current.currentTime);
          animationFrameRef.current = requestAnimationFrame(updateTime);
        }
      };
      animationFrameRef.current = requestAnimationFrame(updateTime);
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Playback error:', error);
      }
    }
  };

  const handleSkip = (direction: 'prev' | 'next') => {
    // Skip functionality - can be implemented with playlist
  };

  const handleShuffle = () => {
    // Shuffle functionality - can be implemented with playlist
  };

  const handleVolume = () => {
    // Volume control - can be implemented with audio element
  };

  return (
    <div className="col-span-12 md:col-span-8 row-span-2 bento-tile p-8 flex flex-col justify-between bg-slate-900 text-white relative">
      {audioUrl && <audio ref={audioRef} src={audioUrl} preload="metadata" />}
      
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="flex space-x-0.5">
            <div className="w-1.5 h-4 bg-emerald-400 animate-[bounce_1s_infinite]"></div>
            <div className="w-1.5 h-6 bg-emerald-400 animate-[bounce_1.2s_infinite]"></div>
            <div className="w-1.5 h-3 bg-emerald-400 animate-[bounce_0.8s_infinite]"></div>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">
            {audioUrl ? 'Monitoring Active' : 'Ready to Play'}
          </span>
        </div>
        <div className="flex gap-6 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary"></span> 128 BPM
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span> Key: Am
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center gap-1 py-8 h-32">
        <div className="flex-1 flex items-center justify-between h-full gap-1 px-4">
          {Array.from({ length: 60 }).map((_, i) => {
            const baseHeight = 20 + Math.sin(i * 0.5) * 30 + Math.cos(i * 0.3) * 20;
            const progress = duration > 0 ? currentTime / duration : 0;
            const barProgress = i / 60;
            
            // Animate bars based on playback position
            let animatedHeight = baseHeight;
            if (isPlaying) {
              const distance = Math.abs(barProgress - progress);
              const pulse = Math.sin(currentTime * 5 + i * 0.5) * 15;
              if (distance < 0.1) {
                animatedHeight = baseHeight + pulse + 20;
              } else {
                animatedHeight = baseHeight + pulse * 0.3;
              }
            }
            
            // Color and opacity based on playback position
            const isPassed = barProgress <= progress;
            const isActive = Math.abs(barProgress - progress) < 0.05;
            let barColor = 'bg-primary';
            let opacity = audioUrl ? (isPassed ? 1 : 0.4) : 0.3;
            
            if (isActive && isPlaying) {
              barColor = 'bg-emerald-400';
              opacity = 1;
            }
            
            return (
              <div
                key={i}
                className={`waveform-bar w-1 rounded-full transition-all duration-150 ${barColor}`}
                style={{ 
                  height: `${Math.max(10, Math.min(100, animatedHeight))}%`, 
                  opacity 
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-white/10">
        <div className="flex gap-4">
          <button 
            onClick={handleShuffle}
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">shuffle</span>
          </button>
        </div>
        <div className="flex items-center gap-10">
          <button 
            onClick={() => handleSkip('prev')}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-3xl">skip_previous</span>
          </button>
          <button 
            onClick={togglePlay}
            disabled={!audioUrl}
            className="w-14 h-14 bg-white text-slate-900 rounded-full flex items-center justify-center shadow-xl shadow-white/10 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined text-4xl font-variation-fill-1">
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>
          <button 
            onClick={() => handleSkip('next')}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-3xl">skip_next</span>
          </button>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleVolume}
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">volume_up</span>
          </button>
        </div>
      </div>
    </div>
  );
}
