import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import graflax from './dishes/graflax.jpg';
import hangikjot from './dishes/hangikjot.jpg';
import vinarterta from './dishes/vinarterta.jpg';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Iceland',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ic.json',
};

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Icelandic',
        note: 'The only official language, and by law the language of the state. English is widely spoken, Polish is the largest immigrant language, and Icelandic Sign Language has been recognised since 2011. Icelandic has changed so little that medieval sagas can be read by schoolchildren, and new words are coined from native roots rather than borrowed.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '17 June', note: 'Marks the birthday of the independence leader Jón Sigurðsson (1811) and the founding of the republic in 1944.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '3',
        year: '2026',
        note: 'Þingvellir (cultural, 2004), Surtsey (natural, 2008) and Vatnajökull National Park (natural, 2019).',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/is' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'An island larder of lamb, cod, skyr and rye bread, plus winter traditions like fermented shark and smoked lamb.',
    ranking: {
      hidden: true,
      rank: 39,
      of: 47,
      score: 3.8,
      edition: '2026/27',
      source: { name: 'TasteAtlas, map of European cuisines with ratings (rank among European cuisines; the world rank was not found, and the field size of 47 is an estimate)', url: 'https://www.tasteatlas.com/map-of-european-cuisines-with-ratings' },
    },
    dishes: [
      { course: 'starter', name: 'Graflax', detail: 'Salmon cured with salt, sugar and dill, sliced thin and served with mustard sauce on rye; the best-rated Icelandic dish on TasteAtlas (4.3). The photo shows a Scandinavian gravlax plate.', image: graflax, imageCredit: 'Esquilo, CC BY-SA 3.0' },
      { course: 'main', name: 'Hangikjöt', detail: 'Lamb smoked over dung or birch and boiled, eaten cold or hot with white sauce, peas and potatoes; the traditional Christmas dish', image: hangikjot, imageCredit: 'Martin Sønderlev Christensen, CC BY-SA 2.0' },
      { course: 'dessert', name: 'Vínarterta', detail: 'The "Vienna cake", layers of thin cardamom biscuit with prune filling, a Christmas favourite brought to Canada by Icelandic emigrants', image: vinarterta, imageCredit: 'Navaro, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Brennivín', kind: 'Spirit', detail: 'Caraway schnapps nicknamed \'Black Death\', drunk with fermented shark' },
      { name: 'Jólaöl', kind: 'Soft drink', detail: 'Christmas mix of malt drink and orange soda' },
      { name: 'Coffee', kind: 'Hot drink', detail: 'Icelanders are among the world\'s biggest coffee drinkers' },
    ],
  },
  music: [
    { name: 'Rímur & folk song', detail: 'Rímur are chanted epic ballads, sung since the Middle Ages, and the tvísöngur two-part chant is unique to Iceland; the langspil and fiðla are old folk instruments.' },
    { name: 'Classical & choirs', detail: 'The Iceland Symphony Orchestra plays in the Harpa concert hall, and choral singing is a mass hobby; Jón Leifs and Anna Þorvaldsdóttir are best-known composers.' },
    { name: 'Björk & art-pop', detail: 'Björk, from the Sugarcubes to her solo career since 1993, took Icelandic experimental pop to the world; Sigur Rós and Of Monsters and Men followed.' },
    { name: 'Post-rock & ambient', detail: 'Sigur Rós, Mugison, Jóhann Jóhannsson and Ólafur Arnalds blend strings, electronics and sparse piano into a recognisable northern sound, often used in film scores.' },
    { name: 'Festivals', detail: 'Iceland Airwaves in Reykjavík, held each November since 1999, is the main showcase for new music; Reykjavík is a UNESCO City of Literature and has hundreds of bands for its population.' },
  ],
  history: [
    { year: '874', event: 'Ingólfr Arnarson, a Norse settler, makes the first permanent home at Reykjavík, according to the Book of Settlements.' },
    { year: '930', event: 'The Althing is founded at Þingvellir, the beginning of the Icelandic Commonwealth.' },
    { year: '1000', event: 'The Althing adopts Christianity by decision of its law speaker, while allowing private pagan rites.' },
    { year: '1262', event: 'After civil strife, Icelandic chieftains accept the Norwegian king, ending the Commonwealth.' },
    { year: '1380', event: 'Norway and Iceland pass to the Danish crown.' },
    { year: '1550', event: 'The Reformation is imposed: the Catholic bishop Jón Arason is executed and Lutheranism becomes the state church.' },
    { year: '1783', event: 'The Laki eruption poisons pastures and kills about half the livestock; the "Mist Hardships" famine kills about a fifth of the people.' },
    { year: '1874', event: 'Denmark gives Iceland its first constitution on the 1,000th anniversary of settlement.' },
    { year: '1918', event: 'Iceland becomes a sovereign kingdom in union with Denmark.' },
    { year: '1944', event: 'The Republic of Iceland is proclaimed on 17 June, cutting the last tie with the Danish crown.' },
    { year: '1949', event: 'Iceland is a founding member of NATO, and has had no army of its own since.' },
    { year: '1958', event: 'The first Cod War with Britain begins when Iceland extends its fishing limit to 12 nautical miles; further wars follow in 1972 and 1975 over 50 and 200 miles.' },
    { year: '1980', event: 'Vigdís Finnbogadóttir becomes the first woman in the world to be elected president.' },
    { year: '1994', event: 'Iceland joins the European Economic Area, gaining access to the single market without joining the EU.' },
    { year: '2008', event: 'The three biggest banks collapse in October and the króna loses half its value; capital controls follow and last until 2017.' },
    { year: '2010', event: 'The Eyjafjallajökull eruption sends ash over Europe and stops flights for days.' },
    { year: '2024', event: 'Halla Tómasdóttir is elected president, and in December Kristrún Frostadóttir becomes prime minister.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor); site not reachable from this session, values from the published Iceland scores and not re-checked', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=iceland' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 30, low: 'Flat, equal', high: 'Hierarchical', example: 'Everyone is on first-name terms, from the prime minister down, and the phone book is sorted by first name.' },
      { id: 'individualism', name: 'Individualism', score: 60, low: 'Group & family first', high: 'Self first', example: 'People value independence and speak their mind, but a small, tight society means everyone knows who your relatives are.' },
      { id: 'achievement', name: 'Achievement drive', score: 10, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Among the lowest in the world: shared care, generous parental leave, equal pay and a dislike of boasting.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 50, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Living with volcanoes and storms breeds practicality: "þetta reddast", it will all work out, is the national motto of improvisation.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 28, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'A strong respect for the sagas, naming customs and the past, with a taste for quick results over long plans.' },
      { id: 'indulgence', name: 'Indulgence', score: 67, low: 'Restrained', high: 'Enjoys life freely', example: 'Long summer nights, hot-pool socialising, and a lively weekend nightlife in Reykjavík.' },
      {
        id: 'trust',
        example: 'About six in ten say most people can be trusted, a level close to Scandinavia.',
        name: 'Trust in strangers',
        score: 62,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (62.3%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey, 2022).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Þetta reddast', text: 'The shrug-and-carry-on attitude that things will somehow work out, shaped by life on a volcanic island with unpredictable weather.' },
      { title: 'Patronymic names', text: 'Most Icelanders take a father’s or mother’s first name plus "son" or "dóttir" as their surname, and use first names with everyone.' },
      { title: 'Book flood', text: 'On Christmas Eve families exchange books and read through the night, the Jólabókaflóð; Iceland publishes more books per head than almost anywhere.' },
      { title: 'Hot pools', text: 'Swimming pools heated by geothermal water are the neighbourhood meeting place, and you shower naked before getting in.' },
      { title: 'Elves and sagas', text: 'Many Icelanders will not rule out huldufólk, the hidden people, and road builders have rerouted around "elf rocks"; the medieval sagas are family history.' },
      { title: 'Equality and a small world', text: 'With about 390,000 people, everyone is a few steps from the president; gender equality is a national project, and Iceland has topped the gender gap index for years.' },
    ],
  },
};
