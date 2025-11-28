import { useEffect, useRef } from 'react';
import LottieAnimation from './LottieAnimation';
import MusicController from './MusicController';
import { useBreathingCycle } from '../hooks/useBreathingCycle';
import type { ScoreType } from '../hooks/useBreathingCycle';
import breathingAnimationData from './breathing-animation.json';
import './BreathingGameScreen.css';

interface BreathingGameScreenProps {
    onComplete: () => void;
    onBack: () => void;
    volume: number;
    onVolumeChange: (volume: number) => void;
    theme?: 'green' | 'blue' | 'purple' | 'orange';
    breathingConfig?: {
        inhaleDuration: number;
        holdDuration: number;
        exhaleDuration: number;
    };
    maxCycles?: number;
    onCycleUpdate?: (cycleCount: number, scores: ScoreType[]) => void;
}

const BreathingGameScreen = ({
    onComplete,
    onBack,
    volume,
    onVolumeChange,
    breathingConfig,
    maxCycles = 10,
    onCycleUpdate,
}: BreathingGameScreenProps) => {
    const {
        phase,
        fillProgress,
        cycleCount,
        isActive,
        currentScore,
        start,
        stop,
        reset,
    } = useBreathingCycle(breathingConfig, onCycleUpdate);

    const hasStartedRef = useRef(false);

    // Auto-start only once when component mounts
    useEffect(() => {
        if (!hasStartedRef.current) {
            hasStartedRef.current = true;
            // Use a small delay to ensure hook is fully initialized
            const timer = setTimeout(() => {
                start();
            }, 100);
            return () => {
                clearTimeout(timer);
                stop();
            };
        }
        return () => {
            stop();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Empty deps - only run on mount/unmount

    // Removed duplicate onCycleUpdate call - it's now handled in useBreathingCycle

    useEffect(() => {
        if (cycleCount >= maxCycles) {
            setTimeout(() => {
                onComplete();
            }, 3000);
        }
    }, [cycleCount, maxCycles, onComplete]);

    const getPhaseText = () => {
        switch (phase) {
            case 'inhale':
                return 'Breathe In';
            case 'hold':
                return 'Hold';
            case 'exhale':
                return 'Breathe Out';
            default:
                return 'Ready';
        }
    };

    const getScoreDisplay = (score: ScoreType) => {
        if (!score) return null;
        const scoreConfig = {
            perfect: { text: 'Perfect!', emoji: '✨', color: '#3AE374' },
            good: { text: 'Good!', emoji: '👍', color: '#74b9ff' },
            'too-fast': { text: 'Too Fast', emoji: '⚡', color: '#ff7675' },
            'too-slow': { text: 'Too Slow', emoji: '🐌', color: '#fdcb6e' },
        };
        const config = scoreConfig[score];
        return (
            <div className="score-display" style={{ color: config.color }}>
                <span className="score-emoji">{config.emoji}</span>
                <span className="score-text">{config.text}</span>
            </div>
        );
    };

    return (
        <div className="breathing-game-screen">
            <div className="game-header">
                <button className="back-button" onClick={onBack} aria-label="Back to home">
                    ← Back
                </button>
                <MusicController
                    isPlaying={isActive}
                    volume={volume}
                    onVolumeChange={onVolumeChange}
                />
            </div>

            <div className="game-content">
                <div className="cycle-counter">
                    Cycle {Math.min(cycleCount + 1, maxCycles)} / {maxCycles}
                </div>

                <div className="lungs-section">
                    <LottieAnimation
                        animationData={breathingAnimationData}
                        phase={phase}
                        fillProgress={fillProgress}
                        isActive={isActive}
                        breathingConfig={breathingConfig}
                    />
                </div>

                <div className="phase-indicator">
                    <h2 className="phase-text">{getPhaseText()}</h2>
                    {currentScore && getScoreDisplay(currentScore)}
                </div>

                <div className="game-controls">
                    <button
                        className="control-button"
                        onClick={() => {
                            if (isActive) {
                                stop();
                            } else {
                                start();
                            }
                        }}
                    >
                        {isActive ? 'Pause' : 'Resume'}
                    </button>
                    <button
                        className="control-button"
                        onClick={() => {
                            reset();
                            // Restart after reset
                            setTimeout(() => {
                                start();
                            }, 200);
                        }}
                    >
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BreathingGameScreen;

