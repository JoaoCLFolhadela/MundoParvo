// Fills the ledger rows that come from shared sources (World Bank, Eurostat, UNDP via OWID)
// for any country in one pass, from src/data/generated/ (npm run data, energy, trends).
// Usage: node scripts/scaffold-shared.mjs <ISO3>:<folder-slug> ...   e.g. FRA:france GBR:united-kingdom
// Writes src/data/countries/<slug>/shared.ts: `shared` maps ledger row label -> Stat.
// Country files then use `...shared['GDP']` and only research the rows not listed there.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const read = (file) => JSON.parse(readFileSync(`src/data/generated/${file}.json`, 'utf8')).indicators;
// Every series the app charts, so a ledger row and its chart are the same figure
const data = { indicators: { ...read('indicators'), ...read('energy'), ...read('trends') } };
const dec = (v) => Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const signed = (v) => `${v < 0 ? '−' : '+'}${fmtInt(Math.abs(v))}`;
// Energy figures, written as the Trends window writes them
const twh = (v) => v < 0.1 ? `${Math.round(v * 1000)} GWh` : `${v >= 100 ? fmtInt(v) : v.toFixed(v >= 10 ? 0 : 1)} TWh`;
const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
const big = (n) => n >= 1e12 ? `€${(n / 1e12).toFixed(2)} trillion` : n >= 1e9 ? `€${fmtInt(n / 1e9)} bn` : `€${fmtInt(n / 1e6)} m`;
const ROWS = [
  ['GDP', 'gdp', (v) => big(v)],
  ['GDP per capita', 'gdpPerCapita', (v) => `€${fmtInt(v)}`],
  ['GDP growth', 'gdpGrowth', (v) => `${v.toFixed(1)}%`],
  ['Unemployment', 'unemployment', (v) => `${v.toFixed(1)}%`],
  ['Inflation', 'inflation', (v) => `${v.toFixed(1)}%`],
  ['Exports', 'exports', (v) => `${v.toFixed(1)}% of GDP`],
  ['Public debt', 'debt', (v) => `${v.toFixed(1)}% of GDP`],
  ['Population', 'population', (v) => v >= 1e9 ? `${(v / 1e9).toFixed(2)} billion` : v >= 1e6 ? `${(v / 1e6).toFixed(2)} million` : fmtInt(v)],
  ['Life expectancy', 'lifeExpectancy', (v) => `${v.toFixed(1)} years`],
  ['Human Development Index', 'hdi', (v) => v.toFixed(3)],
  ['Area', 'area', (v) => `${fmtInt(v)} km²`],
  ['Forest cover', 'forest', (v) => `${v.toFixed(1)}% of land`],
  ['Rainfall', 'rain', (v) => `${fmtInt(v)} mm`],
  ['Mean temperature', 'temperature', (v) => `${v < 0 ? '−' : ''}${dec(v)} °C`],
  ['Agricultural land', 'farmland', (v) => `${v.toFixed(1)}% of land`],
  ['Protected land', 'protected', (v) => `${v.toFixed(1)}% of land`],
  ['Budget balance', 'budgetBalance', (v) => `${v < 0 ? '−' : '+'}${dec(v)}% of GDP`],
  ['Births minus deaths', 'naturalChange', signed],
  ['Net migration', 'netMigration', signed],
  ['Born abroad', 'bornAbroad', (v) => `${v.toFixed(1)}%`],
  ['Median age', 'medianAge', (v) => `${v.toFixed(1)} years`],
  ['Minimum wage', 'minimumWage', (v) => `€${fmtInt(v)} / month`],
  ['At risk of poverty', 'poverty', (v) => `${v.toFixed(1)}%`],
  ['Power produced', 'power', twh],
  ['Power per capita', 'powerPerPerson', (v) => `${fmtInt(v)} kWh`],
  ['Renewable electricity', 'renewableShare', (v) => `${v.toFixed(1)}%`],
  ['Energy use per capita', 'energyPerPerson', (v) => `${fmtInt(v)} kWh`],
  ['Power imports', 'powerImports', (v) => v < 0 ? `Net exporter, ${dec(v)}% of use` : `${dec(v)}% of use`],
  // Rows that every country carries even where the source has no figure (NEEDED below)
  ['Military spending', 'military', (v) => `${v.toFixed(1)}% of GDP`],
  ['Education spending', 'education', (v) => `${v.toFixed(1)}% of GDP`],
  ['Health spending', 'health', (v) => `${v.toFixed(1)}% of GDP`, 'Public and private together.'],
  ['CO2 per capita', 'co2', (v) => `${v.toFixed(1)} tonnes`, 'From coal, oil, gas and industry, in one year. Goods made abroad are not counted.'],
  ['Murder rate', 'murder', (v) => `${v.toFixed(1)} per 100,000`, 'People killed on purpose in a year, for every 100,000.'],
  ['Rich–poor gap', 'gap', (v) => `${v.toFixed(1)} times`, 'The richest fifth of people get this many times more than the poorest fifth.'],
  ['House price rise', 'housePrices', (v) => `${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(0)}% since 2015`, 'How much dearer a home has become. Rises in other prices are not taken out.'],
  ['Corruption', 'cleanGovernment', (v) => `${v.toFixed(0)}/100 clean`, 'How free of corruption the public sector is seen to be. 100 is the cleanest.'],
];
const NEEDED = new Set(['military', 'education', 'health', 'co2', 'murder', 'gap', 'housePrices', 'cleanGovernment']);
/** A figure older than this says little about the country today. */
const OLDEST = 2015;
/** Bars drawn from the same series as the map and Trends (`sharedCharts` in shared.ts) */
const { age, indicators: { over65 } } = JSON.parse(readFileSync('src/data/generated/trends.json', 'utf8'));
const { mix } = JSON.parse(readFileSync('src/data/generated/energy.json', 'utf8'));
// Labels and inks as in POWER_SOURCES (src/data/energy.ts)
const POWER = [['coal', 'Coal', '#2f2b28'], ['gas', 'Gas', '#d08a3e'], ['oil', 'Oil', '#7a4a2a'], ['nuclear', 'Nuclear', '#8a64b0'],
  ['hydro', 'Hydro', '#34698c'], ['wind', 'Wind', '#86b8ae'], ['solar', 'Solar', '#e6c04a'], ['bio', 'Bioenergy', '#6e7f37'], ['other', 'Geothermal & other', '#b5473a']];
