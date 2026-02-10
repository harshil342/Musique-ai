'use client';

export default function Features() {
  const features = [
    {
      icon: 'waves',
      title: 'High Fidelity',
      description: 'Lossless 48kHz audio output for professional studio grade production.',
    },
    {
      icon: 'lyrics',
      title: 'AI Lyricist',
      description: 'Advanced language models to help refine your poetry into hit song lyrics.',
    },
    {
      icon: 'copyright',
      title: 'Royalty Free',
      description: 'You own the rights to everything you create for commercial use.',
    },
    {
      icon: 'speed',
      title: 'Instant Gen',
      description: 'Generate full 4-minute tracks in under 60 seconds with our optimized engine.',
    },
  ];

  return (
    <div id="features" className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-24">
      {features.map((feature, index) => (
        <div key={index} className="p-8 bg-white border border-card-border rounded-3xl flex flex-col items-start gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">{feature.icon}</span>
          </div>
          <h3 className="font-bold text-xl">{feature.title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
