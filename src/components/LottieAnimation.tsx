import { useRef, useEffect, useState } from 'react';
import Lottie from 'lottie-react';
import type { LottieRefCurrentProps } from 'lottie-react';
import './LottieAnimation.css';

interface LottieAnimationProps {
  animationData: any;
  phase: 'inhale' | 'hold' | 'exhale' | 'idle';
  fillProgress: number;
  isActive: boolean;
  breathingConfig?: {
    inhaleDuration: number;
    holdDuration: number;
    exhaleDuration: number;
  };
}

const LottieAnimation = ({
  animationData,
  phase,
  fillProgress,
  isActive,
}: LottieAnimationProps) => {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const totalFrames = animationData?.op || 91;
  const rafRef = useRef<number | null>(null);

  // Use refs to track latest values to avoid closure issues
  const phaseRef = useRef(phase);
  const fillProgressRef = useRef(fillProgress);
  const isActiveRef = useRef(isActive);

  // Update refs when values change
  useEffect(() => {
    phaseRef.current = phase;
    fillProgressRef.current = fillProgress;
    isActiveRef.current = isActive;
  }, [phase, fillProgress, isActive]);

  // Stop animation when it first loads and ensure it's fully controlled
  useEffect(() => {
    if (lottieRef.current && isLoaded) {
      const anim = lottieRef.current;
      anim.pause();
      anim.stop();
      anim.setSpeed(0); // Set speed to 0 to completely stop playback
      anim.goToAndStop(0, true);
    }
  }, [isLoaded]);

  // Smoothly update animation frame using requestAnimationFrame
  useEffect(() => {
    if (!lottieRef.current || !isLoaded) return;

    const anim = lottieRef.current;

    // Always stop and pause the animation - we control it manually frame by frame
    anim.pause();
    anim.stop();
    anim.setSpeed(0); // Ensure speed is 0 so it doesn't play on its own

    // Cancel any existing animation frame
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (!isActive) {
      anim.goToAndStop(0, true);
      return;
    }

    // Update frame function that reads from refs
    const updateFrame = () => {
      if (!lottieRef.current || !isLoaded) {
        rafRef.current = null;
        return;
      }

      const animation = lottieRef.current;
      const currentPhase = phaseRef.current;
      const currentProgress = fillProgressRef.current;
      const currentActive = isActiveRef.current;

      // Ensure animation is stopped and paused - we control it manually
      animation.pause();
      animation.stop();
      animation.setSpeed(0); // Keep speed at 0

      if (!currentActive) {
        animation.goToAndStop(0, true);
        rafRef.current = null;
        return;
      }

      let targetFrame = 0;
      const midFrame = Math.floor((totalFrames - 1) / 2); // Middle frame (fully expanded)

      if (currentPhase === 'inhale') {
        // Inhale: Use first half of animation (expansion part)
        // Animation frames 0 to midFrame represent expansion
        // fillProgress goes from 0 to 1 during inhale (proportional to time)
        // Example: At 2 seconds of 4-second inhale, fillProgress = 0.5 → frame = 50% of midFrame
        //          At 4 seconds of 4-second inhale, fillProgress = 1.0 → frame = midFrame (fully expanded)
        targetFrame = Math.floor(currentProgress * midFrame);
        targetFrame = Math.min(Math.max(targetFrame, 0), midFrame);
        animation.goToAndStop(targetFrame, true);
      } else if (currentPhase === 'hold') {
        // Hold: Stay frozen at middle frame (fully expanded state)
        // This is where the expansion ends in the animation cycle
        targetFrame = midFrame;
        animation.goToAndStop(targetFrame, true);
      } else if (currentPhase === 'exhale') {
        // Exhale: Use second half of animation (contraction part)
        // Animation frames midFrame to totalFrames-1 represent contraction
        // fillProgress goes from 1 to 0 during exhale (proportional to time)
        // When fillProgress = 1, we're at midFrame (expanded)
        // When fillProgress = 0, we're at totalFrames-1 (contracted)
        // So: frame = midFrame + (1 - fillProgress) * (totalFrames - 1 - midFrame)
        const contractionRange = (totalFrames - 1) - midFrame;
        targetFrame = midFrame + Math.floor((1 - currentProgress) * contractionRange);
        targetFrame = Math.min(Math.max(targetFrame, midFrame), totalFrames - 1);
        animation.goToAndStop(targetFrame, true);
      } else {
        // Idle - stop at beginning (normal/contracted state)
        animation.goToAndStop(0, true);
      }

      // Continue updating during inhale or exhale phases
      // Also continue during hold to ensure it stays at max frame
      if (currentActive && (currentPhase === 'inhale' || currentPhase === 'exhale' || currentPhase === 'hold')) {
        rafRef.current = requestAnimationFrame(updateFrame);
      } else {
        rafRef.current = null;
      }
    };

    // Start the update loop
    rafRef.current = requestAnimationFrame(updateFrame);

    // Cleanup
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isActive, isLoaded, totalFrames, phase]); // Add phase to dependencies to restart loop when phase changes

  // Handle case when animationData is not loaded
  if (!animationData) {
    return (
      <div className="lottie-container">
        <div style={{ color: 'white', textAlign: 'center', padding: '2rem' }}>
          <p>Loading animation...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="lottie-container">
        <div style={{ color: 'white', textAlign: 'center', padding: '2rem' }}>
          <p>Error loading animation: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lottie-container">
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={false}
        autoplay={false}
        className="lottie-animation"
        onLoadedData={() => {
          setIsLoaded(true);
          setError(null);
        }}
        onComplete={() => setIsLoaded(true)}
        onDOMLoaded={() => setIsLoaded(true)}
        onError={(err) => {
          console.error('Lottie animation error:', err);
          setError('Failed to load animation');
        }}
      />
    </div>
  );
};

export default LottieAnimation;

