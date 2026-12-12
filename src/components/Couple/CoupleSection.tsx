import { useWedding } from '../../data/WeddingContext';
import { useRevealOnScroll } from '../../utils/useRevealOnScroll';
import { SectionScaffold } from '../SectionScaffold/SectionScaffold';
import './CoupleSection.css';

export function CoupleSection() {
  const { couple } = useWedding();
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>({
    threshold: 0.2,
  });

  return (
    <SectionScaffold
      id="couple"
      eyebrow={couple.eyebrow}
      title={couple.title}
    >
      <div
        ref={ref}
        className={isVisible ? 'reveal-block is-visible' : 'reveal-block'}
      >
        <p className="couple-quote">{couple.poeticQuote}</p>
        <div className="couple-grid">
          {couple.entries.map((person) => (
            <div key={person.name} className="couple-entry">
              {person.relationLabel && (
                <p className="couple-entry__role">{person.relationLabel}</p>
              )}
              <h3 className="couple-entry__name">{person.name}</h3>
              <p className="couple-entry__parents">{person.parents}</p>
            </div>
          ))}
        </div>
        {couple.closingNote && (
          <p className="couple-closing-note">{couple.closingNote}</p>
        )}
      </div>
    </SectionScaffold>
  );
}
