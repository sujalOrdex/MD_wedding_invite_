import { buildSharedAssets, prefixAsset } from '../assets';
import type { WeddingConfig } from '../types';

export function createGroomWedding(assetBase = './'): WeddingConfig {
  const asset = (p: string) => prefixAsset(p, assetBase);

  return {
    variant: 'groom',
    sections: ['hero', 'couple', 'events', 'venue', 'reception', 'family'],
    invocations: [
      '॥ શ્રી બહુસ્મરણા માત કી જય ॥',
      '॥ શ્રી ગણેશાય નમઃ ॥',
      '॥ શ્રી ગુરુદેવ દત્તઃ ॥',
    ],
    hero: {
      title: '॥ મંગલ પરિણય ॥',
      leadPersonName: 'ચિ. મેઘ',
      connectorWord: 'સંગ',
      partnerPersonName: 'ચિ. દર્શી',
      locationDisplay: '“સ્મૃતિ વાટિકા” પાર્ટી પ્લોટ, અમદાવાદ',
      openInvitationLabel: 'કંકોત્રી ખોલો',
    },
    couple: {
      eyebrow: '॥ મંગલ પરિણય ॥',
      title: 'મેઘ & દર્શી',
      poeticQuote:
        '“લગ્ન એટલે માત્ર બે ચેતનાઓનું મિલનમાત્ર નહિં, બે પરિવાર, બે સમાજ અને સંસારનું નવસર્જન... ઉઘડતી સવારના પંખીનો ટહુકો, નાનેરી નદીઓના ખળખળતા નીર અને ક્ષિતીજે સુરજને મળતો સાગર”',
      entries: [
        {
          name: 'ચિ. મેઘ',
          shortName: 'મેઘ',
          parents: 'અ.સૌ. ભાવના તથા ફાલ્ગુન જાનીના આત્મજ',
          relationLabel: '',
        },
        {
          name: 'ચિ. દર્શી',
          shortName: 'દર્શી',
          parents: 'અ.સૌ. સોનલબેન તથા જીજ્ઞેશભાઇ ભાવસારની આત્મજા',
          relationLabel: '',
        },
      ],
    },
    weddingDate: '2027-02-15',
    weddingDateDisplay: 'તા. ૧૫-૨-૨૦૨૭, સોમવાર',
    weddingCalendarEvent: {
      title: '॥ મંગલ પરિણય ॥ — ચિ. મેઘ સંગ ચિ. દર્શી',
      description: '॥ હસ્તમેળાપ ॥ • સાંજે ૬.૩૦ કલાકે',
      location:
        '“સ્મૃતિ વાટિકા” પાર્ટી પ્લોટ, મુક્તજીવન સ્વામીબાપા સ્મૃતિ મંદિરની બાજુમાં, ઘોડાસર કેનાલ રોડ, ઘોડાસર, અમદાવાદ-૩૮૦ ૦૦૮.',
      startUtc: '20270215T130000Z',
      endUtc: '20270215T170000Z',
    },
    city: 'અમદાવાદ',
    ceremoniesTitle: '॥ શુભ માંગલિક અવસરો ॥',
    ceremoniesSwipeHint: 'આગળ જોવા સ્વાઇપ કરો',
    events: [
      {
        id: 'ganesh-sthapana',
        name: '॥ ગણેશ સ્થાપના ॥',
        date: 'તા. ૧૪-૨-૨૦૨૭, રવિવાર',
        samvatNote: 'સંવત ૨૦૮૩, મહા સુદ ૮',
        time: 'સવારે ૯.૦૦ કલાકે',
        venue: '“શ્રી રંગેશ્વર”',
        address:
          'જી-૫૦૧, વિશ્વનાથ સોપાન, મહેર હોમ્સ-૧ ની સામે, ક્લબ ઓ-૭ પાસે, શેલા, અમદાવાદ-૩૮૦૦૫૮.',
        illustrationSrc: asset('assets/events/ganesha-card.svg'),
        illustrationAlt: 'ગણેશ સ્થાપના શુભ ચિત્ર',
        decorKind: 'ganesha-card',
        floralVineSrc: asset('assets/florals/floral-vine-lotus-jasmine.webp'),
      },
      {
        id: 'mandap-muhurat',
        name: '॥ મંડપ મુહૂર્ત ॥',
        date: 'તા. ૧૪-૨-૨૦૨૭, રવિવાર',
        samvatNote: 'સંવત ૨૦૮૩, મહા સુદ ૮',
        time: 'સવારે ૯.૩૦ કલાકે',
        venue: '“શ્રી રંગેશ્વર”',
        address:
          'જી-૫૦૧, વિશ્વનાથ સોપાન, મહેર હોમ્સ-૧ ની સામે, ક્લબ ઓ-૭ પાસે, શેલા, અમદાવાદ-૩૮૦૦૫૮.',
        illustrationSrc: asset('assets/mandap/mandap.webp'),
        illustrationAlt: 'મંડપ મુહૂર્ત શુભ ચિત્ર',
        decorKind: 'mandap',
        floralVineSrc: asset('assets/florals/floral-vine-blossoms.webp'),
      },
      {
        id: 'gruh-shanti',
        name: '॥ ગ્રહ શાંતિ ॥',
        date: 'તા. ૧૪-૨-૨૦૨૭, રવિવાર',
        samvatNote: 'સંવત ૨૦૮૩, મહા સુદ ૮',
        time: 'સવારે ૧૦.૦૦ કલાકે',
        venue: '“શ્રી રંગેશ્વર”',
        address:
          'જી-૫૦૧, વિશ્વનાથ સોપાન, મહેર હોમ્સ-૧ ની સામે, ક્લબ ઓ-૭ પાસે, શેલા, અમદાવાદ-૩૮૦૦૫૮.',
        illustrationSrc: asset('assets/events/grah-shanti.svg'),
        illustrationAlt: 'ગ્રહ શાંતિ કળશ ચિત્ર',
        decorKind: 'grah-shanti',
        floralVineSrc: asset('assets/florals/floral-vine-yellow-roses.webp'),
      },
      {
        id: 'jan-prasthan',
        name: '॥ જાન પ્રસ્થાન ॥',
        date: 'તા. ૧૫-૨-૨૦૨૭, સોમવાર',
        samvatNote: 'સંવત ૨૦૮૩, મહા સુદ ૯',
        time: 'બપોરે ૨.૨૫ કલાકે',
        venue: '“શ્રી રંગેશ્વર”',
        address:
          'જી-૫૦૧, વિશ્વનાથ સોપાન, મહેર હોમ્સ-૧ ની સામે, ક્લબ ઓ-૭ પાસે, શેલા, અમદાવાદ-૩૮૦૦૫૮.',
        illustrationSrc: asset('assets/events/baraat.svg'),
        illustrationAlt: 'જાન પ્રસ્થાન બારાત ચિત્ર',
        decorKind: 'baraat',
        floralVineSrc: asset('assets/florals/floral-vine-blossoms.webp'),
      },
      {
        id: 'hastmelap',
        name: '॥ હસ્તમેળાપ ॥',
        date: 'તા. ૧૫-૨-૨૦૨૭, સોમવાર',
        samvatNote: 'સંવત ૨૦૮૩, મહા સુદ ૯',
        time: 'સાંજે ૬.૩૦ કલાકે',
        venue: '“સ્મૃતિ વાટિકા” પાર્ટી પ્લોટ',
        address:
          'મુક્તજીવન સ્વામીબાપા સ્મૃતિ મંદિરની બાજુમાં, ઘોડાસર કેનાલ રોડ, ઘોડાસર, અમદાવાદ-૩૮૦ ૦૦૮.',
        illustrationSrc: asset('assets/events/hasta-melap.svg'),
        illustrationAlt: 'હસ્તમેળાપ ચિત્ર',
        decorKind: 'hasta-melap',
        floralVineSrc: asset('assets/florals/floral-vine-bridal-roses.webp'),
      },
    ],
    venuesTitle: 'શુભ સ્થળ',
    venues: [
      {
        id: 'wedding-venue',
        label: '',
        name: '“સ્મૃતિ વાટિકા” પાર્ટી પ્લોટ',
        address:
          'મુક્તજીવન સ્વામીબાપા સ્મૃતિ મંદિરની બાજુમાં, ઘોડાસર કેનાલ રોડ, ઘોડાસર, અમદાવાદ-૩૮૦ ૦૦૮.',
        mapsUrl: 'https://maps.app.goo.gl/botvMusBjNqJtyhG6',
        mapsLabel: 'નકશામાં જુઓ',
      },
    ],
    reception: {
      title: '॥ સત્કાર સમારંભ ॥',
      eyebrow: '॥ શ્રી ગોવિંદ માધવ પ્રસન્નોસ્તુ ॥',
      introPrefix: 'ધરતીના ખોળે માનવ ઉપવનમાં પાંગરતા બે મહેકતાં પુષ્પો એટલે',
      coupleLine: 'મેઘ & દર્શી',
      introSuffix:
        'એક જીવ બનેલા બંને વ્હાલસોયાને અંતરના આશીર્વાદ આપવા આગ્રહભર્યુ આમંત્રણ પાઠવીએ છીએ. તો આપ સહપરિવાર પધારી શોભામાં અભિવૃદ્ધિ કરશોજી.',
      date: 'તા. ૧૬-૨-૨૦૨૭ મંગળવાર',
      time: 'સાંજે ૭.૦૦ કલાકથી આપના આગમન સુધી',
      venueLabel: '॥ શુભ સ્થળ ॥',
      venue: 'શ્રી ગંગોત્રી ગ્રીન્સ પાર્ટી પ્લોટલોન,',
      address:
        'માઇકા કોલેજ પાસે, મધર ટેરેસા સ્કુલ નજીક, શેલા-તેલાવ રોડ, શેલા, અમદાવાદ-૩૮૦ ૦૫૮.',
      mapsUrl: 'https://maps.app.goo.gl/mbHa7KHdzDDU2vQM8',
      mapsLabel: 'નકશામાં જુઓ',
      hostsLabel: 'નિમંત્રક :',
      hosts: ['ફાલ્ગુન મહેશકુમાર જાની', 'ભાવના ફાલ્ગુન જાની'],
      qrLocationNote: 'સ્થળ QR / નકશાની લિંક : [NEEDS CONFIRMATION]',
    },
    family: {
      eyebrow: 'પરિવાર પરિચય',
      title: 'સ્નેહીજન અને નિમંત્રક',
      groups: [
        {
          heading: '॥ અંતરિક્ષાશિષ ॥',
          layout: 'stack',
          names: [
            'દેવશંકર ત્રિભોવનદાસ જાની',
            'હીરાલક્ષ્મી દેવશંકર જાની',
            'મહેશકુમાર દેવશંકર જાની',
          ],
        },
        {
          heading: '॥ સ્વાગતોત્સુક ॥',
          layout: 'two-col',
          names: [
            'કલ્પના મહેશકુમાર જાની',
            'વૃષ્ટિ ફાલ્ગુન જાની',
            'નેહલ મહેશકુમાર જાની',
            'વૃષિકા નેહલ જાની',
            'ધારા નેહલ જાની',
            'મોહિત નેહલ જાની',
          ],
        },
      ],
      nimantrakLabel: 'નિમંત્રક :',
      nimantrak: ['મહેશકુમાર દેવશંકર જાની', 'ફાલ્ગુન મહેશકુમાર જાની'],
      residence:
        '“શ્રી રંગેશ્વર”, જી-૫૦૧, વિશ્વનાથ સોપાન, મહેર હોમ્સ-૧ ની સામે, ક્લબ ઓ-૭ પાસે, શેલા, અમદાવાદ-૩૮૦૦૫૮.',
      phonesLabel: 'મો. :',
      phones: '૯૦૮૧૮૧૭૪૭૬, ૯૯૨૪૩૮૦૦૮૦',
      waitingTitle: 'આપ આવો જ છો...',
      waitingSubtitle: 'આપના આગમનની પ્રતિક્ષામાં,',
      waitingFamily: 'કલ્પનાબેન મહેશકુમાર જાની પરિવાર',
    },
    scrollCueLabel: 'આમંત્રણ આગળ વાંચો',
    scrollOpenPrompt: 'કંકોત્રી ખોલવા અહીં સ્પર્શ કરો',
    calendarHint: 'કૅલેન્ડરમાં ઉમેરવા તારીખ પર સ્પર્શ કરો',
    calendarGoogleSavedHint: 'Google Calendar ખૂલી ગયું છે',
    calendarAppleSavedHint: 'Apple Calendar ખૂલી ગયું છે',
    assets: buildSharedAssets(assetBase),
  };
}
