import type { ReactNode } from 'react';
import { useRevealOnScroll } from '../../utils/useRevealOnScroll';
import './SectionScaffold.css';

interface SectionScaffoldProps {
  id: string;
  eyebrow?: string | string[];
  title?: string;
  ariaLabel?: string;
  description?: string;
  children?: ReactNode;
}

export function SectionScaffold({
  id,
  eyebrow,
  title,
  ariaLabel,
  description,
  children,
}: SectionScaffoldProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>({
    threshold: 0.18,
  });
  const hasHeader = Boolean(eyebrow || title || description);

  return (
    <section
      id={id}
      className="wedding-section"
      aria-labelledby={title ? `${id}-heading` : undefined}
      aria-label={!title ? ariaLabel : undefined}
    >
      {hasHeader && (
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
          {title && (
            <h2 id={`${id}-heading`} className="wedding-section__title">
              {title}
            </h2>
          )}
          {description && <p className="wedding-section__body">{description}</p>}
        </div>
      )}
      {children}
    </section>
  );
}
