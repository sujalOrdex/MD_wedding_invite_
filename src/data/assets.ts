import type { WeddingAssets } from './types';

export function buildSharedAssets(assetBase = './'): WeddingAssets {
  const base = assetBase.endsWith('/') ? assetBase : `${assetBase}/`;

  return {
    introVideo: `${base}assets/intro/intro-welcome.mp4`,
    introPoster: `${base}assets/intro/intro-poster.webp`,
    ganesha: `${base}assets/ganesha/ganesha-plum.webp`,
    shreeGaneshayNamah: `${base}assets/ganesha/shree-ganeshay-namah-plum.webp`,
    hangingBells: `${base}assets/bells/hanging-bells.svg`,
    floralGarland: `${base}assets/flowers/floral-garland-curtain.webp`,
    mandap: `${base}assets/mandap/mandap.webp`,
    couple: `${base}assets/couple/couple.webp`,
    haldiIllustration: `${base}assets/events/haldi-boy.svg`,
    receptionFloralVine: `${base}assets/florals/floral-vine-bridal-roses.webp`,
    petals: [
      `${base}assets/petals/petal-01.svg`,
      `${base}assets/petals/petal-08.svg`,
      `${base}assets/petals/petal-15.svg`,
      `${base}assets/petals/petal-22.svg`,
      `${base}assets/petals/petal-30.svg`,
      `${base}assets/petals/petal-38.svg`,
      `${base}assets/petals/petal-46.svg`,
      `${base}assets/petals/petal-54.svg`,
      `${base}assets/petals/petal-60.svg`,
    ],
    backgroundMusic: `${base}assets/audio/wedding-theme.mp3`,
  };
}

export function prefixAsset(assetPath: string, assetBase = './'): string {
  const base = assetBase.endsWith('/') ? assetBase : `${assetBase}/`;
  const clean = assetPath.replace(/^\.\//, '');
  return `${base}${clean}`;
}
