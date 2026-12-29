import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Footprints,
  Layers,
  CheckCircle2,
  Ruler,
  RotateCcw,
  Sparkles,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  SHOE_HOTSPOTS,
  SHOE_QUIZ_QUESTIONS,
  evaluateShoeQuiz,
  ShoeHotspot,
} from '../data/shoeData';

export const ShoeGuideSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'anatomy' | 'quiz'>('anatomy');
  const [selectedHotspotId, setSelectedHotspotId] = useState<ShoeHotspot['id']>('cushion');

  const [quizAnswers, setQuizAnswers] = useLocalStorage<Record<string, string>>(
    'jugirmek_shoe_quiz',
    {}
  );

  const selectedHotspot =
    SHOE_HOTSPOTS.find((h) => h.id === selectedHotspotId) || SHOE_HOTSPOTS[0];

  const answeredCount = SHOE_QUIZ_QUESTIONS.filter((q) => Boolean(quizAnswers[q.id])).length;
  const isQuizComplete = answeredCount === SHOE_QUIZ_QUESTIONS.length;
  const quizEvaluation = isQuizComplete ? evaluateShoeQuiz(quizAnswers) : null;

  const handleSelectOption = (questionId: string, value: string) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const resetQuiz = () => {
    setQuizAnswers({});
  };

  return (
    <section
      id="shoes"
      className="py-16 sm:py-24 bg-slate-50 dark:bg-graphite-900/30 border-t border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Tab Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blaze/10 text-blaze text-xs font-extrabold uppercase tracking-wider">
              <Footprints className="w-3.5 h-3.5" />
              <span>Кроссовка гиді • Анатомия және таңдау</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-graphite-900 dark:text-white tracking-tight">
              Дұрыс кроссовка — сау буын кепілі
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base">
              Жүгіру кроссовкасының әр бөлшегі не үшін жауап беретінін зерттеңіз немесе 4 сұрақтан
              тұратын тест арқылы өзіңізге сай типті анықтаңыз.
            </p>
          </div>

          {/* Two Tabs */}
          <div
            role="tablist"
            aria-label="Кроссовка гиді бөлімдері"
            className="inline-flex p-1.5 rounded-2xl bg-slate-200/80 dark:bg-graphite-900 border border-slate-300/60 dark:border-slate-800 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'anatomy'}
              onClick={() => setActiveTab('anatomy')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${
                activeTab === 'anatomy'
                  ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-graphite-900 dark:hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Кроссовка анатомиясы</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quiz'}
              onClick={() => setActiveTab('quiz')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${
                activeTab === 'quiz'
                  ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-graphite-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Кроссовка таңдау тесті</span>
            </button>
          </div>
        </div>

        {/* TAB 1: ANATOMY */}
        {activeTab === 'anatomy' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive SVG Diagram Card */}
            <div className="lg:col-span-7 p-5 sm:p-8 rounded-3xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Нүктені басып көріңіз
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-graphite-900 dark:text-volt">
                  4 негізгі аймақ
                </span>
              </div>

              {/* SVG Container with Responsive Hotspots */}
              <div className="relative w-full aspect-[16/10] select-none my-2">
                <svg
                  viewBox="0 0 640 400"
                  className="w-full h-full"
                  role="img"
                  aria-label="Жүгіру кроссовкасының интерактивті схемасы"
                >
                  <defs>
                    <linearGradient id="meshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1E293B" />
                      <stop offset="100%" stopColor="#334155" />
                    </linearGradient>
                    <linearGradient id="foamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F8FAFC" />
                      <stop offset="60%" stopColor="#E2E8F0" />
                      <stop offset="100%" stopColor="#CBD5E1" />
                    </linearGradient>
                    <pattern
                      id="meshDots"
                      x="0"
                      y="0"
                      width="14"
                      height="14"
                      patternUnits="userSpaceOnUse"
                    >
                      <circle cx="3" cy="3" r="1.5" fill="#B8FF00" fillOpacity="0.32" />
                    </pattern>
                  </defs>

                  {/* Ground subtle shadow */}
                  <ellipse cx="330" cy="346" rx="255" ry="14" fill="#94A3B8" fillOpacity="0.2" />

                  {/* 1. Upper Engineered Mesh */}
                  <g
                    onClick={() => setSelectedHotspotId('mesh')}
                    className="cursor-pointer transition-all"
                  >
                    <path
                      d="M128 218 C124 176, 138 118, 174 108 C196 118, 224 132, 254 126 C276 120, 286 92, 308 88 C334 84, 382 135, 444 166 C495 190, 548 198, 560 228 C565 241, 550 256, 520 258 L140 232 Z"
                      fill="url(#meshGrad)"
                      stroke={selectedHotspotId === 'mesh' ? '#B8FF00' : '#475569'}
                      strokeWidth={selectedHotspotId === 'mesh' ? '4' : '2'}
                    />
                    {/* Mesh Ventilation Overlay */}
                    <path
                      d="M240 140 C310 135, 415 170, 520 215 C532 224, 525 242, 495 244 L235 224 Z"
                      fill="url(#meshDots)"
                    />
                    {/* Collar & Tongue Details */}
                    <path
                      d="M170 112 C196 135, 238 142, 266 126"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    {/* Athletic Speed Stripe (Volt) */}
                    <path
                      d="M215 192 C290 190, 372 172, 438 206 C382 214, 294 218, 206 210 Z"
                      fill="#B8FF00"
                    />
                    {/* Laces */}
                    <line x1="316" y1="106" x2="298" y2="124" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
                    <line x1="342" y1="122" x2="322" y2="140" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
                    <line x1="368" y1="138" x2="348" y2="156" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
                    <line x1="394" y1="153" x2="374" y2="171" stroke="#F8FAFC" strokeWidth="4" strokeLinecap="round" />
                  </g>

                  {/* 2. Midsole Cushioning Foam */}
                  <g
                    onClick={() => setSelectedHotspotId('cushion')}
                    className="cursor-pointer transition-all"
                  >
                    <path
                      d="M96 238 C105 220, 130 218, 160 224 L526 250 C556 251, 578 242, 586 256 C592 268, 574 295, 534 308 C466 326, 235 326, 118 312 C88 308, 82 266, 96 238 Z"
                      fill="url(#foamGrad)"
                      stroke={
                        selectedHotspotId === 'cushion' || selectedHotspotId === 'drop'
                          ? '#FF4D00'
                          : '#94A3B8'
                      }
                      strokeWidth={
                        selectedHotspotId === 'cushion' || selectedHotspotId === 'drop' ? '4' : '2'
                      }
                    />
                    {/* Sculpted Midsole Groove */}
                    <path
                      d="M114 274 C220 286, 390 292, 548 278"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* Heel Crash Pad Accent */}
                    <path
                      d="M94 268 C122 272, 162 278, 192 298 L116 304 C96 298, 90 282, 94 268 Z"
                      fill="#FF4D00"
                      fillOpacity="0.88"
                    />
                  </g>

                  {/* 3. Outsole Rubber Protector & Lugs */}
                  <g
                    onClick={() => setSelectedHotspotId('outsole')}
                    className="cursor-pointer transition-all"
                  >
                    <path
                      d="M114 311 C230 325, 464 325, 538 306 C556 301, 572 292, 579 283 C582 294, 566 312, 538 321 C474 338, 430 336, 392 336 L382 329 L366 336 L342 336 L332 329 L316 336 L286 336 L276 328 L258 335 L154 332 C126 330, 112 322, 114 311 Z"
                      fill="#111827"
                      stroke={selectedHotspotId === 'outsole' ? '#B8FF00' : '#0F172A'}
                      strokeWidth={selectedHotspotId === 'outsole' ? '3.5' : '1.5'}
                    />
                  </g>

                  {/* Drop Reference Guide Line (Heel vs Forefoot height, rendered on top) */}
                  <g
                    opacity={selectedHotspotId === 'drop' ? 1 : 0.45}
                    className="pointer-events-none transition-opacity"
                  >
                    <line
                      x1="92"
                      y1="236"
                      x2="515"
                      y2="275"
                      stroke="#FF4D00"
                      strokeWidth={selectedHotspotId === 'drop' ? '3' : '2'}
                      strokeDasharray="7 5"
                    />
                    <line
                      x1="92"
                      y1="275"
                      x2="515"
                      y2="275"
                      stroke="#64748B"
                      strokeWidth="1.5"
                      strokeDasharray="3 4"
                    />
                    <rect
                      x="30"
                      y="174"
                      width="118"
                      height="24"
                      rx="7"
                      fill="#111827"
                    />
                    <text
                      x="40"
                      y="190"
                      fill="#B8FF00"
                      fontSize="12"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      ДРОП: 8–10 мм
                    </text>
                  </g>
                </svg>

                {/* Interactive HTML Hotspot Pins overlaid proportionally */}
                {SHOE_HOTSPOTS.map((spot, idx) => {
                  const isActive = spot.id === selectedHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(spot.id)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      aria-label={spot.title}
                      className={`-translate-x-1/2 -translate-y-1/2 absolute w-9 h-9 sm:w-10 sm:h-10 rounded-full font-mono font-extrabold text-xs sm:text-sm flex items-center justify-center transition-all shadow-lg ${
                        isActive
                          ? 'bg-blaze text-white scale-110 ring-4 ring-blaze/30 z-20'
                          : 'bg-graphite-900 text-volt border-2 border-volt hover:scale-105 z-10'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Quick Pill Selector underneath SVG (great for mobile thumbs) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                {SHOE_HOTSPOTS.map((spot, idx) => {
                  const isActive = spot.id === selectedHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedHotspotId(spot.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-extrabold text-left transition-all flex items-center gap-2 border ${
                        isActive
                          ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900 border-graphite-900 dark:border-volt'
                          : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full font-mono text-[11px] flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-volt dark:bg-graphite-900 text-graphite-900 dark:text-volt'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="truncate">{spot.title.split('(')[0].trim()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Card: Selected Hotspot Explanation */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedHotspot.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.22 }}
                  className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-volt text-graphite-900">
                      {selectedHotspot.badge}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      Кроссовка бөлшегі
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-graphite-900 dark:text-white">
                      {selectedHotspot.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-blaze dark:text-volt mt-1">
                      {selectedHotspot.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedHotspot.description}
                  </p>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/70 space-y-1.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Неге әсер етеді?
                    </div>
                    <p className="text-sm text-graphite-900 dark:text-slate-200 leading-relaxed">
                      {selectedHotspot.whyItMatters}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-volt/10 border border-emerald-300/70 dark:border-volt/30 space-y-1">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-volt">
                      Жаңадан бастаушыға кеңес
                    </div>
                    <p className="text-sm font-medium text-graphite-900 dark:text-slate-100 leading-relaxed">
                      {selectedHotspot.beginnerAdvice}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('quiz')}
                    className="w-full py-3.5 px-5 rounded-2xl bg-graphite-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-volt dark:hover:text-graphite-900 text-white font-extrabold text-sm flex items-center justify-between transition-colors"
                  >
                    <span>Өзіме сай кроссовканы тестпен таңдау</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* TAB 2: 4-QUESTION SHOE SELECTOR QUIZ */}
        {activeTab === 'quiz' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Questions List */}
            <div className="lg:col-span-7 space-y-5">
              {SHOE_QUIZ_QUESTIONS.map((q) => (
                <div
                  key={q.id}
                  className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-3.5"
                >
                  <h3 className="font-extrabold text-base sm:text-lg text-graphite-900 dark:text-white">
                    {q.question}
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5">
                    {q.options.map((opt) => {
                      const selected = quizAnswers[q.id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelectOption(q.id, opt.value)}
                          className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all flex items-start justify-between gap-3 ${
                            selected
                              ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900 border-graphite-900 dark:border-volt shadow-sm'
                              : 'bg-slate-50/80 dark:bg-slate-800/50 text-graphite-900 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                          }`}
                        >
                          <div>
                            <div className="font-bold text-sm sm:text-base">{opt.label}</div>
                            <div
                              className={`text-xs mt-0.5 ${
                                selected
                                  ? 'text-slate-300 dark:text-graphite-800'
                                  : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {opt.hint}
                            </div>
                          </div>
                          <CheckCircle2
                            className={`w-5 h-5 shrink-0 mt-0.5 ${
                              selected
                                ? 'text-volt dark:text-graphite-900 opacity-100'
                                : 'opacity-20 text-slate-400'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Sticky Recommendation Result + Golden Sizing Rule */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              {!quizEvaluation ? (
                <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-card text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 mx-auto flex items-center justify-center">
                    <Footprints className="w-7 h-7 text-blaze dark:text-volt" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-extrabold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      Жауап берілді: {answeredCount} / {SHOE_QUIZ_QUESTIONS.length}
                    </span>
                    <h3 className="font-extrabold text-xl text-graphite-900 dark:text-white mt-3">
                      Барлық 4 сұраққа жауап беріңіз
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Сол жақтағы сұрақтарды белгілесеңіз, осы жерде сіздің жүгіру жабыныңыз бен
                      мақсатыңызға дәл келетін кроссовка түрі шығады.
                    </p>
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 sm:p-7 rounded-3xl bg-graphite-900 text-white border border-slate-800 shadow-xl space-y-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-volt text-graphite-900">
                      {quizEvaluation.recommendation.categoryBadge}
                    </span>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Қайта тапсыру</span>
                    </button>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Сізге ұсынылатын кроссовка типі:
                    </div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mt-1 leading-snug">
                      {quizEvaluation.recommendation.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {quizEvaluation.recommendation.description}
                  </p>

                  {/* Key Technical Specs Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-2xl bg-slate-800/90 border border-slate-700/80">
                      <div className="text-[11px] text-slate-400 font-semibold">Ұсынылатын дроп</div>
                      <div className="font-mono font-bold text-sm text-volt mt-0.5">
                        {quizEvaluation.recommendation.specs.drop}
                      </div>
                    </div>
                    <div className="p-3 rounded-2xl bg-slate-800/90 border border-slate-700/80">
                      <div className="text-[11px] text-slate-400 font-semibold">Қызмет ресурсы</div>
                      <div className="font-mono font-bold text-sm text-volt mt-0.5">
                        {quizEvaluation.recommendation.specs.resource}
                      </div>
                    </div>
                    <div className="col-span-2 p-3 rounded-2xl bg-slate-800/90 border border-slate-700/80">
                      <div className="text-[11px] text-slate-400 font-semibold">Амортизация деңгейі</div>
                      <div className="font-bold text-sm text-white mt-0.5">
                        {quizEvaluation.recommendation.specs.cushion}
                      </div>
                    </div>
                  </div>

                  {/* Store Checklist */}
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-volt">
                      Дүкенде неге мән беру керек:
                    </div>
                    <ul className="space-y-1.5">
                      {quizEvaluation.recommendation.whatToLookFor.map((tip, i) => (
                        <li key={i} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-volt mt-1.5 shrink-0" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/10 border border-white/10 text-xs text-slate-200 leading-relaxed">
                    <strong className="text-volt">Таңдалған бюджет бойынша бағдар: </strong>
                    {quizEvaluation.recommendation.examplesByBudget[quizEvaluation.budgetKey]}
                  </div>
                </motion.div>
              )}

              {/* Golden Rule Callout (Always visible in quiz tab!) */}
              <div className="p-5 sm:p-6 rounded-3xl bg-blaze/10 dark:bg-blaze/15 border-2 border-blaze/40 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blaze text-white flex items-center justify-center shrink-0">
                    <Ruler className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-blaze">
                      Алтын ереже • Қателеспеңіз
                    </span>
                    <h4 className="font-extrabold text-base text-graphite-900 dark:text-white">
                      Күнделікті өлшемнен 0.5–1 размер үлкен алыңыз!
                    </h4>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  Жүгіру кезінде табанға қан құйылып, аяқ сәл ісінеді және әр қадамда алға қарай
                  жылжиды. Егер кроссовка дәлме-дәл тар болса, бақай тырнақтарын соғып, қарайтып
                  тастайды. Бас бармақ пен тұмсық арасында <strong>0.5–1 см бос орын</strong> қалуы
                  тиіс.
                </p>
                <div className="flex items-center gap-1.5 text-xs font-bold text-blaze pt-1">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Кроссовканы аяқ сәл ұлғаятын кешкі уақытта өлшеп алған ең дұрыс.</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
