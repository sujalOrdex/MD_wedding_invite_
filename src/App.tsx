import { useState } from 'react';
import { createGroomWedding } from './data/invites/groom';
import type { WeddingConfig } from './data/types';
import { WeddingProvider } from './data/WeddingContext';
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
  const [isIntroDone, setIsIntroDone] = useState(prefersReducedMotionInitial);
  const [isScrollOpened, setIsScrollOpened] = useState(prefersReducedMotionInitial);
  const hasSection = (id: WeddingConfig['sections'][number]) =>
    activeConfig.sections.includes(id);

  return (
    <WeddingProvider value={activeConfig}>
      {!isIntroDone ? (
        <VideoIntro
          videoSrc={activeConfig.assets.introVideo}
          posterSrc={activeConfig.assets.introPoster}
          ariaLabel={activeConfig.hero.title}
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
