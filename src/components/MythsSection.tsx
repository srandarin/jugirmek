import React, { useState } from 'react';
import { Sparkles, RotateCw, FlaskConical, HelpCircle, CheckCircle2 } from 'lucide-react';
import { MYTHS_DATA } from '../data/mythsData';

export const MythsSection: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);

  const toggleCard = (id: number) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allFlipped = flippedIds.length === MYTHS_DATA.length;

  const toggleAll = () => {
    if (allFlipped) {
      setFlippedIds([]);
    } else {
      setFlippedIds(MYTHS_DATA.map((m) => m.id));
    }
  };

  return (
    <section id="myths" className="py-16 sm:py-24 bg-white dark:bg-graphite-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-700 dark:text-purple-400 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Спорт ғылымы • 8 интерактивті карточка</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-graphite-900 dark:text-white tracking-tight">
              Миф vs Ғылым
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base">
              Жүгіруді бастауға кедергі келтіретін ең танымал 8 аңыз. Дәлелді ғылыми жауабын көру
              үшін кез келген карточканы басып аударыңыз.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-graphite-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-graphite-900 dark:text-slate-200 text-xs sm:text-sm font-extrabold border border-slate-200 dark:border-slate-800 transition-colors"
          >
            <RotateCw className="w-4 h-4" />
            <span>{allFlipped ? 'Барлығын жабу' : 'Барлығын ашып көру'}</span>
          </button>
        </div>

        {/* 8 3D Flip Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MYTHS_DATA.map((item) => {
            const isFlipped = flippedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="perspective-1000 h-[340px] sm:h-[360px]"
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`Миф ${item.id}: ${item.myth}. Жауабын оқу үшін басыңыз`}
                  onClick={() => toggleCard(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleCard(item.id);
                    }
                  }}
                  className={`relative w-full h-full cursor-pointer transition-transform duration-500 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT FACE — MYTH */}
                  <div className="absolute inset-0 backface-hidden rounded-3xl p-6 bg-slate-50 dark:bg-graphite-900 border-2 border-slate-200 dark:border-slate-800 hover:border-graphite-900 dark:hover:border-volt shadow-card flex flex-col justify-between transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-extrabold uppercase tracking-wider">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Миф #{item.id}</span>
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-400">0{item.id}/08</span>
                    </div>

                    <div className="my-auto py-4">
                      <h3 className="font-display font-bold text-lg sm:text-xl text-graphite-900 dark:text-white leading-snug">
                        {item.myth}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs font-extrabold text-slate-500 dark:text-slate-400">
                      <span>Ғылыми жауабын ашу</span>
                      <span className="inline-flex items-center gap-1 text-graphite-900 dark:text-volt">
                        <RotateCw className="w-3.5 h-3.5" />
                        Аудару
                      </span>
                    </div>
                  </div>

                  {/* BACK FACE — SCIENCE */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl p-5 sm:p-6 bg-graphite-900 text-white border-2 border-volt/70 shadow-xl flex flex-col justify-between overflow-y-auto">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-volt text-graphite-900 text-[11px] font-extrabold uppercase">
                          <FlaskConical className="w-3 h-3" />
                          <span>Ғылыми дерек</span>
                        </span>
                        <RotateCw className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </div>

                      <p className="font-extrabold text-xs sm:text-sm text-volt leading-snug mb-2">
                        {item.shortVerdict}
                      </p>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {item.scienceExplanation}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-volt shrink-0 mt-0.5" />
                      <p className="text-[11px] sm:text-xs font-semibold text-slate-100 leading-snug">
                        {item.practicalRule}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
