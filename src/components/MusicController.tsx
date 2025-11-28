import { useEffect, useRef, useState } from 'react';
import './MusicController.css';

interface MusicControllerProps {
  isPlaying: boolean;
  volume: number;
  onVolumeChange: (volume: number) => void;
  audioSrc?: string;
}

const MusicController = ({ 
  isPlaying, 
  volume, 
  onVolumeChange,
  audioSrc = '/audio/ambient-loop.mp3'
}: MusicControllerProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(audioSrc);
      audioRef.current.loop = true;
      audioRef.current.volume = volume;
      
      audioRef.current.addEventListener('canplaythrough', () => {
        setIsLoaded(true);
      });

      audioRef.current.addEventListener('error', () => {
        console.warn('Audio file could not be loaded:', audioSrc);
      });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [audioSrc]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (!audioRef.current || !isLoaded) return;

    if (isPlaying) {
      audioRef.current.play().catch(err => {
        console.warn('Audio play failed:', err);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, isLoaded]);

  return (
    <div className="music-controller">
      <button
        className="music-toggle"
        onClick={() => setShowControls(!showControls)}
        aria-label="Music controls"
      >
        {volume > 0 ? '🔊' : '🔇'}
      </button>
      
      {showControls && (
        <div className="music-controls-panel">
          <label htmlFor="volume-slider">Volume</label>
          <input
            id="volume-slider"
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            className="volume-slider"
          />
          <span className="volume-value">{Math.round(volume * 100)}%</span>
        </div>
      )}
    </div>
  );
};

export default MusicController;


