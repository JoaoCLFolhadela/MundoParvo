# Mundo Parvo: where things are

Read this before opening source files, then open only what your task needs. Vite + React + TypeScript, plain SVG map (d3-geo, d3-zoom), no backend. Run, data refresh, deploy and seals are described in [README.md](README.md).

`src/components/WorldMap.tsx` (~2000 lines), `CountryPanel.tsx` (~1100) and `src/index.css` (~1600) are large: grep for the name below and read that part only.

## The shell

`src/App.tsx` holds the selected country and the open windows. It renders `WorldMap` and `CountryPanel` (the "ledger"), plus Trends, Rank/quiz and Settings windows. Escape closes the top-most one. `src/hooks/useExplorer.ts` holds what the visitor has seen, their rank and Observer/God mode (kept in localStorage). Ranks above Curious Parvo stay shut until space has been zoomed out to its farthest (`SPACE_GATE` in `data/ranks.ts`). What earns points in space is listed by id in `data/spaceFinds.ts`: add a new place, ledger tab or ISS module there too. Badges are in `data/badges.ts` (worked out from what `useExplorer` holds; they add no points, and show what their discoveries earned), drawn by `BadgeShelf.tsx` in the rank window; some go on to Laureatus, everything (`crown`: a set with an end is kept in `full` once finished, the country badges count all 200 places in `data/counted.ts`, and the other sets' upper steps are shares of the whole, so added content needs no new numbers; the quiz and daily facts take a big number), painted `<id>-6.webp` with a sun standing above the medal; a growing badge has five steps (bronze, silver, gold, platinum, ornate gold; the field behind goes slate, blue, green, violet, crimson), each its own painting `assets/badges/<id>-<1..5>.webp`; a single feat has one, `<id>.webp` (round, 256 px). The logo's Earth sways: `SwayingEarth.tsx` draws it over the still one (a press spins it) in `assets/wordmark*.svg`, so its viewpoint, colours and place (`.swaying-earth`) must match those files. A newcomer (nothing stored) gets the intro window (`IntroWindow.tsx`, `hooks/useIntro.ts`; Settings reopens it) and two one-time hints: `FirstPoints.tsx` on their first points and, via `hooks/spaceHint.ts`, "Keep going" on pulling back to the whole map. A new kind of map pin card calls `usePinRead` so reading it earns its point. On screen, points are called *Sapientia*, always through `components/Sapientia.tsx` (the code still says points).

**Parts fetched on the way**: put a `lazy()` part inside `Catch` (`components/Catch.tsx`), or a visitor whose page is older than the last deploy loses the whole atlas when its file is gone. `lockPage.ts` decides whether two fingers zoom the page or the map.

**World ranks**: only the 200 in `data/counted.ts` (195 states + Taiwan, Kosovo, Hong Kong, Greenland, Puerto Rico) get ledgers, ranks, a place in an "of N" and count for badges. Settings can leave microstates out (`data/tiny.ts`, `hooks/useUncounted.ts`). Anything that works out a rank takes that set.

**Search and links**: `components/CountrySearch.tsx` (top bar) matches names from `data/nations.ts` (every land on the map, charted or not). A pick reaches `WorldMap` as `find` and acts like a press on that country (the box itself is `SearchBox.tsx`, shared with space's own search). The camera (`flyTo`) frames the mainland when the rest is small. `hooks/useCountryLink.ts` keeps the address in step with the open ledger and tab (`#/portugal/economy`); `ShareButton.tsx` sends it.

## Space (`src/space/`)

Zooming out past the whole map leads to space. Only `SpaceGate.tsx` ships with the map; the rest (globe, planets, galaxy, space layers, world ledgers, ISS) loads on the way out. Its guide is [src/space/CLAUDE.md](src/space/CLAUDE.md): read it before working there.

## World map (`components/WorldMap.tsx`)

In file order: label placement and zoom helpers, `GlanceCard` (hover card), legends, `MapModes` (God mode's layer menu: `LayerDock` seals along the foot, each raising its `LayerList`, plus the legend box, which floats and can be dragged on desktop and tablet, `hooks/useFloating.tsx`, and on phones is docked over the seals; on a phone on its side (the last block of `index.css`) the seals stand at the left in two columns, beside the map; both are cream parchment, the dock dark wood; a category's seal is the painting `assets/layers/<icon>.webp` (and `<icon>-open.webp`, red, when open; 192 px, João's art) for the `icon` named in `LAYER_CATEGORIES`, whose line drawing in `LayerIcons.tsx` still marks layers with none of their own; a category with switches drawn over the map modes (`pinSwitches`) has them behind a Pins tab beside its Layers one; layers of a kind can fold under one row (`group` on the mode, `LAYER_GROUPS`); seals open on mouse hover, `hooks/useHoverOpen.ts`, shared with space), `WorldMap` itself, then one component per map layer and popup card.

- **Quiz questions**: `data/quiz.ts`, made from the ledgers plus handwritten curiosities (`data/quizFacts.json`). Each has a level worth 5, 10 or 20 (`WORTH` in `data/ranks.ts`); the drawing over a question with no picture is the menu art without its rim (`assets/quiz/`, `ICONS` in `Quiz.tsx`); how well known a country is is the `KNOWN` list, so a new well-known country goes there. A missed question is brought back (`missed`); winning it then counts, once, for the Lesson Learned badge (`learned`), and that question is worth double.
- **Space quiz**: `data/spaceQuiz.ts` + `spaceFacts.json` (fetched only when played), picked on the Ready screen once the visitor has been to space. Something new out there that is worth a question gets one there.
- **Quiz map**: `data/quizMaps.ts` holds the fixed regional frames of "Tap … on the map" (never centred on the answer). A country is asked for only if one frame holds its mainland.
- **Geometry**: `data/worldShapes.ts` loads world-atlas 50m. Country ids are ISO 3166-1 numeric strings (Portugal `620`); `data/isoNumeric.ts` maps them to ISO3, which all statistics use. Kosovo has no code in the map file, so `worldShapes.ts` gives it `983`.
- **Projection**: `geoNaturalEarth1().rotate([-11, 0])` on a 1000×520 box; the view stops at `FOOT` (500) and rests on the bottom of a landscape screen, so Antarctica sits on the edge. `scripts/fetch-{density,night,land,eez,timezones,stars}.mjs` and `draw-shadow.mjs` (the land's soft shadow, `public/shadow.png`) draw layers ahead of time and must use the same turn.
- **Colours**: the `fills` memo picks each country's colour for the current mode. `Countries` is the painted layer. The political colours are fixed per country in `data/mapColours.ts` (neighbours differ, Portugal and Spain clearly).
- **Sea**: the background of `.world-map`, so it fills the frame and never ends; Antarctica fades into it (`IceFade`). Zoomed out only the oceans are named, zoomed in the main seas and gulfs too (`data/oceans.ts`, `SeaNames`), which give way to cities and pins. The picked country is lifted off the map (`LiftedCountry`) in its own colour, brightened on the political map.
- **Layers**: `data/mapModes.ts` lists categories (`LAYER_CATEGORIES`) and modes (`MAP_MODES`), and has `choropleth()` (a smooth colour scale: mostly the figure's size, partly its order among countries) and `glance()` (hover value and rank). Modes in `CUSTOM_MODES` draw their own legend.
- **Pins and overlays** sit on top of any mode: `data/landmarks.ts` (+ `battles.ts`), `pilgrimages.ts`, `conflicts.ts`, `econCentre.ts` (+ `components/EconCentre.tsx`), `density.ts` (named belts). `night` is the other picture layer (`scripts/fetch-night.mjs`), also a switch among the space layers. `climate` and `relief` (terrain) are pictures from `scripts/fetch-land.mjs` (`data/climate.ts`); `relief` swaps to finer `f` tiles far in (`FINE_FROM`), and its rivers and lakes are lines (`WaterLayer.tsx`, `public/relief/water.json`).
- **Compare two layers**: `data/compare.ts`, `components/CompareBar.tsx`, `CompareGraph.tsx`. Each compared layer keeps its own Total / Per capita / % of GDP (`comparing.views`).
- **A press on any layer opens the ledger**, on the layer's figure where the ledger has it (`data/ledgerSpot.ts`: tab and row label, found by `data-row`; a new layer with a ledger row gets a line there). Observer mode is always the Political layer.

**Adding a layer** (then check its legend is tidy on desktop, tablet and phone: lists of keys use `.legend-grid`, never a ragged wrap): a `MAP_MODES` line with a `category`, its data, an icon in `components/LayerIcons.tsx` (original SVG, no emoji), and for numbered layers its words in `WORDS` in `compare.ts`. The data is one of:
- A scale with negatives (growth) sets `diverging` so zero is the middle colour.
- World Bank/IMF/Our World in Data series (`WB`, `IMF`, `OWID` lists): `scripts/fetch-indicators.mjs` + `IndicatorKey` in `data/indicators.ts` (`npm run data -- --only=key`). Add to `LOWER_IS_BETTER` if 1st should be the lowest. Countries it lacks are filled by `scripts/second-sources.mjs` + `found.json`; give a new stat a range in `plausible.mjs`.
- Hand-collected totals: `data/trivia.ts` + `trivia.json`.
- Wars (one layer, switched Fought/Started/Won/Lost): our own list in `data/warList.json`, one war a line, counted in `trivia.ts`. Do not copy the Correlates of War dataset (no commercial use).
- Longest river (`data/rivers.ts` + `rivers.json`): the longest one through or along each country, whole length, one length per river. Ledger rows are `longestRiver('ISO3', note)`. Highest point likewise: `data/peaks.ts` + `peaks.json`, `highestPoint('ISO3', note)`.
- One group per country (e.g. death penalty): `data/society.ts` + `society.json`. Those in `RIGHTS` also appear in the ledger's Society tab under Rights (main language does not).

**Performance rules** (the map was once laggy): keep SVG; the wheel is eased by `components/smoothWheel.ts`, not d3; in Firefox the transform is taken off before it is set again, or it shows a stretched, blurred picture while zooming (João uses Firefox); build path strings once; the zoom transform is written to the DOM per animation frame, never into React state (only the stepped `kStep` is state); markers and strokes stay screen-sized through the CSS `--k` variable; keep `Countries` memoised; a picture layer goes under `Countries` (`SEE_THROUGH` fills) so borders are drawn once, never as one huge path; no CSS filters on map paths (they blur while zooming).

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

## Rules that are easy to break

- A new or renamed ledger row goes in `ledger.ts` first and is filled for **every** country.
- A meal is 3 dishes and one signature drink, shown after the dessert: the first in `drinks` (`signatureDrink` in `types.ts`). Older countries keep their other drinks after it, unshown; a new country needs only one.
- Every country keeps exactly 3 traditional dresses and at most 8 chronicle steps (`ledger.ts` checks).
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
