import { useWedding } from '../../data/WeddingContext';
import { useRevealOnScroll } from '../../utils/useRevealOnScroll';
import { MapLink } from '../MapLink/MapLink';
import { SectionScaffold } from '../SectionScaffold/SectionScaffold';
import './VenueSection.css';

export function VenueSection() {
  const wedding = useWedding();
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>({
    threshold: 0.2,
  });
  const isMulti = wedding.venues.length > 1;

  return (
    <SectionScaffold id="venue" title={wedding.venuesTitle}>
      <div
        ref={ref}
        className={[
          'venues-grid',
          isMulti ? 'venues-grid--multi' : '',
          'reveal-block',
          isVisible ? 'is-visible' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {wedding.venues.map((venue) => (
          <div key={venue.id} className="venue-block">
            {venue.label && <p className="venue-block__label">{venue.label}</p>}
            <h3 className="venue-block__name">{venue.name}</h3>
            <p className="venue-block__address">{venue.address}</p>
            {venue.mapsUrl && (
              <MapLink
                href={venue.mapsUrl}
                label={venue.mapsLabel ?? 'નકશામાં જુઓ'}
                venueName={venue.name}
              />
            )}
          </div>
        ))}
      </div>
    </SectionScaffold>
  );
}
