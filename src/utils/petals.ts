export interface PetalConfig {
  id: number;
  src: string;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  swayPx: number;
  rotateDeg: number;
  opacity: number;
  hideOnMobile?: boolean;
}

const PETAL_PRESETS: Omit<PetalConfig, 'id' | 'src'>[] = [
  { leftPercent: 2, sizePx: 84, durationSec: 14.5, delaySec: -2.4, swayPx: 18, rotateDeg: 135, opacity: 0.56 },
  { leftPercent: 11, sizePx: 72, durationSec: 16.2, delaySec: -8.1, swayPx: -16, rotateDeg: 185, opacity: 0.48 },
  { leftPercent: 24, sizePx: 92, durationSec: 13.4, delaySec: -5.3, swayPx: 24, rotateDeg: 110, opacity: 0.58, hideOnMobile: true },
  { leftPercent: 34, sizePx: 76, durationSec: 17.4, delaySec: -11.6, swayPx: -20, rotateDeg: 210, opacity: 0.46, hideOnMobile: true },
  { leftPercent: 46, sizePx: 68, durationSec: 15.0, delaySec: -3.7, swayPx: 18, rotateDeg: 155, opacity: 0.42, hideOnMobile: true },
  { leftPercent: 58, sizePx: 86, durationSec: 16.8, delaySec: -9.8, swayPx: -22, rotateDeg: 165, opacity: 0.48, hideOnMobile: true },
  { leftPercent: 68, sizePx: 78, durationSec: 14.2, delaySec: -6.5, swayPx: 20, rotateDeg: 195, opacity: 0.52 },
  { leftPercent: 78, sizePx: 90, durationSec: 17.0, delaySec: -13.2, swayPx: -22, rotateDeg: 125, opacity: 0.54 },
  { leftPercent: 86, sizePx: 74, durationSec: 15.2, delaySec: -4.1, swayPx: -18, rotateDeg: 220, opacity: 0.50 },
  { leftPercent: 6, sizePx: 78, durationSec: 18.2, delaySec: -14.7, swayPx: 16, rotateDeg: 160, opacity: 0.46 },
  { leftPercent: 82, sizePx: 82, durationSec: 16.0, delaySec: -10.8, swayPx: -18, rotateDeg: 175, opacity: 0.52 },
  { leftPercent: 18, sizePx: 80, durationSec: 15.6, delaySec: -7.2, swayPx: 22, rotateDeg: 145, opacity: 0.50, hideOnMobile: true },
];

export function buildPetalConfigs(petalAssets: string[]): PetalConfig[] {
  if (petalAssets.length === 0) {
    return [];
  }
  return PETAL_PRESETS.map((preset, index) => ({
    ...preset,
    id: index + 1,
    src: petalAssets[index % petalAssets.length],
  }));
}
