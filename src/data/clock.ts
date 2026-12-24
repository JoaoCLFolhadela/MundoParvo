import zones from './generated/zones.json';

/**
 * Local time and UTC offset of a country, from its IANA time zones (`npm run zones`; the capital's zone
 * comes first). The browser's own time zone data works out each zone's offset and summer time on the day.
 */
const ZONES = zones as Record<string, string[]>;

export interface Clock {
  /** "14:05" in the capital */
  time: string;
  /** "UTC+1", "UTC+5:30", "UTC−3"; shown only in the detail, never beside the time */
  offset: string;
  /** One or two plain sentences for hover/tap */
  detail: string;
}

/** Minutes east of UTC for a zone at a given moment. */
function offsetMinutes(tz: string, at: Date): number {
  const name = new Intl.DateTimeFormat('en-GB', { timeZone: tz, timeZoneName: 'longOffset' })
    .formatToParts(at)
    .find((p) => p.type === 'timeZoneName')?.value ?? 'GMT';
  const m = name.match(/([+-−])(\d{2}):?(\d{2})?/);
  if (!m) return 0;
  return (m[1] === '+' ? 1 : -1) * (Number(m[2]) * 60 + Number(m[3] ?? 0));
}

export function formatOffset(min: number): string {
  const h = Math.floor(Math.abs(min) / 60);
  const m = Math.abs(min) % 60;
  return `UTC${min < 0 ? '−' : '+'}${h}${m ? `:${String(m).padStart(2, '0')}` : ''}`;
}

/** "America/Indiana/Vevay" → "Vevay" */
const place = (tz: string) => tz.split('/').pop()!.replace(/_/g, ' ');

export function clockFor(id: string, name: string, capital?: string, at = new Date()): Clock | null {
  const list = ZONES[id];
  if (!list?.length) return null;
  const main = list[0];
  const now = offsetMinutes(main, at);
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: main, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(at);

  // Summer time: the capital's offset differs between January and July
  const y = at.getUTCFullYear();
  const jan = offsetMinutes(main, new Date(Date.UTC(y, 0, 15)));
  const jul = offsetMinutes(main, new Date(Date.UTC(y, 6, 15)));
  const summer = jan === jul ? '' : now === Math.max(jan, jul)
    ? ` Clocks are on summer time; ${formatOffset(Math.min(jan, jul))} the rest of the year.`
    : ` Clocks move to ${formatOffset(Math.max(jan, jul))} for summer.`;

  // Distinct offsets across the country right now, each with one place it covers
  const byOffset = new Map<number, string>();
  for (const tz of list) {
    const o = offsetMinutes(tz, at);
    if (!byOffset.has(o)) byOffset.set(o, place(tz));
  }
  const offsets = [...byOffset.keys()].sort((a, b) => a - b);
  const spread = offsets.length > 1
    ? ` ${name} spans ${offsets.length} time zones: ${formatOffset(offsets[0])} (${byOffset.get(offsets[0])}) to ${formatOffset(offsets.at(-1)!)} (${byOffset.get(offsets.at(-1)!)}).`
    : summer ? '' : ' One time zone for the whole country, all year.';

  return {
    time,
    offset: formatOffset(now),
    detail: `Time in ${capital ?? 'the capital'}, ${formatOffset(now)}.${summer}${spread}`,
  };
}
