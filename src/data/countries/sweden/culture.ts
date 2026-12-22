import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import toastSkagen from './dishes/toast-skagen.jpg';
import kottbullar from './dishes/kottbullar.jpg';
import princessCake from './dishes/princess-cake.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkJulmust from './drinks/julmust.jpg';
import drinkSnaps from './drinks/snaps.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Swedish',
        note: 'Swedish is the main language and, since 2009, the official one. Five minority languages are recognised: Sámi, Finnish, Meänkieli (Tornedal Finnish), Romani and Yiddish. Most Swedes also speak good English.',
        confidence: 'official',
        source: { name: 'CIA World Factbook (final edition, Jan 2026): Sweden', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sw.json' },
      },
      { label: 'National day', value: '6 June', note: 'Marks the election of Gustav Vasa as king in 1523 and the 1809 constitution. It became a public holiday only in 2005.', confidence: 'official', source: { name: 'CIA World Factbook (final edition, Jan 2026): Sweden', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sw.json' } },
      {
        label: 'UNESCO World Heritage sites',
        value: '15',
        year: '2026',
        note: '13 cultural, 1 natural (the High Coast / Kvarken Archipelago, shared with Finland) and 1 mixed (Laponia).',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/se' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Meatballs with lingonberries, pickled herring, crispbread and the smörgåsbord buffet, plus the daily fika coffee break.',
    ranking: {
      hidden: true,
      rank: 70,
      of: 100,
      score: 3.95,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (estimate: rank read from a summarised page, edition label inferred)', url: 'https://www.tasteatlas.com/sweden' },
    },
    dishes: [
      { course: 'starter', name: 'Toast Skagen', detail: 'Toasted bread piled with prawns in a mayonnaise-and-dill dressing, topped with whitefish roe (löjrom) and a lemon wedge; invented in 1959 by the restaurateur Tore Wretman and named after the Danish port of Skagen', image: toastSkagen, imageCredit: 'Liamking17, CC BY-SA 4.0' },
      { course: 'main', name: 'Köttbullar', detail: 'Swedish meatballs of beef and pork in cream sauce, served with boiled potatoes, lingonberry jam and pickled cucumber; the national home-cooking classic, known worldwide through IKEA', image: kottbullar, imageCredit: 'Anna M Johansson (SLU), CC BY-SA 3.0' },
      { course: 'dessert', name: 'Prinsesstårta', detail: 'Princess cake: layers of sponge, raspberry jam and custard under a dome of whipped cream and green marzipan with a pink rose; named after the daughters of Prince Carl in the 1920s', image: princessCake, imageCredit: 'MarcellusW, CC0' },
    ],
    drinks: [
      { name: 'Julmust', kind: 'Soft drink', detail: 'Christmas soda that outsells cola every December', image: drinkJulmust, imageCredit: 'Tage Olsin, CC BY-SA 2.5' },
      { name: 'Punsch', kind: 'Liqueur', detail: 'Sweet arrack liqueur, served warm with Thursday pea soup' },
      { name: 'Snaps', kind: 'Spirit', detail: 'Flavoured brännvin, drunk in short shots after a drinking song', image: drinkSnaps, imageCredit: 'User:JIP, CC BY-SA 4.0' },
    ],
  },
  music: [
    { name: 'Folk music & nyckelharpa', detail: 'The nyckelharpa, a keyed fiddle from Uppland, and fiddle dance tunes (polska) from Dalarna and Hälsingland are the core of Swedish folk music, kept alive at gatherings like the Folk at Heart and Falun Folkmusik festival.' },
    { name: 'Pop export', detail: 'ABBA, Roxette, Ace of Base, Robyn and Swedish House Mafia made Sweden a pop powerhouse; the producer Max Martin has written more number-one US singles than almost anyone after the Beatles.' },
    { name: 'Eurovision', detail: 'Sweden has won the Eurovision Song Contest seven times by 2023 (1974 ABBA, 1984, 1991, 1999, 2012 Loreen, 2015 Måns Zelmerlöw and 2023 Loreen), a record shared with Ireland.' },
    { name: 'Heavy metal & rock', detail: 'Europe, Ghost, In Flames and Opeth carry a long Swedish tradition of melodic metal, and The Hives and Refused led its garage and punk scenes.' },
    { name: 'Choirs & classical', detail: 'Choral singing is widespread, with the Lucia choirs of each December; the Stockholm Philharmonic, the Royal Opera and composers such as Wilhelm Stenhammar and Hilding Rosenberg anchor the classical scene.' },
  ],
  history: [
    { year: 'c. 750–1050', event: 'The Viking Age: Swedish Norsemen (the Rus) trade and settle along the rivers of the east, reaching Constantinople; Birka is the main trading town.' },
    { year: '1397', event: 'The Kalmar Union joins Sweden, Denmark and Norway under one monarch, a union that Sweden keeps leaving.' },
    { year: '1520', event: 'The "Stockholm Bloodbath": Danish king Christian II has Swedish nobles executed, sparking a revolt.' },
    { year: '1523', event: 'Gustav Vasa is elected king on 6 June, ending the Kalmar Union and founding the modern Swedish state; today that date is the national day.' },
    { year: '1527', event: 'The Reformation: at the Riksdag of Västerås Sweden breaks with Rome and the Church comes under the crown.' },
    { year: '1611–1718', event: 'The Age of Greatness: under Gustavus Adolphus and later kings, Sweden wins territory around the Baltic and becomes a major European power.' },
    { year: '1709', event: 'Charles XII’s army is crushed by Russia at Poltava, the start of the end of Swedish great-power status.' },
    { year: '1809', event: 'Sweden loses Finland to Russia and adopts a new constitution that limits the king.' },
    { year: '1814', event: 'Sweden forces Norway into a union after the Napoleonic wars; it is Sweden’s last war.' },
    { year: '1814–', event: 'Sweden is at peace for over two centuries and keeps a policy of non-alignment in peacetime and neutrality in war.' },
    { year: '1840–1930', event: 'Poverty and famine drive around 1.3 million Swedes to emigrate, mostly to North America.' },
    { year: '1905', event: 'The union with Norway is peacefully dissolved.' },
    { year: '1932', event: 'The Social Democrats take power and, with few breaks, build the Swedish welfare state over four decades.' },
    { year: '1971', event: 'The two-chamber Riksdag is replaced by a single chamber (in force 1971); the 1974 constitution removes the king’s political power.' },
    { year: '1995', event: 'Sweden joins the European Union; it keeps the krona after a 2003 referendum rejects the euro.' },
    { year: '2024', event: 'Sweden joins NATO on 7 March, ending two centuries of non-alignment after Russia’s invasion of Ukraine.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=sweden' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 31, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses and ministers are addressed by first name, decisions are made by consensus and no one expects special treatment.' },
      { id: 'individualism', name: 'Individualism', score: 71, low: 'Group & family first', high: 'Self first', example: 'Children are raised to be independent and many adults live alone, while the welfare state replaces family as the safety net.' },
      { id: 'achievement', name: 'Achievement drive', score: 5, low: 'Consensus, quality of life', high: 'Competition, success', example: 'The lowest score in the world: lagom ("just enough"), generous parental leave and a dislike of boasting rule.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 29, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Comfortable with change and new ideas, and at ease with improvised plans, while trusting institutions to be fair.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 53, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic: pensions and public investment look decades ahead, but traditions like midsummer remain strong.' },
      { id: 'indulgence', name: 'Indulgence', score: 78, low: 'Restrained', high: 'Enjoys life freely', example: 'Leisure, fika coffee breaks, summer houses and long holidays are treated as a right.' },
      {
        id: 'trust',
        example: 'About six in ten trust strangers: among the highest in the world, well above Germany and Belgium.',
        name: 'Trust in strangers',
        score: 63,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2017',
        note: 'Share of people who say "most people can be trusted" rather than "you need to be very careful" in the World Values Survey wave 2017–2022, recalled from the OWID series rather than re-read for this entry, so treat the exact figure as an estimate.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Lagom', text: 'The word means "not too much, not too little": the ideal of balance and moderation that shapes how Swedes eat, dress, work and share.' },
      { title: 'Fika', text: 'The daily coffee-and-cinnamon-bun break is a social ritual in offices and homes, one of the best-known Swedish customs.' },
      { title: 'Janteloven', text: 'The Law of Jante, an unwritten code that no one should think themselves better than others, gives Swedes a modest public manner.' },
      { title: 'Everyman’s right', text: 'Allemansrätten lets anyone walk, camp and pick berries on almost any land, including private ground, as long as they do not disturb or destroy.' },
      { title: 'Queueing and punctuality', text: 'Orderly queues with numbered tickets, timed arrivals and quiet in public spaces are all expected.' },
      { title: 'Midsummer and Lucia', text: 'The year turns around two light festivals: midsummer in June, with maypole, herring and schnapps, and Lucia in December, with candles and saffron buns.' },
    ],
  },
};
