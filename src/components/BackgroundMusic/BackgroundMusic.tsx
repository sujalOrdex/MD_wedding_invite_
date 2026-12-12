import './BackgroundMusic.css';

interface BackgroundMusicProps {
  isPlaying: boolean;
  muteLabel: string;
  unmuteLabel: string;
  onToggle: () => void;
}

export function BackgroundMusic({
  isPlaying,
  muteLabel,
  unmuteLabel,
  onToggle,
}: BackgroundMusicProps) {
  return (
    <button
      type="button"
      className={isPlaying ? 'music-toggle music-toggle--playing' : 'music-toggle'}
      onClick={onToggle}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? muteLabel : unmuteLabel}
      title={isPlaying ? muteLabel : unmuteLabel}
    >
      <svg
        className="music-toggle__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
        {!isPlaying && <path d="M3 3l18 18" />}
      </svg>
    </button>
  );
}
