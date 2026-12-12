import { useEffect, useRef, useState } from 'react';
import { useWedding } from '../../data/WeddingContext';
import { addToPreferredCalendar } from '../../utils/calendar';
import { InvitationIntro } from '../InvitationIntro/InvitationIntro';
import './Hero.css';

interface HeroProps {
  isOpened: boolean;
  onOpen: () => void;
}

export function Hero({ isOpened, onOpen }: HeroProps) {
  const wedding = useWedding();
  const { assets, hero, couple, weddingCalendarEvent } = wedding;
  const heroRef = useRef<HTMLElement>(null);
  const [calendarFeedback, setCalendarFeedback] = useState<'apple' | 'google' | null>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof window === 'undefined') {
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
      heroEl.style.setProperty('--hero-scroll', '0');
      return;
    }

    let isVisible = true;
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (!isVisible) return;
      const height = heroEl.offsetHeight || window.innerHeight;
      const raw = window.scrollY / (height * 0.78);
      const clamped = Math.max(0, Math.min(1, raw));
      heroEl.style.setProperty('--hero-scroll', clamped.toFixed(4));
    };

    const onScroll = () => {
      if (!isVisible || rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            updateProgress();
          }
        },
        { threshold: 0 },
      );
      observer.observe(heroEl);
    }

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isOpened]);

  const handleAddToCalendar = () => {
    const target = addToPreferredCalendar(weddingCalendarEvent);
    setCalendarFeedback(target);
  };

  return (
    <section ref={heroRef} className="hero" aria-label="લગ્ન આમંત્રણ">
      <div className={isOpened ? 'hero-frame hero-frame--open' : 'hero-frame'}>
        {/* Outer marigold garland toran */}
        <div className="hero-parallax-floral" aria-hidden="true">
          <div className="hero-garland-wrap">
            <img
              src={assets.floralGarland}
              alt=""
              className="hero-garland-half hero-garland-half--left"
              width={1160}
              height={1440}
              loading="eager"
            />
            <img
              src={assets.floralGarland}
              alt=""
              className="hero-garland-half hero-garland-half--right"
              width={1160}
              height={1440}
              loading="eager"
            />
          </div>
        </div>

        {/* Hanging bells flanking upper corners */}
        <div className="hero-parallax-bells" aria-hidden="true">
          <img
            src={assets.hangingBells}
            alt=""
            className="hero-bell hero-bell--left"
            width={93}
            height={200}
            loading="eager"
          />
          <img
            src={assets.hangingBells}
            alt=""
            className="hero-bell hero-bell--right"
            width={93}
            height={200}
            loading="eager"
          />
        </div>

        {/* Royal Unrolling Scroll */}
        <div className={isOpened ? 'royal-scroll royal-scroll--open' : 'royal-scroll'}>
          <div className="royal-scroll__rod" aria-hidden="true" />

          <div className="royal-scroll__paper">
            {isOpened ? (
              <div className="royal-scroll__crest">
                <InvitationIntro
                  ganeshaSrc={assets.ganesha}
                  mantraSrc={assets.shreeGaneshayNamah}
                />
              </div>
            ) : (
              <button
                type="button"
                className="royal-scroll__crest royal-scroll__crest--interactive"
                onClick={onOpen}
                aria-expanded={false}
              >
                <InvitationIntro
                  ganeshaSrc={assets.ganesha}
                  mantraSrc={assets.shreeGaneshayNamah}
                />
                <span className="royal-scroll__closed-title">
                  {hero.title}
                </span>
              </button>
            )}

            <div className="royal-scroll__body" aria-hidden={!isOpened}>
              <div className="royal-scroll__body-inner">
                <p className="royal-scroll__invocations royal-scroll__reveal royal-scroll__reveal--1">
                  {wedding.invocations.map((line) => (
                    <span key={line} className="royal-scroll__invocation-item">
                      {line}
                    </span>
                  ))}
                </p>

                <div className="hero-ornament royal-scroll__reveal royal-scroll__reveal--1" aria-hidden="true">
                  <span className="hero-ornament__diamond" />
                </div>

                <div className="royal-scroll__reveal royal-scroll__reveal--2">
                  <p className="hero-eyebrow">{hero.title}</p>
                  <h1 className="hero-names">
                    <span>{hero.leadPersonName}</span>
                    <span className="hero-ampersand">{hero.connectorWord}</span>
                    <span>{hero.partnerPersonName}</span>
                  </h1>
                </div>

                <div className="royal-scroll__calendar-wrap royal-scroll__reveal royal-scroll__reveal--3">
                  <button
                    type="button"
                    className="royal-scroll__date-btn"
                    onClick={handleAddToCalendar}
                    tabIndex={isOpened ? 0 : -1}
                  >
                    <span>{wedding.weddingDateDisplay}</span>
                  </button>
                  <span className="royal-scroll__calendar-hint">
                    {calendarFeedback === 'google'
                      ? wedding.calendarGoogleSavedHint
                      : calendarFeedback === 'apple'
                        ? wedding.calendarAppleSavedHint
                        : wedding.calendarHint}
                  </span>
                  <p className="hero-location">
                    {hero.locationDisplay}
                  </p>
                </div>

                <div className="hero-parallax-stage royal-scroll__reveal royal-scroll__reveal--4">
                  <div className="hero-stage">
                    <img
                      src={assets.mandap}
                      alt="મંગલ લગ્ન મંડપ"
                      className="hero-mandap"
                      width={1400}
                      height={1400}
                      loading="eager"
                      fetchPriority="high"
                    />
                    <img
                      src={assets.couple}
                      alt={`${couple.entries[0].name} અને ${couple.entries[1].name}`}
                      className="hero-couple"
                      width={1160}
                      height={1440}
                      loading="eager"
                      fetchPriority="high"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="royal-scroll__rod" aria-hidden="true" />
        </div>

        {!isOpened ? (
          <button
            type="button"
            className="royal-scroll__prompt"
            onClick={onOpen}
          >
            {wedding.scrollOpenPrompt}
          </button>
        ) : (
          <a href="#couple" className="hero-scroll-cue">
            <span>{wedding.scrollCueLabel}</span>
            <span className="hero-scroll-cue__arrow" aria-hidden="true" />
          </a>
        )}
      </div>
    </section>
  );
}
