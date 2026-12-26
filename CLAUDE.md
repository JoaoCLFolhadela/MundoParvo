# Mundo Parvo: where things are

Read this before opening source files, then open only what your task needs. Vite + React + TypeScript, plain SVG map (d3-geo, d3-zoom), no backend. Run, data refresh, deploy and seals are described in [README.md](README.md).

`src/components/WorldMap.tsx` (~2000 lines), `CountryPanel.tsx` (~1100) and `src/index.css` (~1600) are large: grep for the name below and read that part only.

## The shell

`src/App.tsx` holds the selected country and the open windows. It renders `WorldMap` and `CountryPanel` (the "ledger"), plus Trends, Rank/quiz and Settings windows. Escape closes the top-most one. `src/hooks/useExplorer.ts` holds what the visitor has seen, their rank and Observer/God mode (kept in localStorage). Ranks above Curious Parvo stay shut until space has been zoomed out to its farthest (`SPACE_GATE` in `data/ranks.ts`). A newcomer (nothing stored) gets two one-time hints: `FirstPoints.tsx` on their first points and, via `hooks/spaceHint.ts`, "Keep going" on pulling back to the whole map. A new kind of map pin card calls `usePinRead` so reading it earns its point. On screen, points are called *Sapientia*, always through `components/Sapientia.tsx` (the code still says points).

**World ranks**: Settings can leave microstates out (`data/tiny.ts`, `hooks/useUncounted.ts`). Anything that works out a rank takes that set.

**Search and links**: `components/CountrySearch.tsx` (top bar) matches names from `data/nations.ts` (every land on the map, charted or not). A pick reaches `WorldMap` as `find` and acts like a press on that country. The camera (`flyTo`) frames the mainland when the rest is small. `hooks/useCountryLink.ts` keeps the address in step with the open ledger and tab (`#/portugal/economy`); `ShareButton.tsx` sends it.

## Space (`src/space/`)

Zooming out past the whole map leads to space. Only `SpaceGate.tsx` ships with the map; the rest loads on the way out. Once the Earth was reached, the way back always ends on the Political layer, under a sheet of night lights that fades (`nightSheet` in `WorldMap`).

