# Batch 9 · Photo and data review

All ten countries are wired into the atlas. This list records editorial gaps separately from the automated ledger checks.

## Missing drink photos

- **Botswana — Bojalwa.** A prepared local sorghum beer in a cup or serving vessel.
- **Mauritius — Alouda.** A glass of the milk drink with basil seeds and agar.

Both cards use the atlas’s glass illustration.

## Suggested replacements

The current images are linked for comparison.

| Country | Image | Reason |
|---|---|---|
| Botswana | [Magwinya](src/data/countries/botswana/dishes/magwinya.jpg) | A hand and filling dominate the close-up. Look for a basket of fried dough. |
| Botswana | [Malva Pudding](src/data/countries/botswana/dishes/malva-pudding.jpg) | Very tight crop. A full serving with sauce would read better. |
| Namibia | [Skeleton Coast](src/data/countries/namibia/heritage/skeleton-coast.jpg) | Satellite view. A shore-level photo would show the fog and dunes. |
| Tunisia | [Burnous](src/data/countries/tunisia/dress/burnous.jpg) | Historical Algerian illustration of the shared garment. Prefer a Tunisian wearer. |
| Jamaica | [Quadrille Dress](src/data/countries/jamaica/dress/quadrille-dress.jpg) | The red dress is at one side of a group photograph. Prefer a centred dancer. |
| Belize | [Hudut](src/data/countries/belize/dishes/hudut.jpg) | The drink competes with the food. Prefer fish broth and plantain together in the foreground. |
| Belize | [Belize Barrier Reef Reserve System](src/data/countries/belize/heritage/belize-barrier-reef-reserve-system.jpg) | Original is only 662 × 515. Usable for a small card. |
| Belize | [Mennonite Plain Dress](src/data/countries/belize/dress/mennonite-plain-dress.jpg) | People are distant. The clothing is hard to distinguish. |
| Fiji | [Yaqona](src/data/countries/fiji/drinks/yaqona.jpg) | Shows kava leaves. Replace with a prepared drink in a wooden bowl. |
| Fiji | [Taveuni](src/data/countries/fiji/heritage/taveuni.jpg) | Satellite view. Prefer an island landscape. |
| Bhutan | [Khapse](src/data/countries/bhutan/dishes/khapse.jpg) | Dark and tightly framed. Prefer a clearly lit plate of pastries. |
| Mauritius | [Sega Skirt](src/data/countries/mauritius/dress/sega-skirt.jpg) | Small stage photo with motion blur. Prefer a daylight dance scene. |
| Bahrain | [Arad Fort](src/data/countries/bahrain/heritage/arad-fort.jpg) | White corners in the source photograph. Prefer a straight exterior view. |
| El Salvador | [Santa Ana Volcano](src/data/countries/el-salvador/heritage/santa-ana-volcano.jpg) | Clouds obscure the summit. Prefer a clear crater view. |
| El Salvador | [Horchata De Morro](src/data/countries/el-salvador/drinks/horchata-de-morro.jpg) | Correct local drink, but the original is only 464 pixels wide. |

## Regional examples

These are additional candidates for local photography. The shared Maya blouse and skirt in Belize are from Guatemala. Bhutan’s momos are pictured in Nepal. Mauritius uses an Indian sari and kurta. Bahrain uses a regional thobe, bisht and Omani halwa. El Salvador uses Mexican guayaberas. The [photo register](scripts/photos.json) records Commons file names and licences for the new downloads.

## Verification

The local build validated 149 standard ledgers. Each of these ten opened in Chromium at 1440 × 900 and 390 × 844. All five tabs loaded at each size. The checks cover structure, chart consistency and rendering. They do not independently verify every historical, political or legal claim.

## Field coverage

Counts refer to the current source files. A missing figure means no matching value was entered. It does not imply the source country has never published one.

| Country | Daily facts | Local JPGs | Unavailable stat rows | Unverified law entries |
|---|---:|---:|---:|---:|
| [Botswana](src/data/countries/botswana) | 30 | 13 | 8 | 3 |
| [Namibia](src/data/countries/namibia) | 31 | 14 | 10 | 3 |
| [Tunisia](src/data/countries/tunisia) | 31 | 15 | 10 | 2 |
| [Jamaica](src/data/countries/jamaica) | 31 | 15 | 9 | 3 |
| [Belize](src/data/countries/belize) | 31 | 13 | 9 | 3 |
| [Fiji](src/data/countries/fiji) | 31 | 15 | 9 | 3 |
| [Bhutan](src/data/countries/bhutan) | 30 | 15 | 11 | 3 |
| [Mauritius](src/data/countries/mauritius) | 31 | 13 | 12 | 3 |
| [Bahrain](src/data/countries/bahrain) | 31 | 14 | 11 | 3 |
| [El Salvador](src/data/countries/el-salvador) | 31 | 14 | 10 | 3 |
| **Total** | 308 | 141 | 99 | 29 |

The local JPG column excludes images shared with another country. All ten ledgers have photos for the leaders, all six landmarks, three garments and three courses.

Unfilled rows include company revenues, business-size distributions, wages, poverty, nationality breakdowns and some geographic records. Absence of company logos in the [gap audit](DATA-GAPS.md) reflects empty firm lists. No company has been ranked without a verified annual revenue. The migration list uses reported origins, not citizenship.

Self-identification and family reunification remain unverified in all ten countries. Face-covering rules remain unverified outside Tunisia. The legal summaries are research notes and need a jurisdiction-by-jurisdiction review.

The published Hofstede matrix supplies four scores for Jamaica and six for El Salvador. The other countries display cultural observations without a numeric score. No cuisine ranking is displayed for this batch.

## Data references

- [UN DESA migrant stock via Our World in Data](https://ourworldindata.org/grapher/migrant-stock-total) and [the 2024 bilateral origin table](https://catalog.ourworldindata.org/garden/un/2025-03-12/migrant_stock/migrant_stock_dest_origin.parquet)
- [World Bank indicators](https://data.worldbank.org/) and [ILOSTAT bulk data](https://ilostat.ilo.org/data/bulk/)
- [Countryeconomy sovereign rating table](https://countryeconomy.com/ratings) and [the archived World Factbook](https://github.com/factbook/factbook.json)
- [Hofstede dimension matrix](https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv) and [UNESCO World Heritage List](https://whc.unesco.org/en/list/)
