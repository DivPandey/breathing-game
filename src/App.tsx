import { useState, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import BreathingGameScreen from './components/BreathingGameScreen';
import SummaryScreen from './components/SummaryScreen';
import SettingsModal from './components/SettingsModal';
import type { ScoreType } from './hooks/useBreathingCycle';
import { checkAchievements } from './utils/achievements';
import type { AchievementId } from './utils/achievements';
import './App.css';

type Screen = 'home' | 'game' | 'summary';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [volume, setVolume] = useState(0.5);
  const [theme, setTheme] = useState<'green' | 'blue' | 'purple' | 'orange'>('green');
  const [showSettings, setShowSettings] = useState(false);
  const [breathingConfig, setBreathingConfig] = useState({
    inhaleDuration: 4,
    holdDuration: 1,
    exhaleDuration: 6,
  });
  const [maxCycles, setMaxCycles] = useState(10);
  const [unlockedAchievements, setUnlockedAchievements] = useState<AchievementId[]>([]);
  const [sessionScores, setSessionScores] = useState<ScoreType[]>([]);

  const handleCycleUpdate = (cycleCount: number, scores: ScoreType[]) => {
    setSessionScores(scores);

    const newAchievements = checkAchievements(cycleCount, scores, unlockedAchievements);
    if (newAchievements.length > 0) {
      setUnlockedAchievements(prev => [...prev, ...newAchievements]);
    }
  };

  const handleStart = () => {
    setCurrentScreen('game');
    setSessionScores([]);
  };

  const handleGameComplete = () => {
    setCurrentScreen('summary');
  };

  const handleReplay = () => {
    setCurrentScreen('game');
    setSessionScores([]);
  };

  const handleHome = () => {
    setCurrentScreen('home');
    setSessionScores([]);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' && currentScreen === 'game') {
        e.preventDefault();
        // Toggle pause/resume would go here if we expose it
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentScreen]);

  const achievementNames = unlockedAchievements.map(id => {
    const achievements = {
      'first-breath': '🌱 First Breath',
      'calm-master': '🧘 Calm Master',
      'deep-focus': '✨ Deep Focus',
    };
    return achievements[id];
  });

  return (
    <div className="app">
      {currentScreen === 'home' && <HomeScreen onStart={handleStart} />}

      {currentScreen === 'game' && (
        <>
          <BreathingGameScreen
            onComplete={handleGameComplete}
            onBack={handleHome}
            volume={volume}
            onVolumeChange={setVolume}
            theme={theme}
            breathingConfig={breathingConfig}
            maxCycles={maxCycles}
            onCycleUpdate={handleCycleUpdate}
          />
          <button
            className="settings-button"
            onClick={() => setShowSettings(true)}
            aria-label="Open settings"
          >
            ⚙️
          </button>
        </>
      )}

      {currentScreen === 'summary' && (
        <SummaryScreen
          scores={sessionScores}
          achievements={achievementNames}
          onReplay={handleReplay}
          onHome={handleHome}
        />
      )}

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        volume={volume}
        onVolumeChange={setVolume}
        theme={theme}
        onThemeChange={setTheme}
        breathingConfig={breathingConfig}
        onBreathingConfigChange={setBreathingConfig}
        maxCycles={maxCycles}
        onMaxCyclesChange={setMaxCycles}
      />
    </div>
  );
}

export default App;