- `flight.ts` is the trip as one number: 0 the map, 1 the Earth, then one stop per whole number; the first three stops can also be looked at closer (a magnification, `room` in `SpaceView`) before the zoom moves on, and at the Milky Way it roams freely (`galaxyCamera.ts`), leading on to the planets only from close to the Sun. `SpaceView.tsx` draws each frame, places the names and shows the cards.
- `levels.ts` holds what is at each stop, `bodies.ts` what is around each planet (moons, spacecraft, landing places). What a zoom in goes to is the `Focus`, chosen in `SpaceView`; pressing a planet or moon flies straight to its close-up.
- Drawing: `globe.ts` (Earth, and its night lights), `ball.ts` (other planets and moons, surfaces in `maps/`, tiny copies in `maps/far/`; the Solar System view draws its planets with it and `globe.ts` too, so nothing changes look on the way in), `cosmos.ts` (everything between), `galaxy3d.ts` (our galaxy in 3D with the black hole to dive into at the Milky Way stop, `npm run dev` + `/galaxy.html` shows it alone; zooming on past the bottom of the dive is an Easter egg, `Swallowed.tsx`, whose quarrels stay petty, never about real people, politics or religion; `cosmos.ts` keeps a flat one for devices without WebGL2 and takes its arm shape), `light.ts` (oldest light), `clouds.ts`, `orbits.ts` + `craft.ts` (spacecraft near the Earth). No 3D library.
- What can be switched on around the Earth is in `layers/`: `data.ts` (figures and cards), `dots.ts` (satellites and junk), `fields.ts` (belts, magnetic field, auroras), `Layers.tsx` (a seal dock like the map's, one seal per group and several layers on at once, plus the pins; spaceports and telescopes come from `landmarks.ts`). Shown only at the Earth itself (`atEarth`).
- **World ledgers** (`ledger/`): a planet's or the Moon's counterpart of the country ledger, opened by pressing the planet, and by zooming in on it except on phones; only Mars so far. Overview plus Geography, Life, Satellites, Exploration, Stories. `WorldLedger.tsx` is the panel, `Blocks.tsx` the block kinds of `types.ts`, `planets.ts` the six figures and ranks for all eight, `habitability.ts` our own score (`Life.tsx` draws it; that it is ours is said only in Sources). As with countries, charts and comparisons with other worlds live in `PlanetWindow.tsx`, never in the ledger, and sentences open on a press, `worlds/<id>.ts` the content, `photos/<id>/` public domain photos (a `Photo` without `src` shows nothing yet). To add one: its `worlds/` file and its id in `LEDGERS` in `SpaceView.tsx`; the Moon also needs overview tiles of its own.
- Everything must keep feeling like one long zoom out. Sizes and distances are squeezed; directions and proportions follow the real ones.

## World map (`components/WorldMap.tsx`)

In file order: label placement and zoom helpers, `GlanceCard` (hover card), legends, `MapModes` (God mode's layer menu: `LayerDock` seals along the foot, each raising its `LayerList`, plus the legend box, which floats and can be dragged on desktop and tablet, `hooks/useFloating.tsx`, and on phones is docked over the seals; both are cream parchment, the dock dark wood; a category's icon is the `icon` named in `LAYER_CATEGORIES`; a category with switches drawn over the map modes (`pinSwitches`) has them behind a Pins tab beside its Layers one; seals open on mouse hover, `hooks/useHoverOpen.ts`, shared with space), `WorldMap` itself, then one component per map layer and popup card.

- **Quiz questions**: `data/quiz.ts`, made from the ledgers plus handwritten curiosities (`data/quizFacts.json`). Each has a level worth 5, 10 or 20 (`WORTH` in `data/ranks.ts`); how well known a country is is the `KNOWN` list, so a new well-known country goes there.
- **Quiz map**: `data/quizMaps.ts` holds the fixed regional frames of "Tap … on the map" (never centred on the answer). A country is asked for only if one frame holds its mainland.
- **Geometry**: `data/worldShapes.ts` loads world-atlas 50m. Country ids are ISO 3166-1 numeric strings (Portugal `620`); `data/isoNumeric.ts` maps them to ISO3, which all statistics use. Kosovo has no code in the map file, so `worldShapes.ts` gives it `983`.
- **Projection**: `geoNaturalEarth1().rotate([-11, 0])` on a 1000×520 viewBox. `scripts/fetch-{density,night,eez,timezones,stars}.mjs` draw layers ahead of time and must use the same turn.
- **Colours**: the `fills` memo picks each country's colour for the current mode. `Countries` is the painted layer.
- **Layers**: `data/mapModes.ts` lists categories (`LAYER_CATEGORIES`) and modes (`MAP_MODES`), and has `choropleth()` (colour scale) and `glance()` (hover value and rank). Modes in `CUSTOM_MODES` draw their own legend.
- **Pins and overlays** sit on top of any mode: `data/landmarks.ts` (+ `battles.ts`), `pilgrimages.ts`, `conflicts.ts`, `econCentre.ts` (+ `components/EconCentre.tsx`), `density.ts` (named belts). `night` is the other picture layer (`scripts/fetch-night.mjs`), also a switch among the space layers.
- **Compare two layers**: `data/compare.ts`, `components/CompareBar.tsx`, `CompareGraph.tsx`. Each compared layer keeps its own Total / Per capita / % of GDP (`comparing.views`).
- **The ledger opens only from the Land category's layers** (`ledgerOpens`). On other layers a click just pins the glance card. Observer mode is always the Political layer.

**Adding a layer**: a `MAP_MODES` line with a `category`, its data, an icon in `components/LayerIcons.tsx` (original SVG, no emoji), and for numbered layers its words in `WORDS` in `compare.ts`. The data is one of:
- World Bank/IMF series: `scripts/fetch-indicators.mjs` + `IndicatorKey` in `data/indicators.ts` (`npm run data -- --only=key`). Add to `LOWER_IS_BETTER` if 1st should be the lowest. Countries it lacks are filled by `scripts/second-sources.mjs` + `found.json`; give a new stat a range in `plausible.mjs`.
- Hand-collected totals: `data/trivia.ts` + `trivia.json`.
- Longest river (`data/rivers.ts` + `rivers.json`): the longest one through or along each country, whole length, one length per river. Ledger rows are `longestRiver('ISO3', note)`. Highest point likewise: `data/peaks.ts` + `peaks.json`, `highestPoint('ISO3', note)`.
- One group per country (e.g. death penalty): `data/society.ts` + `society.json`. These also appear in the ledger's Society tab under Rights.

**Performance rules** (the map was once laggy): keep SVG; build path strings once; the zoom transform is written to the DOM per animation frame, never into React state (only the stepped `kStep` is state); markers and strokes stay screen-sized through the CSS `--k` variable; keep `Countries` memoised; no CSS filters on map paths (they blur while zooming).

## Country ledger (`components/CountryPanel.tsx`)

`CountryPanel` (end of file) has a header (flag, name and native name, then the trends button and fact of the day), five tabs and a Sources button. With no tab open it shows `OverviewView` (six tiles, their figures rounded by `data/round.ts` as on the hover card, then facts from the capital to the local time; `RealmCard` is land plus sea zone, `realmOf` in `data/eez.ts`).

| Tab | View | Data |
|-----|------|------|
| Economy | `SectionFold` per section | `economy.ts` |
| Politics | `PoliticsView` (`Hemicycle`, `PartyQuadrant`) | `politics.ts` |
| Society (`population`) | `SectionFold`, plus Rights from `data/society.ts` | `population.ts` |
| Land (`geography`) | `GeographyView` (`ClimateChart`) | `geography.ts` |
| Culture | `CultureView` | `culture.ts`, `heritage.ts`, `dress.ts` |

`Section` and `StatRow` draw most rows. A pop-up opened by a press closes on a press elsewhere (`hooks/useTapAway.ts`), so only one is up at a time. One hung inside the ledger (`role="tooltip"`) also spreads `popPlacement` (`hooks/placePop.ts`), so it is never cut off by the ledger's edge. `SourcesView.tsx` is the bibliography, `SourceDot.tsx` the confidence dot, `hooks/useSheetDrag.ts` the phone's bottom sheet.

**Antarctica** (id `010`) is no nation: it has its own ledger, `components/AntarcticaPanel.tsx` + `PolarChart.tsx`, with data in `data/antarctica/`. It stays out of ranks, map values, the quiz and explorer progress.

**Vatican City** (id `336`) likewise: `components/VaticanPanel.tsx`, data in `data/vatican/`, out of ranks, quiz and progress. A press near its speck counts (`countryAt`). The other microstates use the normal ledger, leave out rows with no figure (`data/microstates.ts`) and show `unusual` ("Like nowhere else") on the overview.

## Country data (`src/data/`)

- `countries/<slug>/meta.ts` loads with the map (keep it small). `index.ts` and the section files load only on hover or click. `data/index.ts` finds folders by itself.
- `types.ts` has every shape. `ledger.ts` is the template: the rows each country must have, and the rank checks.
- `flag.svg` is the Wikimedia Commons flag in its true shape (Switzerland is square), run through svgo, keeping `width`, `height` and `viewBox`. The ledger header frames it (`.flag-frame`); never crop it to one shape.
- `shared.ts` in each folder is generated by `npm run scaffold -- ISO3:slug`. Do not edit it; spread it: `{ ...shared['GDP'], note: '…' }`.
- `generated/*.json` is written by `scripts/fetch-*.mjs`. Never hand-edit or read whole (some are megabytes).
- Money is written in euros (`€309 bn`); `data/money.ts` converts the text to the visitor's currency.
- The hover card must show the same figure as the ledger (`data/ledgerStats.ts`, linked by a stat's `indicator`).

## ISS (`src/space/iss*`)

Pressing the ISS at the Earth opens `IssStation.tsx` (loaded on demand with Three.js): the model with its ledger beside it, on phones behind a button. The model is NASA's, slimmed by `scripts/blender-iss.py` into `public/space/iss.glb`; `issModel.ts` names its parts from our own simple model (`iss.ts`, also the fallback) and docks that model's visiting ships to it. Charts live in the Trends window (`issTrends.ts`, `issMoney*.ts`, `issCharts.css`); sources in the ledger's Sources tab. `npm run dev` + `/iss.html` shows the model alone.

## Rules that are easy to break

- A new or renamed ledger row goes in `ledger.ts` first and is filled for **every** country.
- The same number everywhere, the newest measured figure first: a charted row is `shared['Label']` (`npm run scaffold`), with no second figure for it in the note, or the build fails. Which source: "One source per stat" in [README.md](README.md).
- Estimates are marked in the data (`confidence`), never labelled "estimate" in the UI. No "≈" anywhere.
- Sources show in the Sources view or Settings, not inline, unless the data licence requires it.
- Unverified rankings are hidden (`ranking.hidden`), not shown.
- A stat's one-line definition lives in `data/definitions.ts`, keyed by the row's name, and shows from that name (`components/Term.tsx`) in the ledger, overview and Trends. A new row gets one unless the name says it all.
- Don't repeat a figure or phrase that is already nearby. Keep it simple: extra depth is opt-in.
- Original art only; grand-strategy atlas look, not a tech site. It must work on a phone.

## Checking a change

```bash
npm run check    # every ledger against the template and ranks
npm run build    # check + types + production build
npm run lint
```

For UI changes, also run `npm run dev` and look at screenshots at desktop and phone widths.

Keep this file short, and update it when a change makes a line here wrong.
