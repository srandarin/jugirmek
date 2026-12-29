import React, { useState, useMemo } from 'react';
import {
  Timer,
  HeartPulse,
  Search,
  BookOpen,
  X,
  Info,
  CheckCircle2,
  Gauge,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  DICTIONARY_CATEGORIES,
  DICTIONARY_TERMS,
  DictionaryCategory,
} from '../data/dictionaryData';

interface PaceCalcState {
  mode: 'byPace' | 'byTime';
  paceMin: number;
  paceSec: number;
  targetDistKm: number;
  targetHours: number;
  targetMinutes: number;
  targetSeconds: number;
}

interface HrCalcState {
  age: number;
  restingHr: string; // empty string if not provided
}

const RACE_DISTANCES = [
  { label: '5 км', subtitle: 'Алғашқы белес', km: 5 },
  { label: '10 км', subtitle: 'Классикалық жарыс', km: 10 },
  { label: '21.1 км', subtitle: 'Жартылай марафон', km: 21.0975 },
  { label: '42.2 км', subtitle: 'Толық марафон', km: 42.195 },
];

const PACE_PRESETS = [
  { label: '7:30', min: 7, sec: 30 },
  { label: '6:30', min: 6, sec: 30 },
  { label: '6:00', min: 6, sec: 0 },
  { label: '5:30', min: 5, sec: 30 },
  { label: '5:00', min: 5, sec: 0 },
  { label: '4:30', min: 4, sec: 30 },
];

