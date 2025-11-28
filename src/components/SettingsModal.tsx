import { motion, AnimatePresence } from 'framer-motion';
import './SettingsModal.css';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  volume: number;
  onVolumeChange: (volume: number) => void;
  theme: 'green' | 'blue' | 'purple' | 'orange';
  onThemeChange: (theme: 'green' | 'blue' | 'purple' | 'orange') => void;
  breathingConfig: {
    inhaleDuration: number;
    holdDuration: number;
    exhaleDuration: number;
  };
  onBreathingConfigChange: (config: {
    inhaleDuration: number;
    holdDuration: number;
    exhaleDuration: number;
  }) => void;
  maxCycles: number;
  onMaxCyclesChange: (maxCycles: number) => void;
}

const SettingsModal = ({
  isOpen,
  onClose,
  volume,
  onVolumeChange,
  theme,
  onThemeChange,
  breathingConfig,
  onBreathingConfigChange,
  maxCycles,
  onMaxCyclesChange,
}: SettingsModalProps) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="settings-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="settings-modal"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="settings-header">
            <h2>Settings</h2>
            <button className="close-button" onClick={onClose} aria-label="Close settings">
              ×
            </button>
          </div>

          <div className="settings-content">
            <div className="setting-group">
              <label>Volume</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  className="slider"
                />
                <span className="slider-value">{Math.round(volume * 100)}%</span>
              </div>
            </div>

            <div className="setting-group">
              <label>Theme Color</label>
              <div className="theme-selector">
                {(['green', 'blue', 'purple', 'orange'] as const).map((t) => (
                  <button
                    key={t}
                    className={`theme-button ${theme === t ? 'active' : ''}`}
                    onClick={() => onThemeChange(t)}
                    style={{
                      backgroundColor:
                        t === 'green'
                          ? '#3AE374'
                          : t === 'blue'
                          ? '#74b9ff'
                          : t === 'purple'
                          ? '#a29bfe'
                          : '#fdcb6e',
                    }}
                    aria-label={`Select ${t} theme`}
                  />
                ))}
              </div>
            </div>

            <div className="setting-group">
              <label>Breathing Timings (seconds)</label>
              <div className="timing-controls">
                <div className="timing-control">
                  <label htmlFor="inhale">Inhale</label>
                  <input
                    id="inhale"
                    type="number"
                    min="2"
                    max="8"
                    value={breathingConfig.inhaleDuration}
                    onChange={(e) =>
                      onBreathingConfigChange({
                        ...breathingConfig,
                        inhaleDuration: parseInt(e.target.value) || 4,
                      })
                    }
                    className="timing-input"
                  />
                </div>
                <div className="timing-control">
                  <label htmlFor="hold">Hold</label>
                  <input
                    id="hold"
                    type="number"
                    min="0"
                    max="5"
                    value={breathingConfig.holdDuration}
                    onChange={(e) =>
                      onBreathingConfigChange({
                        ...breathingConfig,
                        holdDuration: parseInt(e.target.value) || 1,
                      })
                    }
                    className="timing-input"
                  />
                </div>
                <div className="timing-control">
                  <label htmlFor="exhale">Exhale</label>
                  <input
                    id="exhale"
                    type="number"
                    min="3"
                    max="12"
                    value={breathingConfig.exhaleDuration}
                    onChange={(e) =>
                      onBreathingConfigChange({
                        ...breathingConfig,
                        exhaleDuration: parseInt(e.target.value) || 6,
                      })
                    }
                    className="timing-input"
                  />
                </div>
              </div>
            </div>

            <div className="setting-group">
              <label htmlFor="maxCycles">Number of Cycles</label>
              <div className="slider-container">
                <input
                  id="maxCycles"
                  type="number"
                  min="1"
                  max="50"
                  value={maxCycles}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 10;
                    onMaxCyclesChange(Math.min(Math.max(value, 1), 50));
                  }}
                  className="timing-input"
                />
                <span className="slider-value">{maxCycles} cycles</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SettingsModal;