const round1 = (v) => Math.round(v * 10) / 10;
function charts(iso) {
  const out = {};
  if (age[iso]) {
    const [year, under, mid, over] = age[iso];
    out['Age structure'] = { title: 'Age structure', year: String(year), confidence: 'official',
      source: over65.fills?.[iso]?.source ?? { name: 'World Bank (SP.POP.0014.TO.ZS, 1564, 65UP)', url: 'https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS' },
      segments: [{ label: 'Under 15', value: round1(under), color: '#7da64a' }, { label: '15–64', value: round1(mid), color: '#c98b3a' }, { label: '65+', value: round1(over), color: '#8c3b2e' }] };
  }
  const m = mix.countries[iso];
  if (m) {
    out['Where power comes from'] = { title: 'Where power comes from', pie: true, year: String(m.year), confidence: 'official', source: mix.source,
      segments: POWER.map(([id, label, color]) => ({ label, value: round1(m[id]), color })).filter((s) => s.value > 0).sort((a, b) => b.value - a.value) };
  }
  return out;
}
for (const arg of process.argv.slice(2)) {
  const [iso, slug] = arg.split(':');
  const out = {};
  for (const [label, key, fmt, note] of ROWS) {
    const ind = data.indicators[key];
    const s = ind?.series[iso];
    if (NEEDED.has(key) && !(s?.at(-1)?.[0] >= OLDEST)) {
      out[label] = { label, value: 'No comparable figure', confidence: 'unavailable' };
      continue;
    }
    if (!s?.length) continue;
    const [year, v] = s[s.length - 1];
    const own = ind.fills?.[iso];
    out[label] = { label, indicator: key, value: fmt(v), year: own?.year ?? (key === 'rain' ? 'Long-term' : String(year)), confidence: 'official', ...(note && { note }),
      source: own?.source ?? { name: ind.source.name, url: ind.source.url } };
  }
  mkdirSync(`src/data/countries/${slug}`, { recursive: true });
  writeFileSync(`src/data/countries/${slug}/shared.ts`,
    `// Generated by scripts/scaffold-shared.mjs from src/data/generated/. Do not edit by hand.\n` +
    `import type { ShareBar, Stat } from '../../types';\n\nexport const shared: Record<string, Stat> = ${JSON.stringify(out, null, 2)};\n` +
    `\nexport const sharedCharts: Record<string, ShareBar> = ${JSON.stringify(charts(iso), null, 2)};\n`);
  console.log(`${iso} ${slug}: ${Object.keys(out).length}/${ROWS.length} shared rows`);
}
