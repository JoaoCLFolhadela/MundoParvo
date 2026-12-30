# Mundo Parvo — Atlas of Nations

A simple, game-styled world map for checking up-to-date country statistics.
Click a country to open its ledger with five sections: **Economy**, **Politics**, **Society**, **Land** (geography) and **Culture**, plus a **Fact of the day** that changes daily.

Countries not yet charted open an "uncharted" ledger for now.

## Simple first, God mode later

Mundo Parvo shows a little at a time, and every deeper step is one click away:

1. **Glance**: hover a country for a small card (flag, capital, people, wealth per capita, fact of the day).
2. **Summary**: click it; the ledger opens on an overview of headline figures and their world rank.
3. **Detail**: the five tabs hold every row; notes and sources are in the ledger's Sources view.
4. **Deep dive**: the trends window, with charts and world ranks.

**God mode** adds the layer menu: map modes that recolour the world by any indicator, pins and comparisons.
It is offered after 3 countries opened, one of them read in all five tabs and 2 minutes on the page (`src/hooks/useExplorer.ts`), or early by typing `olympus` anywhere.
Once earned, Settings switches between Observer and God; the choice is remembered in the browser.

Zooming out past the whole map leads into space.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## World data, rankings and trends

`npm run data` downloads 1960–latest series for every country (World Bank; public debt from the IMF,
or Eurostat if the IMF API refuses) into `src/data/generated/indicators.json`. The app uses it for:
- the world-rank tag on ledger stats (e.g. "45th of 186"),
- the **Trends** window: indicator list with sparklines, and a chart of the country vs the EU and the world median.

Re-run it to refresh the numbers (behind an HTTPS proxy on Node ≥ 22.21: `NODE_USE_ENV_PROXY=1 npm run data`).

`npm run trends` (after `npm run data`) downloads the extra series: budget balance, migration, median age,
temperature and others. The ledgers show these figures too.

`npm run cities` downloads capitals and major cities (Natural Earth, public domain) into
`src/data/generated/cities.json`; they appear on the map as you zoom in.

`npm run density` downloads Kontur Population 2023 (CC BY 4.0, about 185 MB, cached in `.cache/`)
and draws `public/density/` (a half-size base plus full-size tiles), the "Where people live" layer in God mode, already in the map's
projection. The named belts on top of it (Blue Banana, Taiheiyō Belt...) live in `src/data/density.ts`.

`npm run night` draws `public/night/` (the "Night lights" layer in God mode and on the globe in space) from NASA's
Black Marble 2016 picture. It takes a bigger original as an argument (`npm run night -- BlackMarble_2016_3km.jpg`).

`npm run land` draws `public/climate/` (Köppen–Geiger zones, Beck et al. 2023) and `public/relief/` (heights from
AWS Terrain Tiles, with finer tiles for close up and Natural Earth rivers and lakes as lines in `water.json`). It
downloads about 240 MB into `.cache/` the first time.

`npm run stars` draws `public/stars/sky.png`, the Stargazing layer: ten years of night cloud from ERA5
(contains modified Copernicus Climate Change Service information, about 7 GB read, only the average kept in
`.cache/`) combined with sky glow worked out from NASA's Black Marble 2016 lights.

`npm run energy` downloads electricity and energy series and each country's power mix (Our World in Data,
CC BY 4.0) and the nuclear reactor list (GeoNuclearData, ODbL) into `src/data/generated/energy.json`.

`npm run parties` downloads the party positions behind the Politics tab's Political compass (Chapel Hill
Expert Survey) and matches them to the ledger's parties. Run it after adding or renaming a party.

## Refresh everything

`npm run refresh` runs the fetch scripts that can change (world series, energy, diet, religion), rewrites every
country's `shared.ts`, moves the ledger figures that were copied from a world series, then runs the check and the
gaps report. A source that fails or comes back thin keeps its old data. Add `-- --dry-run` to see what would
change, `-- --geo` for cities, time zones and sea zones, `-- --density` for the population layer. The report is in
`.cache/refresh-report.md`; exit code 0 is clean, 2 means some source was kept old, 1 means the check failed.

It does not research anything: hand-written ledger rows, notes, leaders, companies, laws, photos, curiosities and
map pins stay as they are. The **Refresh data** workflow on GitHub runs it every Monday, or on demand, and
opens a pull request. Nothing reaches the site until that is merged.

## Photos

`node scripts/fetch-photos.mjs` fetches dish, drink, dress and heritage photos from Wikimedia Commons (free licences
only) and wires them in; the commands are at the top of the file. Needs ffmpeg. Wikimedia limits cloud machines
hard, so run it from your own computer.

## Deploy

Pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/pages.yml`).

## Stack

- **Vite + React + TypeScript**: fast dev server, static build you can host anywhere.
- **d3-geo + world-atlas (Natural Earth 1:50m)**: the map is plain SVG, no map service or API key.
- **d3-zoom**: scroll to zoom, drag to pan; the camera flies to the selected country.
- **Cinzel + EB Garamond** (Google Fonts) for the grand-strategy atlas look.

## Data model

Each country is a folder in `src/data/countries/` with one file per section
(`economy.ts`, `politics.ts`, `population.ts`, `culture.ts`, `geography.ts`, `facts.ts`), typed by `src/data/types.ts`:

- `meta.ts`: id (ISO 3166-1 numeric, Portugal = `620`, the id the map uses), names, capital, flag and facts.
  It ships with the map, so keep it small.
- `index.ts`: the ledger sections. Each country's ledger is its own small file that the browser
  fetches only when the country is hovered or opened, so adding countries doesn't slow the first load.

Any folder with both files is charted automatically (`src/data/index.ts` finds them); there is no list to edit.

Every figure carries a `confidence` flag, shown as a coloured seal in the UI:

| Seal | Meaning |
|------|---------|
| green  | `official`: from a statistics office, government or parliament |
| blue   | `computed`: calculated by us from official figures (the formula is in the note) |
| amber  | `estimate`: approximate, still to be verified against a primary source |

…and, where possible, a `source` link and a `year`.

### Every country fills the same ledger

`src/data/ledger.ts` lists the rows every country must show, section by section and in order
(e.g. Territory: Total area, Neighbours, Land border, Coastline, Sea zone (EEZ), Highest point,
Lowest point, Longest river), plus the law topics, temperament axes and minimum list lengths.
`npm run check` compares every country against it and runs before every build, so a country
with a missing, extra or renamed row fails the build. Country-specific detail goes in a row's
`note`, never in a new row. To add a row, add it to the template and fill it for every country.
The check also compares every row the app charts with its series: a different number or year fails the build.

### One source per stat

A stat shows the same number everywhere (ledger, overview, hover card, Trends, map layers, ranks), so a
charted row is always `shared['Label']`, written by `npm run scaffold`, and its `note` never gives a second
figure for the same thing. For each country:

1. **The newest measured figure wins**, whatever its source. Forecasts and projections don't count, and it
   must measure the same thing (same definition, same coverage).
2. Between equally recent figures, the higher tier: Our World in Data; World Bank, IMF, UN, WHO; Eurostat,
   OECD; national statistics offices; sources cited by Wikipedia.

So one ranking can mix sources and years, and every country is ranked on its latest figure. Newer Eurostat
figures are added by the fetch scripts; newer national ones are typed in `scripts/newer.json` and drop out
by themselves once a series catches up. A country the main series lacks is filled the same way (`FILLS` in
`fetch-indicators.mjs`, `fill` in `fetch-trends.mjs`).
A figure that is plainly wrong is left out by year in `DROPPED` in `scripts/newer.mjs`, so a refresh doesn't
bring it back; one worked out from two good series in its place goes in `WORKED_OUT`.

Exceptions (Dec 2026):

- Net migration and born abroad are Eurostat's: the UN's worldwide figures differ widely from official counts.
  They are charted for Europe only, not ranked; other countries keep an official figure in the ledger.
- GDP per capita is World Bank in money, not Our World in Data's purchasing-power version.

### Filling gaps

A country the main series lacks takes the newest figure of the same measure from a second source
(`scripts/second-sources.mjs`, run by the fetch scripts): Our World in Data, the IMF, the figures in
`scripts/found.json`, then the CIA World Factbook's final edition. `found.json` holds what was looked up by
hand or by an agent, with year, source and link: only the publisher or an official body, never an
aggregator, and never a different measure (central government debt for general government, say). Europe-only
stats stay Europe-only. A main source that catches up replaces a filled figure by itself.

`npm run numbers` lists figures that look impossible (`scripts/plausible.mjs`) and what is still missing; the
weekly refresh puts both in its pull request. The refresh cannot search the web, so ask an agent to.

### EU lines

Trends shows the EU-27 as published wherever a source gives a full series. Where none does, `npm run trends`
works it out from the 27 countries: murder rate, happiness and corruption weighted by people, rainfall and
temperature by land area. All 27 count in every year (a missing one is read from its nearest years), and a year
measured for under 90% of the weight is left out. The rich-poor gap and minimum wage have no EU line: an average
of national gaps misses the gaps between countries, and several countries have no national minimum wage.

### Adding a country

1. Copy `src/data/countries/portugal/` to `<country>/` and fill in each section file.
2. Fill `meta.ts`; set `id` to the ISO numeric code (see `node_modules/world-atlas/countries-50m.json`).
   A folder made the old way (everything in `index.ts`) is converted by `node scripts/split-meta.mjs`.
3. Check its national statistics office for figures newer than the downloaded ones (same definition, no
   forecasts) and add them to `scripts/newer.json`, with the year, source name and link.
4. Run `npm run refresh`, which downloads the figures and writes the country's `shared.ts`.
5. Run `npm run check` until it reports that the country matches the ledger template.

## Ideas for next steps

See [IDEAS.md](IDEAS.md).
