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
Done in God mode (`src/data/mapModes.ts`). Next: per-mode colour schemes (diverging for growth),
and the ledger's own figures for charted countries.

Picture layers (finer than one colour per country): "Where people live" is done
(`src/data/density.ts`, `npm run density`). Candidates next: night lights, terrain and rivers,
languages, religions, climate zones, historical empires.

## Famous people layer (God mode)
A God mode layer showing the most famous people from each country (not started yet).
Open questions: which category tab it lives in (People or Culture), how "famous" is measured
(e.g. Wikipedia page views or number of language editions, as in MIT's Pantheon dataset),
and whether the map shows one name per country or pins at birthplaces with a short card on hover.

## Rain layer (God mode)
A God mode layer showing rainfall per country (average yearly precipitation, e.g. World Bank
"Average precipitation in depth, mm per year"). Not started yet. Possibly a finer picture layer
(rainfall map) later, alongside the climate zones candidate.

## Compare two countries
Two ledgers side by side, with the trends chart showing both lines.

## More behaviour measures
Add to "Temperament": trust in other people (World Values Survey), hours worked (OECD),
volunteering or giving (World Giving Index).
