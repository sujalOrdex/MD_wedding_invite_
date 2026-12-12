import { createGroomWedding } from './groom';
import type { WeddingConfig } from '../types';

export function createGroomReceptionOnly(assetBase = './'): WeddingConfig {
  const base = createGroomWedding(assetBase);

  return {
    ...base,
    variant: 'reception',
    sections: ['reception'],
    reception: {
      ...base.reception,
      calendarEvent: {
        title: '॥ સત્કાર સમારંભ ॥ — મેઘ & દર્શી',
        description: 'સાંજે ૭.૦૦ કલાકથી આપના આગમન સુધી',
        location:
          'શ્રી ગંગોત્રી ગ્રીન્સ પાર્ટી પ્લોટલોન, માઇકા કોલેજ પાસે, મધર ટેરેસા સ્કુલ નજીક, શેલા-તેલાવ રોડ, શેલા, અમદાવાદ-૩૮૦ ૦૫૮.',
        startUtc: '20270216T133000Z',
        endUtc: '20270216T173000Z',
      },
    },
  };
}
