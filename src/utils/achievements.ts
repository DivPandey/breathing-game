import type { ScoreType } from '../hooks/useBreathingCycle';

export type AchievementId = 'first-breath' | 'calm-master' | 'deep-focus';

export interface Achievement {
  id: AchievementId;
  name: string;
  description: string;
  emoji: string;
}

export const ACHIEVEMENTS: Record<AchievementId, Achievement> = {
  'first-breath': {
    id: 'first-breath',
    name: 'First Breath',
    description: 'Completed your first breathing cycle',
    emoji: '🌱',
  },
  'calm-master': {
    id: 'calm-master',
    name: 'Calm Master',
    description: 'Completed 10 breathing cycles',
    emoji: '🧘',
  },
  'deep-focus': {
    id: 'deep-focus',
    name: 'Deep Focus',
    description: '7 perfect cycles in a row',
    emoji: '✨',
  },
};

export const checkAchievements = (
  cycleCount: number,
  scores: ScoreType[],
  unlockedAchievements: AchievementId[]
): AchievementId[] => {
  const newAchievements: AchievementId[] = [];

  // First Breath
  if (cycleCount >= 1 && !unlockedAchievements.includes('first-breath')) {
    newAchievements.push('first-breath');
  }

  // Calm Master - 10 cycles
  if (cycleCount >= 10 && !unlockedAchievements.includes('calm-master')) {
    newAchievements.push('calm-master');
  }

  // Deep Focus - 7 perfect cycles in a row
  if (scores.length >= 7) {
    const last7 = scores.slice(-7);
    if (
      last7.every(score => score === 'perfect') &&
      !unlockedAchievements.includes('deep-focus')
    ) {
      newAchievements.push('deep-focus');
    }
  }

  return newAchievements;
};

