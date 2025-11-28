import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { ScoreType } from '../hooks/useBreathingCycle';
import './SummaryScreen.css';

interface SummaryScreenProps {
  scores: ScoreType[];
  achievements: string[];
  onReplay: () => void;
  onHome: () => void;
}

const SummaryScreen = ({ scores, achievements, onReplay, onHome }: SummaryScreenProps) => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (achievements.length > 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [achievements]);

  const perfectCount = scores.filter(s => s === 'perfect').length;
  const goodCount = scores.filter(s => s === 'good').length;
  const totalScore = perfectCount * 10 + goodCount * 5;

  const getPerformanceLevel = () => {
    if (perfectCount >= 7) return { level: 'Master', emoji: '🏆', color: '#fdcb6e' };
    if (perfectCount >= 5) return { level: 'Excellent', emoji: '⭐', color: '#74b9ff' };
    if (perfectCount >= 3) return { level: 'Great', emoji: '👍', color: '#55efc4' };
    return { level: 'Good Start', emoji: '🌱', color: '#a29bfe' };
  };

  const performance = getPerformanceLevel();

  return (
    <div className="summary-screen">
      {showConfetti && (
        <div className="confetti-container">
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ['#3AE374', '#74b9ff', '#fdcb6e', '#ff7675', '#a29bfe'][
                  Math.floor(Math.random() * 5)
                ],
              }}
              initial={{ y: -10, opacity: 1, rotate: 0 }}
              animate={{
                y: window.innerHeight + 100,
                opacity: 0,
                rotate: Math.random() * 360,
              }}
              transition={{
                duration: Math.random() * 2 + 2,
                delay: Math.random() * 0.5,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        className="summary-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="summary-title">Session Complete!</h1>

        <div className="performance-card">
          <div className="performance-emoji">{performance.emoji}</div>
          <h2 className="performance-level" style={{ color: performance.color }}>
            {performance.level}
          </h2>
          <p className="performance-stats">
            {perfectCount} Perfect • {goodCount} Good • {scores.length} Total Cycles
          </p>
        </div>

        <div className="score-breakdown">
          <div className="score-item">
            <span className="score-label">Perfect Cycles</span>
            <span className="score-value">{perfectCount}</span>
          </div>
          <div className="score-item">
            <span className="score-label">Good Cycles</span>
            <span className="score-value">{goodCount}</span>
          </div>
          <div className="score-item">
            <span className="score-label">Total Score</span>
            <span className="score-value">{totalScore}</span>
          </div>
        </div>

        {achievements.length > 0 && (
          <motion.div
            className="achievements-section"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="achievements-title">Achievements Unlocked</h3>
            <div className="achievements-list">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="achievement-badge"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                >
                  {achievement}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="summary-actions">
          <motion.button
            className="action-button primary"
            onClick={onReplay}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Play Again
          </motion.button>
          <motion.button
            className="action-button secondary"
            onClick={onHome}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Home
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default SummaryScreen;

