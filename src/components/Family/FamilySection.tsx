import { useWedding } from '../../data/WeddingContext';
import { useRevealOnScroll } from '../../utils/useRevealOnScroll';
import { SectionScaffold } from '../SectionScaffold/SectionScaffold';
import './FamilySection.css';

export function FamilySection() {
  const { family } = useWedding();
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>({
    threshold: 0.16,
  });

  return (
    <SectionScaffold
      id="family"
      eyebrow={family.eyebrow || undefined}
      title={family.title || undefined}
      ariaLabel={family.title ? undefined : family.nimantrakLabel}
    >
      <div
        ref={ref}
        className={
          isVisible
            ? 'family-groups reveal-block is-visible'
            : 'family-groups reveal-block'
        }
      >
        {family.groups.map((group) => (
          <div key={group.heading}>
            <h3 className="family-group__heading">{group.heading}</h3>
            <div
              className={
                group.layout === 'two-col'
                  ? 'family-names-two-col'
                  : 'family-names-stack'
              }
            >
              {group.names.map((name) => (
                <p key={name}>{name}</p>
              ))}
            </div>
            {group.closingNote && (
              <p className="family-maternal-center">{group.closingNote}</p>
            )}
          </div>
        ))}

        <div>
          <h3 className="family-group__heading">{family.nimantrakLabel}</h3>
          <div className="family-names-stack">
            {family.nimantrak.map((name) => (
              <p key={name}>{name}</p>
            ))}
          </div>
          <p className="family-address">{family.residence}</p>
          <p className="family-phones">
            {family.phonesLabel} {family.phones}
          </p>
        </div>
      </div>
    </SectionScaffold>
  );
}
