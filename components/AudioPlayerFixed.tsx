'use client';

import { useEffect, useRef, useState } from 'react';

interface AudioPlayerFixedProps {
  audioUrl: string;
  track: {
    title: string;
    genre: string;
    duration: string;
    coverUrl: string;
  };
}

export default function AudioPlayerFixed({ audioUrl, track }: AudioPlayerFixedProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(70);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [audioUrl]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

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

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    audio.currentTime = percentage * duration;
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    if (audio) {
      audio.volume = newVolume / 100;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-6 pointer-events-none">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />
      
      <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-2xl border border-black/5 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] rounded-3xl p-5 pointer-events-auto flex items-center gap-8">
        <div className="hidden sm:flex items-center gap-5">
          <div className="w-14 h-14 rounded-xl bg-slate-100 overflow-hidden border border-black/5 shadow-inner">
            <img alt="Now Playing" className="w-full h-full object-cover" src={track.coverUrl} />
          </div>
          <div className="w-40">
            <h5 className="text-sm font-bold truncate text-slate-900">{track.title}</h5>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">{track.genre}</p>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-3">
          <div className="flex items-center justify-center gap-8">
            <button className="text-slate-400 hover:text-primary transition-colors">
              <span className="material-icons-round text-xl">shuffle</span>
            </button>
            <button className="text-slate-900 hover:text-primary transition-colors">
              <span className="material-icons-round text-2xl">skip_previous</span>
            </button>
            <button 
              onClick={togglePlay}
              className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-primary/30"
            >
              <span className="material-icons-round text-3xl translate-x-px">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>
            <button className="text-slate-900 hover:text-primary transition-colors">
              <span className="material-icons-round text-2xl">skip_next</span>
            </button>
            <button className="text-slate-400 hover:text-primary transition-colors">
              <span className="material-icons-round text-xl">repeat</span>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-slate-400 font-mono font-bold">{formatTime(currentTime)}</span>
            <div 
              onClick={handleSeek}
              className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden relative cursor-pointer"
            >
              <div 
                className="absolute h-full bg-primary rounded-full"
                style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-400 font-mono font-bold">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 border-l border-slate-100 pl-8">
          <div className="flex items-center gap-3">
            <button className="text-slate-400 hover:text-primary">
              <span className="material-icons-round text-xl">volume_up</span>
            </button>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={volume}
              onChange={handleVolumeChange}
              className="w-20 h-1 bg-slate-100 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #cbd5e1 0%, #cbd5e1 ${volume}%, #f1f5f9 ${volume}%, #f1f5f9 100%)`
              }}
            />
          </div>
          <button className="bg-primary/5 text-primary p-3 rounded-xl hover:bg-primary hover:text-white transition-all">
            <span className="material-icons-round">download</span>
          </button>
        </div>
      </div>
    </div>
  );
}
