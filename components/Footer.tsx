'use client';

export default function Footer() {
  return (
    <footer className="bg-background-light py-12 px-6 border-t border-black/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <span className="material-icons-round text-white text-[14px]">music_note</span>
            </div>
            <span className="text-lg font-bold tracking-tight">musique.ai</span>
          </div>
          <div className="flex gap-8 text-sm font-bold text-slate-500">
            <a className="hover:text-primary transition-colors cursor-pointer">Privacy</a>
            <a className="hover:text-primary transition-colors cursor-pointer">Terms</a>
            <a className="hover:text-primary transition-colors cursor-pointer" onClick={() => window.open('mailto:hello@musique.ai')}>Contact</a>
          </div>
        </div>
        
        <div className="text-center border-t border-slate-200 pt-8 space-y-2">
          <p className="text-slate-400 text-sm">© 2024 Musique AI Technology. All rights reserved.</p>
          <p className="text-slate-400 text-xs">
            Music generation powered by <a href="https://sonauto.ai" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Sonauto AI</a> • 
            Lyrics refinement by <a href="https://groq.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Groq</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
