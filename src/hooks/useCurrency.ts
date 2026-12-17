import { useSyncExternalStore } from 'react';
import { useIndicators } from './useIndicators';

/**
 * Money is shown in euros. Next to it, a small "in your money" conversion in the visitor's
 * own currency, guessed from the browser's language region (e.g. pt-BR → Brazilian real).
 * No location lookup is made. The visitor can pick another currency, or euros only.
 */
const KEY = 'mundoparvo.currency.v1';

function stored(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

let choice = stored();
const listeners = new Set<() => void>();

export function setCurrency(code: string) {
  choice = code;
  try {
    localStorage.setItem(KEY, code);
  } catch {
    /* private mode: keep it for this visit only */
  }
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

/** The country part of the browser's languages, e.g. 'BR' for 'pt-BR'. */
function browserRegions(): string[] {
  if (typeof navigator === 'undefined') return [];
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  return langs
    .map((l) => {
      try {
        return new Intl.Locale(l).maximize().region;
      } catch {
        return undefined;
      }
    })
    .filter((r): r is string => Boolean(r));
}

export interface Currency {
  code: string;
  /** Units of this currency per euro */
  rate: number;
  year: number;
  source: { name: string; url: string };
}

/** The visitor's currency, guessed or chosen. EUR when nothing better is known. */
export function useCurrency(): { current: Currency | null; codes: string[]; detected: string } {
  const picked = useSyncExternalStore(subscribe, () => choice, () => null);
  const fx = useIndicators()?.fx;
  if (!fx) return { current: null, codes: [], detected: 'EUR' };
  const detected = browserRegions().map((r) => fx.currencyByRegion[r]).find(Boolean) ?? 'EUR';
  const code = picked && fx.rates[picked] ? picked : detected;
  return {
    current: { code, rate: fx.rates[code], year: fx.rateYear[code] ?? fx.year, source: fx.source },
    codes: Object.keys(fx.rates).sort(),
    detected,
  };
}
