import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import strukli from './dishes/strukli.jpg';
import pasticada from './dishes/pasticada.jpg';
import kremsnita from './dishes/samoborska-kremsnita.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkMaraschino from './drinks/maraschino.jpg';

const FACTBOOK = { name: 'CIA World Factbook (final edition, Jan 2026): Croatia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/hr.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Croatian',
        note: 'Croatian is the only official language nationally, written in the Latin script; 95.2% name it in the 2021 census, Serbian 1.2%. Minority languages such as Italian (in Istria), Hungarian, Czech and Romani are co-official locally. Three dialect groups (Štokavian, Čakavian, Kajkavian) are spoken alongside the standard.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '30 May', note: 'Statehood Day: marks the day in 1990 when the first multi-party Croatian parliament convened. Independence itself was declared on 25 June 1991.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '10',
        year: '2026',
        note: '8 cultural and 2 natural (Plitvice Lakes and a share of the Primeval Beech Forests). The newest, the Venetian Works of Defence (shared with Italy and Montenegro), was added in 2017.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/hr' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Two kitchens: grilled fish, olive oil and truffles on the Adriatic coast; paprika sausages, freshwater fish and strudel inland.',
    ranking: {
      rank: 14,
      of: 100,
      score: 4.35,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (2026/27, rank read from the TasteAtlas Croatia search page)', url: 'https://www.tasteatlas.com/best/search/croatia' },
    },
    dishes: [
      { course: 'starter', name: 'Zagorski štrukli', detail: 'Pastry sheets rolled around fresh cottage cheese, sour cream and egg, then boiled or baked until golden; a staple of Zagorje farmhouse kitchens and on Zagreb menus', image: strukli, imageCredit: 'Bonč, CC BY-SA 3.0' },
      { course: 'main', name: 'Pašticada', detail: 'Dalmatian pot roast: beef marinated in vinegar and wine, then stewed for hours with prunes, nutmeg and prošek, served with homemade gnocchi; the dish of Sunday and feast days on the coast', image: pasticada, imageCredit: 'Imbehind, CC BY 4.0' },
      { course: 'dessert', name: 'Samoborska kremšnita', detail: 'Samobor cream cake: a square of thick vanilla custard and whipped cream between two sheets of crisp puff pastry, a speciality of the town west of Zagreb', image: kremsnita, imageCredit: 'M3zzz00, CC0' },
    ],
    drinks: [
      { name: 'Maraschino', kind: 'Liqueur', detail: 'Sour cherry liqueur from Zadar, made there since the 1500s', image: drinkMaraschino, imageCredit: 'Kenneth C. Zirkel, CC BY-SA 4.0' },
      { name: 'Plavac Mali', kind: 'Wine', detail: 'Big Dalmatian red grown on steep sea slopes of Pelješac' },
      { name: 'Pelinkovac', kind: 'Liqueur', detail: 'Bitter wormwood liqueur taken as a digestif' },
    ],
  },
  music: [
    { name: 'Klapa singing', detail: 'Unaccompanied a cappella songs from Dalmatia, sung by small male or female groups; UNESCO listed it as intangible heritage in 2012. Oliver Dragojević carried it into pop.' },
    { name: 'Tamburica', detail: 'Plucked string orchestras of Slavonia and Vojvodina, the sound of weddings and village festivals in the east.' },
    { name: 'Classical', detail: 'Vatroslav Lisinski wrote the first Croatian opera (1846), Dora Pejačević wrote the first Croatian symphony in 1917, and Zagreb’s Lisinski hall and Dubrovnik Summer Festival (since 1950) anchor the scene.' },
    { name: 'Pop & rock', detail: 'Parni Valjak, Prljavo Kazalište and Azra made Zagreb a rock capital in the 1980s; Severina, Oliver and Thompson dominate the charts today.' },
    { name: 'Festivals', detail: 'Ultra Europe in Split and Hideout on Pag draw electronic-music crowds, while the INmusic festival fills Lake Jarun in Zagreb every summer.' },
  ],
  history: [
    { year: 'c. 305', event: 'Emperor Diocletian builds his palace at Split, on the coast of the Roman province of Dalmatia.' },
    { year: '7th century', event: 'Croat tribes settle between the Adriatic and the Drava, arriving as the Avar and Slavic migrations reshape the region.' },
    { year: '925', event: 'Tomislav is crowned the first king of Croatia, uniting the Pannonian and Dalmatian duchies.' },
    { year: '1102', event: 'The Croatian crown passes to the Hungarian king under the Pacta conventa; Croatia keeps its own Sabor and ban (viceroy).' },
    { year: '1358', event: 'Venice gives up Dalmatia to Hungary and Croatia; Dubrovnik begins to rule itself as the Republic of Ragusa.' },
    { year: '1526', event: 'After the Ottoman victory at Mohács, Croatian nobles elect the Habsburg Ferdinand as king; much of the interior stays under Ottoman rule for 150 years.' },
    { year: '1699', event: 'The Peace of Karlowitz returns most of Slavonia to the Habsburgs; the Military Frontier shields the empire from the Ottomans.' },
    { year: '1848', event: 'Ban Josip Jelačić leads Croatian troops into Hungary and abolishes serfdom; the Illyrian movement had already standardised the language.' },
    { year: '1918', event: 'After the First World War Croatia joins the Kingdom of Serbs, Croats and Slovenes, soon renamed Yugoslavia.' },
    { year: '1941–1945', event: 'A puppet state backed by Germany and Italy runs Croatia; Tito’s partisans win the war and Croatia becomes a republic of socialist Yugoslavia.' },
    { year: '1991', event: 'Croatia declares independence on 25 June after a referendum; war with Serb forces and the Yugoslav army begins, and Vukovar falls after three months of siege.' },
    { year: '1995', event: 'Operation Storm retakes the Krajina in August; the Dayton Agreement ends the war in Bosnia, and the Danube region returns in 1998.' },
    { year: '2009', event: 'Croatia joins NATO on 1 April.' },
    { year: '2013', event: 'On 1 July Croatia becomes the 28th member of the European Union.' },
    { year: '2020', event: 'Zagreb earthquake in March and the Petrinja quake in December damage the capital and the central region.' },
    { year: '2023', event: 'Croatia adopts the euro and joins the Schengen area on 1 January.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=croatia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 73, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses decide and workers expect to be told; titles matter, and politicians and the church carry weight.' },
      { id: 'individualism', name: 'Individualism', score: 33, low: 'Group & family first', high: 'Self first', example: 'Family and friends come first: jobs and flats are found through relatives, and Sunday lunch is for the whole family.' },
      { id: 'achievement', name: 'Achievement drive', score: 40, low: 'Consensus, quality of life', high: 'Competition, success', example: 'A relaxed attitude to work: the coffee break, the long lunch and the summer holiday count as much as the career.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 80, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'People like clear rules, permits and a secure public job, and a stamp on a form is worth more than a promise.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 58, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic: families save for a house, often by building it themselves over many years.' },
      { id: 'indulgence', name: 'Indulgence', score: 33, low: 'Restrained', high: 'Enjoys life freely', example: 'More restrained than the beach image suggests: sober in public, with pleasure kept for the family table and the coffee bar.' },
      {
        id: 'trust',
        example: 'About one in seven trusts strangers: well below Germany and Slovenia, close to the Balkan average.',
        name: 'Trust in strangers',
        score: 14,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (13.6%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). Earlier values were 23% (1998), 18% (2004) and 19% (2010).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Coffee as a social act', text: 'A coffee in a café can last two hours; meeting someone "for a coffee" is the main way to talk business, politics or gossip.' },
      { title: 'Summers on the coast', text: 'Many families keep a holiday house or flat by the sea, and the whole country seems to move to the Adriatic in July and August.' },
      { title: 'Catholic calendar', text: 'Most people mark Christmas, Easter and the 15 August Assumption, and processions and pilgrimages to Marian shrines are large.' },
      { title: 'Football and sport', text: 'A small country with outsized success: a World Cup final in 2018 and semi-finals in 1998 and 2022, strong handball, water polo and tennis, and a national passion for the Vatreni.' },
      { title: 'Regional identity', text: 'Dalmatians, Slavonians, Istrians and Zagorci each have their own dialect, food and humour; locals joke about the "other Croatia" across the mountains.' },
      { title: 'Cravat and craft', text: 'The tie, lace from Pag and Lepoglava, the gingerbread licitar hearts of Zagreb and the Dalmatian dog show a taste for small, handmade symbols.' },
    ],
  },
};
