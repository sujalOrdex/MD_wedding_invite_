import { prefixAsset } from '../assets';
import { createBrideWedding } from './bride';
import type { WeddingConfig } from '../types';

export function createBrideWeddingOnly(assetBase = './'): WeddingConfig {
  const base = createBrideWedding(assetBase);

  return {
    ...base,
    variant: 'bride-wedding',
    sections: ['reception'],
    hero: {
      ...base.hero,
      title: 'Wedding Invitation',
    },
    reception: {
      title: 'Wedding Invitation',
      eyebrow: [
        '॥ Shree Hinglaj Prasannostu ॥',
        '॥ Shree Ganeshay Namah ॥',
        '॥ Jay Shree Swaminarayan ॥',
      ],
      introPrefix:
        'Sonalben & Jigneshbhai Bhavsar cordially invite you to the wedding of their daughter',
      coupleLine: 'Darshi & Meghkumar',
      coupleSubtitle: 'Son of Bhavnaben & Falgunbhai Jani',
      introSuffix:
        'Grace the auspicious ceremony with your family and shower them with your blessings.',
      date: '15 Feb 2027, Monday',
      time: 'Wedding rituals begin at 4:00 PM onwards\nFollowed by Dinner from 7:00 PM onwards',
      floralVineSrc: prefixAsset('assets/florals/floral-frame-bride-wedding.webp', assetBase),
      cardLayout: 'framed',
      venueLabel: 'Wedding Venue',
      venue: 'Smruti Vatika',
      address:
        'Behind Smruti Mandir, Opp. Chandralok Bungalows, Near Urban Health Centre, Canal Rd, Ghodasar, Ahmedabad.',
      mapsUrl: 'https://maps.app.goo.gl/botvMusBjNqJtyhG6',
      mapsLabel: 'View on Map',
      hostsLabel: 'Invited by:',
      hosts: ['Jigneshbhai Nareshbhai Bhavsar'],
      calendarEvent: {
        title: 'Wedding Ceremony — Darshi & Meghkumar',
        description: 'Hastmelap at 6:30 PM • Smruti Vatika, Ghodasar, Ahmedabad',
        location:
          'Smruti Vatika, Behind Smruti Mandir, Opp. Chandralok Bungalows, Canal Road, Ghodasar, Ahmedabad',
        startUtc: '20270215T130000Z',
        endUtc: '20270215T170000Z',
      },
    },
    family: {
      ...base.family,
      waitingTitle: 'We warmly await you…',
      waitingSubtitle: 'Looking forward to welcoming you,',
      waitingFamily: 'Bhavsar Family',
    },
    scrollOpenPrompt: 'Tap here to open invitation',
    musicMuteLabel: 'Mute music',
    musicUnmuteLabel: 'Unmute music',
    calendarHint: 'Tap the date to add to calendar',
    calendarGoogleSavedHint: 'Google Calendar opened',
    calendarAppleSavedHint: 'Apple Calendar opened',
  };
}
