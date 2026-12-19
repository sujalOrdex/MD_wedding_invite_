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

  const cardClassName =
    reception.cardLayout === 'framed'
      ? 'reception-card reception-card--framed'
      : 'reception-card';
  const vineSrc = reception.floralVineSrc ?? assets.receptionFloralVine;
  const timeLines = reception.time ? reception.time.split('\n').filter(Boolean) : [];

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
        <article className={cardClassName}>
          <img
            src={vineSrc}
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
            {reception.coupleSubtitle ? (
              <p className="reception-card__couple-sub">{reception.coupleSubtitle}</p>
            ) : null}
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
            {timeLines.length > 0 ? (
              <div className="reception-card__timings">
                {timeLines.map((line) => (
                  <p key={line} className="reception-card__time">
                    {line}
                  </p>
                ))}
              </div>
            ) : null}

            {reception.schedule && reception.schedule.length > 0 ? (
              <div className="reception-card__schedule">
                {reception.scheduleLabel ? (
                  <p className="reception-card__schedule-label">{reception.scheduleLabel}</p>
                ) : null}
                <ul className="reception-card__schedule-list">
                  {reception.schedule.map((item) => (
                    <li key={item.name} className="reception-card__schedule-item">
                      <span className="reception-card__schedule-name">{item.name}</span>
                      <span className="reception-card__schedule-time">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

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
