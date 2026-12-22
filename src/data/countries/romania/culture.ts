import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import ciorba from './dishes/ciorba-de-burta.jpg';
import sarmale from './dishes/sarmale.jpg';
import papanasi from './dishes/papanasi.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkTuica from './drinks/tuica.jpg';
import drinkSocata from './drinks/socata.jpg';

const FACTBOOK = {
  name: 'CIA World Factbook (final edition, Jan 2026): Romania',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ro.json',
};

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Romanian',
        note: 'Romanian is the only official language and a Romance language, closest to Italian, with Slavic and Turkish loanwords. Hungarian is spoken by 6.3% (mostly in Harghita and Covasna) and Romani by 1.2%; Hungarian is co-official locally where a minority tops 20%. Census 2021, mother tongue of those who declared one.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '1 December', note: 'Great Union Day: marks the union of Transylvania with the Kingdom of Romania, declared at Alba Iulia in 1918.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '11',
        year: '2026',
        note: '9 cultural and 2 natural (the Danube Delta, and a share of the Carpathian beech forests). The newest, added in 2024, are Brâncuși’s monuments at Târgu Jiu and the Roman frontier in Dacia.',
        confidence: 'official',
        source: { name: 'Wikipedia: List of World Heritage Sites in Romania', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Romania' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Sour soups (ciorbă), sarmale cabbage rolls, mititei grilled sausages and polenta with cheese, under Balkan and Hungarian influence.',
    ranking: {
      rank: 37,
      of: 100,
      score: 4.1,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas, rank from memory (not read from TasteAtlas)', url: 'https://www.tasteatlas.com/best-cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Ciorbă de burtă', detail: 'Sour tripe soup simmered with beef or pork stock, thickened with sour cream and egg yolk, and finished with garlic and vinegar. A late-night restaurant staple and a famous hangover cure.', image: ciorba, imageCredit: 'Sacha47, CC BY-SA 4.0' },
      { course: 'main', name: 'Sarmale', detail: 'Cabbage leaves (or vine leaves) rolled around spiced pork and rice, simmered for hours in sauerkraut juice and served with polenta and sour cream. The dish of Christmas and weddings.', image: sarmale, imageCredit: 'Lauren Stephan, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Papanași', detail: 'Fried or boiled doughnuts of fresh cheese, topped with sour cream and sour-cherry jam; a plate of them ends a meal in any Romanian inn.', image: papanasi, imageCredit: 'Toniher, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Țuică', kind: 'Spirit', detail: 'Plum brandy, the welcome drink in the countryside', image: drinkTuica, imageCredit: 'Chainwit., CC BY-SA 4.0' },
      { name: 'Socată', kind: 'Soft drink', detail: 'Lightly fermented elderflower drink made at home in spring', image: drinkSocata, imageCredit: 'Bogdan29roman, CC BY-SA 3.0' },
      { name: 'Fetească Albă', kind: 'Wine', detail: 'Old local white grape of Transylvania and Moldavia' },
    ],
  },
  music: [
    { name: 'Doina & village folk', detail: 'The doina is a slow, free-rhythm lament sung or played on the pan flute, violin or cobza; the hora and sârba are the dances. The pan flute, or nai, was made famous by Gheorghe Zamfir.' },
    { name: 'Lăutari', detail: 'Hereditary Romani violinists and cimbalom players, from Clejani, have played at Romanian weddings and feasts for centuries; Taraf de Haïdouks brought the sound to world stages.' },
    { name: 'Classical', detail: 'George Enescu, composer of the Romanian Rhapsodies and teacher of Yehudi Menuhin, is the national composer; Bucharest holds the biennial George Enescu Festival.' },
    { name: 'Manele', detail: 'A Balkan-Oriental pop style with synthesisers, sung in Romanian and loved by many, scorned by others; it dominates weddings and playlists.' },
    { name: 'Pop and electronic', detail: 'O-Zone’s Dragostea din tei topped the charts in many European countries in 2004, and Inna, Alexandra Stan and Edward Maya made Romanian dance pop a worldwide export. Theatre and film also lead: the new Romanian cinema of Cristian Mungiu won the Palme d’Or in 2007.' },
  ],
  history: [
    { year: '101–106', event: 'Emperor Trajan conquers Dacia in two wars; the province is Romanised and its people take up Latin, the root of Romanian.' },
    { year: '271', event: 'The Romans withdraw legions south of the Danube; Latin-speaking communities survive in the Carpathians.' },
    { year: '1241', event: 'Mongols invade Transylvania; German Saxons and Hungarian lords later build fortified towns and churches.' },
    { year: '1330', event: 'Basarab I defeats the Hungarian king at Posada and founds the principality of Wallachia; Moldavia follows around 1359.' },
    { year: '1457–1504', event: 'Stephen the Great rules Moldavia and wins most of his battles, including over the Ottomans, and builds dozens of painted monasteries.' },
    { year: '1600', event: 'Michael the Brave briefly unites Wallachia, Transylvania and Moldavia under one ruler.' },
    { year: '1718', event: 'Habsburgs take Oltenia, then Bukovina in 1775, while the Ottomans and Russians contest the principalities.' },
    { year: '1859', event: 'Moldavia and Wallachia elect the same prince, Alexandru Ioan Cuza, forming the United Principalities.' },
    { year: '1877–1881', event: 'Independence from the Ottomans after the war of 1877–78; Carol I is crowned first King of Romania in 1881.' },
    { year: '1918', event: 'After the First World War Bessarabia, Bukovina and Transylvania join the kingdom on 1 December: Greater Romania.' },
    { year: '1940', event: 'Under Soviet and Axis pressure Romania loses Bessarabia, Northern Bukovina and Northern Transylvania; it joins the Axis, and in 1944 King Michael turns it against Germany.' },
    { year: '1947', event: 'The king is forced to abdicate and a communist republic follows; Nicolae Ceaușescu leads the party from 1965.' },
    { year: '1989', event: 'Protests in Timișoara in December topple Ceaușescu, who is executed on 25 December after a quick trial.' },
    { year: '2004', event: 'Romania joins NATO, followed by the European Union on 1 January 2007.' },
    { year: '2024', event: 'The Constitutional Court annuls the presidential first round in December; the rerun in May 2025 elects Nicușor Dan.' },
    { year: '2025', event: 'Land borders open fully within Schengen on 1 January, after air and sea checks ended in 2024.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=romania' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 90, low: 'Flat, equal', high: 'Hierarchical', example: 'Among the highest in Europe: bosses decide, titles matter, and people expect those in power to enjoy privileges.' },
      { id: 'individualism', name: 'Individualism', score: 30, low: 'Group & family first', high: 'Self first', example: 'Family and personal networks carry weight: relatives help with jobs, childcare and housing, and favours matter more than formal rules.' },
      { id: 'achievement', name: 'Achievement drive', score: 42, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Leaning towards consensus and quality of life: people value good food, hospitality and time with friends over a race for status.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 90, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'A high need for rules and paperwork, though workarounds and personal connections are common when the rules fail.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 52, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Mixed: respect for tradition and family sits beside a practical readiness to adapt, as shown by the millions who left to work abroad.' },
      { id: 'indulgence', name: 'Indulgence', score: 20, low: 'Restrained', high: 'Enjoys life freely', example: 'A restrained, cynical streak: people tend to expect little from officials and the future, though feasts, weddings and holidays are lavish.' },
      {
        id: 'trust',
        example: 'About one in eight say most people can be trusted: low, among the lowest in the EU.',
        name: 'Trust in strangers',
        score: 12,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (12.1%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). Earlier readings were 17.8% (2010) and 7.7% (2014).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Hospitality and the table', text: 'A guest is fed first and often too much: homemade țuică plum brandy, pickles, cured meats and cake appear before anyone asks.' },
      { title: 'Family first', text: 'Grandparents raise many children while parents work abroad, and relatives are the safety net when institutions fall short.' },
      { title: 'Orthodox rhythms', text: 'Easter, with its midnight candlelight service, outranks Christmas; fasting seasons and saints’ days still shape the calendar even for the less religious.' },
      { title: 'Scepticism and dark humour', text: 'Decades of dictatorship and corruption left a habit of joking about the state and of trusting friends and kin over officials.' },
      { title: 'Village roots in a modern country', text: 'Many city-dwellers keep a family house in the village, and spring traditions like the Mărțișor, a red and white string given on 1 March, mark the new year.' },
      { title: 'A Latin island', text: 'Romanians see themselves as a Latin people among Slavs and Hungarians, and the language and love of Paris, Rome and French culture are part of that self-image.' },
    ],
  },
};
