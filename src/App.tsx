import { useCallback, useEffect, useRef, useState } from 'react';
import { createGroomWedding } from './data/invites/groom';
import type { WeddingConfig } from './data/types';
import { WeddingProvider } from './data/WeddingContext';
import { BackgroundMusic } from './components/BackgroundMusic/BackgroundMusic';
import { FallingPetals } from './components/FallingPetals/FallingPetals';
import { VideoIntro } from './components/VideoIntro/VideoIntro';
import { Hero } from './components/Hero/Hero';
import { CoupleSection } from './components/Couple/CoupleSection';
import { WeddingEventsSection } from './components/WeddingEvents/WeddingEventsSection';
import { StorySection } from './components/Story/StorySection';
import { VenueSection } from './components/Venue/VenueSection';
import { RSVPSection } from './components/RSVP/RSVPSection';
import { FamilySection } from './components/Family/FamilySection';
import { Footer } from './components/Footer/Footer';

function prefersReducedMotionInitial(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface AppProps {
  config?: WeddingConfig;
}

export function App({ config }: AppProps) {
  const activeConfig = config ?? createGroomWedding('./');
  const musicSrc = activeConfig.assets.backgroundMusic;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isIntroDone, setIsIntroDone] = useState(prefersReducedMotionInitial);
  const [isScrollOpened, setIsScrollOpened] = useState(prefersReducedMotionInitial);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const wasPlayingBeforeHideRef = useRef(false);

  const hasSection = (id: WeddingConfig['sections'][number]) =>
    activeConfig.sections.includes(id);

  const startMusic = useCallback(() => {
    const audioEl = audioRef.current;
    if (!audioEl || !musicSrc) return;
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    } else {
      setIsMusicPlaying(true);
    }
  }, [musicSrc]);

  const toggleMusic = useCallback(() => {
    const audioEl = audioRef.current;
    if (!audioEl || !musicSrc) return;
    if (audioEl.paused) {
      startMusic();
    } else {
      audioEl.pause();
      setIsMusicPlaying(false);
    }
  }, [musicSrc, startMusic]);

  useEffect(() => {
    if (!musicSrc || typeof document === 'undefined') {
      return;
    }
    const onVisibilityChange = () => {
      const audioEl = audioRef.current;
      if (!audioEl) return;
      if (document.hidden) {
        wasPlayingBeforeHideRef.current = !audioEl.paused;
        audioEl.pause();
        setIsMusicPlaying(false);
      } else if (wasPlayingBeforeHideRef.current) {
        startMusic();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [musicSrc, startMusic]);

  return (
    <WeddingProvider value={activeConfig}>
      {musicSrc ? (
        <>
          <audio ref={audioRef} src={musicSrc} loop preload="auto" />
          <BackgroundMusic
            isPlaying={isMusicPlaying}
            muteLabel={activeConfig.musicMuteLabel}
            unmuteLabel={activeConfig.musicUnmuteLabel}
            onToggle={toggleMusic}
          />
        </>
      ) : null}

      {!isIntroDone ? (
        <VideoIntro
          videoSrc={activeConfig.assets.introVideo}
          posterSrc={activeConfig.assets.introPoster}
          ariaLabel={activeConfig.hero.title}
          tapPrompt={activeConfig.scrollOpenPrompt}
          requireStartTap={Boolean(musicSrc)}
          onUserStart={startMusic}
          onRevealInvitation={() => setIsScrollOpened(true)}
          onComplete={() => setIsIntroDone(true)}
        />
      ) : null}

      <FallingPetals petalAssets={activeConfig.assets.petals} active={isScrollOpened} />
      <main>
        {hasSection('hero') && (
          <Hero isOpened={isScrollOpened} onOpen={() => setIsScrollOpened(true)} />
        )}
        {hasSection('couple') && <CoupleSection />}
        {hasSection('events') && <WeddingEventsSection />}
        {hasSection('venue') && <VenueSection />}
        {hasSection('reception') && <RSVPSection />}
        {hasSection('story') && <StorySection />}
        {hasSection('family') && <FamilySection />}
      </main>
      <Footer />
    </WeddingProvider>
  );
}

export default App;
