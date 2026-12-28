import raw from './society.json';
import type { CountryProfile, Stat, StatSection } from './types';

/**
 * God mode's society maps (Society and Faith tabs): what the law says, one group per country rather
 * than a number, so each is painted from its own short list of colours.
 * Snapshot in society.json, gathered from the Wikipedia pages it names.
 * Adding one: a snapshot in society.json and an entry in SOCIETY, then a MAP_MODES line.
 */
export type SocietyKey = 'samesex' | 'deathPenalty' | 'religiousFreedom' | 'language';
/** The maps that are also rows of the ledger's Rights section */
const RIGHTS: SocietyKey[] = ['samesex', 'deathPenalty', 'religiousFreedom'];

export interface SocietyClass {
  id: string;
  /** Legend and hover card wording */
  label: string;
  colour: string;
}

interface SocietyDef {
  /** Heading on the hover card and the ledger row */
  label: string;
  /** Kindest to harshest */
  classes: SocietyClass[];
}

export const SOCIETY: Record<SocietyKey, SocietyDef> = {
  samesex: {
    label: 'Same-sex couples',
    classes: [
      { id: 'marriage', label: 'Can marry', colour: '#5d7e45' },
      { id: 'union', label: 'Civil unions', colour: '#a3b57e' },
      { id: 'none', label: 'Not recognised', colour: '#e6dcbd' },
      { id: 'illegal', label: 'Gay sex illegal', colour: '#c48957' },
      { id: 'death', label: 'Punished by death', colour: '#6e2216' },
    ],
  },
  deathPenalty: {
    label: 'Death penalty',
    classes: [
      { id: 'abolished', label: 'Abolished', colour: '#5d7e45' },
      { id: 'wartime', label: 'Only in wartime', colour: '#a3b57e' },
      { id: 'unused', label: 'Unused 10+ years', colour: '#e3c99a' },
      { id: 'used', label: 'In use', colour: '#6e2216' },
    ],
  },
  // One hue family each for the widely shared languages; grey-sand for a language of the country's own
  language: {
    label: 'Main language',
    classes: [
      { id: 'english', label: 'English', colour: '#3f6e96' },
      { id: 'spanish', label: 'Spanish', colour: '#c8803c' },
      { id: 'french', label: 'French', colour: '#7a5a96' },
      { id: 'arabic', label: 'Arabic', colour: '#4f7d46' },
      { id: 'portuguese', label: 'Portuguese', colour: '#9c3b2b' },
      { id: 'russian', label: 'Russian', colour: '#5b8d88' },
      { id: 'german', label: 'German', colour: '#6b5a44' },
      { id: 'chinese', label: 'Chinese', colour: '#d3a92f' },
      { id: 'malay', label: 'Malay', colour: '#c46b7c' },
      { id: 'swahili', label: 'Swahili', colour: '#8fa63f' },
      { id: 'persian', label: 'Persian', colour: '#3d4f7c' },
      { id: 'other', label: 'Its own', colour: '#e6dcbd' },
    ],
  },
  // Pew's Government Restrictions Index, in Pew's own four bands
  religiousFreedom: {
    label: 'Religious freedom',
    classes: [
      { id: 'few', label: 'Few limits', colour: '#5d7e45' },
      { id: 'some', label: 'Some limits', colour: '#a3b57e' },
      { id: 'many', label: 'Many limits', colour: '#c48957' },
      { id: 'severe', label: 'Severe limits', colour: '#6e2216' },
    ],
  },
};

interface Snapshot {
  source: { name: string; url: string };
  /** Month the lists were read, "2026-12" */
  asOf: string;
  confidence: 'official' | 'computed' | 'estimate';
  note: string;
  /** ISO3 → class id */
  values: Record<string, string>;
  /** ISO3 → a short caveat shown under the class */
  notes: Record<string, string>;
}

const SNAPSHOTS = raw as Record<SocietyKey, Snapshot>;

export const isSociety = (k: string): k is SocietyKey => k in SOCIETY;
export const societySnapshot = (k: SocietyKey) => SNAPSHOTS[k];
export const societyYear = (k: SocietyKey) => Number(SNAPSHOTS[k].asOf.slice(0, 4));

/** A country's group on one society map, with its caveat. Undefined where there is no data. */
export function societyOf(k: SocietyKey, iso3: string | undefined) {
  const id = iso3 && SNAPSHOTS[k].values[iso3];
  const cls = id ? SOCIETY[k].classes.find((c) => c.id === id) : undefined;
  return cls && { ...cls, note: SNAPSHOTS[k].notes[iso3!] as string | undefined };
}

/**
 * The ledger's Society tab ends with a "Rights" section built from the same snapshot as the maps,
 * so every country gets it without touching its own folder.
 */
export function rightsSection(iso3: string): StatSection | null {
  const stats: Stat[] = RIGHTS.flatMap((k) => {
    const c = societyOf(k, iso3);
    const snap = SNAPSHOTS[k];
    return c ? [{ label: SOCIETY[k].label, value: c.label, year: snap.asOf.slice(0, 4), note: c.note, confidence: snap.confidence, source: snap.source }] : [];
  });
  return stats.length ? { title: 'Rights', stats } : null;
}

/** The Society tab's sections: the country's own, then Rights. */
export const societySections = (c: CountryProfile): StatSection[] => {
  const rights = rightsSection(c.iso3);
  return rights ? [...c.population, rights] : c.population;
};
