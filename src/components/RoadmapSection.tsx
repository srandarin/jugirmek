import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Circle,
  Clock,
  X,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  BookCheck,
  Award,
} from 'lucide-react';
import { ROADMAP_STAGES, RoadmapStage } from '../data/roadmapData';

interface RoadmapSectionProps {
  completedStages: number[];
  onToggleStage: (id: number) => void;
  checkedItems: Record<string, boolean>;
  onToggleChecklistItem: (key: string) => void;
  onResetProgress: () => void;
  activeStage: RoadmapStage | null;
  onSelectStage: (stage: RoadmapStage | null) => void;
}

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({
  completedStages,
  onToggleStage,
  checkedItems,
  onToggleChecklistItem,
  onResetProgress,
  activeStage,
  onSelectStage,
}) => {
  const total = ROADMAP_STAGES.length;
  const doneCount = completedStages.length;
  const percentage = Math.round((doneCount / total) * 100);

  // Close modal on Escape key & lock scroll when open
  useEffect(() => {
    if (!activeStage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectStage(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeStage, onSelectStage]);

  const activeIndex = activeStage
    ? ROADMAP_STAGES.findIndex((s) => s.id === activeStage.id)
    : -1;

  return (
    <section
      id="roadmap"
      className="py-16 sm:py-24 bg-slate-100/70 dark:bg-graphite-900/50 border-y border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-volt text-xs font-extrabold uppercase tracking-wider">
              <span>Интерактивті жоспар • 6 кезең</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-graphite-900 dark:text-white tracking-tight">
              Жаңадан бастаушының жол картасы
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base">
              Кез келген кезеңді басып, ғылыми негізделген қысқа нұсқаулық пен іс-әрекеттер чек-парағын
              ашыңыз. Орындалған қадамдар автоматты түрде сақталады.
            </p>
          </div>

          {/* Overall Progress Bar Card */}
          <div className="w-full lg:w-96 p-5 rounded-2xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Жалпы прогресс
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-extrabold text-lg text-graphite-900 dark:text-volt">
                  {percentage}%
                </span>
                {doneCount > 0 && (
                  <button
                    type="button"
                    onClick={onResetProgress}
                    title="Прогресті тазалау"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-graphite-900 via-emerald-600 to-volt dark:from-emerald-400 dark:to-volt"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
              <span>
                {doneCount} / {total} кезең өтілді
              </span>
              <span>{doneCount === total ? 'Мәреге жеттіңіз! 🎉' : 'Кезеңді таңдаңыз'}</span>
            </div>
          </div>
        </div>

        {/* 6 Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ROADMAP_STAGES.map((stage) => {
            const isDone = completedStages.includes(stage.id);
            const stageCheckedCount = stage.checklist.filter(
              (_, idx) => checkedItems[`${stage.id}-${idx}`]
            ).length;

            return (
              <motion.div
                key={stage.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                onClick={() => onSelectStage(stage)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectStage(stage);
                  }
                }}
                className={`group cursor-pointer rounded-3xl p-6 transition-all border flex flex-col justify-between ${
                  isDone
                    ? 'bg-white dark:bg-graphite-900 border-emerald-500/60 dark:border-volt/70 shadow-card'
                    : 'bg-white dark:bg-graphite-900 border-slate-200 dark:border-slate-800 hover:border-graphite-900 dark:hover:border-slate-600 shadow-card'
                }`}
              >
                <div>
                  {/* Top Row: Step number & completion toggle */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs font-extrabold px-3 py-1 rounded-full ${
                          isDone
                            ? 'bg-volt text-graphite-900'
                            : 'bg-graphite-900 dark:bg-slate-800 text-white dark:text-slate-200'
                        }`}
                      >
                        {stage.stepLabel}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {stage.durationTag.split('•')[0].trim()}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleStage(stage.id);
                      }}
                      aria-label={
                        isDone
                          ? `${stage.title} — орындалды белгісін алу`
                          : `${stage.title} — орындалды деп белгілеу`
                      }
                      className={`p-1.5 rounded-xl transition-colors ${
                        isDone
                          ? 'text-emerald-600 dark:text-volt bg-emerald-50 dark:bg-volt/10'
                          : 'text-slate-400 hover:text-graphite-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                    </button>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-bold text-lg sm:text-xl text-graphite-900 dark:text-white mb-2 group-hover:text-blaze dark:group-hover:text-volt transition-colors">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                    {stage.shortDesc}
                  </p>
                </div>

                {/* Footer meta */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {stage.keyMetric}
                  </span>

                  <div className="flex items-center gap-2 text-xs font-bold text-graphite-900 dark:text-volt">
                    <span className="text-slate-500 dark:text-slate-400 font-mono">
                      {stageCheckedCount}/{stage.checklist.length}
                    </span>
                    <span>Ашу →</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Modal */}
      <AnimatePresence>
        {activeStage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectStage(null)}
            className="fixed inset-0 z-50 bg-graphite-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="roadmap-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              {/* Sticky Modal Header */}
              <div className="sticky top-0 z-10 bg-white/95 dark:bg-graphite-900/95 backdrop-blur-md px-5 sm:px-7 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-extrabold px-3 py-1 rounded-full bg-volt text-graphite-900">
                    {activeStage.stepLabel}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {activeStage.durationTag}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStage(null)}
                  aria-label="Терезені жабу"
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-7 space-y-6">
                <div>
                  <h3
                    id="roadmap-modal-title"
                    className="font-display font-extrabold text-xl sm:text-2xl text-graphite-900 dark:text-white"
                  >
                    {activeStage.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
                    {activeStage.shortDesc}
                  </p>
                </div>

                {/* Science Rationale Box */}
                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border-l-4 border-blaze">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blaze mb-1">
                    <Sparkles className="w-4 h-4" />
                    <span>Ғылыми негіздеме</span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {activeStage.scienceSummary}
                  </p>
                </div>

                {/* Content Blocks */}
                <div className="space-y-5">
                  {activeStage.blocks.map((block, bIdx) => (
                    <div key={bIdx} className="space-y-2.5">
                      <h4 className="font-extrabold text-base text-graphite-900 dark:text-white">
                        {block.heading}
                      </h4>
                      <ul className="space-y-2">
                        {block.points.map((point, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-blaze dark:bg-volt mt-2 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Interactive Action Checklist */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-extrabold text-sm text-graphite-900 dark:text-white">
                      <BookCheck className="w-4 h-4 text-emerald-600 dark:text-volt" />
                      <span>Іс-әрекеттер чек-парағы</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
                      Белгілеп отырыңыз
                    </span>
                  </div>

                  <div className="space-y-2">
                    {activeStage.checklist.map((item, idx) => {
                      const itemKey = `${activeStage.id}-${idx}`;
                      const isChecked = Boolean(checkedItems[itemKey]);
                      return (
                        <label
                          key={itemKey}
                          className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer border transition-colors ${
                            isChecked
                              ? 'bg-emerald-50/70 dark:bg-volt/10 border-emerald-300 dark:border-volt/40'
                              : 'bg-white dark:bg-graphite-900 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => onToggleChecklistItem(itemKey)}
                            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-graphite-900 focus:ring-volt accent-emerald-600"
                          />
                          <span
                            className={`text-sm font-medium leading-snug ${
                              isChecked
                                ? 'line-through text-slate-500 dark:text-slate-400'
                                : 'text-graphite-900 dark:text-slate-200'
                            }`}
                          >
                            {item}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Pro Tip */}
                <div className="p-4 rounded-2xl bg-volt/25 dark:bg-volt/10 border border-volt/60 dark:border-volt/30 flex items-start gap-3">
                  <Award className="w-5 h-5 text-graphite-900 dark:text-volt shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-semibold text-graphite-900 dark:text-slate-200 leading-relaxed">
                    <span className="font-extrabold">Жаттықтырушы кеңесі: </span>
                    {activeStage.proTip}
                  </p>
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={activeIndex <= 0}
                      onClick={() => activeIndex > 0 && onSelectStage(ROADMAP_STAGES[activeIndex - 1])}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Алдыңғы</span>
                    </button>
                    <button
                      type="button"
                      disabled={activeIndex >= ROADMAP_STAGES.length - 1}
                      onClick={() =>
                        activeIndex < ROADMAP_STAGES.length - 1 &&
                        onSelectStage(ROADMAP_STAGES[activeIndex + 1])
                      }
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                      <span>Келесі</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleStage(activeStage.id)}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-extrabold text-sm transition-all ${
                      completedStages.includes(activeStage.id)
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-volt text-graphite-900 hover:bg-volt-dark shadow-volt'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {completedStages.includes(activeStage.id)
                        ? 'Кезең орындалды ✓'
                        : 'Орындалды деп белгілеу'}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
