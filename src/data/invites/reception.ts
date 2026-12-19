import { createGroomWedding } from './groom';
import type { WeddingConfig } from '../types';

export function createGroomReceptionOnly(assetBase = './'): WeddingConfig {
  const base = createGroomWedding(assetBase);

  return {
    ...base,
    variant: 'reception',
    sections: ['reception'],
    hero: {
      ...base.hero,
      title: 'Wedding Reception',
    },
    reception: {
      ...base.reception,
      title: 'Wedding Reception',
      eyebrow: '॥ Shree Govind Madhav Prasannostu ॥',
      introPrefix: 'Two fragrant blossoms in the garden of life,',
      coupleLine: 'Megh & Darshi',
      introSuffix:
        'now united as one — we cordially invite you & your family to shower them with blessings and grace this joyous evening.',
      date: '16 Feb 2027, Tuesday',
      time: '7:00 PM onwards',
      venueLabel: 'Venue',
      venue: 'Shree Gangotri Greens Party Plot Lawn',
      address:
        'Near MICA College, Close to Mother Teresa School, Shela–Telav Rd, Shela, Ahmedabad – 380058.',
      mapsUrl: 'https://maps.app.goo.gl/mbHa7KHdzDDU2vQM8',
      mapsLabel: 'View on Map',
      hostsLabel: 'Invited by:',
      hosts: ['Falgun Maheshkumar Jani', 'Bhavna Falgun Jani'],
      calendarEvent: {
        title: 'Wedding Reception — Megh & Darshi',
        description: '7:00 PM onwards',
        location:
          'Shree Gangotri Greens Party Plot Lawn, Near MICA College, Shela-Telav Road, Shela, Ahmedabad - 380058',
        startUtc: '20270216T133000Z',
        endUtc: '20270216T173000Z',
      },
    },
    family: {
      ...base.family,
      waitingTitle: 'We warmly await you…',
      waitingSubtitle: 'Looking forward to welcoming you,',
      waitingFamily: 'Kalpanaben Maheshkumar Jani & Family',
    },
    scrollOpenPrompt: 'Tap here to open invitation',
    musicMuteLabel: 'Mute music',
    musicUnmuteLabel: 'Unmute music',
    calendarHint: 'Tap the date to add to calendar',
    calendarGoogleSavedHint: 'Google Calendar opened',
    calendarAppleSavedHint: 'Apple Calendar opened',
  };
}
