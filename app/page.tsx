'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import BentoGrid from '@/components/BentoGrid';
import RecentMasterpieces from '@/components/RecentMasterpieces';
import CTASection from '@/components/CTASection';
import AudioPlayerFixed from '@/components/AudioPlayerFixed';
import Footer from '@/components/Footer';

export default function Home() {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [currentTrack, setCurrentTrack] = useState<any>(null);

  const handleMusicGenerated = (url: string) => {
    setAudioUrl(url);
    setCurrentTrack({
      title: 'Generated Track',
      genre: 'AI Generated',
      duration: '2:45',
      coverUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWpfzc1X4tT80zmDKsyEQEuoK0qQ-RBNshpOqMxLv8Ivc_wSkAVfWfUy90RuR_F_LSF-AwGGmMYQ4D6kPAjiqnQRTxPnrru47ptwElrIX5LvUpbSnwWf_2jmmzL8EuKA7jloQwwyIHAAA8WIWxCshREuBgseTf17N20D8UJQOIlccJGjRncGwy2STvEn-lIlUzlWUwjGai_Bkj-QuIA_weOMud9BvEvlf4vwN6Z9D0JkxdtdBMDPSL0_YNPaT3-0sZ2TSSLp9VHiQ',
    });
  };

  return (
    <main className="bg-background-light text-slate-900 font-display">
      <Navbar />
      <Hero />
      
      <main className="relative z-20 -mt-16 bg-background-light rounded-t-[3rem] px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <Features />
          <BentoGrid onMusicGenerated={handleMusicGenerated} />
          <RecentMasterpieces />
          <CTASection />
        </div>
      </main>

      {audioUrl && currentTrack && (
        <AudioPlayerFixed audioUrl={audioUrl} track={currentTrack} />
      )}
      
      <Footer />
    </main>
  );
}
