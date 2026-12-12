export * from './types';
export { buildSharedAssets, prefixAsset } from './assets';
export { createGroomWedding } from './invites/groom';
export { createBrideWedding } from './invites/bride';
export { createGroomReceptionOnly } from './invites/reception';
export { WeddingProvider, useWedding } from './WeddingContext';

import { createGroomWedding } from './invites/groom';

export const wedding = createGroomWedding('./');
