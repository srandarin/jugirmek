import React from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Wind,
  CloudRain,
  Snowflake,
  Zap,
  Heart,
  Thermometer,
  Info,
  AlertTriangle,
  ShieldCheck,
  Shirt,
  Hand,
  Footprints,
  Layers,
  Sparkles,
  Minus,
  Plus,
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  calculateRunningOutfit,
  LayerRecommendation,
  WeatherCondition,
  WorkoutIntensity,
} from '../utils/weatherLogic';

interface WeatherPrefs {
  tempC: number;
  condition: WeatherCondition;
  intensity: WorkoutIntensity;
}

const CONDITIONS: { id: WeatherCondition; label: string; icon: React.ElementType }[] = [
  { id: 'clear', label: 'Ашық', icon: Sun },
  { id: 'wind', label: 'Жел', icon: Wind },
  { id: 'rain', label: 'Жаңбыр', icon: CloudRain },
  { id: 'snow', label: 'Қар', icon: Snowflake },
];

const TEMP_PRESETS = [
  { label: 'Қыс (-15°)', value: -15 },
  { label: 'Нөл (0°)', value: 0 },
  { label: 'Салқын (+10°)', value: 10 },
  { label: 'Жылы (+22°)', value: 22 },
];

function getLayerIcon(type: LayerRecommendation['iconType']) {
  switch (type) {
    case 'head':
      return Sparkles;
    case 'base':
      return Shirt;
    case 'mid':
      return Layers;
    case 'outer':
      return ShieldCheck;
    case 'hands':
      return Hand;
    case 'legs':
      return ActivityLegsIcon;
    case 'socks':
      return Footprints;
  }
}

const ActivityLegsIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M7 3h10l1 9-3 9h-2.5L12 13l-.5 8H9L6 12l1-9Z" />
  </svg>
);

