import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CloudSun,
  Footprints,
  Map,
  Sparkles,
  Activity,
  BookOpen,
  CheckCircle2,
  Trophy,
  ChevronRight,
} from 'lucide-react';
import { ROADMAP_STAGES, RoadmapStage } from '../data/roadmapData';

interface HeroSectionProps {
  completedStages: number[];
  onOpenStage: (stage: RoadmapStage) => void;
}

const QUICK_TOOLS = [
  {
    title: 'Киім калькуляторы',
    desc: '-20°C-тан +35°C-қа дейінгі ауа райына сай қабаттар схемасы',
    href: '#clothing',
    tag: '+10°C ережесі',
    icon: CloudSun,
    accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  {
    title: 'Кроссовка гиді',
    desc: 'Интерактивті SVG анатомия және 4 сұрақтық таңдау тесті',
    href: '#shoes',
    tag: 'Анатомия + Тест',
    icon: Footprints,
    accent: 'bg-blaze/10 text-blaze',
  },
  {
    title: 'Жол картасы',
    desc: 'Алғашқы қадамнан 5 шақырымға дейінгі 6 кезеңдік нақты жоспар',
    href: '#roadmap',
    tag: '6 кезең',
    icon: Map,
    accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  {
    title: 'Миф vs Ғылым',
    desc: 'Тізе, су ішу, суық ауа және терлеу туралы 8 ғылыми дерек',
    href: '#myths',
    tag: '3D Карточкалар',
    icon: Sparkles,
    accent: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  },
  {
    title: 'Қарқын & Пульс',
    desc: '5/10/21.1/42.2 км мәре уақыты мен 5 пульс аймағын есептеу',
    href: '#tools',
    tag: 'Калькуляторлар',
    icon: Activity,
    accent: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  },
  {
    title: 'Жүгіру сөздігі',
    desc: 'Каденс, дроп, фартлек, лонг ран, СБУ — 20 негізгі термин',
    href: '#dictionary',
    tag: 'Лезде іздеу',
    icon: BookOpen,
    accent: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ completedStages, onOpenStage }) => {
  const total = ROADMAP_STAGES.length;
  const doneCount = completedStages.length;
  const progressPct = Math.round((doneCount / total) * 100);

  const nextStage =
    ROADMAP_STAGES.find((stage) => !completedStages.includes(stage.id)) || ROADMAP_STAGES[total - 1];

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-athletic-grid pt-8 pb-16 sm:pt-14 sm:pb-24">
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-volt/25 dark:bg-volt/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 w-80 h-80 rounded-full bg-blaze/15 dark:bg-blaze/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-graphite-900 dark:bg-slate-800 text-white text-xs font-bold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-volt animate-pulse" />
              <span>Жаңадан бастаушыларға арналған интерактивті жүгіру гиді</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-graphite-900 dark:text-white leading-[1.08]">
                Júgirmek
                <span className="block text-2xl sm:text-3xl lg:text-4xl mt-3 font-bold text-slate-700 dark:text-slate-200">
                  Ақылмен баста.{' '}
                  <span className="underline decoration-volt decoration-[6px] underline-offset-4">
                    Жарақатсыз жүгір.
                  </span>
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Алғашқы кроссовка таңдаудан бастап ауа райына сай киінуге, дұрыс пульспен 5 шақырымды
                еңсеруге дейін — спорт ғылымына негізделген барлық құралдар бір жерде.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('#roadmap')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-volt hover:bg-volt-dark text-graphite-900 font-extrabold text-base shadow-volt transition-all active:scale-[0.99]"
              >
                <span>Жол картасын бастау</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#clothing')}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white dark:bg-graphite-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-graphite-900 dark:text-white font-bold text-base border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <CloudSun className="w-5 h-5 text-blaze" />
                <span>Ауа райына сай киіну</span>
              </button>
            </div>

            {/* Key Pillars Strip */}
            <div className="grid grid-cols-3 gap-3 pt-3 max-w-lg">
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-graphite-900/80 border border-slate-200/70 dark:border-slate-800">
                <div className="font-mono font-bold text-lg sm:text-xl text-graphite-900 dark:text-volt">
                  6 кезең
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  0-ден 5 км-ге дейін
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-graphite-900/80 border border-slate-200/70 dark:border-slate-800">
                <div className="font-mono font-bold text-lg sm:text-xl text-graphite-900 dark:text-volt">
                  4 құрал
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Киім, аяқ киім, темп, пульс
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-white/80 dark:bg-graphite-900/80 border border-slate-200/70 dark:border-slate-800">
                <div className="font-mono font-bold text-lg sm:text-xl text-graphite-900 dark:text-volt">
                  100% ғылым
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Мифсіз нақты деректер
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Personal Progress Mini-Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl bg-graphite-900 dark:bg-graphite-900 text-white p-6 sm:p-7 shadow-xl border border-slate-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-volt/15 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-volt">
                    Жеке прогресс виджеті
                  </span>
                  <h2 className="text-xl font-extrabold mt-0.5">Сіздің жүгіру жолыңыз</h2>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                  {doneCount === total ? (
                    <Trophy className="w-6 h-6 text-volt" />
                  ) : (
                    <span className="font-mono font-extrabold text-sm text-volt">{progressPct}%</span>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span>Орындалған кезеңдер</span>
                  <span className="font-mono font-bold text-white">
                    {doneCount} / {total} кезең
                  </span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden p-0.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(progressPct, 4)}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-volt to-emerald-400"
                  />
                </div>
              </div>

              {/* Stage Pills */}
              <div className="grid grid-cols-6 gap-1.5 mb-6">
                {ROADMAP_STAGES.map((stage) => {
                  const isDone = completedStages.includes(stage.id);
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => onOpenStage(stage)}
                      title={`${stage.stepLabel}: ${stage.title}`}
                      className={`py-2 rounded-xl font-mono text-xs font-bold transition-all border ${
                        isDone
                          ? 'bg-volt text-graphite-900 border-volt'
                          : 'bg-slate-800/90 text-slate-300 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      0{stage.id}
                    </button>
                  );
                })}
              </div>

              {/* Next Recommended Action */}
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-volt" />
                  <span>
                    {doneCount === total
                      ? 'Барлық 6 кезең сәтті аяқталды!'
                      : doneCount === 0
                      ? 'Ұсынылатын алғашқы қадам:'
                      : 'Келесі кезектегі кезең:'}
                  </span>
                </div>
                <div className="font-bold text-sm sm:text-base text-white mb-3">
                  {nextStage.stepLabel}. {nextStage.title}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenStage(nextStage)}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-volt hover:text-graphite-900 text-white text-xs sm:text-sm font-bold flex items-center justify-between transition-colors"
                >
                  <span>{doneCount === total ? 'Қайта шолып шығу' : 'Кезеңді ашу және оқу'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[11px] text-slate-400 mt-3.5 text-center">
                Деректер браузер жадында (localStorage) автоматты түрде сақталады
              </p>
            </div>
          </motion.div>
        </div>

        {/* Quick Navigation Cards to All Tools */}
        <div className="mt-14 sm:mt-16">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Сайт құралдарына жылдам өту
            </h2>
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 hidden sm:inline">
              Бөлімді таңдаңыз
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUICK_TOOLS.map((tool, idx) => {
              const Icon = tool.icon;
              return (
                <motion.a
                  key={tool.href}
                  href={tool.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(tool.href);
                  }}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.05 * idx }}
                  className="group p-5 rounded-2xl bg-white dark:bg-graphite-900 border border-slate-200/90 dark:border-slate-800 hover:border-graphite-900 dark:hover:border-volt shadow-card transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${tool.accent}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {tool.tag}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-graphite-900 dark:text-white group-hover:text-blaze dark:group-hover:text-volt transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-graphite-900 dark:text-slate-200">
                    <span>Құралды ашу</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
