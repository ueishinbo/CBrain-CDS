import React from 'react';
import { ArrowRight, Lock, Sparkles, LayoutDashboard, Star, Plus } from 'lucide-react';
import brainLogo from '../assets/brain_logo.png';

const coverClassMap = {
  cyan: 'from-cyan-500/30 via-sky-500/15 to-transparent border-cyan-400/30',
  indigo: 'from-indigo-500/30 via-blue-500/15 to-transparent border-indigo-400/30',
  amber: 'from-amber-400/30 via-orange-400/15 to-transparent border-amber-300/30',
  emerald: 'from-emerald-500/30 via-teal-500/15 to-transparent border-emerald-400/30',
  rose: 'from-rose-500/30 via-pink-500/15 to-transparent border-rose-400/30',
  sky: 'from-sky-500/30 via-cyan-500/15 to-transparent border-sky-400/30',
};

const getThemeDisplayTime = (item) => {
  if (item.savedAt) {
    return `保存时间 ${item.savedAt}`;
  }
  if (item.createdAt) {
    return `创建时间 ${item.createdAt}`;
  }
  return '';
};

const ThemeHub = ({ items, onEnterTheme, displayTheme, onToggleTheme, favoriteThemeIds, onToggleFavorite, onCreateTheme }) => {
  return (
    <div className="h-full w-full overflow-y-auto custom-scrollbar">
      <div className="mx-auto flex min-h-full w-full max-w-[112rem] flex-col px-10 pb-12 pt-12 relative">
        <button
          onClick={onToggleTheme}
          className="absolute right-10 top-12 inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/70 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-white"
        >
          <LayoutDashboard size={16} />
          {displayTheme === 'projection' ? '投影汇报版' : '控制室深色版'}
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] border border-cyan-200/40 bg-white/90 shadow-[0_0_24px_rgba(6,182,212,0.14)]">
            <img src={brainLogo} alt="公司Logo" className="h-16 w-16 object-contain" />
          </div>

          <h1 className="mt-6 text-6xl font-black tracking-tight text-white">指挥决策系统</h1>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <button
            onClick={onCreateTheme}
            className="group overflow-hidden rounded-[2rem] border border-dashed border-cyan-400/40 bg-slate-900/35 text-left transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/70 hover:bg-cyan-500/8 hover:shadow-[0_18px_56px_rgba(8,145,178,0.16)]"
          >
            <div className="relative flex h-56 items-center justify-center overflow-hidden border-b border-cyan-400/20 bg-gradient-to-br from-cyan-500/18 via-sky-500/8 to-transparent">
              <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute right-8 top-10 h-28 w-28 rounded-full bg-cyan-300/10 blur-2xl" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-cyan-300/40 bg-white/10 text-cyan-300 shadow-[0_12px_36px_rgba(14,165,233,0.16)] transition group-hover:scale-105 group-hover:bg-cyan-500/14">
                <Plus size={34} />
              </div>
            </div>
            <div className="flex items-start justify-between gap-4 p-6">
              <div className="min-w-0">
                <h3 className="text-2xl font-bold leading-tight text-white">新建专题</h3>
              </div>
              <div className="mt-1 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 group-hover:bg-cyan-500 group-hover:text-white">
                <ArrowRight size={18} />
              </div>
            </div>
          </button>

          {items.map((item, index) => {
            const available = item.status === 'available';
            const displayTime = getThemeDisplayTime(item);
            return (
              <div
                key={item.id}
                onClick={() => available && onEnterTheme(item.id)}
                role="button"
                tabIndex={available ? 0 : -1}
                onKeyDown={(event) => {
                  if (!available) return;
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onEnterTheme(item.id);
                  }
                }}
                className={`group overflow-hidden rounded-[2rem] border text-left transition-all duration-300 ${
                  available
                    ? 'cursor-pointer border-slate-700/80 bg-slate-900/45 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-[0_18px_56px_rgba(8,145,178,0.18)]'
                    : 'border-slate-800/80 bg-slate-900/25 opacity-80 cursor-default'
                }`}
              >
                <div className={`relative h-56 overflow-hidden border-b border-slate-800 bg-gradient-to-br ${coverClassMap[item.coverTheme] || coverClassMap.cyan}`}>
                  <div className="absolute inset-0 opacity-70">
                    <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute right-8 top-10 h-28 w-28 rounded-full bg-cyan-300/10 blur-2xl" />
                    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950/45 to-transparent" />
                  </div>
                  <div className="absolute inset-0 p-7">
                    <div className="flex items-start justify-between">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        available ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30' : 'bg-slate-800/60 text-slate-400 border border-slate-700/60'
                      }`}>
                        {item.tag}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            onToggleFavorite(item.id);
                          }}
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition ${
                            favoriteThemeIds.includes(item.id)
                              ? 'border-amber-300/50 bg-amber-400/15 text-amber-200'
                              : 'border-white/15 bg-white/10 text-white/75 hover:border-amber-300/40 hover:bg-amber-400/10 hover:text-amber-100'
                          }`}
                          aria-label={favoriteThemeIds.includes(item.id) ? '取消收藏专题' : '收藏专题'}
                          title={favoriteThemeIds.includes(item.id) ? '取消收藏专题' : '收藏专题'}
                        >
                          <Star size={17} fill={favoriteThemeIds.includes(item.id) ? 'currentColor' : 'none'} />
                        </button>
                        <span className="text-3xl font-black text-white/90">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                    </div>
                    <div className="absolute bottom-7 left-7 right-7">
                      <div className="mb-3 h-1.5 w-20 rounded-full bg-white/20" />
                      <div className="max-w-[20rem] text-3xl font-black leading-tight text-white">
                        {item.title}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4 p-6">
                  <div className="min-w-0">
                    <h3 className="text-2xl font-bold leading-tight text-white">{item.title}</h3>
                    {displayTime ? (
                      <div className="mt-3 overflow-hidden">
                        <p className="translate-y-2 text-sm leading-6 text-slate-400 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                          {displayTime}
                        </p>
                      </div>
                    ) : null}
                  </div>
                  <div className={`mt-1 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border ${
                    available
                      ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300 group-hover:bg-cyan-500 group-hover:text-white'
                      : 'border-slate-700 bg-slate-800/60 text-slate-500'
                  }`}>
                    {available ? <ArrowRight size={18} /> : <Lock size={16} />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ThemeHub;