export const ClothingCalculator: React.FC = () => {
  const [prefs, setPrefs] = useLocalStorage<WeatherPrefs>('jugirmek_weather_prefs', {
    tempC: 8,
    condition: 'clear',
    intensity: 'easy',
  });

  const outfit = calculateRunningOutfit(prefs.tempC, prefs.condition, prefs.intensity);

  const formatTemp = (t: number) => (t > 0 ? `+${t}°C` : `${t}°C`);

  const setTemp = (next: number) => {
    const clamped = Math.max(-20, Math.min(35, next));
    setPrefs((prev) => ({ ...prev, tempC: clamped }));
  };

  // Dynamic slider track gradient percent
  const sliderPct = ((prefs.tempC - -20) / (35 - -20)) * 100;

  return (
    <section id="clothing" className="py-16 sm:py-24 bg-white dark:bg-graphite-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-400 text-xs font-extrabold uppercase tracking-wider">
            <Thermometer className="w-3.5 h-3.5" />
            <span>Интерактивті экипировка калькуляторы</span>
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-graphite-900 dark:text-white tracking-tight">
            Ауа райына сай киіну
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Даладағы температураны, жауын-шашынды және жаттығу түрін таңдаңыз — жүйе сізге тоңбайтын
            әрі терлетпейтін киім қабаттарын бірден есептеп береді.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Controls + "+10°C Rule" Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-7">
              {/* 1. Temperature Slider */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="temp-slider"
                    className="text-sm font-extrabold text-graphite-900 dark:text-white"
                  >
                    1. Ауа температурасы
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTemp(prefs.tempC - 1)}
                      aria-label="Температураны 1 градусқа төмендету"
                      className="w-8 h-8 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono font-extrabold text-2xl px-3 py-1 rounded-xl bg-graphite-900 dark:bg-volt text-volt dark:text-graphite-900 min-w-[92px] text-center">
                      {formatTemp(prefs.tempC)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTemp(prefs.tempC + 1)}
                      aria-label="Температураны 1 градусқа көтеру"
                      className="w-8 h-8 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="pt-1">
                  <input
                    id="temp-slider"
                    type="range"
                    min={-20}
                    max={35}
                    step={1}
                    value={prefs.tempC}
                    onChange={(e) => setTemp(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(90deg, #38bdf8 0%, #B8FF00 ${sliderPct}%, #e2e8f0 ${sliderPct}%)`,
                    }}
                    className="w-full athletic-slider"
                  />
                  <div className="flex justify-between text-[11px] font-mono font-semibold text-slate-400 mt-2">
                    <span>-20°C</span>
                    <span>0°C</span>
                    <span>+15°C</span>
                    <span>+35°C</span>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="grid grid-cols-4 gap-1.5 pt-1">
                  {TEMP_PRESETS.map((preset) => (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setTemp(preset.value)}
                      className={`py-2 px-2 rounded-xl text-xs font-bold transition-colors border ${
                        prefs.tempC === preset.value
                          ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900 border-graphite-900 dark:border-volt'
                          : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Weather Conditions */}
              <div className="space-y-3">
                <span className="block text-sm font-extrabold text-graphite-900 dark:text-white">
                  2. Ауа райы жағдайы
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CONDITIONS.map((cond) => {
                    const Icon = cond.icon;
                    const active = prefs.condition === cond.id;
                    return (
                      <button
                        key={cond.id}
                        type="button"
                        onClick={() =>
                          setPrefs((prev) => ({
                            ...prev,
                            condition: cond.id,
                          }))
                        }
                        className={`py-3 px-3 rounded-2xl border text-xs sm:text-sm font-bold flex flex-col items-center gap-1.5 transition-all ${
                          active
                            ? 'bg-graphite-900 dark:bg-volt text-volt dark:text-graphite-900 border-graphite-900 dark:border-volt shadow-sm'
                            : 'bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{cond.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Workout Intensity */}
              <div className="space-y-3">
                <span className="block text-sm font-extrabold text-graphite-900 dark:text-white">
                  3. Жаттығу қарқыны
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPrefs((prev) => ({ ...prev, intensity: 'easy' }))}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                      prefs.intensity === 'easy'
                        ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900 border-graphite-900 dark:border-volt'
                        : 'bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <Heart
                      className={`w-5 h-5 shrink-0 ${
                        prefs.intensity === 'easy' ? 'text-volt dark:text-graphite-900' : 'text-emerald-500'
                      }`}
                    />
                    <div>
                      <div className="font-extrabold text-sm">Жеңіл жүгіріс</div>
                      <div
                        className={`text-[11px] ${
                          prefs.intensity === 'easy'
                            ? 'text-slate-300 dark:text-graphite-800'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        Қалыпты жайлы темп
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPrefs((prev) => ({ ...prev, intensity: 'intense' }))}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                      prefs.intensity === 'intense'
                        ? 'bg-graphite-900 dark:bg-volt text-white dark:text-graphite-900 border-graphite-900 dark:border-volt'
                        : 'bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                    }`}
                  >
                    <Zap
                      className={`w-5 h-5 shrink-0 ${
                        prefs.intensity === 'intense' ? 'text-volt dark:text-graphite-900' : 'text-blaze'
                      }`}
                    />
                    <div>
                      <div className="font-extrabold text-sm">Қарқынды / Интервал</div>
                      <div
                        className={`text-[11px] ${
                          prefs.intensity === 'intense'
                            ? 'text-slate-300 dark:text-graphite-800'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        Темповик немесе жарыс
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* The +10°C Rule Explainer Block */}
            <div className="p-6 rounded-3xl bg-graphite-900 text-white border border-slate-800 relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-volt/15 blur-2xl pointer-events-none" />
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-xl bg-volt text-graphite-900 flex items-center justify-center font-mono font-extrabold text-xs">
                  +10°
                </div>
                <h3 className="font-extrabold text-base sm:text-lg">
                  Әйгілі «+10°C ережесі» деген не?
                </h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                Жүгіруге шыққанда далада термометр көрсеткішінен{' '}
                <strong className="text-volt">10 градусқа жылырақ</strong> тұрғандай киініңіз.
                Жүгірістің 7–10 минутында бұлшықеттер белсенді жылу бөліп, дене қызады.
              </p>
              <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-slate-700 flex items-center justify-between text-xs sm:text-sm font-mono">
                <span>Ауа райы: {formatTemp(prefs.tempC)}</span>
                <span className="text-slate-400">→</span>
                <span className="font-extrabold text-volt">
                  Жүгірісте: ~{formatTemp(outfit.feelsLikeRunning)}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-3 flex items-start gap-1.5">
                <Info className="w-4 h-4 text-volt shrink-0 mt-0.5" />
                <span>
                  Есік алдына шыққанда алғашқы 5 минутта сәл салқындық сезілсе — сіз дәл тауып киіндіңіз.
                  Егер тұрған кезде-ақ жып-жылы болса, жол ортасында қатты терлеп қаласыз.
                </span>
              </p>
            </div>
          </div>

          {/* Right Panel: Real-time Visual Layering Schema */}
          <div className="lg:col-span-7 space-y-5">
            {/* Top Telemetry Summary */}
            <div className="p-5 sm:p-6 rounded-3xl bg-slate-100 dark:bg-graphite-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blaze dark:text-volt">
                  <span>{outfit.summaryBadge}</span>
                  <span>•</span>
                  <span>{outfit.conditionLabel}</span>
                </div>
                <p className="text-sm font-semibold text-graphite-900 dark:text-slate-200 leading-relaxed">
                  {outfit.summaryTip}
                </p>
              </div>

              <div className="shrink-0 px-4 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                  Белсенді қабаттар
                </div>
                <div className="font-mono font-extrabold text-xl text-graphite-900 dark:text-volt">
                  {outfit.layers.filter((l) => l.active).length} / {outfit.layers.length}
                </div>
              </div>
            </div>

            {outfit.warningTip && (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/80 dark:border-amber-700/60 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200 leading-relaxed">
                  {outfit.warningTip}
                </p>
              </div>
            )}

            {/* Visual Layers Stack */}
            <div className="space-y-3">
              {outfit.layers.map((layer, index) => {
                const Icon = getLayerIcon(layer.iconType);
                return (
                  <motion.div
                    key={layer.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.03 }}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                      layer.active
                        ? 'bg-white dark:bg-graphite-900 border-slate-200 dark:border-slate-800 shadow-card'
                        : 'bg-slate-50/80 dark:bg-graphite-900/40 border-dashed border-slate-200 dark:border-slate-800/80 opacity-75'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                          layer.active
                            ? 'bg-graphite-900 dark:bg-volt text-volt dark:text-graphite-900'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              {layer.zone}
                            </span>
                            {layer.subZone && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                {layer.subZone}
                              </span>
                            )}
                          </div>

                          <span
                            className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                              layer.active
                                ? 'bg-emerald-500/15 text-emerald-700 dark:bg-volt/20 dark:text-volt'
                                : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {layer.active ? 'Киеміз' : 'Қажет емес'}
                          </span>
                        </div>

                        <h4
                          className={`font-extrabold text-base ${
                            layer.active
                              ? 'text-graphite-900 dark:text-white'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {layer.item}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                          {layer.reason}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
