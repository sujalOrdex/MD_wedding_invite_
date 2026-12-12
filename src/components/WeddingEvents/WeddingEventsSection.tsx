import { useEffect, useRef, useState } from 'react';
import { useWedding } from '../../data/WeddingContext';
import type { WeddingEvent } from '../../data/types';
import { SectionScaffold } from '../SectionScaffold/SectionScaffold';
import './WeddingEventsSection.css';

const DECOR_DIMENSIONS: Record<
  WeddingEvent['decorKind'],
  { width: number; height: number }
> = {
  'ganesha-card': { width: 173, height: 200 },
  mandap: { width: 1400, height: 1400 },
  'grah-shanti': { width: 134, height: 200 },
  baraat: { width: 200, height: 167 },
  'hasta-melap': { width: 200, height: 93 },
  mameru: { width: 149, height: 107 },
  bhojan: { width: 200, height: 165 },
  vidai: { width: 557, height: 800 },
};

function isNaturallyLeftVine(src: string): boolean {
  return src.includes('floral-vine-blossoms') || src.includes('floral-vine-lavender');
}

function stripDandas(label: string): string {
  return label.replace(/॥/g, '').trim();
}

function compactMeta(date: string, time: string): string {
  const shortDate = date.split(',')[0]?.trim() ?? date;
  const shortTime = time.replace('કલાકે', '').trim();
  return `${shortDate} • ${shortTime}`;
}

export function WeddingEventsSection() {
  const wedding = useWedding();
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof window === 'undefined') {
      return;
    }

    let rafId = 0;

    const syncFromTrack = () => {
      rafId = 0;
      const indexBar = indexRef.current;
      // On mobile (< 768px), tab column widths match card column widths 1:1
      if (indexBar && window.innerWidth < 768) {
        indexBar.scrollLeft = track.scrollLeft;
      }

      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = activeIndexRef.current;
      let minDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const distance = Math.abs(cardCenter - trackCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      if (closestIdx !== activeIndexRef.current) {
        activeIndexRef.current = closestIdx;
        setActiveIndex(closestIdx);
      }
    };

    const onTrackScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncFromTrack);
    };

    track.addEventListener('scroll', onTrackScroll, { passive: true });
    window.addEventListener('resize', onTrackScroll, { passive: true });

    return () => {
      track.removeEventListener('scroll', onTrackScroll);
      window.removeEventListener('resize', onTrackScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    const clamped = Math.max(0, Math.min(wedding.events.length - 1, index));
    activeIndexRef.current = clamped;
    setActiveIndex(clamped);

    const card = cardRefs.current[clamped];
    if (!track || !card) return;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <SectionScaffold
      id="events"
      eyebrow="માંગલિક પ્રસંગો"
      title={wedding.ceremoniesTitle}
    >
      <div className="events-carousel-shell">
        <p className="events-swipe-hint">
          <svg
            className="events-swipe-hint__arrow events-swipe-hint__arrow--left"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 3.5 5.5 8 10 12.5" />
          </svg>
          <span>{wedding.ceremoniesSwipeHint}</span>
          <svg
            className="events-swipe-hint__arrow events-swipe-hint__arrow--right"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 3.5 10.5 8 6 12.5" />
          </svg>
        </p>

        <div
          ref={trackRef}
          className="events-track"
          role="region"
          aria-label="શુભ માંગલિક અવસરો કાર્ડ્સ"
        >
          {wedding.events.map((event, index) => {
            const dims = DECOR_DIMENSIONS[event.decorKind];
            const isTextLeft = index % 2 === 0;
            const vineIsLeft = isNaturallyLeftVine(event.floralVineSrc);
            // Text sits on the opposite side of the floral vine; mirror the vine horizontally when needed
            const shouldMirrorVine = isTextLeft ? vineIsLeft : !vineIsLeft;
            const isActive = activeIndex === index;

            return (
              <article
                key={event.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`event-card ${
                  isTextLeft ? 'event-card--text-left' : 'event-card--text-right'
                }${isActive ? ' is-active' : ''}`}
              >
                <img
                  src={event.floralVineSrc}
                  alt=""
                  aria-hidden="true"
                  className={
                    shouldMirrorVine
                      ? 'event-card__vine event-card__vine--mirrored'
                      : 'event-card__vine'
                  }
                  width={720}
                  height={1080}
                  loading={index <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                />

                <div className="event-card__content">
                  <div className="event-card__emblem">
                    <img
                      src={event.illustrationSrc}
                      alt={event.illustrationAlt}
                      className={`event-card__art--${event.decorKind}`}
                      width={dims.width}
                      height={dims.height}
                      loading={index <= 1 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                  <p className="event-card__date">{event.date}</p>
                  <p className="event-card__samvat">{event.samvatNote}</p>
                  <h3 className="event-card__title">{event.name}</h3>
                  <p className="event-card__time">{event.time}</p>
                  <p className="event-card__venue">{event.venue}</p>
                  <p className="event-card__address">{event.address}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="events-dots" aria-label="પ્રસંગ ક્રમ">
          {wedding.events.map((event, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={event.id}
                type="button"
                className={isActive ? 'events-dot is-active' : 'events-dot'}
                onClick={() => scrollToCard(index)}
                aria-label={stripDandas(event.name)}
                aria-current={isActive ? 'true' : undefined}
              />
            );
          })}
        </div>

        <div className="events-nav-bar">
          <button
            type="button"
            className="events-arrow"
            onClick={() => scrollToCard(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="પાછળનો પ્રસંગ"
          >
            ‹
          </button>

          <div
            ref={indexRef}
            className="events-index"
            role="tablist"
            aria-label="માંગલિક અવસરો યાદી"
          >
            {wedding.events.map((event, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={event.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={
                    isActive
                      ? 'events-index__tab is-active'
                      : 'events-index__tab'
                  }
                  onClick={() => scrollToCard(index)}
                >
                  <span className="events-index__name">
                    {stripDandas(event.name)}
                  </span>
                  <span className="events-index__meta">
                    {compactMeta(event.date, event.time)}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="events-arrow"
            onClick={() => scrollToCard(activeIndex + 1)}
            disabled={activeIndex === wedding.events.length - 1}
            aria-label="આગળનો પ્રસંગ"
          >
            ›
          </button>
        </div>
      </div>
    </SectionScaffold>
  );
}
