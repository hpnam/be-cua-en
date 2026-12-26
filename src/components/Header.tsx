import { Tv } from 'lucide-react';
import { AppRoute } from '../types/math';

interface HeaderProps {
  activeRoute: AppRoute;
  tvMode: boolean;
  onNavigate: (route: AppRoute) => void;
  onToggleTvMode: () => void;
}

export function Header({ activeRoute, tvMode, onNavigate, onToggleTvMode }: HeaderProps) {
  const isMath = activeRoute === 'math-hub' || activeRoute === 'math-exam';
  const isEnglish =
    activeRoute === 'en-home' ||
    activeRoute === 'theory' ||
    activeRoute === 'speaking' ||
    activeRoute === 'listening' ||
    activeRoute === 'reading' ||
    activeRoute === 'writing' ||
    activeRoute === 'mock';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 shrink-0">
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-8 ${tvMode ? 'h-14' : 'h-16'}`}>
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`font-display font-bold tracking-tight text-slate-900 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-md ${
            tvMode ? 'text-xl' : 'text-lg sm:text-xl'
          }`}
        >
          Bé Học Lớp 1
        </button>

        {/* Zone 2: Clean single-line nav links */}
        <nav aria-label="Chọn môn học" className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`relative py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-sm ${
              tvMode ? 'text-base' : 'text-sm'
            } ${activeRoute === 'home' ? 'text-sky-700 font-semibold' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Trang chủ
            {activeRoute === 'home' && (
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 h-0.5 bg-sky-600 rounded-full ${tvMode ? '-bottom-[11px]' : '-bottom-[20px]'}`}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('math-hub')}
            className={`relative py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-sm ${
              tvMode ? 'text-base' : 'text-sm'
            } ${isMath ? 'text-sky-700 font-semibold' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Toán 1
            {isMath && (
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 h-0.5 bg-sky-600 rounded-full ${tvMode ? '-bottom-[11px]' : '-bottom-[20px]'}`}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('en-home')}
            className={`relative py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 rounded-sm ${
              tvMode ? 'text-base' : 'text-sm'
            } ${isEnglish ? 'text-emerald-700 font-semibold' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Tiếng Anh 1
            {isEnglish && (
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 h-0.5 bg-emerald-600 rounded-full ${tvMode ? '-bottom-[11px]' : '-bottom-[20px]'}`}
              />
            )}
          </button>
        </nav>

        {/* Zone 3: 1 primary action (Chế độ TV) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleTvMode}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
              tvMode
                ? 'bg-sky-600 text-white text-sm'
                : 'bg-slate-100 text-slate-800 hover:bg-slate-200 text-sm'
            }`}
          >
            <Tv className="w-4 h-4" />
            {tvMode ? 'TV: Bật' : 'Chế độ TV'}
          </button>
        </div>
      </div>
    </header>
  );
}
