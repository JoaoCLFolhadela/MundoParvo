# Ideas backlog

Ideas agreed for later. Move an item into the app when we start on it.

## Main idea: zoom out into space
One of the project's main ideas. Started in December 2026: all the levels below can be reached by zooming out, in
`src/space/` (levels.ts holds what is at each stop, bodies.ts what is around each planet, cosmos.ts and ball.ts draw them). Zooming out past the whole map brings in clouds and
fills a loading bar ("You are about to leave Earth for outer space"). Once it is full you leave the Earth, one level at a time:
1. The Earth in space, with layers for space debris, the ISS and other space stations, and SpaceX satellites.
2. The Earth with the Moon, and from there down to the Moon and its landing places.
3. The planets and the whole solar system with what surrounds it, such as the asteroid belt. Zoom in on any planet to see
   its moons and spacecraft, and on to a moon or the ground, with the rovers.
4. Our galaxy, then its neighbours.
5. The web of galaxies.
6. The cosmic microwave background, the furthest anyone can explore.

It ties into the explorer ranks and quiz: the top "god" rank needs knowing the universe, so first exploring past
the Earth and out into space.
Tracker (what goes in each level, data sources, status): https://claude.ai/artifact/XAj16jeWJrfDKDm1DuWkjF
Concept page with illustrations: https://claude.ai/artifact/6uhEaxWAEKp5igZxDFYup6
Look and shape (ideas, nothing decided):
- In space the interface changes colour, from red and gold to space black, blue and cyan.
- Space probably has to be 3D. The world map stays 2D, because its simplicity is a main selling point.
- The globe is drawn without a 3D library (8 KB, loaded when someone leaves Earth). Three.js is only needed for
  close-up models such as the ISS, and can load when one is opened.
- Proposed: the ISS and similar objects as small glowing markers that face the viewer, bigger than true scale,
  moving along a drawn orbit; tapping one opens a card and a close-up 3D model.
- Always show the most famous objects. All the live ones is probably too many; phones could show only the famous.
- Clicking the ISS, or another of the most famous spacecraft, works like opening a country's ledger: a 3D model
  you can turn, hovering against a starry background, with a ledger of its statistics beside it.
- Every planet, moon, spacecraft and rover can be pressed. They open a small card for now, a ledger later.

Human objects (idea, not started): each planet's and moon's ledger gets one section for what people put there:
still working in orbit, dead in orbit, on the surface and only flown past, plus a few odd things left behind.
The Earth gets a chart per year of working satellites, dead ones and junk. Data candidate: GCAT (CC BY, commercial
use allowed with credit). Details are in the tracker.

The ISS ledger (idea): charts through time, like the country trends. Countries taking part, people
who have visited, people on board at any moment, money spent, modules added and cargo delivered.
Every series needs a source.

The station opens from the space view with its ledger, charts and our own 3D model. Next: a more
realistic model from NASA's free one, then going inside each module.

Nice to have, low priority: a climb through the history of flight between the clouds and space. Zooming out passes
a few landmarks, each clickable to read about it: the first crewed balloon (1783), weather balloons (1890s), the
Wright brothers' plane (1903), the German V-2 (flew 1942, reached space 1944) and Saturn V (1967, to the Moon 1969).
Only a few, so it isn't crowded and people want to keep zooming out. They follow history, not height: weather
balloons (about 30 km) fly far higher than the first planes.

Order of work: João started space on 23 December 2026, alongside the countries. All countries still get filled in
before any launch. Next for space: ledgers
instead of cards starting with the ISS and its 3D model, live positions, and the god rank for reaching the oldest light.

The oldest light is our own drawing with specks of the typical real size: ESA's Planck data may not be used
commercially without permission. Planet positions are real for the day; galaxies lie in their real directions.

To check: whether data on live positions may be used if the app ever earns money.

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
A God mode layer showing the most famous people from each country (not started yet).
Open questions: which category tab it lives in (People or Culture), how "famous" is measured
(e.g. Wikipedia page views or number of language editions, as in MIT's Pantheon dataset),
and whether the map shows one name per country or pins at birthplaces with a short card on hover.

## Rain layer (God mode)
Done: Land › Rainfall (World Bank long-term average, mm a year). Next: a finer picture layer
(rainfall map), alongside the climate zones candidate.

## World economic centre of gravity (God mode)
Done: Economy › Economic centre, a line with a dot per date from AD 1 to today and a card for each
(`scripts/fetch-econ-centre.mjs`, card texts in `src/data/econCentreNotes.json`). Still possible:
play it as an animation (could share the slider with "History as eras") and add a population centre line.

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

## Country videos (God mode)
An idea, not started, and maybe a bit too ambitious: it would take a long time to make.
Each country gets a video of about two minutes on its whole history and its present, what it looks like and what
its people are like, as a short summary of its ledger and the layers connected to it. A "play video" button sits
in the top corner, unlocked only in God mode.

Order: the history part comes first and should be properly animated. How to do that is still open.

Style for the present day: animated, but not a fully animated film. It can be like a slideshow: still pictures that
zoom in and out so that people seem to move. The reference is the animation in some videos of the YouTube channel
Veritasium. João may send example videos later.

To consider, not decided: fully AI-generated video for every country would be costly and could get history or
faces wrong. A narrated piece built from the app's own photos, maps and data would stay accurate.
