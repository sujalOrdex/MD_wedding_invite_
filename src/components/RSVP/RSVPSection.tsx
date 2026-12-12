import { useState } from 'react';
import { useWedding } from '../../data/WeddingContext';
import { addToPreferredCalendar } from '../../utils/calendar';
import { useRevealOnScroll } from '../../utils/useRevealOnScroll';
import { MapLink } from '../MapLink/MapLink';
import { SectionScaffold } from '../SectionScaffold/SectionScaffold';
import './RSVPSection.css';

export function RSVPSection() {
  const wedding = useWedding();
  const { reception, assets } = wedding;
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>({
    threshold: 0.2,
  });
  const [calendarFeedback, setCalendarFeedback] = useState<'apple' | 'google' | null>(null);

  const showQrNote =
    Boolean(reception.qrLocationNote) && !reception.qrLocationNote?.includes('[NEEDS CONFIRMATION]');

  const handleReceptionCalendar = () => {
    if (!reception.calendarEvent) return;
    const target = addToPreferredCalendar(reception.calendarEvent);
    setCalendarFeedback(target);
  };

  return (
    <SectionScaffold
      id="reception"
      eyebrow={reception.eyebrow}
      title={reception.title}
    >
      <div
        ref={ref}
        className={
          isVisible
            ? 'reception-card-shell reveal-block is-visible'
            : 'reception-card-shell reveal-block'
        }
      >
        <article className="reception-card">
          <img
            src={assets.receptionFloralVine}
            alt=""
            aria-hidden="true"
            className="reception-card__vine"
            width={960}
            height={1440}
            loading="lazy"
          />

          <div className="reception-card__content">
            <p className="reception-card__intro">{reception.introPrefix}</p>
            <p className="reception-card__couple">{reception.coupleLine}</p>
            <p className="reception-card__intro">{reception.introSuffix}</p>

            <div className="reception-card__divider" aria-hidden="true" />

            {reception.calendarEvent ? (
              <div className="reception-card__calendar-wrap">
                <button
                  type="button"
                  className="reception-card__date-btn"
                  onClick={handleReceptionCalendar}
                >
                  {reception.date}
                </button>
                <span className="reception-card__calendar-hint">
                  {calendarFeedback === 'google'
                    ? wedding.calendarGoogleSavedHint
                    : calendarFeedback === 'apple'
                      ? wedding.calendarAppleSavedHint
                      : wedding.calendarHint}
                </span>
              </div>
            ) : (
              <p className="reception-card__date">{reception.date}</p>
            )}
            <p className="reception-card__time">{reception.time}</p>

            <p className="reception-card__venue-label">{reception.venueLabel}</p>
            <p className="reception-card__venue">{reception.venue}</p>
            <p className="reception-card__address">{reception.address}</p>
            <MapLink
              href={reception.mapsUrl}
              label={reception.mapsLabel}
              venueName={reception.venue}
            />

            <div className="reception-card__hosts">
              <span className="reception-card__hosts-label">{reception.hostsLabel}</span>
              {reception.hosts.map((host) => (
                <div key={host}>{host}</div>
              ))}
            </div>

            {showQrNote && <p className="reception-card__qr-note">{reception.qrLocationNote}</p>}
          </div>
        </article>
      </div>
    </SectionScaffold>
  );
}
