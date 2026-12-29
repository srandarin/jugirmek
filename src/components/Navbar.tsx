import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, CheckCircle2, Flame } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  completedCount: number;
  totalStages: number;
}

const NAV_ITEMS = [
  { label: 'Басты бет', href: '#hero' },
  { label: 'Киім калькуляторы', href: '#clothing' },
  { label: 'Кроссовка гиді', href: '#shoes' },
  { label: 'Жол картасы', href: '#roadmap' },
  { label: 'Миф vs Ғылым', href: '#myths' },
  { label: 'Құралдар & Сөздік', href: '#tools' },
];

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  onToggleDarkMode,
  completedCount,
  totalStages,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/90 dark:bg-graphite-950/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-800'
          : 'bg-slate-50/80 dark:bg-graphite-950/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-slate-800/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-graphite-900 dark:bg-volt flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Flame className="w-5 h-5 text-volt dark:text-graphite-900 fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg tracking-tight text-graphite-900 dark:text-white leading-none">
              Júgirmek
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-0.5">
              Run Smart • KZ
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Негізгі мәзір">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-graphite-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/70 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavClick('#roadmap')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-200/80 dark:bg-slate-800 text-graphite-900 dark:text-slate-100 hover:bg-volt hover:text-graphite-900 dark:hover:bg-volt dark:hover:text-graphite-900 transition-colors"
            title="Жол картасы прогресі"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-volt" />
            <span className="font-mono">
              {completedCount}/{totalStages}
            </span>
            <span>кезең</span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Жарық тақырыпқа ауысу' : 'Қараңғы тақырыпқа ауысу'}
            className="p-2.5 rounded-xl bg-slate-200/70 dark:bg-slate-800 text-graphite-900 dark:text-slate-200 hover:bg-slate-300/70 dark:hover:bg-slate-700 transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4 text-volt" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Мәзірді жабу' : 'Мәзірді ашу'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 rounded-xl bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900 font-bold"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-white dark:bg-graphite-900 border-b border-slate-200 dark:border-slate-800"
          >
            <div className="px-4 pt-3 pb-5 space-y-1.5">
              <div className="mb-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Жеке прогресіңіз:
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-volt text-graphite-900">
                  {completedCount} / {totalStages} кезең өтілді
                </span>
              </div>

              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="block w-full px-4 py-3 rounded-xl text-base font-bold text-graphite-900 dark:text-slate-100 hover:bg-volt/30 dark:hover:bg-slate-800 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
