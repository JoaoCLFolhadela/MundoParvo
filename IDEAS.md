# Ideas backlog

Ideas agreed for later. Move an item into the app when we start on it.

## History as eras
A timeline slider (e.g. by century) that changes the map to show that era:
- borders and empires of the time (e.g. Portugal's empire in 1500, 1750, 1900),
- key events per country for the chosen era, reusing each country's `culture.history` timeline,
- possibly "era cards" in the ledger (Age of Discoveries, Estado Novo, Carnation Revolution...).
Open questions: where to get historical borders (e.g. open historical-boundaries datasets),
and how far back to go.

## Map modes
Done in God mode (`src/data/mapModes.ts`). Per-layer colour scales started (`ramp` on a map mode:
green forest, blue rainfall). Next: diverging scale for growth, and the ledger's own figures for charted countries.

Picture layers (finer than one colour per country): "Where people live" is done
(`src/data/density.ts`, `npm run density`). Candidates next: night lights, terrain and rivers,
languages, religions, climate zones, historical empires.

## Wealth per adult (Economy tab + map mode)
GDP per capita is what a country makes in a year. Wealth is what people own (homes, savings,
shares, minus debts). Add "Wealth per adult" (mean and median) as its own stat and map mode.
Source candidates: UBS Global Wealth Report (yearly, about 56 markets with full detail) or the
World Inequality Database (wid.world, net personal wealth per adult, most countries).

## Famous people layer (God mode)
The best-known person of each country, for the whole world (on hold since 22 Dec 2026).
- Wanted look, from a map João saw: the person's photo or painting cut to the shape of their country.
  Proposed: an SVG clip per country outline, with a small round portrait, shown on zoom, for countries
  too small or thin for a face. Check map speed and download size on a phone.
- Picks: the Pantheon dataset covers the job without Wikipedia lookups
  (`https://storage.googleapis.com/pantheon-public-data/person_2025_update.csv.bz2`, columns
  `bplace_country`, `hpi` = historical popularity, `l` = language editions, `non_en_page_views`).
  It is subjective, so allow hand overrides and maybe list runners-up on the card. Watch for noise
  (e.g. David Woodard for the USA by language count) and for countries of birth that differ from how
  people are identified (Kant is listed under Russia).
- Portraits: free-licence pictures only, with credits. Not fetched yet.

## Rain layer (God mode)
Done: Land › Rainfall (World Bank long-term average, mm a year). Next: a finer picture layer
(rainfall map), alongside the climate zones candidate.

## World economic centre of gravity (God mode)
A layer showing the world's economic centre of gravity as a line that moves across the globe
through time, played as an animation (not started yet). The point is the GDP-weighted average
location of all economic activity: for each year, weight each country (or region) by its GDP,
average their positions in 3D on the globe, and project the result back onto the surface.
Known versions: McKinsey Global Institute ("Urban world", 2012; AD 1 to 2025, drifting from
Asia to the North Atlantic around 1950 and swinging back east) and Danny Quah (LSE, 2011).
Open questions: data source for the past (Maddison Project for long history, World Bank GDP
from 1960), whether to compute our own line or redraw a published one, play controls
(could share the slider with "History as eras"), and whether to add a population centre line too.

## Military layers: nuclear detonations and fortresses (God mode)
Done as pins (Military › Nuclear blasts, Fortresses in `src/data/landmarks.ts`). Still to do: the per-country
test count as a map colour, and every single test rather than the main sites. Original plan:
- Nuclear detonations: every nuclear explosion, real (Hiroshima, Nagasaki) and tests, as pins
  at their sites, with country, year and yield on hover. Per-country count as the map colour.
- Historical fortresses and castles: pins for famous forts and castles, with a short card
  (built, by whom, still standing or ruin).

## Palaces layer (Culture tab)
Done as pins (Culture › Palaces), with a fortress and a palace for nearly every European and Asian country. Original plan: pins for famous royal and historical palaces in each country, with a short card on hover.
Could share pins and cards with the fortresses layer (and reuse heritage site visitor counts
where we have them).

## Compare two countries
Two ledgers side by side, with the trends chart showing both lines.

## More behaviour measures
Add to "Temperament": trust in other people (World Values Survey), hours worked (OECD),
volunteering or giving (World Giving Index).

## Search for a country
A small search box in the top bar: type a name, pick it, and the map flies there and opens the ledger.
Helps most with tiny countries (Malta, Luxembourg) that are hard to hit on a phone, and gives keyboard
users a way in, since the map itself can't be reached with the Tab key.

## Share a country
Give each country its own link (e.g. `#/portugal`, perhaps with the open tab), so it can be sent to someone,
bookmarked, and stepped through with the browser's back button.

## Camera for countries that cross the map's edge
Clicking the USA, Russia, New Zealand or Fiji flies to the wrong place: part of the country lies across the
180° line, so its bounding box spans the whole map (`path.bounds` in the fly-to effect of `WorldMap.tsx`).
Fix: frame the largest piece of land instead of the whole outline. France also zooms far out, because of French
Guiana, the Caribbean islands and Réunion; that one is known and can stay as it is.
