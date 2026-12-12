export interface CalendarEventParams {
  title: string;
  description: string;
  location: string;
  /** UTC start timestamp in YYYYMMDDTHHmmssZ format (e.g. '20270215T130000Z') */
  startUtc: string;
  /** UTC end timestamp in YYYYMMDDTHHmmssZ format (e.g. '20270215T170000Z') */
  endUtc: string;
}

export function isAppleMobileDevice(): boolean {
  if (typeof navigator === 'undefined') {
    return false;
  }
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) {
    return true;
  }
  // iPadOS Safari reports MacIntel with touch points
  return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
}

export function buildGoogleCalendarUrl({
  title,
  description,
  location,
  startUtc,
  endUtc,
}: CalendarEventParams): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startUtc}/${endUtc}`,
    ctz: 'Asia/Kolkata',
    details: description,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent({
  title,
  description,
  location,
  startUtc,
  endUtc,
}: CalendarEventParams): string {
  const uid = `${startUtc}-megh-darshi-wedding@invite`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const escapeIcs = (value: string) =>
    value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Megh Darshi Wedding Invitation//GU//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function openGoogleCalendar(event: CalendarEventParams): void {
  const url = buildGoogleCalendarUrl(event);
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function openAppleCalendar(event: CalendarEventParams): void {
  const ics = buildIcsContent(event);
  if (isAppleMobileDevice()) {
    // Navigating to a text/calendar data URI triggers iOS's native Apple Calendar "Add Event" sheet
    window.location.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
    return;
  }

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'megh-darshi-wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function addToPreferredCalendar(event: CalendarEventParams): 'apple' | 'google' {
  if (isAppleMobileDevice()) {
    openAppleCalendar(event);
    return 'apple';
  }
  openGoogleCalendar(event);
  return 'google';
}
