import { latest, type Indicator, type IndicatorData, type Unit } from './indicators';
import raw from './trivia.json';

/**
 * Curiosity layers for God mode: Nobel laureates, chocolate, Eurovision, the NFL and Olympic medals.
 * Snapshot in trivia.json (gathered by hand from the sources it names). Each has a "per capita"
 * twin, made here by dividing by the latest World Bank population.
 */
export type TriviaKey = 'nobel' | 'chocolate' | 'eurovision' | 'nfl' | 'olympics';
export type Confidence = 'official' | 'computed' | 'estimate';

interface Snapshot {
  source: { name: string; url: string };
  year: number;
  confidence: Confidence;
  note: string;
  values: Record<string, number>;
}

interface TriviaDef {
  label: string;
  unit: Unit;
  perCapitaLabel: string;
  perCapitaUnit: Unit;
  /** Countries missing from the list truly have none (no medals, no wins), rather than no data */
  absentIsNone: boolean;
  /** The snapshot holds kg per person, so the total is that times the population */
  storedPerPerson?: boolean;
  /** A country shown apart from the scale, with a line of its own */
  home?: { iso3: string; title: string; text: string };
}

export const TRIVIA: Record<TriviaKey, TriviaDef> = {
  nobel: { label: 'Nobel laureates', unit: 'count', perCapitaLabel: 'Nobel laureates per million people', perCapitaUnit: 'perMillion', absentIsNone: true },
  chocolate: { label: 'Chocolate eaten per year', unit: 'tonnes', perCapitaLabel: 'Chocolate eaten per person, per year', perCapitaUnit: 'kgPerPerson', absentIsNone: false, storedPerPerson: true },
  eurovision: { label: 'Eurovision wins', unit: 'count', perCapitaLabel: 'Eurovision wins per million people', perCapitaUnit: 'perMillion', absentIsNone: true },
  nfl: {
    label: 'NFL players born here', unit: 'count', perCapitaLabel: 'NFL players born here, per million people', perCapitaUnit: 'perMillion', absentIsNone: false,
    home: { iso3: 'USA', title: 'Home of the NFL', text: 'Nearly every player was born here' },
  },
  olympics: { label: 'Olympic medals', unit: 'count', perCapitaLabel: 'Olympic medals per million people', perCapitaUnit: 'perMillion', absentIsNone: true },
};

const SNAPSHOTS = raw as Record<TriviaKey, Snapshot>;
export const isTrivia = (k: string): k is TriviaKey => k in TRIVIA;
export const triviaSnapshot = (k: TriviaKey) => SNAPSHOTS[k];

/** A layer key: an indicator, a trivia layer, or a trivia layer per capita ("nobel/pc"). */
export const layerKey = (mode: string, perCapita: boolean) => (perCapita && isTrivia(mode) ? `${mode}/pc` : mode);

const built = new WeakMap<IndicatorData, Map<string, Indicator>>();

/** The indicator behind a layer key, building trivia layers from the snapshot on first use. */
export function layerIndicator(data: IndicatorData, key: string): Indicator | undefined {
  if (data.indicators[key]) return data.indicators[key];
  const [mode, pc] = key.split('/');
  if (!isTrivia(mode)) return undefined;
  let cache = built.get(data);
  if (!cache) built.set(data, (cache = new Map()));
  const hit = cache.get(key);
  if (hit) return hit;

  const def = TRIVIA[mode];
  const snap = SNAPSHOTS[mode];
  const pop = (iso: string) => latest(data.indicators.population?.series[iso])?.[1];
  const series: Indicator['series'] = {};
  const put = (iso: string, v: number | undefined) => {
    if (v !== undefined && Number.isFinite(v)) series[iso] = [[snap.year, v]];
  };
  const isos = def.absentIsNone ? [...new Set([...Object.keys(data.countries), ...Object.keys(snap.values)])] : Object.keys(snap.values);
  for (const iso of isos) {
    const v = snap.values[iso] ?? 0;
    const p = pop(iso);
    if (def.storedPerPerson) put(iso, pc ? v : p && v * p / 1000);
    else put(iso, pc ? (p ? (v / p) * 1e6 : undefined) : v);
  }
  const ind: Indicator = {
    label: pc ? def.perCapitaLabel : def.label,
    unit: pc ? def.perCapitaUnit : def.unit,
    group: 'Curiosities',
    source: snap.source,
    series,
  };
  cache.set(key, ind);
  return ind;
}
