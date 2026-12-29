import React from 'react';
import { Flame, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-graphite-950 text-slate-300 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800/80">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-volt flex items-center justify-center">
                <Flame className="w-4 h-4 text-graphite-900 fill-current" />
              </div>
              <span className="font-display font-extrabold text-xl text-white">Júgirmek</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Қазақ тіліндегі заманауи жүгіру платформасы. Ақылмен бастап, өз денеңізді тыңдап,
              ұзақ жылдар бойы жарақатсыз жүгіріңіз.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold">
            <a href="#clothing" className="hover:text-volt transition-colors">
              Киім калькуляторы
            </a>
            <a href="#shoes" className="hover:text-volt transition-colors">
              Кроссовка гиді
            </a>
            <a href="#roadmap" className="hover:text-volt transition-colors">
              Жол картасы
            </a>
            <a href="#myths" className="hover:text-volt transition-colors">
              Миф vs Ғылым
            </a>
            <a href="#tools" className="hover:text-volt transition-colors">
              Құралдар & Сөздік
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Жоғарыға көтерілу"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-volt hover:text-graphite-900 text-slate-200 text-xs font-extrabold border border-slate-800 transition-colors"
          >
            <span>Жоғарыға</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Júgirmek. Барлық материалдар білім беру мақсатында спорт
            ғылымы негізінде әзірленген.
          </p>
          <p>Созылмалы сырқатыңыз болса, жаттығу алдында дәрігермен кеңесіңіз.</p>
        </div>
      </div>
    </footer>
  );
};
