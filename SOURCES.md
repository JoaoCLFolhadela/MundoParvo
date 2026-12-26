# Sources

Places to learn from and data to use in Mundo Parvo. Researched in December 2026.
Licences and APIs change, so check an entry before building on it. Entries marked
**(check)** could not be confirmed.

## Similar apps and sites

What exists today and what each does well. None of them combines a strategy-game
ledger with real economy, politics, laws, culture and character data in one place.

| Site | What it does well | What it lacks next to Mundo Parvo |
|---|---|---|
| [Our World in Data](https://ourworldindata.org) | Sourced charts and maps, open CC BY chart API | One indicator at a time, no country ledger, no culture or laws, academic look |
| [Gapminder](https://www.gapminder.org/tools/) and [Dollar Street](https://www.gapminder.org/dollar-street) | Animated bubble charts over time; daily life by income in photos | Few topics, no politics or culture, not country-centred |
| [Trading Economics](https://tradingeconomics.com) | Wide, current macro and market data, forecasts | Paid API, dense finance UI, no culture or history |
| [countryeconomy.com](https://countryeconomy.com) | Many economic, government and population tables per country | Plain tables, no map, no culture |
| [The Culture Factor (Hofstede)](https://www.theculturefactor.com/country-comparison-tool) | Country comparison on six culture dimensions | Culture only, commercial |
| [TasteAtlas](https://www.tasteatlas.com) | Food map, dishes by region, yearly best-cuisine ranking | Food only, no API |
| [Wikipedia](https://www.wikipedia.org) | Deepest history, government and music content | Not visual, no ranks or trends side by side |
| [CIA World Factbook](https://www.cia.gov/the-world-factbook/) | Was the standard uniform country profile | **Discontinued 4 Feb 2026**; frozen public-domain mirrors remain |
| [Knoema World Data Atlas](https://knoema.com/atlas) | Huge dataset collection, topic pages per country | Heavy corporate portal |
| [NationMaster](https://www.nationmaster.com) | Compare countries on any stat | Ageing, partly paid, no culture depth |
| [CountryReports](https://www.countryreports.org) | Encyclopedia-style culture and history text | Old-fashioned, paid tiers, few charts |
| [Worldometer](https://www.worldometers.info) | Live population counters | Few indicators |
| [Statista](https://www.statista.com) | Huge chart library | Paywalled, no explorer |
| [World Population Review](https://worldpopulationreview.com) | Many quirky country rankings | Thin sourcing, list pages only |
| [Visual Capitalist](https://www.visualcapitalist.com) / [Voronoi](https://www.voronoiapp.com) | Beautiful one-off infographics (biggest company per country, top cuisines) | Static posts |
| [Data Commons](https://datacommons.org) (successor to Google Public Data) | Huge linked knowledge graph, map explorer | Generic UI, API key needed |
| [Atlas of Economic Complexity](https://atlas.hks.harvard.edu) | Best trade and complexity profiles | Economy and trade only |
| [OEC](https://oec.world) | Trade treemaps by country and product | Trade only, API paid |
| [WorldData.info](https://www.worlddata.info) | Broad profiles incl. climate, language, religion | Ad-heavy plain pages |
| [Numbeo](https://www.numbeo.com) | Crowdsourced cost of living, crime, quality of life | Opinion data, API paid |
| [UNDP Human Development Reports](https://hdr.undp.org) | HDI and related indices | Single theme |
| [Vision of Humanity](https://www.visionofhumanity.org) | Global Peace Index on a map | Single theme |
| [GeoRank](https://georank.org) | 197 countries, many charts and comparisons, CC BY | Fact pages, no game feel, no culture |
| [RankinWorld](https://rankinworld.com) | Custom weighted ranking map from World Bank data | World Bank data only |
| [Bamwor](https://www.bamwor.com/en/compare) | Country comparison **(check)** | Not reviewed in depth |
| Dataguessr ([Product Hunt](https://www.producthunt.com/p/dataguessr)) | Daily quiz: order countries by a statistic | Game only, no depth |
| [MapChart EU4 template](https://www.mapchart.net/eu-iv.html) | Paradox-style map colouring | No data |
| [Chronas](https://chronas.org) | Historical atlas, years 1 to 2000, political, culture and religion layers | History only, status unclear **(check)** |

## Data sources

### Economy

| Source | Data | Access | Key | Licence |
|---|---|---|---|---|
| [World Bank WDI](https://data.worldbank.org) | GDP, debt, trade, 1,400+ indicators | `api.worldbank.org/v2` JSON | No | CC BY 4.0 |
| [IMF WEO / DataMapper](https://www.imf.org/external/datamapper) | GDP, growth, government debt, forecasts | New [data.imf.org](https://data.imf.org/en/Resource-Pages/IMF-API) SDMX API; DataMapper `imf.org/external/datamapper/api/v1` | DataMapper none (check it still responds) | Free reuse with attribution **(check)**. Returns 403 from our build sandbox |
| [OECD Data Explorer](https://data-explorer.oecd.org) | Detailed OECD stats | `sdmx.oecd.org` SDMX-JSON/CSV | No | CC BY 4.0 **(check)**; rate limited |
| [Eurostat](https://ec.europa.eu/eurostat/en/web/user-guides/data-browser/api-data-access/api-introduction) | EU stats | Statistics API, JSON-stat 2.0, CORS on | No | Free reuse with attribution |
| [UNdata](https://data.un.org) | UN system stats | SDMX API | No | UN terms **(check)** |
| [Penn World Table 11.0](https://www.rug.nl/ggdc/productivity/pwt/) | Real GDP and productivity, 185 countries, 1950–2023 | Excel, Stata | No | CC BY 4.0 |
| [Harvard Atlas data](https://atlas.hks.harvard.edu/data-downloads/) | Trade, complexity, growth projections | GraphQL API ([docs](https://github.com/harvard-growth-lab/api-docs)), downloads | No | Citation required |
| [OEC](https://oec.world/en/support/faq) | Trade by product and partner | API for paid plans only | Yes, paid | Visuals CC0 |
| [Wikidata](https://query.wikidata.org) | Biggest companies: market cap (P2226), revenue (P2139), country | SPARQL | No | CC0 |
| [CompaniesMarketCap](https://companiesmarketcap.com), Fortune Global 500, Forbes Global 2000 | Largest companies | Web only | – | Proprietary: link, do not copy |

For "companies market share", revenue ÷ GDP mixes gross sales with value added, so
show it as an indicative ratio, marked as computed.

### Politics and laws

| Source | Data | Access | Key | Licence |
|---|---|---|---|---|
| [V-Dem v16](https://v-dem.net/data/the-v-dem-dataset/) | 500+ democracy indicators, 1789–2025 | CSV, R, Stata | No | CC BY-SA 4.0 (share-alike) |
| [IPU Parline](https://data.ipu.org/data-tools/api) | Parliament structure, seats, women MPs, elections, worldwide | `api.data.ipu.org/v1` JSON:API | No | CC BY-NC-SA 4.0 |
| [ParlGov](https://parlgov.org) | Parties, elections, cabinets; 37 EU/OECD countries | SQLite, CSV | No | **(check)** |
| [Constitute](https://constituteproject.org/content/data?lang=en) | Constitution texts tagged by topic | API, XML dumps | **(check)** | Not stated; some translations licensed |
| [Freedom House](https://freedomhouse.org/about-us/content-permissions/) | Freedom in the World scores | Excel | No | Non-commercial with citation |
| [Transparency International CPI](https://www.transparency.org/en/cpi) | Corruption score (2025 edition out Feb 2026) | Excel | No | CC BY-ND 4.0 **(check)** |
| [World Justice Project](https://worldjusticeproject.org/rule-of-law-index/) | Rule of Law Index, 140+ countries | Excel | No | Likely non-commercial **(check)** |
| [ILGA World Database](https://database.ilga.org) | LGBTI laws | Web | – | No reuse terms found |
| [Polity5](https://systemicpeace.org/polityproject.html) | Regime score −10 to +10 | Excel | No | Free; frozen at 2018, prefer V-Dem |
| [EIU Democracy Index](https://www.eiu.com/n/campaigns/democracy-index-2025/) | 0–10 democracy score | Report | – | Not redistributable: link only |
| CIA Factbook mirrors (e.g. [factbook.json](https://github.com/factbook/factbook.json)) | Government type, legal system; fills gaps in world series | JSON | No | Public domain; frozen early 2026 |
| [Wikidata](https://query.wikidata.org) | Heads of state and government, legislature | SPARQL | No | CC0 |

Political compass (`npm run parties`): [Chapel Hill Expert Survey](https://www.chesdata.eu/ches-europe/), 2024 wave (Rovny, Polk, Bakker, Hooghe, Jolly, Marks, Steenbergen and Vachudova, "The 2024 Chapel Hill Expert Survey on political party positioning in Europe", Electoral Studies 97, 2025); Luxembourg from its 1999–2024 trend file (2019) and the Western Balkans from the 2019 Candidate Survey. Economy is `lrecon`, the authority axis is `galtan`. No licence is published, so ask the authors before any commercial use. Parties no survey rates, where Wikipedia gives both a political position and an ideology, are placed from them (never labelled as estimates in the app) (`src/data/partyEstimates.json`, rubric in `scripts/fetch-parties.mjs`).

### Population

| Source | Data | Access | Key | Licence |
|---|---|---|---|---|
| [UN World Population Prospects 2024](https://population.un.org/wpp/) | Population, age, fertility, projections to 2100 | CSV; Data Portal API | Token for the API | CC BY 3.0 IGO |
| [World Bank WDI](https://data.worldbank.org) | `SP.POP.*` indicators | v2 API | No | CC BY 4.0 |
| [Our World in Data chart API](https://owid-docs.readthedocs.io/projects/etl/api/chart-api/) | ~5,000 cleaned indicators | `ourworldindata.org/grapher/{slug}.csv` | No | CC BY 4.0 (some third-party series blocked) |
| [Eurostat](https://ec.europa.eu/eurostat/databrowser/) | Same figure for every EU country: median age and age bands (`demo_pjanind`), residents by citizenship (`migr_pop1ctz`) and birthplace (`migr_pop3ctb`), value added by firm size (`sbs_sc_ovw`), protected land (`env_bio4`) | JSON API `ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/{dataset}` | No | CC BY 4.0 |
| [Kontur Population 2023](https://data.humdata.org/dataset/kontur-population-dataset) | People per H3 hexagon (about 36 km² at resolution 6), from GHSL, Facebook HRSL, Microsoft Buildings and OpenStreetMap. Used for God mode's "Where people live" layer (`npm run density`) | `.gpkg.gz` on Kontur's public S3 bucket | No | CC BY 4.0 |

### Energy

| Source | What | Access | Key? | Licence |
|---|---|---|---|---|
| [Our World in Data energy dataset](https://github.com/owid/energy-data) | Electricity produced, per capita, by source (Ember, Energy Institute), and energy use per capita, 1985 on. Used for the Energy layers and the ledger's Energy rows (`npm run energy`). The repo is archived (last update Apr 2026); the new release on catalog.ourworldindata.org was not reachable from the build sandbox | CSV on raw.githubusercontent.com | No | CC BY 4.0 |
| [GeoNuclearData](https://github.com/cristianst85/GeoNuclearData) | Every power reactor with coordinates, status and capacity, from IAEA PRIS. Last updated March 2024, so reactors connected since then still show as being built | JSON on raw.githubusercontent.com | No | ODbL 1.0 (database), DbCL (contents) |
| [IAEA PRIS](https://pris.iaea.org/) | The official reactor register: use it to check or refresh the reactor layer (427 working, 75 being built in Aug 2026 per Wikipedia) | Web pages (blocked from the build sandbox) | No | IAEA terms |

### Trends and world ranks window

Written by `npm run trends` into `src/data/generated/trends.json`: budget balance (IMF WEO), births minus deaths, net migration and median age (Eurostat for European countries; World Bank and UN elsewhere), share aged 65 and over, born abroad, agricultural and protected land (World Bank), minimum wage and poverty risk (Eurostat, Europe only, so not ranked), calories per person (FAO) and mean temperature (Copernicus ERA5), both via Our World in Data, net power imports and the EU energy lines (Our World in Data energy dataset).

### Culture and character

| Source | Data | Access | Key | Licence |
|---|---|---|---|---|
| [Hofstede data matrix](https://geerthofstede.com/research-and-vsm/dimension-data-matrix/) | Six dimensions, ~100 countries | xls, csv | No | Research use free; commercial: ask |
| [World Values Survey](https://www.worldvaluessurvey.org) | Values, trust, Inglehart–Welzel map | Download after registration | Registration | Non-commercial |
| [Pew Research Center, Religious Composition by Country 2010–2020](https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/) | Seven religious groups for 201 countries, 2020. Used for God mode's "Religion" layer (`npm run religion`, read from the table on Wikipedia's [Religions by country](https://en.wikipedia.org/wiki/Religions_by_country), as pewresearch.org is not reachable from the build sandbox) | Wikipedia API | No | Pew terms: free use with attribution |
| [World Happiness Report 2026](https://worldhappiness.report/data-sharing/) | Life evaluations and factors | xlsx | No | CC BY 4.0 |
| [CAF World Giving Report](https://cafamerica.org/reports/world-giving-report/) | Generosity by country | Report | – | **(check)** |
| [TasteAtlas](https://www.tasteatlas.com) | Cuisine ranking | Web only | – | Proprietary: store the yearly top list with credit and link |
| [MusicBrainz](https://musicbrainz.org/doc/MusicBrainz_API) | Artists by country | `musicbrainz.org/ws/2` JSON | No; User-Agent, 1 req/s | CC0 core data |
| [Last.fm API](https://www.last.fm/api) | Top artists and tracks by country | REST | Yes | Non-commercial |
| Spotify charts | Weekly top songs by country | No official API | – | Restrictive: prefer Last.fm or MusicBrainz |
| [UNESCO World Heritage](https://whc.unesco.org/en/syndication/) | Sites by country | XML, XLS, KML | Permission for syndication | Non-commercial; use Wikidata P757 (CC0) instead |
| [Wikidata](https://query.wikidata.org) | Dishes, instruments, genres, symbols, notable people | SPARQL | No | CC0 |

### Maps and history

| Source | Data | Access | Licence |
|---|---|---|---|
| [English Wikipedia](https://en.wikipedia.org) | Positions, opening years and stories of God mode's landmarks: spaceports, military bases, telescopes and great experiments (`src/data/landmarks.ts`, hand-checked Dec 2026; each card links its article) | Wikipedia API | CC BY-SA 4.0 (facts restated in our own words) |
| [Natural Earth](https://www.naturalearthdata.com) | Country borders at 1:10m, 50m, 110m | Shapefile, GeoJSON | Public domain |
| [world-atlas](https://github.com/topojson/world-atlas) | TopoJSON from Natural Earth (used now) | npm | ISC |
| [IANA tz database](https://www.iana.org/time-zones) | Each country's time zones, for the clock under its name (`npm run zones`) | zone.tab | Public domain |
| [ISO-3166 codes](https://github.com/lukes/ISO-3166-Countries-with-Regional-Codes) | Alpha-2 to numeric country codes, to match tz zones to the map | JSON | CC BY-SA 4.0 |
| [Marine Regions EEZ v11](https://www.marineregions.org/downloads.php) (Flanders Marine Institute, 2019), via the [World Bank REZoning explorer](https://github.com/worldbank/WB-rezoning-explorer) copy | Each nation's sea zone (exclusive economic zone): map outline and area (`npm run eez`) | TopoJSON | CC BY 4.0 |
| [historical-basemaps](https://github.com/aourednik/historical-basemaps) | World borders by year (1492, 1880, 1938...) | GeoJSON on GitHub | GPL-3.0 |
| [CShapes 2.0](https://icr.ethz.ch/data/cshapes/) | State borders 1886–2019 | GeoJSON, shapefile | **(check)** |
| [OpenHistoricalMap](https://www.openhistoricalmap.org) | Time-aware borders | Vector tiles, API | CC0 (some features CC BY / BY-SA) |
| [thenmap](https://www.thenmap.net) | Borders by date | API, SVG | **(check)**; may be unmaintained |

### Fact of the day

| Source | Access | Licence |
|---|---|---|
| Wikipedia "On this day" | `en.wikipedia.org/api/rest_v1/feed/onthisday/events/{MM}/{DD}` | CC BY-SA 4.0 |
| [Wikidata](https://query.wikidata.org) | Country facts for templates | CC0 |

The Wikimedia API Portal (`api.wikimedia.org`) is being shut down during 2026, so
use the `rest_v1` route and keep a fallback.

## Notes

- **Changed in 2026:** CIA Factbook ended; REST Countries v5 needs a key and has
  paid plans; Data Commons API needs a key; UN population API needs a token.
- **Prefer open licences** (public domain, CC0, CC BY): World Bank, Penn World Table,
  World Happiness Report, Our World in Data, Wikidata, Natural Earth,
  OpenHistoricalMap, MusicBrainz.
- **Share-alike or non-commercial terms** apply to V-Dem, IPU, Hofstede, World Values
  Survey and Freedom House. Fine for a free app, but revisit before any monetisation.
- **Link only, do not copy:** EIU, TasteAtlas full data, Spotify, OEC API, UNESCO feeds.
- **Money is in euros.** World Bank figures come in US$ and are converted with each
  year's average rate (World Bank `PA.NUS.FCRF`; before 1999 via the Deutsche Mark at
  1.95583 DM per euro). The small "≈" figure in the visitor's own currency uses the
  latest yearly average rate, with the currency guessed from the browser's language
  region (no location lookup). Country → currency table:
  [datasets/country-codes](https://github.com/datasets/country-codes) (ODC-PDDL).

## Artwork

- Laurel leaves on the world-rank badge: ["Greek Roman Laurel wreath vector"](https://commons.wikimedia.org/wiki/File:Greek_Roman_Laurel_wreath_vector.svg) by Dalovar, Wikimedia Commons, CC0. Recoloured and cut into tiers in `src/components/RankLaurel.tsx`.

## Ledger rows fetched by `npm run data` (safety, fairness, spending)

| Row | Source | Gaps in Europe |
|---|---|---|
| Military spending | World Bank `MS.MIL.XPND.GD.ZS` (from SIPRI) | none |
| Education spending | World Bank `SE.XPD.TOTL.GD.ZS` (from UNESCO) | Montenegro, North Macedonia |
| Health spending | World Bank `SH.XPD.CHEX.GD.ZS` (from WHO) | none |
| CO2 per capita | Global Carbon Project via Our World in Data | none |
| Murder rate | World Bank `VC.IHR.PSRC.P5` (from UNODC) | none |
| Rich–poor gap | World Bank income shares, richest fifth ÷ poorest fifth | none |
| House price rise | Eurostat house price index, `prc_hpi_a` and `tipsho20` | 11 countries outside the EU, Iceland and Norway |
| Corruption | Transparency International via Our World in Data | none |

No free source gives house prices per square metre across Europe.

## World's economic centre (`npm run econcentre`)

| Data | Used for | Licence |
|---|---|---|
| Angus Maddison, *Contours of the World Economy* (2007), table A.4, as tabled on [Wikipedia](https://en.wikipedia.org/wiki/List_of_regions_by_past_GDP_(PPP)) | World output by region, AD 1 to 1913 | Figures from a printed book, via a CC BY-SA page **(check before commercial use)** |
| [Maddison Project Database 2023](https://www.rug.nl/ggdc/historicaldevelopment/maddison/), via Our World in Data | GDP by country, 1950 to 2022 | CC BY 4.0 |
| [World Bank](https://data.worldbank.org/indicator/NY.GDP.MKTP.PP.KD) | Growth since the Project database ends | CC BY 4.0 |
| Our World in Data population | Splitting Maddison's regions into countries | CC BY 4.0 |
| Natural Earth populated places | Where in each country its output sits | Public domain |

Method: each country pulls on a point inside the globe (the population-weighted middle of its large
cities today) with the weight of its GDP; the average is projected up to the surface. The two Maddison
sources land 52 km apart in 1950.
