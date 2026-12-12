import { useCallback, useEffect, useRef, useState } from 'react';
import './VideoIntro.css';

interface VideoIntroProps {
  videoSrc: string;
  posterSrc: string;
  ariaLabel: string;
  tapPrompt?: string;
  requireStartTap?: boolean;
  onUserStart?: () => void;
  onRevealInvitation: () => void;
  onComplete: () => void;
}

const EXIT_DURATION_MS = 850;
const REVEAL_OFFSET_MS = 450;
const FALLBACK_POSTER_MS = 2200;
const MAX_VIDEO_WAIT_MS = 9000;

export function VideoIntro({
  videoSrc,
  posterSrc,
  ariaLabel,
  tapPrompt = 'કંકોત્રી ખોલવા અહીં સ્પર્શ કરો',
  requireStartTap = false,
  onUserStart,
  onRevealInvitation,
  onComplete,
}: VideoIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const exitStartedRef = useRef(false);
  const [hasStarted, setHasStarted] = useState(!requireStartTap);
  const [isExiting, setIsExiting] = useState(false);
  const [hasPlaybackFailed, setHasPlaybackFailed] = useState(false);

  const beginExit = useCallback(() => {
    if (exitStartedRef.current) {
      return;
    }
    exitStartedRef.current = true;
    setIsExiting(true);
  }, []);

  const handleTapToStart = () => {
    if (hasStarted) return;
    onUserStart?.();
    setHasStarted(true);
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setHasPlaybackFailed(true);
        });
      }
    }
  };

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    if (!isExiting) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = previousOverflow;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isExiting]);

  useEffect(() => {
    if (!hasStarted || requireStartTap) {
      return;
    }
    const videoEl = videoRef.current;
    if (!videoEl) {
      return;
    }

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setHasPlaybackFailed(true);
      });
    }
  }, [hasStarted, requireStartTap]);

  // Fallback timers ensure visitors are never trapped if autoplay is blocked or video stalls
  useEffect(() => {
    if (!hasStarted || isExiting) {
      return;
    }
    const timeoutMs = hasPlaybackFailed ? FALLBACK_POSTER_MS : MAX_VIDEO_WAIT_MS;
    const timerId = window.setTimeout(beginExit, timeoutMs);
    return () => {
      window.clearTimeout(timerId);
    };
  }, [hasStarted, hasPlaybackFailed, isExiting, beginExit]);

  useEffect(() => {
    if (!isExiting) {
      return;
    }
    const revealTimer = window.setTimeout(onRevealInvitation, REVEAL_OFFSET_MS);
    const completeTimer = window.setTimeout(onComplete, EXIT_DURATION_MS);
    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(completeTimer);
    };
  }, [isExiting, onRevealInvitation, onComplete]);

  return (
    <div
      className={isExiting ? 'video-intro video-intro--exiting' : 'video-intro'}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
    >
      <div className="video-intro__stage">
        {hasPlaybackFailed ? (
          <img
            src={posterSrc}
            alt="શ્રી ગણેશાય નમઃ"
            className="video-intro__media"
            width={1080}
            height={1920}
          />
        ) : (
          <video
            ref={videoRef}
            className="video-intro__media"
            src={videoSrc}
            poster={posterSrc}
            autoPlay={!requireStartTap}
            muted
            playsInline
            preload="auto"
            onEnded={beginExit}
            onError={() => setHasPlaybackFailed(true)}
          />
        )}

        {requireStartTap && !hasStarted && (
          <button
            type="button"
            className="video-intro__gate"
            onClick={handleTapToStart}
          >
            <span className="video-intro__seal">{tapPrompt}</span>
          </button>
        )}
      </div>
    </div>
  );
}
