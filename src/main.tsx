import { createBrideWedding } from './data/invites/bride';
import { createGroomWedding } from './data/invites/groom';
import { createGroomReceptionOnly } from './data/invites/reception';
import { renderInvite } from './entries/renderInvite';

function resolveInitialConfig() {
  if (typeof window === 'undefined') {
    return createGroomWedding('./');
  }

  const pathname = window.location.pathname;
  if (/\/bride\/?$/.test(pathname)) {
    const assetBase = pathname.endsWith('/bride/') ? '../' : './';
    return createBrideWedding(assetBase);
  }

  if (/\/reception\/?$/.test(pathname)) {
    const assetBase = pathname.endsWith('/reception/') ? '../' : './';
    return createGroomReceptionOnly(assetBase);
  }

  return createGroomWedding('./');
}

renderInvite(resolveInitialConfig());
