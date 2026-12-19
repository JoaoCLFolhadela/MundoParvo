/**
 * The name a source is shown under: just its title, e.g. "World Bank", "Eurostat", "Brussels Times".
 * Data files keep the full citation (dataset codes, dates, "via ..."), since the link says the rest;
 * this trims it for display:
 *  - drops trailing asides in brackets: "Eurostat (gov_10dd_edpt1)" → "Eurostat"
 *    (brackets inside a name stay: "Criminal Law (Suicide) Act 1993")
 *  - keeps what comes before the first ":", ",", ";" or " via ":
 *    "Brussels Times: Fitch maintains …" → "Brussels Times", "INE via RTP" → "INE"
 */
export function sourceTitle(name: string): string {
  const bare = name.replace(/\s*\([^()]*\)(?=\s*(?:$|[,:;]|via\b))/g, '');
  const cut = bare.search(/[:,;]\s|\s+via\s/);
  return (cut > 0 ? bare.slice(0, cut) : bare).trim();
}
