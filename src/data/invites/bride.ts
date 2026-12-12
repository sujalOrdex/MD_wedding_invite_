import { buildSharedAssets, prefixAsset } from '../assets';
import type { WeddingConfig } from '../types';

export function createBrideWedding(assetBase = './'): WeddingConfig {
  const asset = (p: string) => prefixAsset(p, assetBase);

  return {
    variant: 'bride',
    // Bride invitation omits Reception as requested
    sections: ['hero', 'couple', 'events', 'venue', 'story', 'family'],
    invocations: [
      '॥ શ્રી હિંગળાજ પ્રસન્નોસ્તુ ॥',
      '॥ શ્રી ગણેશાય નમઃ ॥',
      '॥ જય શ્રી સ્વામિનારાયણ ॥',
    ],
    hero: {
      title: '॥ વિવાહ સંસ્કાર ॥',
      leadPersonName: 'ચિ. દર્શી',
      connectorWord: 'સંગ',
      partnerPersonName: 'ચિ. મેઘકુમાર',
      locationDisplay: 'સ્મૃતિ વાટિકા, ઘોડાસર, અમદાવાદ',
      openInvitationLabel: 'કંકોત્રી ખોલો',
    },
    couple: {
      eyebrow: '॥ વિવાહ સંસ્કાર ॥',
      title: 'દર્શી & મેઘકુમાર',
      poeticQuote:
        '“હજુ ગઇ કાલ સુધી... અમારા આંગણાનો ટહુકો થઇને મહેંકતી, અમારા બાગનું પારિજાતનું ફૂલ થઇને ટપકી પડતી, ઘરને ખણખણતા હાસ્યથી ભરી દેતી... અમારી લાડલી હવે... સ્વામિનારાયણ ભગવાનની અસીમ કૃપાથી કોઇના તુલસીક્યારાનો દીવો થઇને જગમગશે... કોઇના પાણિયારે એની ચુડી જ્યારે રણકશે ત્યારે... અમારૂં આંગણું સુનું થઇ જશે... ઉભરાઇ ઉઠશે અમારી આંખો હર્ષાશ્રુથી... અમને કન્યાદાનનું પુણ્ય મળશે અને એના મંગલ પરિણયમાં અમારી હોંશ અને તમારી હાજરી એટલે જાણે સોનામાં સુગંધ... સ્નેહ અને સંસ્કારના સથવારે સિંચાયેલી...”',
      closingNote:
        'સાથે વિ.સં. ૨૦૮૩ના મહા સુદ ૯ સોમવાર તા. ૧૫-૨-૨૦૨૭ ના શુભ દિને અરમાનભરી આંખે, શુકનવંતા પાનેતરમાં પિયરયાની યાદને સંઘરી, અગ્નિદેવની સાક્ષીએ પાણીગ્રહણ કરશે. આ મંગલ પરિણયની મંગળઘડીના સાક્ષી બનવા અમો આપને સ્નેહભર્યું નિમંત્રણ પાઠવીએ છીએ. આપની ઉપસ્થિતિ અમારા ઊંબરાનું આભૂષણ બની રહેશે.',
      entries: [
        {
          name: 'ચિ. દર્શી',
          shortName: 'દર્શી',
          parents: 'અ.સૌ. સોનલબેન તથા જીજ્ઞેશભાઇ ભાવસારની સુપુત્રી',
          relationLabel: '',
        },
        {
          name: 'ચિ. મેઘકુમાર',
          shortName: 'મેઘકુમાર',
          parents: 'અ.સૌ. ભાવનાબેન તથા ફાલ્ગુનભાઇ જાનીના સુપુત્ર',
          relationLabel: '',
        },
      ],
    },
    weddingDate: '2027-02-15',
    weddingDateDisplay: 'તા. ૧૫-૨-૨૦૨૭, સોમવાર',
    weddingCalendarEvent: {
      title: '॥ વિવાહ સંસ્કાર ॥ — ચિ. દર્શી સંગ ચિ. મેઘકુમાર',
      description: '॥ હસ્તમેળાપ ॥ • સાંજે ૬.૩૦ કલાકે',
      location:
        'સ્મૃતિ વાટિકા, સ્મૃતિ મંદિરની પાછળ, ચંદ્રલોક બંગ્લોઝની સામે, અર્બન હેલ્થ સેન્ટરની બાજુમાં, કેનાલ રોડ, ઘોડાસર, અમદાવાદ.',
      startUtc: '20270215T130000Z',
      endUtc: '20270215T170000Z',
    },
    city: 'અમદાવાદ',
    ceremoniesTitle: '॥ શુભ માંગલિક અવસરો ॥',
    ceremoniesSwipeHint: 'આગળ જોવા સ્વાઇપ કરો',
    events: [
      {
        id: 'ganesh-sthapana-mandap',
        name: 'ગણેશ સ્થાપના / મંડપ મુહૂર્ત',
        date: 'તા. ૧૪-૨-૨૦૨૭, રવિવાર',
        samvatNote: 'વિ.સં. ૨૦૮૩ના મહા સુદ આઠમ',
        time: 'સવારે ૮.૪૦ કલાકે',
        venue: 'વાસણા પાર્ટી પ્લોટ',
        address:
          'જી.બી. શાહ કોલેજની પાછળ, ટોરેન્ટ પાવર ઓફીસ રોડ, પોલીસ ચોકીની ગલીમાં, વાસણા અમદાવાદ–૩૮૦ ૦૦૭.',
        illustrationSrc: asset('assets/events/ganesha-card.svg'),
        illustrationAlt: 'ગણેશ સ્થાપના અને મંડપ મુહૂર્ત શુભ ચિત્ર',
        decorKind: 'ganesha-card',
        floralVineSrc: asset('assets/florals/floral-vine-lotus-jasmine.webp'),
      },
      {
        id: 'mameru',
        name: 'મામેરુ',
        date: 'તા. ૧૪-૨-૨૦૨૭, રવિવાર',
        samvatNote: 'વિ.સં. ૨૦૮૩ના મહા સુદ આઠમ',
        time: 'સવારે ૧૦.૦૦ કલાકે',
        venue: 'વાસણા પાર્ટી પ્લોટ',
        address:
          'જી.બી. શાહ કોલેજની પાછળ, ટોરેન્ટ પાવર ઓફીસ રોડ, પોલીસ ચોકીની ગલીમાં, વાસણા અમદાવાદ–૩૮૦ ૦૦૭.',
        illustrationSrc: asset('assets/events/mameru.webp'),
        illustrationAlt: 'મામેરુ શુભ ચિત્ર',
        decorKind: 'mameru',
        floralVineSrc: asset('assets/florals/floral-vine-blossoms.webp'),
      },
      {
        id: 'gruh-shanti',
        name: 'ગ્રહશાંતિ',
        date: 'તા. ૧૪-૨-૨૦૨૭, રવિવાર',
        samvatNote: 'વિ.સં. ૨૦૮૩ના મહા સુદ આઠમ',
        time: 'સવારે ૧૧.૦૦ કલાકે',
        venue: 'વાસણા પાર્ટી પ્લોટ',
        address:
          'જી.બી. શાહ કોલેજની પાછળ, ટોરેન્ટ પાવર ઓફીસ રોડ, પોલીસ ચોકીની ગલીમાં, વાસણા અમદાવાદ–૩૮૦ ૦૦૭.',
        illustrationSrc: asset('assets/events/grah-shanti.svg'),
        illustrationAlt: 'ગ્રહશાંતિ કળશ ચિત્ર',
        decorKind: 'grah-shanti',
        floralVineSrc: asset('assets/florals/floral-vine-yellow-roses.webp'),
      },
      {
        id: 'jan-aagaman',
        name: '॥ જાન આગમન ॥',
        date: 'તા. ૧૫-૨-૨૦૨૭, સોમવાર',
        samvatNote: 'વિ.સં. ૨૦૮૩ના મહા સુદ નોમ',
        time: 'બપોરે ૪.૦૦ કલાકે',
        venue: 'સ્મૃતિ વાટિકા',
        address:
          'સ્મૃતિ મંદિરની પાછળ, ચંદ્રલોક બંગ્લોઝની સામે, અર્બન હેલ્થ સેન્ટરની બાજુમાં, કેનાલ રોડ, ઘોડાસર, અમદાવાદ.',
        illustrationSrc: asset('assets/events/baraat.svg'),
        illustrationAlt: 'જાન આગમન ચિત્ર',
        decorKind: 'baraat',
        floralVineSrc: asset('assets/florals/floral-vine-blossoms.webp'),
      },
      {
        id: 'hastmelap',
        name: '॥ હસ્તમેળાપ ॥',
        date: 'તા. ૧૫-૨-૨૦૨૭, સોમવાર',
        samvatNote: 'વિ.સં. ૨૦૮૩ના મહા સુદ નોમ',
        time: 'સાંજે ૬.૩૦ કલાકે',
        venue: 'સ્મૃતિ વાટિકા',
        address:
          'સ્મૃતિ મંદિરની પાછળ, ચંદ્રલોક બંગ્લોઝની સામે, અર્બન હેલ્થ સેન્ટરની બાજુમાં, કેનાલ રોડ, ઘોડાસર, અમદાવાદ.',
        illustrationSrc: asset('assets/events/hasta-melap.svg'),
        illustrationAlt: 'હસ્તમેળાપ ચિત્ર',
        decorKind: 'hasta-melap',
        floralVineSrc: asset('assets/florals/floral-vine-bridal-roses.webp'),
      },
      {
        id: 'swaruchi-bhojan',
        name: '॥ સ્વરૂચિ ભોજન ॥',
        date: 'તા. ૧૫-૨-૨૦૨૭, સોમવાર',
        samvatNote: 'વિ.સં. ૨૦૮૩ના મહા સુદ નોમ',
        time: 'સાંજે ૭.૦૦ કલાકે',
        venue: 'સ્મૃતિ વાટિકા',
        address:
          'સ્મૃતિ મંદિરની પાછળ, ચંદ્રલોક બંગ્લોઝની સામે, અર્બન હેલ્થ સેન્ટરની બાજુમાં, કેનાલ રોડ, ઘોડાસર, અમદાવાદ.',
        illustrationSrc: asset('assets/events/bhojan.webp'),
        illustrationAlt: 'સ્વરૂચિ ભોજન શુભ ચિત્ર',
        decorKind: 'bhojan',
        floralVineSrc: asset('assets/florals/floral-vine-lavender.webp'),
      },
      {
        id: 'kanya-viday',
        name: '॥ કન્યા વિદાય ॥',
        date: 'તા. ૧૫-૨-૨૦૨૭, સોમવાર',
        samvatNote: 'વિ.સં. ૨૦૮૩ના મહા સુદ નોમ',
        time: 'રાત્રે ૧૧.૩૦ કલાકે',
        venue: 'સ્મૃતિ વાટિકા',
        address:
          'સ્મૃતિ મંદિરની પાછળ, ચંદ્રલોક બંગ્લોઝની સામે, અર્બન હેલ્થ સેન્ટરની બાજુમાં, કેનાલ રોડ, ઘોડાસર, અમદાવાદ.',
        illustrationSrc: asset('assets/events/vidai.webp'),
        illustrationAlt: 'કન્યા વિદાય શુભ ચિત્ર',
        decorKind: 'vidai',
        floralVineSrc: asset('assets/florals/floral-vine-lotus-jasmine.webp'),
      },
    ],
    storyPoem: {
      eyebrow: '॥ હૈયાનો ભાવ ॥',
      title: '॥ અમારી દિકરી ॥',
      stanzas: [
        [
          'જન્મી હતી જ્યારે તે અમારા ઘરમાં,',
          'અમારી એક મોટી ઈચ્છા પુરી થઇ ગઈ.',
          'ઈચ્છાઓ ઘણી બાકી હતી તેના માટે,',
          'પણ જોત જોતામાં દિકરી મોટી થઇ ગઈ.',
        ],
        [
          'બાળપણ તેનું વીતતું ગયું,',
          'અને તે કોલેજ જવા જેવી થઇ ગઈ.',
          'ક્યારે સરકી ગયો સમય હાથમાંથી,',
          'ખબર ના પડી કે દિકરી મોટી થઇ ગઈ.',
        ],
        [
          'વિશ્વાસ છે, જ્યારે કહીશ વેવાઈને,',
          'અમારી દિકરી તમારા ઘરની શોભા થઇ ગઈ.',
          'વેવાઈ હસતા કહેશે, કે તે ફક્ત શોભા નથી,',
          'પણ મારા ઘરની હવે દિકરી થઇ ગઈ.',
        ],
        [
          'નહિ છોડતા આ મોકો તમે,',
          'જો દિકરી તમારી હજી કોઈની નથી થઇ ગઈ.',
          'વિતાવજો સમય સાથે,',
          'નહિ તો ખબર નહિ પડે કે,',
          'ક્યારે દિકરી મોટી થઇ ગઈ...',
        ],
      ],
    },
    venuesTitle: 'શુભ સ્થળ',
    venues: [
      {
        id: 'vasna-venue',
        label: 'તા. ૧૪-૨-૨૦૨૭ ના પ્રસંગોનું સ્થળ :',
        name: 'વાસણા પાર્ટી પ્લોટ',
        address:
          'જી.બી. શાહ કોલેજની પાછળ, ટોરેન્ટ પાવર ઓફીસ રોડ, પોલીસ ચોકીની ગલીમાં, વાસણા અમદાવાદ–૩૮૦ ૦૦૭.',
        mapsUrl: 'https://maps.app.goo.gl/wmQJ3NCqhetUhd1SA',
        mapsLabel: 'નકશામાં જુઓ',
      },
      {
        id: 'wedding-venue',
        label: '॥ લગ્ન સ્થળ ॥',
        name: 'સ્મૃતિ વાટિકા',
        address:
          'સ્મૃતિ મંદિરની પાછળ, ચંદ્રલોક બંગ્લોઝની સામે, અર્બન હેલ્થ સેન્ટરની બાજુમાં, કેનાલ રોડ, ઘોડાસર, અમદાવાદ.',
        mapsUrl: 'https://maps.app.goo.gl/botvMusBjNqJtyhG6',
        mapsLabel: 'નકશામાં જુઓ',
      },
    ],
    reception: {
      title: '',
      eyebrow: '',
      introPrefix: '',
      coupleLine: '',
      introSuffix: '',
      date: '',
      time: '',
      venueLabel: '',
      venue: '',
      address: '',
      mapsUrl: '',
      mapsLabel: '',
      hostsLabel: '',
      hosts: [],
    },
    family: {
      eyebrow: 'પરિવાર પરિચય',
      title: '॥\u00A0હૈયાના હેતથી આવકારતા સ્નેહીજનો\u00A0॥',
      groups: [
        {
          heading: 'સ્નેહીજનો',
          layout: 'two-col',
          names: [
            'અ.નિ. નરેશભાઇ રામકૃષ્ણ ભાવસાર',
            'ગં.સ્વ. અલકાબેન નરેશભાઇ ભાવસાર',
            'ભૂમિ રાજકુમાર ભાવસાર',
            'રાજકુમાર વિજયભાઇ ભાવસાર',
          ],
        },
        {
          heading: 'ચિ. દર્શી ના મામેરાની રૂડી છાબડી લઇ પધારશે...',
          layout: 'stack',
          names: [
            'ઢબુકતા ઢોલ અને સુરની શરણાઈ થકી... આનંદની સીમા પાર કરી રોમ રોમ પ્રિત સાથે... બહેનના આંગણે અવસર આવ્યો અનેરો... ચાલો રૂડા મામેરા શોભાવીએ...',
          ],
          closingNote: '(અ.નિ. અશ્વિનભાઇ લાલભાઇ ભાવસાર પરિવાર)',
        },
        {
          heading: 'મીઠો ટહુકો',
          layout: 'stack',
          names: [
            'છલકતે હૈયે લેશે વિદાય માસી / બેની અમારી... મીઠી યાદ આવશે તારી... ત્યારે ભીંજાશે આંખલડી અમારી... સંસારના સઘળા સુખ મળે તને... એવી અંતરની આરજુ અમારી...',
          ],
          closingNote: 'ધાની, નિરવા',
        },
      ],
      nimantrakLabel: 'નિમંત્રક :',
      nimantrak: ['જીજ્ઞેશભાઇ નરેશભાઇ ભાવસાર'],
      residence:
        'ઈ-૮, કોમલ એન્કલેવ, નવનીત વિદ્યાલક્ષ્મી ભવનની બાજુમાં, પી.ટી. કોલેજ રોડ, શાંતિવન, પાલડી, અમદાવાદ–૭.',
      phonesLabel: 'મો.',
      phones: '૯૩૨૮૨૮૪૪૨૮, ૭૮૭૮૫૮૮૬૬૪',
      waitingTitle: 'આપ આવો જ છો...',
      waitingSubtitle: 'આપના આગમનની પ્રતિક્ષામાં,',
      waitingFamily: 'ભાવસાર પરિવાર',
    },
    scrollCueLabel: 'આમંત્રણ આગળ વાંચો',
    scrollOpenPrompt: 'કંકોત્રી ખોલવા અહીં સ્પર્શ કરો',
    musicMuteLabel: 'સંગીત બંધ કરો',
    musicUnmuteLabel: 'સંગીત ચાલુ કરો',
    calendarHint: 'કૅલેન્ડરમાં ઉમેરવા તારીખ પર સ્પર્શ કરો',
    calendarGoogleSavedHint: 'Google Calendar ખૂલી ગયું છે',
    calendarAppleSavedHint: 'Apple Calendar ખૂલી ગયું છે',
    assets: buildSharedAssets(assetBase),
  };
}
