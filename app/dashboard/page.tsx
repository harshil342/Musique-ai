'use client';

import { useState } from 'react';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import AudioSynthesisLab from '@/components/dashboard/AudioSynthesisLab';
import RecentTracks from '@/components/dashboard/RecentTracks';
import WaveformPlayer from '@/components/dashboard/WaveformPlayer';
import LyricLabPro from '@/components/dashboard/LyricLabPro';
import CopyrightLicensing from '@/components/dashboard/CopyrightLicensing';
import DashboardFooter from '@/components/dashboard/DashboardFooter';

export default function Dashboard() {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const handleMusicGenerated = (url: string) => {
    setAudioUrl(url);
  };

  return (
    <div className="text-slate-900 font-display min-h-screen flex bg-[#f8f9fb]">
      <DashboardSidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <DashboardHeader />
        
        <div className="grid grid-cols-12 grid-rows-6 gap-6 h-[1000px]">
          <AudioSynthesisLab onMusicGenerated={handleMusicGenerated} />
          <RecentTracks />
          <WaveformPlayer audioUrl={audioUrl} />
          <LyricLabPro />
          <CopyrightLicensing audioUrl={audioUrl} />
        </div>
      </main>
    </div>
  );
}
