import { useState, useEffect, useRef } from "react";

/**
 * Compact icon-only control for the looping wedding soundtrack.
 */
export default function MusicPlayer({ isAutoPlayRequested, onToggle }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const playAudio = async () => {
    if (!audioRef.current) return;
    try {
      audioRef.current.volume = 0.65;
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const pauseAudio = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
    if (onToggle) onToggle(!isPlaying);
  };

  useEffect(() => {
    if (isAutoPlayRequested) {
      playAudio();
    }
  }, [isAutoPlayRequested]);

  return (
    <div className="elegant-music-player" id="bgm-player" aria-label="Music Player">
      <audio
        ref={audioRef}
        src="/audio/love-u-like-u-do.aac"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        className={`elegant-music-btn ${isPlaying ? "playing" : "paused"}`}
        onClick={togglePlay}
        title={isPlaying ? "Pause Wedding Music" : "Play Wedding Music"}
        aria-label={isPlaying ? "Pause Wedding Music" : "Play Wedding Music"}
      >
        <span className="music-disc-wrap" aria-hidden="true">
          <span className="music-disc-inner">
            {isPlaying ? (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <rect x="6" y="5" width="4" height="14" rx="1.5" />
                <rect x="14" y="5" width="4" height="14" rx="1.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M8 5.14v13.72a1 1 0 001.5.86l11-6.86a1 1 0 000-1.72l-11-6.86A1 1 0 008 5.14z" />
              </svg>
            )}
          </span>
        </span>
      </button>
    </div>
  );
}
