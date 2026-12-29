import { useEffect, useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ROADMAP_STAGES, RoadmapStage } from './data/roadmapData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ClothingCalculator } from './components/ClothingCalculator';
import { ShoeGuideSection } from './components/ShoeGuideSection';
import { RoadmapSection } from './components/RoadmapSection';
import { MythsSection } from './components/MythsSection';
import { ToolsAndDictionarySection } from './components/ToolsAndDictionarySection';
import { Footer } from './components/Footer';

export function App() {
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('jugirmek_theme_dark', false);
  const [completedStages, setCompletedStages] = useLocalStorage<number[]>(
    'jugirmek_roadmap_completed',
    []
  );
  const [checkedItems, setCheckedItems] = useLocalStorage<Record<string, boolean>>(
    'jugirmek_roadmap_checklists',
    {}
  );
  const [activeStage, setActiveStage] = useState<RoadmapStage | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const handleToggleStage = (id: number) => {
    setCompletedStages((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id].sort((a, b) => a - b)
    );
  };

  const handleToggleChecklistItem = (key: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleResetProgress = () => {
    setCompletedStages([]);
    setCheckedItems({});
  };

  const handleOpenStageFromHero = (stage: RoadmapStage) => {
    const el = document.querySelector('#roadmap');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveStage(stage);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-graphite-950 text-graphite-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        completedCount={completedStages.length}
        totalStages={ROADMAP_STAGES.length}
      />

      <main className="flex-1">
        <HeroSection
          completedStages={completedStages}
          onOpenStage={handleOpenStageFromHero}
        />
        <ClothingCalculator />
        <ShoeGuideSection />
        <RoadmapSection
          completedStages={completedStages}
          onToggleStage={handleToggleStage}
          checkedItems={checkedItems}
          onToggleChecklistItem={handleToggleChecklistItem}
          onResetProgress={handleResetProgress}
          activeStage={activeStage}
          onSelectStage={setActiveStage}
        />
        <MythsSection />
        <ToolsAndDictionarySection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
