import { useEffect, useSyncExternalStore } from 'react';

/**
 * Exploration progress and God mode, kept in localStorage.
 * Simple ("observer") mode is the default. After enough exploring the visitor is offered God mode,
 * which shows everything at once. Typing "olympus" anywhere unlocks it early.
 */
export type Mode = 'observer' | 'god';
export type UnlockReason = 'countries' | 'trends' | 'secret';

export interface ExplorerState {
  /** Map ids of the lands opened so far */
  seen: string[];
  /** Ledger tabs read, as "<country id>:<tab>" */
  tabs: string[];
  /** Map layers and pin sets tried, and lands whose fact was read: both earn rank points */
  layers: string[];
  facts: string[];
  /** Days (YYYY-MM-DD) on which a fact of the day was read */
  factDays: string[];
  /** Ids of quiz questions answered right at least once, and the best round */
  correct: string[];
  /** Every quiz question put to the visitor, the latest last: it is what keeps one from coming straight back */
  asked: string[];
  /** What each right answer earned; one missing from here predates question levels */
  worth: Record<string, number>;
  best: number;
  /** Has zoomed all the way out into space, to the oldest light */
  space: boolean;
  /** What has been found out there, as "view:3", "world:mars", "thing:sun", "tab:mars:life", "fall", "icarus" or "ending" */
  found: string[];
  /** No longer written: the first perfect and blank rounds, from before they were counted */
  feats: Record<string, number>;
  /** Quiz rounds finished without a right answer */
  blanks: number;
  /** Quiz answers got wrong or left to run out, all told */
  misses: number;
  /** Questions got wrong and not yet won back, and those since answered right: each is learnt once */
  missed: string[];
  learned: string[];
  /** What each perfect quiz round was worth, in the order they were won */
  perfects: number[];
  /** Map pins whose card has been read, as kind:name */
  pins: string[];
  /** Badge sets finished, by id: they keep ornate gold when more is added */
  full: string[];
  /** How many times the trends window was opened */
  trends: number;
  mode: Mode;
  /** Set once God mode has been earned; Settings offers the choice from then on */
  unlockedBy: UnlockReason | null;
  /** True while the ascension prompt should be shown */
  prompt: boolean;
}

export const UNLOCK_COUNTRIES = 10;
export const UNLOCK_TRENDS = 3;

const KEY = 'mundoparvo.explorer.v1';
const initial: ExplorerState = { seen: [], tabs: [], layers: [], facts: [], factDays: [], correct: [], asked: [], worth: {}, best: 0, space: false, found: [], feats: {}, perfects: [], blanks: 0, misses: 0, missed: [], learned: [], pins: [], full: [], trends: 0, mode: 'observer', unlockedBy: null, prompt: false };

function load(): ExplorerState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial;
    const kept: ExplorerState = { ...initial, ...JSON.parse(raw), prompt: false };
    // A perfect round from before they were counted one by one still counts
    if (!kept.perfects.length && ('perfect' in kept.feats || kept.best >= 10)) kept.perfects = [kept.feats.perfect ?? 100];
    if (!kept.blanks && 'blank' in kept.feats) kept.blanks = 1;
    return kept;
  } catch {
    return initial;
  }
}

let state = load();
const listeners = new Set<() => void>();

function set(next: Partial<ExplorerState>) {
  state = { ...state, ...next };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* private mode: progress lasts for this visit only */
  }
  listeners.forEach((l) => l());
}

/** Offers God mode the first time a threshold is crossed. */
function checkUnlock() {
  if (state.unlockedBy) return;
  if (state.seen.length >= UNLOCK_COUNTRIES) set({ unlockedBy: 'countries', prompt: true });
  else if (state.trends >= UNLOCK_TRENDS) set({ unlockedBy: 'trends', prompt: true });
}

export const explorer = {
  get: () => state,
  recordCountry(id: string) {
    if (!state.seen.includes(id)) set({ seen: [...state.seen, id] });
    checkUnlock();
  },
  recordTab(id: string, tab: string) {
    const key = `${id}:${tab}`;
    if (!state.tabs.includes(key)) set({ tabs: [...state.tabs, key] });
  },
  recordLayer(layer: string) {
    if (!state.layers.includes(layer)) set({ layers: [...state.layers, layer] });
  },
  recordFact(id: string) {
    if (!state.facts.includes(id)) set({ facts: [...state.facts, id] });
    // The local calendar day, as the fact itself changes at local midnight
    const day = new Date().toLocaleDateString('en-CA');
    if (!state.factDays.includes(day)) set({ factDays: [...state.factDays, day] });
  },
  /**
   * A right answer, returning what it earned. Each question counts once, except that one learnt from a
   * mistake (missed, then answered right) counts double from then on.
   */
  recordAnswer(question: string, worth: number) {
    const learnt = state.missed.includes(question);
    const won = state.correct.includes(question);
    // Answers from before questions had levels have no worth of their own
    const had = won ? state.worth[question] ?? 10 : 0;
    const now = learnt ? 2 * worth : won ? had : worth;
    if (learnt) set({ missed: state.missed.filter((q) => q !== question), learned: [...state.learned, question] });
    if (!won || now !== had) set({ correct: won ? state.correct : [...state.correct, question], worth: { ...state.worth, [question]: now } });
    return { earned: now - had, learnt };
  },
  recordAsked(question: string) {
    set({ asked: [...state.asked.filter((q) => q !== question), question] });
  },
  recordRound(score: number) {
    if (score > state.best) set({ best: score });
  },
  recordMiss(question: string) {
    const fresh = !state.missed.includes(question) && !state.learned.includes(question);
    set({ misses: state.misses + 1, missed: fresh ? [...state.missed, question] : state.missed });
  },
  recordBlank() {
    set({ blanks: state.blanks + 1 });
  },
  recordPerfect(worth: number) {
    set({ perfects: [...state.perfects, worth] });
  },
  recordPin(key: string) {
    if (!state.pins.includes(key)) set({ pins: [...state.pins, key] });
  },
  recordFull(ids: string[]) {
    const fresh = ids.filter((id) => !state.full.includes(id));
    if (fresh.length) set({ full: [...state.full, ...fresh] });
  },
  recordSpace() {
    if (!state.space) set({ space: true });
  },
  foundSoFar: () => state.found,
  /** True if this is the first time */
  recordFound(key: string) {
    if (state.found.includes(key)) return false;
    set({ found: [...state.found, key] });
    return true;
  },
  recordTrends() {
    set({ trends: state.trends + 1 });
    checkUnlock();
  },
  /** The hidden shortcut: always shows the prompt, even if it was declined before. */
  secret() {
    if (state.mode === 'god') return;
    set({ unlockedBy: state.unlockedBy ?? 'secret', prompt: true });
  },
  ascend: () => set({ mode: 'god', prompt: false }),
  decline: () => set({ prompt: false }),
  setMode: (mode: Mode) => set({ mode }),
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useExplorer(): ExplorerState {
  return useSyncExternalStore(subscribe, () => state);
}

export const useGodMode = () => useExplorer().mode === 'god';

/** How long a hover card must stay open to count, so a mouse sweeping the map earns nothing */
const READ_MS = 2000;

/** Counts a pin as read: at once when it was pressed, after a moment when only hovered */
export function usePinRead(key: string, pressed: boolean) {
  useEffect(() => {
    if (pressed) {
      explorer.recordPin(key);
      return;
    }
    const t = setTimeout(() => explorer.recordPin(key), READ_MS);
    return () => clearTimeout(t);
  }, [key, pressed]);
}
