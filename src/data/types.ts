export type InviteVariant = 'groom' | 'bride' | 'reception' | 'bride-wedding';

export type InviteSectionId =
  | 'hero'
  | 'couple'
  | 'events'
  | 'venue'
  | 'reception'
  | 'story'
  | 'family';

export interface PersonInfo {
  name: string;
  shortName: string;
  parents: string;
  relationLabel: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  date: string;
  samvatNote: string;
  time: string;
  venue: string;
  address: string;
  illustrationSrc: string;
  illustrationAlt: string;
  decorKind:
    | 'ganesha-card'
    | 'mandap'
    | 'grah-shanti'
    | 'baraat'
    | 'hasta-melap'
    | 'mameru'
    | 'bhojan'
    | 'vidai';
  floralVineSrc: string;
}

export interface VenueBlock {
  id: string;
  label: string;
  name: string;
  address: string;
  mapsUrl?: string;
  mapsLabel?: string;
}

export interface CalendarEventData {
  title: string;
  description: string;
  location: string;
  startUtc: string;
  endUtc: string;
}

export interface CeremonyScheduleItem {
  name: string;
  time: string;
}

export interface ReceptionInfo {
  title: string;
  eyebrow: string | string[];
  introPrefix: string;
  coupleLine: string;
  coupleSubtitle?: string;
  introSuffix: string;
  date: string;
  time: string;
  scheduleLabel?: string;
  schedule?: CeremonyScheduleItem[];
  floralVineSrc?: string;
  cardLayout?: 'side-vine' | 'framed';
  venueLabel: string;
  venue: string;
  address: string;
  mapsUrl: string;
  mapsLabel: string;
  hostsLabel: string;
  hosts: string[];
  qrLocationNote?: string;
  calendarEvent?: CalendarEventData;
}

export interface StoryPoemInfo {
  eyebrow?: string | string[];
  title: string;
  stanzas: string[][];
}

export interface FamilyGroup {
  heading: string;
  layout: 'stack' | 'two-col';
  names: string[];
  subtitle?: string;
  closingNote?: string;
}

export interface FamilyInfo {
  eyebrow: string;
  title: string;
  groups: FamilyGroup[];
  nimantrakLabel: string;
  nimantrak: string[];
  residence: string;
  phonesLabel: string;
  phones: string;
  waitingTitle: string;
  waitingSubtitle: string;
  waitingFamily: string;
}

export interface WeddingAssets {
  introVideo: string;
  introPoster: string;
  ganesha: string;
  shreeGaneshayNamah: string;
  hangingBells: string;
  floralGarland: string;
  mandap: string;
  couple: string;
  haldiIllustration: string;
  receptionFloralVine: string;
  petals: string[];
  backgroundMusic?: string;
}

export interface HeroTextConfig {
  title: string;
  leadPersonName: string;
  connectorWord: string;
  partnerPersonName: string;
  locationDisplay: string;
  openInvitationLabel: string;
}

export interface CoupleSectionConfig {
  eyebrow: string;
  title: string;
  poeticQuote: string;
  closingNote?: string;
  entries: [PersonInfo, PersonInfo];
}

export interface WeddingConfig {
  variant: InviteVariant;
  sections: InviteSectionId[];
  invocations: string[];
  hero: HeroTextConfig;
  couple: CoupleSectionConfig;
  weddingDate: string;
  weddingDateDisplay: string;
  weddingCalendarEvent: CalendarEventData;
  city: string;
  ceremoniesTitle: string;
  ceremoniesSwipeHint: string;
  events: WeddingEvent[];
  storyPoem?: StoryPoemInfo;
  venuesTitle: string;
  venues: VenueBlock[];
  reception: ReceptionInfo;
  family: FamilyInfo;
  scrollCueLabel: string;
  scrollOpenPrompt: string;
  musicMuteLabel: string;
  musicUnmuteLabel: string;
  calendarHint: string;
  calendarGoogleSavedHint: string;
  calendarAppleSavedHint: string;
  assets: WeddingAssets;
}