function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return '00:00';
  const rounded = Math.round(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;

  const pad = (n: number) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

function formatPace(secPerKm: number): string {
  if (!Number.isFinite(secPerKm) || secPerKm <= 0) return '0:00';
  const rounded = Math.round(secPerKm);
  const m = Math.floor(rounded / 60);
  const s = rounded % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const ToolsAndDictionarySection: React.FC = () => {
  // 1. Pace Calculator State (persisted)
  const [paceState, setPaceState] = useLocalStorage<PaceCalcState>('jugirmek_pace_calc', {
    mode: 'byPace',
    paceMin: 6,
    paceSec: 30,
    targetDistKm: 5,
    targetHours: 0,
    targetMinutes: 32,
    targetSeconds: 30,
  });

  // 2. Heart Rate Calculator State (persisted)
  const [hrState, setHrState] = useLocalStorage<HrCalcState>('jugirmek_hr_calc', {
    age: 26,
    restingHr: '62',
  });

  // 3. Dictionary Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<DictionaryCategory>('all');

  // Derived Pace in seconds/km
  const effectivePaceSecPerKm = useMemo(() => {
    if (paceState.mode === 'byPace') {
      const mins = Math.max(2, Math.min(15, Number(paceState.paceMin) || 0));
      const secs = Math.max(0, Math.min(59, Number(paceState.paceSec) || 0));
      return mins * 60 + secs;
    } else {
      const totalSec =
        (Math.max(0, Number(paceState.targetHours) || 0) * 3600) +
        (Math.max(0, Number(paceState.targetMinutes) || 0) * 60) +
        Math.max(0, Number(paceState.targetSeconds) || 0);
      const dist = paceState.targetDistKm > 0 ? paceState.targetDistKm : 5;
      return Math.max(120, totalSec / dist);
    }
  }, [paceState]);

  const speedKmh = effectivePaceSecPerKm > 0 ? (3600 / effectivePaceSecPerKm).toFixed(1) : '0.0';

  // Derived Heart Rate Zones
  const hrZonesData = useMemo(() => {
    const validAge = Math.max(12, Math.min(90, Number(hrState.age) || 25));
    // Tanaka equation: 208 - 0.7 * age
    const maxHr = Math.round(208 - 0.7 * validAge);
    const parsedRest = hrState.restingHr.trim() !== '' ? Number(hrState.restingHr) : NaN;
    const useKarvonen = Number.isFinite(parsedRest) && parsedRest >= 35 && parsedRest < maxHr - 20;
    const restHr = useKarvonen ? Math.round(parsedRest) : 0;

    const calcBpm = (pct: number) => {
      if (useKarvonen) {
        return Math.round(restHr + (maxHr - restHr) * pct);
      }
      return Math.round(maxHr * pct);
    };

    const zones = [
      {
        zone: 'Z1',
        name: 'Қалпына келу аймағы',
        pctLabel: '50–60%',
        min: calcBpm(0.5),
        max: calcBpm(0.6),
        desc: 'Қыздырыну, салқындау және өте жеңіл серуен қарқыны.',
        color: 'bg-sky-500',
        badgeClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
        recommended: false,
      },
      {
        zone: 'Z2',
        name: 'Жеңіл аэробты база',
        pctLabel: '60–70%',
        min: calcBpm(0.6),
        max: calcBpm(0.7),
        desc: 'Жаңа бастаушының негізгі аймағы (80% жаттығу). Еркін сөйлесуге болады, жүрек пен төзімділік дамиды.',
        color: 'bg-emerald-500',
        badgeClass: 'bg-volt text-graphite-900',
        recommended: true,
      },
      {
        zone: 'Z3',
        name: 'Аэробты темптік аймақ',
        pctLabel: '70–80%',
        min: calcBpm(0.7),
        max: calcBpm(0.8),
        desc: 'Орташа қарқынды жүгіріс. Қысқа сөйлемдер ғана айта аласыз.',
        color: 'bg-amber-500',
        badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
        recommended: false,
      },
      {
        zone: 'Z4',
        name: 'Анаэробты шек (ПАНО)',
        pctLabel: '80–90%',
        min: calcBpm(0.8),
        max: calcBpm(0.9),
        desc: 'Темповик және 5–10 км жарыс қарқыны. Тәжірибе жиналған соң қосылады.',
        color: 'bg-blaze',
        badgeClass: 'bg-blaze/15 text-blaze',
        recommended: false,
      },
      {
        zone: 'Z5',
        name: 'Максималды жүктеме (VO2max)',
        pctLabel: '90–100%',
        min: calcBpm(0.9),
        max: maxHr,
        desc: 'Қысқа интервалдар мен мәрелік спринт. Жаңа бастаушыларға ұсынылмайды.',
        color: 'bg-rose-600',
        badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
        recommended: false,
      },
    ];

    return { maxHr, useKarvonen, restHr, zones };
  }, [hrState]);

  // Filtered Dictionary Terms
  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DICTIONARY_TERMS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q) ||
        (item.originHint && item.originHint.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section
      id="tools"
      className="py-16 sm:py-24 bg-slate-100/80 dark:bg-graphite-900/40 border-t border-slate-200/80 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* PART A: PACE & HEART RATE CALCULATORS */}
        <div>
          <div className="max-w-3xl space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-extrabold uppercase tracking-wider">
              <Gauge className="w-3.5 h-3.5" />
              <span>Жүгірушінің сандық құралдары</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-graphite-900 dark:text-white tracking-tight">
              Қарқын және Пульс калькуляторлары
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base">
              Жарыстағы мәре уақытыңызды алдын ала есептеңіз және жүрекке зиян келтірмейтін жеке
              пульс аймақтарыңызды біліп алыңыз.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 1. PACE CALCULATOR */}
            <div className="lg:col-span-6 p-6 sm:p-7 rounded-3xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-graphite-900 dark:bg-volt text-volt dark:text-graphite-900 flex items-center justify-center">
                    <Timer className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-graphite-900 dark:text-white">
                      Қарқын (Темп) калькуляторы
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      5 км, 10 км, 21.1 км және 42.2 км уақыттары
                    </p>
                  </div>
                </div>

                {/* Mode Switch */}
                <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setPaceState((p) => ({ ...p, mode: 'byPace' }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${
                      paceState.mode === 'byPace'
                        ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Темп арқылы
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaceState((p) => ({ ...p, mode: 'byTime' }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${
                      paceState.mode === 'byTime'
                        ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Уақыт арқылы
                  </button>
                </div>
              </div>

              {paceState.mode === 'byPace' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="pace-min"
                        className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5"
                      >
                        Минут (1 км үшін)
                      </label>
                      <input
                        id="pace-min"
                        type="number"
                        min={2}
                        max={15}
                        value={paceState.paceMin}
                        onChange={(e) =>
                          setPaceState((p) => ({
                            ...p,
                            paceMin: Math.max(2, Math.min(15, Number(e.target.value) || 0)),
                          }))
                        }
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-extrabold text-xl text-graphite-900 dark:text-white focus:outline-none focus:border-graphite-900 dark:focus:border-volt"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pace-sec"
                        className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5"
                      >
                        Секунд (0–59)
                      </label>
                      <input
                        id="pace-sec"
                        type="number"
                        min={0}
                        max={59}
                        value={paceState.paceSec}
                        onChange={(e) =>
                          setPaceState((p) => ({
                            ...p,
                            paceSec: Math.max(0, Math.min(59, Number(e.target.value) || 0)),
                          }))
                        }
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-extrabold text-xl text-graphite-900 dark:text-white focus:outline-none focus:border-graphite-900 dark:focus:border-volt"
                      />
                    </div>
                  </div>

                  {/* Quick Pace Presets */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Жылдам таңдау (мин/км):
                    </span>
                    <div className="grid grid-cols-6 gap-1.5">
                      {PACE_PRESETS.map((pr) => {
                        const active =
                          paceState.paceMin === pr.min && paceState.paceSec === pr.sec;
                        return (
                          <button
                            key={pr.label}
                            type="button"
                            onClick={() =>
                              setPaceState((p) => ({ ...p, paceMin: pr.min, paceSec: pr.sec }))
                            }
                            className={`py-2 rounded-xl font-mono text-xs font-bold border transition-colors ${
                              active
                                ? 'bg-graphite-900 dark:bg-volt text-volt dark:text-graphite-900 border-graphite-900 dark:border-volt'
                                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                            }`}
                          >
                            {pr.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <span className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                      Мақсатты қашықтықты таңдаңыз
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                      {RACE_DISTANCES.map((d) => {
                        const active = Math.abs(paceState.targetDistKm - d.km) < 0.1;
                        return (
                          <button
                            key={d.label}
                            type="button"
                            onClick={() => setPaceState((p) => ({ ...p, targetDistKm: d.km }))}
                            className={`py-2.5 px-2 rounded-xl font-mono text-xs font-extrabold border transition-colors ${
                              active
                                ? 'bg-graphite-900 dark:bg-volt text-volt dark:text-graphite-900 border-graphite-900 dark:border-volt'
                                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            {d.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label
                        htmlFor="target-hr"
                        className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1"
                      >
                        Сағат
                      </label>
                      <input
                        id="target-hr"
                        type="number"
                        min={0}
                        max={10}
                        value={paceState.targetHours}
                        onChange={(e) =>
                          setPaceState((p) => ({
                            ...p,
                            targetHours: Math.max(0, Math.min(10, Number(e.target.value) || 0)),
                          }))
                        }
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-extrabold text-lg text-graphite-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="target-min"
                        className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1"
                      >
                        Минут
                      </label>
                      <input
                        id="target-min"
                        type="number"
                        min={0}
                        max={59}
                        value={paceState.targetMinutes}
                        onChange={(e) =>
                          setPaceState((p) => ({
                            ...p,
                            targetMinutes: Math.max(0, Math.min(59, Number(e.target.value) || 0)),
                          }))
                        }
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-extrabold text-lg text-graphite-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="target-sec"
                        className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1"
                      >
                        Секунд
                      </label>
                      <input
                        id="target-sec"
                        type="number"
                        min={0}
                        max={59}
                        value={paceState.targetSeconds}
                        onChange={(e) =>
                          setPaceState((p) => ({
                            ...p,
                            targetSeconds: Math.max(0, Math.min(59, Number(e.target.value) || 0)),
                          }))
                        }
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-extrabold text-lg text-graphite-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Computed Pace & Speed Banner */}
              <div className="p-4 rounded-2xl bg-graphite-900 text-white flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Есептелген қарқын
                  </div>
                  <div className="font-mono font-extrabold text-2xl text-volt">
                    {formatPace(effectivePaceSecPerKm)}{' '}
                    <span className="text-xs font-sans text-slate-300">мин/км</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Орташа жылдамдық
                  </div>
                  <div className="font-mono font-extrabold text-xl text-white">
                    {speedKmh} <span className="text-xs font-sans text-slate-300">км/сағ</span>
                  </div>
                </div>
              </div>

              {/* 4 Classic Race Finish Times */}
              <div className="grid grid-cols-2 gap-3">
                {RACE_DISTANCES.map((race) => {
                  const finishSec = effectivePaceSecPerKm * race.km;
                  return (
                    <div
                      key={race.label}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-sm text-graphite-900 dark:text-white">
                          {race.label}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                          {race.subtitle}
                        </span>
                      </div>
                      <div className="font-mono font-extrabold text-xl sm:text-2xl text-blaze dark:text-volt mt-1.5">
                        {formatDuration(finishSec)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. HEART RATE ZONES CALCULATOR */}
            <div className="lg:col-span-6 p-6 sm:p-7 rounded-3xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-graphite-900 dark:text-white">
                    Пульс аймақтары калькуляторы
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Z1–Z5 жеке жүрек соғысы шкаласы (деректер сақталады)
                  </p>
                </div>
              </div>

              {/* Inputs: Age & Optional Resting HR */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="runner-age"
                    className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Жасыңыз (жыл)
                  </label>
                  <input
                    id="runner-age"
                    type="number"
                    min={12}
                    max={90}
                    value={hrState.age}
                    onChange={(e) =>
                      setHrState((prev) => ({
                        ...prev,
                        age: Math.max(12, Math.min(90, Number(e.target.value) || 18)),
                      }))
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-extrabold text-xl text-graphite-900 dark:text-white focus:outline-none focus:border-graphite-900 dark:focus:border-volt"
                  />
                </div>

                <div>
                  <label
                    htmlFor="resting-hr"
                    className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5"
                  >
                    Тыныштықтағы пульс{' '}
                    <span className="font-normal text-slate-400">(міндетті емес)</span>
                  </label>
                  <input
                    id="resting-hr"
                    type="number"
                    min={35}
                    max={110}
                    placeholder="Мысалы: 62"
                    value={hrState.restingHr}
                    onChange={(e) =>
                      setHrState((prev) => ({
                        ...prev,
                        restingHr: e.target.value,
                      }))
                    }
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono font-extrabold text-xl text-graphite-900 dark:text-white placeholder:text-slate-400 placeholder:font-normal placeholder:text-sm focus:outline-none focus:border-graphite-900 dark:focus:border-volt"
                  />
                </div>
              </div>

              {/* Formula Status Strip */}
              <div className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-600 dark:text-slate-300">
                  Болжамды макс. пульс:{' '}
                  <strong className="font-mono text-graphite-900 dark:text-volt">
                    {hrZonesData.maxHr} соғу/мин
                  </strong>
                </span>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  {hrZonesData.useKarvonen
                    ? 'Карвонен әдісі (пульс резервімен)'
                    : 'Танака формуласы (% Макс. пульс)'}
                </span>
              </div>

              {/* 5 Zones List */}
              <div className="space-y-2.5">
                {hrZonesData.zones.map((z) => (
                  <div
                    key={z.zone}
                    className={`p-3.5 rounded-2xl border transition-all ${
                      z.recommended
                        ? 'bg-emerald-50/70 dark:bg-volt/10 border-emerald-500 dark:border-volt shadow-sm'
                        : 'bg-slate-50/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${z.color}`} />
                        <span className="font-mono font-extrabold text-sm text-graphite-900 dark:text-white">
                          {z.zone}
                        </span>
                        <span className="font-bold text-sm text-graphite-900 dark:text-white">
                          {z.name}
                        </span>
                        {z.recommended && (
                          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-volt text-graphite-900">
                            <CheckCircle2 className="w-3 h-3" />
                            Жаңа бастаушыға!
                          </span>
                        )}
                      </div>

                      <span className="font-mono font-extrabold text-sm sm:text-base text-graphite-900 dark:text-volt shrink-0">
                        {z.min}–{z.max}{' '}
                        <span className="text-[11px] font-normal text-slate-500">соғу/мин</span>
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-4">
                      {z.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Info className="w-4 h-4 text-emerald-600 dark:text-volt shrink-0 mt-0.5" />
                <span>
                  Жаңадан бастаушыға жаттығулардың <strong>80%-ын Z2 аймағында</strong> өткізу
                  ұсынылады — бұл жүректі зорықтырмай төзімділікті ең тез өсіреді.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* PART B: RUNNING DICTIONARY (ЖҮГІРУ СӨЗДІГІ) */}
        <div id="dictionary" className="scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 text-xs font-extrabold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Жүгіру сөздігі • {DICTIONARY_TERMS.length} негізгі термин</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-graphite-900 dark:text-white tracking-tight">
                Жүгірушілер тілін оңай түсініңіз
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-base">
                Каденс, дроп, фартлек, темповик, тейпер — барлық халықаралық жүгіру терминдерінің
                қарапайым қазақ тіліндегі түсіндірмесі мен мысалдары.
              </p>
            </div>

            {/* Instant Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Терминді іздеу (мыс: каденс, фартлек)..."
                aria-label="Жүгіру сөздігінен іздеу"
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 text-sm font-semibold text-graphite-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-graphite-900 dark:focus:border-volt shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Іздеуді тазалау"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-graphite-900 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
            {DICTIONARY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all border ${
                    active
                      ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900 border-graphite-900 dark:border-volt'
                      : 'bg-white dark:bg-graphite-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Terms Grid */}
          {filteredTerms.length === 0 ? (
            <div className="p-10 rounded-3xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <p className="font-bold text-lg text-graphite-900 dark:text-white">
                «{searchQuery}» бойынша термин табылмады
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-2 rounded-xl bg-volt text-graphite-900 text-xs font-extrabold"
              >
                Барлық терминдерді көрсету
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTerms.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {item.categoryLabel}
                      </span>
                      {item.originHint && (
                        <span className="text-[11px] font-mono text-slate-400 truncate">
                          {item.originHint}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-extrabold text-lg text-graphite-900 dark:text-white mb-2">
                      {item.term}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.definition}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    <strong className="text-graphite-900 dark:text-volt">Мысал: </strong>
                    {item.example}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
