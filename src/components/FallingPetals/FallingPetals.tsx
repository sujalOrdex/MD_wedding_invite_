import type { CSSProperties } from 'react';
import { buildPetalConfigs } from '../../utils/petals';
import './FallingPetals.css';

interface FallingPetalsProps {
  petalAssets: string[];
  active: boolean;
}

export function FallingPetals({ petalAssets, active }: FallingPetalsProps) {
  const petals = buildPetalConfigs(petalAssets);

  if (petals.length === 0) {
    return null;
  }

  return (
    <div
      className={active ? 'petal-layer petal-layer--active' : 'petal-layer'}
      aria-hidden="true"
    >
      {petals.map((petal) => {
        const style = {
          left: `${petal.leftPercent}%`,
          width: `${petal.sizePx}px`,
          animationDuration: `${petal.durationSec}s`,
          animationDelay: `${petal.delaySec}s`,
          '--petal-sway': `${petal.swayPx}px`,
          '--petal-rotate': `${petal.rotateDeg}deg`,
          '--petal-opacity': petal.opacity,
        } as CSSProperties;

        return (
          <img
            key={petal.id}
            src={petal.src}
            alt=""
            className={
              petal.hideOnMobile
                ? 'petal-item petal-item--desktop-only'
                : 'petal-item'
            }
            style={style}
            decoding="async"
          />
        );
      })}
    </div>
  );
}
