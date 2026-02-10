'use client';

export default function DashboardFooter() {
  const stats = [
    {
      icon: 'database',
      label: 'Storage',
      value: '1.2 GB',
      subtext: '/ 10 GB',
      highlight: false,
    },
    {
      icon: 'token',
      label: 'Generations',
      value: '128',
      subtext: 'Left',
      highlight: false,
    },
    {
      icon: 'verified_user',
      label: 'Current Plan',
      value: 'Pro Researcher',
      subtext: '',
      highlight: true,
    },
    {
      icon: 'trending_up',
      label: 'Studio Rank',
      value: 'Top 0.8%',
      subtext: 'Global',
      highlight: false,
    },
  ];

  return (
    <footer className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-primary/20 transition-all group ${
            stat.highlight ? 'border-b-4 border-b-primary/30' : ''
          }`}
        >
          <div
            className={`w-12 h-12 ${
              stat.highlight ? 'bg-primary/5 text-primary' : 'bg-slate-50 text-slate-400 group-hover:text-primary'
            } rounded-xl flex items-center justify-center transition-colors`}
          >
            <span className={`material-symbols-outlined ${stat.highlight ? 'font-variation-fill-1' : ''}`}>
              {stat.icon}
            </span>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{stat.label}</p>
            <p className="text-lg font-bold">
              {stat.value}{' '}
              {stat.subtext && <span className="text-xs font-medium text-slate-400">{stat.subtext}</span>}
            </p>
          </div>
        </div>
      ))}
    </footer>
  );
}
