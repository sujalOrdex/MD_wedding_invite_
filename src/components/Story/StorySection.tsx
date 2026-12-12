import { useWedding } from '../../data/WeddingContext';
import { useRevealOnScroll } from '../../utils/useRevealOnScroll';
import { SectionScaffold } from '../SectionScaffold/SectionScaffold';
import './StorySection.css';

export function StorySection() {
  const { storyPoem } = useWedding();
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>({
    threshold: 0.16,
  });

  if (!storyPoem) {
    return null;
  }

  return (
    <SectionScaffold
      id="story"
      eyebrow={storyPoem.eyebrow}
      title={storyPoem.title}
    >
      <div
        ref={ref}
        className={
          isVisible
            ? 'story-poem reveal-block is-visible'
            : 'story-poem reveal-block'
        }
      >
        {storyPoem.stanzas.map((stanza, idx) => (
          <p key={idx} className="story-poem__stanza">
            {stanza.map((line, lineIdx) => (
              <span key={lineIdx} className="story-poem__line">
                {line}
              </span>
            ))}
          </p>
        ))}
      </div>
    </SectionScaffold>
  );
}
