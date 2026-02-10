'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Hero() {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [typedText, setTypedText] = useState('');
  const fullText = 'cinematic';
  
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 150);
    
    return () => clearInterval(typingInterval);
  }, []);

  const handleCreate = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    setTimeout(() => {
      const textarea = document.querySelector('textarea');
      if (textarea) {
        textarea.focus();
        if (prompt.trim()) {
          (textarea as HTMLTextAreaElement).value = prompt;
        }
      }
    }, 1000);
  };

  return (
    <header className="hero-gradient pt-48 pb-32 px-6 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full opacity-30"></div>
      <div className="relative z-10 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-bold text-white mb-8 leading-[1.15] tracking-tight">
          <span className="opacity-0 animate-fade-in-up">Make a </span>
          <span className="text-primary italic opacity-0 animate-fade-in-up delay-100 animate-glow font-serif text-[1.1em]">
            {typedText}
            <span className="animate-pulse">|</span>
          </span>
          <br className="hidden md:block" />
          <span className="opacity-0 animate-fade-in-up delay-200 italic font-light">synthwave track </span>
          <br className="md:hidden" />
          <span className="opacity-0 animate-fade-in-up delay-200">about </span>
          <span className="underline decoration-primary/50 opacity-0 animate-fade-in-up delay-300 italic font-serif">Mars</span>
        </h1>
        <p className="text-white/50 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-light opacity-0 animate-fade-in-up delay-400">
          Start with a simple prompt or dive into our pro editing tools. Your next track is just a step away.
        </p>
        <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-2 flex items-center gap-2 mb-16 opacity-0 animate-fade-in-up delay-400">
          <input 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleCreate()}
            className="flex-1 bg-transparent border-none text-white px-4 focus:ring-0 placeholder:text-white/30 text-lg outline-none" 
            placeholder="Describe your dream track..." 
            type="text"
          />
          <button 
            onClick={handleCreate}
            className="bg-primary text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 hover:scale-[1.02] transition-transform shadow-lg shadow-primary/30"
          >
            <span>Create</span>
            <span className="material-icons-round">auto_awesome</span>
          </button>
        </div>
        <div className="logo-scroll overflow-hidden flex flex-col items-center opacity-0 animate-fade-in-up delay-400">
          <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] font-bold mb-8">Powered by cutting-edge AI</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-40">
            <span className="text-xl font-bold text-white tracking-wider">Sonauto AI</span>
            <span className="text-xl font-bold text-white tracking-wider">Groq</span>
            <span className="text-xl font-bold text-white tracking-wider">Next.js 14</span>
          </div>
        </div>
      </div>
    </header>
  );
}
