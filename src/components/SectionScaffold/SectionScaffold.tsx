import type { ReactNode } from 'react';
import { useRevealOnScroll } from '../../utils/useRevealOnScroll';
import './SectionScaffold.css';

interface SectionScaffoldProps {
  id: string;
  eyebrow?: string | string[];
  title: string;
  description?: string;
  children?: ReactNode;
}

export function SectionScaffold({
  id,
  eyebrow,
  title,
  description,
  children,
}: SectionScaffoldProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>({
    threshold: 0.18,
  });

  return (
    <section id={id} className="wedding-section" aria-labelledby={`${id}-heading`}>
      <div
        ref={ref}
        className={isVisible ? 'reveal-block is-visible' : 'reveal-block'}
      >
        {eyebrow && (
          <p className="wedding-section__eyebrow">
            {Array.isArray(eyebrow)
              ? eyebrow.map((item) => (
                  <span key={item} className="wedding-section__eyebrow-item">
                    {item}
                  </span>
                ))
              : eyebrow}
          </p>
        )}
        <h2 id={`${id}-heading`} className="wedding-section__title">
          {title}
        </h2>
        {description && <p className="wedding-section__body">{description}</p>}
      </div>
      {children}
    </section>
  );
}
