import { useState, useEffect, useCallback, useRef } from 'react';

export type BreathingPhase = 'inhale' | 'hold' | 'exhale' | 'idle';
export type ScoreType = 'perfect' | 'good' | 'too-fast' | 'too-slow' | null;

interface BreathingCycleConfig {
    inhaleDuration: number; // in seconds
    holdDuration: number;
    exhaleDuration: number;
}

const DEFAULT_CONFIG: BreathingCycleConfig = {
    inhaleDuration: 4,
    holdDuration: 1,
    exhaleDuration: 6,
};

const TOLERANCE = 0.5; // seconds tolerance for scoring

export const useBreathingCycle = (
    config: BreathingCycleConfig = DEFAULT_CONFIG,
    onCycleUpdate?: (cycleCount: number, scores: ScoreType[]) => void
) => {
    const [phase, setPhase] = useState<BreathingPhase>('idle');
    const [fillProgress, setFillProgress] = useState(0);
    const [cycleCount, setCycleCount] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const [scores, setScores] = useState<ScoreType[]>([]);
    const [currentScore, setCurrentScore] = useState<ScoreType>(null);

    const phaseStartTime = useRef<number>(0);
    const cycleStartTime = useRef<number>(0);
    const cycleTimings = useRef<{ inhale: number; hold: number; exhale: number }>({
        inhale: 0,
        hold: 0,
        exhale: 0,
    });
    const animationFrameRef = useRef<number | undefined>(undefined);
    const timeoutRefs = useRef<ReturnType<typeof setTimeout>[]>([]);
    const isActiveRef = useRef<boolean>(false);
    const lastNotifiedCycleRef = useRef<number>(0);

    const calculateScore = useCallback((actual: number, expected: number): ScoreType => {
        const diff = Math.abs(actual - expected);
        if (diff <= TOLERANCE) return 'perfect';
        if (diff <= TOLERANCE * 2) return 'good';
        if (actual < expected) return 'too-fast';
        return 'too-slow';
    }, []);

    const evaluateCycle = useCallback((): ScoreType => {
        const { inhale, hold, exhale } = cycleTimings.current;
        const inhaleScore = calculateScore(inhale, config.inhaleDuration);
        const holdScore = calculateScore(hold, config.holdDuration);
        const exhaleScore = calculateScore(exhale, config.exhaleDuration);

        // If all phases are perfect, return perfect
        if (inhaleScore === 'perfect' && holdScore === 'perfect' && exhaleScore === 'perfect') {
            return 'perfect';
        }
        // If at least 2 are good or perfect, return good
        const goodCount = [inhaleScore, holdScore, exhaleScore].filter(
            s => s === 'good' || s === 'perfect'
        ).length;
        if (goodCount >= 2) return 'good';
        // Otherwise return the worst score
        if (inhaleScore === 'too-fast' || holdScore === 'too-fast' || exhaleScore === 'too-fast') {
            return 'too-fast';
        }
        return 'too-slow';
    }, [config, calculateScore]);

    const startPhase = useCallback((newPhase: BreathingPhase) => {
        setPhase(newPhase);
        phaseStartTime.current = Date.now();

        // Update fill progress based on phase
        if (newPhase === 'inhale') {
            setFillProgress(0);
            const startTime = Date.now();
            const updateProgress = () => {
                const elapsed = (Date.now() - startTime) / 1000;
                const progress = Math.min(elapsed / config.inhaleDuration, 1);
                setFillProgress(progress);
                if (progress < 1 && isActiveRef.current) {
                    animationFrameRef.current = requestAnimationFrame(updateProgress);
                }
            };
            updateProgress();
        } else if (newPhase === 'exhale') {
            setFillProgress(1);
            const startTime = Date.now();
            const updateProgress = () => {
                const elapsed = (Date.now() - startTime) / 1000;
                const progress = Math.max(1 - (elapsed / config.exhaleDuration), 0);
                setFillProgress(progress);
                if (progress > 0 && isActiveRef.current) {
                    animationFrameRef.current = requestAnimationFrame(updateProgress);
                }
            };
            updateProgress();
        } else if (newPhase === 'hold') {
            // Keep fill at 1 during hold
            setFillProgress(1);
        } else {
            setFillProgress(0);
        }
    }, [config]);

    const endPhase = useCallback((phaseName: 'inhale' | 'hold' | 'exhale') => {
        const duration = (Date.now() - phaseStartTime.current) / 1000;
        cycleTimings.current[phaseName] = duration;
    }, []);

    const runCycle = useCallback(() => {
        // Check if active before starting
        if (!isActiveRef.current) return;

        cycleStartTime.current = Date.now();
        cycleTimings.current = { inhale: 0, hold: 0, exhale: 0 };

        // Inhale phase
        startPhase('inhale');
        const inhaleTimeout = setTimeout(() => {
            if (!isActiveRef.current) return; // Check again before continuing
            endPhase('inhale');

            // Hold phase
            startPhase('hold');
            const holdTimeout = setTimeout(() => {
                if (!isActiveRef.current) return; // Check again before continuing
                endPhase('hold');

                // Exhale phase
                startPhase('exhale');
                const exhaleTimeout = setTimeout(() => {
                    if (!isActiveRef.current) return; // Check again before continuing
                    endPhase('exhale');

                    // Evaluate cycle
                    const score = evaluateCycle();
                    setCurrentScore(score);
                    // Update scores and cycle count separately to avoid nested state updates
                    setScores(prev => [...prev, score]);
                    setCycleCount(prevCount => prevCount + 1);

                    // Continue to next cycle
                    if (isActiveRef.current) {
                        const pauseTimeout = setTimeout(() => {
                            if (isActiveRef.current) {
                                setCurrentScore(null);
                                runCycle();
                            }
                        }, 2000); // 2 second pause between cycles
                        timeoutRefs.current.push(pauseTimeout);
                    }
                }, config.exhaleDuration * 1000);
                timeoutRefs.current.push(exhaleTimeout);
            }, config.holdDuration * 1000);
            timeoutRefs.current.push(holdTimeout);
        }, config.inhaleDuration * 1000);
        timeoutRefs.current.push(inhaleTimeout);
    }, [config, startPhase, endPhase, evaluateCycle, onCycleUpdate]);

    const stop = useCallback(() => {
        isActiveRef.current = false;
        setIsActive(false);
        setPhase('idle');
        setFillProgress(0);
        // Clear all timeouts
        timeoutRefs.current.forEach(timeout => clearTimeout(timeout));
        timeoutRefs.current = [];
        // Cancel animation frame
        if (animationFrameRef.current !== undefined) {
            cancelAnimationFrame(animationFrameRef.current);
            animationFrameRef.current = undefined;
        }
    }, []);

    const start = useCallback(() => {
        // Don't reset cycle count and scores when resuming - only when starting fresh
        isActiveRef.current = true;
        setIsActive(true);
        // Only start a new cycle if we're not already in the middle of one
        if (phase === 'idle') {
            runCycle();
        }
    }, [runCycle, phase]);

    const reset = useCallback(() => {
        stop();
        setCycleCount(0);
        setScores([]);
        setCurrentScore(null);
        setPhase('idle');
        setFillProgress(0);
        lastNotifiedCycleRef.current = 0;
    }, [stop]);

    // Notify parent of cycle updates after state has been updated
    useEffect(() => {
        // Only notify if cycle count has actually increased and scores array matches
        // This ensures both state updates have completed
        if (cycleCount > 0 && cycleCount === scores.length && cycleCount > lastNotifiedCycleRef.current) {
            lastNotifiedCycleRef.current = cycleCount;
            // Use setTimeout to ensure this runs after render, avoiding the "setState during render" error
            const timeoutId = setTimeout(() => {
                onCycleUpdate?.(cycleCount, scores);
            }, 0);
            return () => clearTimeout(timeoutId);
        }
    }, [cycleCount, scores, onCycleUpdate]);

    useEffect(() => {
        return () => {
            stop();
        };
    }, [stop]);

    return {
        phase,
        fillProgress,
        cycleCount,
        isActive,
        scores,
        currentScore,
        start,
        stop,
        reset,
    };
};

