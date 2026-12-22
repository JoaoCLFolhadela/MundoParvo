import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import prsut from './dishes/prsut.jpg';
import zlikrofi from './dishes/zlikrofi.jpg';
import gibanica from './dishes/gibanica.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkLasko from './drinks/lasko.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Slovene; Italian and Hungarian locally',
        note: 'Slovene is the only national language, and Italian and Hungarian are co-official in the municipalities where those minorities live. Mother tongues in the 2002 census: Slovene 87.7%, Croatian 2.8%, Serbo-Croatian 1.8%, Bosnian 1.6%, Serbian 1.6%, Hungarian 0.4%, Italian 0.2%. Slovene keeps a dual number for two things and has many dialects.',
        confidence: 'estimate',
        source: { name: 'CIA World Factbook (final edition, Jan 2026)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/si.json' },
      },
      {
        label: 'National day',
        value: '25 June, Statehood Day',
        note: 'Marks the 1991 declaration of independence from Yugoslavia. Independence and Unity Day on 26 December remembers the 1990 plebiscite results. Both are public holidays.',
        confidence: 'official',
        source: { name: 'CIA World Factbook (final edition, Jan 2026)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/si.json' },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '5',
        year: '2024',
        confidence: 'official',
        note: 'Three cultural (the pile dwellings, Idrija and Plečnik) and two natural (Škocjan Caves and the beech forests); three are shared with other countries (pile dwellings, Idrija, beech forests). The Ljubljana works of Plečnik were added in 2021.',
        source: { name: 'Wikipedia: List of World Heritage Sites in Slovenia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Slovenia' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Alpine, Mediterranean and Pannonian at once: buckwheat žganci, Carniolan sausage, Karst ham, and walnut potica cake.',
    ranking: {
      hidden: true,
      rank: 68,
      of: 100,
      score: 3.96,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (2026/27, rank not confirmed in the TasteAtlas world ranking)', url: 'https://www.tasteatlas.com/best/search/slovenia' },
    },
    dishes: [
      { course: 'starter', name: 'Kraški pršut', detail: 'Karst air-dried ham, salted and dried by the cold bora wind in the Karst plateau for over a year, then sliced paper-thin and eaten with bread and Teran wine. It has EU protected status', image: prsut, imageCredit: 'Kraskras, CC BY-SA 4.0' },
      { course: 'main', name: 'Idrijski žlikrofi', detail: 'Little dumplings from Idrija filled with potato, onion and bacon, served with goulash or mutton sauce or with chives and cracklings. Made since the 19th century and protected by the EU since 2010', image: zlikrofi, imageCredit: 'Superchilum, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Prekmurska gibanica', detail: 'A layered pastry from the north-east with poppy seeds, walnuts, apples and cottage cheese between thin sheets of dough, topped with soured cream. Often called the national cake, with protected status in the EU', image: gibanica, imageCredit: 'Superchilum, CC BY-SA 4.0' },
    ],
    drinks: [
      { name: 'Cviček', kind: 'Wine', detail: 'Light red blend from Dolenjska, low in alcohol' },
      { name: 'Teran', kind: 'Wine', detail: 'Deep red from the Karst\'s red soil' },
      { name: 'Laško', kind: 'Beer', detail: 'Lager brewed in Laško since 1825', image: drinkLasko, imageCredit: 'Isiwal, CC BY-SA 4.0' },
    ],
  },
  music: [
    { name: 'Oberkrainer & polka', detail: 'The brisk accordion, clarinet and trumpet sound of Slavko Avsenik and his Original Oberkrainer, from the 1950s; hugely popular in Slovenia, Austria and Germany.' },
    { name: 'Folk songs & choirs', detail: 'Village choirs and the ljudske pesmi tradition: Slovenia has thousands of amateur choirs and the song "Zdravljica" is the national anthem’s text.' },
    { name: 'Laibach & the Ljubljana scene', detail: 'The industrial band Laibach, formed in 1980 in Trbovlje, provoked Yugoslavia and in 2015 became the first Western rock band to play in North Korea.' },
    { name: 'Classical heritage', detail: 'The Renaissance composer Jacobus Gallus (Jakob Petelin) came from Carniola, and the Slovenian Philharmonic dates to 1701, one of the oldest in Europe.' },
    { name: 'Pop, rock & Eurovision', detail: 'Rock bands such as Siddharta, singer-songwriter Vlado Kreslin and Eurovision entries since 1993; Slovenia’s best result there is 7th place in 1995.' },
  ],
  history: [
    { year: '7th c.', event: 'Slavic tribes settle the eastern Alps; the realm of Samo is the first known Slavic state (623–658).' },
    { year: '745', event: 'The Slavic principality of Carantania accepts Bavarian overlordship and Christianity, and the Carantanian ducal ceremony later inspires ideas of Slovene statehood.' },
    { year: '1282', event: 'The Habsburgs acquire Carniola and neighbouring lands, which they hold, with short breaks, until 1918.' },
    { year: '1550', event: 'Primož Trubar prints the first books in Slovene, and the Protestant Reformation makes it a written language.' },
    { year: '1809', event: 'Napoleon’s Illyrian Provinces, with Ljubljana as capital, bring French reforms and schools in Slovene.' },
    { year: '1848', event: 'The "United Slovenia" programme demands a single Slovene province inside the Habsburg Empire.' },
    { year: '1918', event: 'After the First World War Slovenes join the new Kingdom of Serbs, Croats and Slovenes, renamed Yugoslavia in 1929.' },
    { year: '1941', event: 'Germany, Italy and Hungary invade and partition the country; the Partisan resistance is among Europe’s strongest.' },
    { year: '1945', event: 'Slovenia becomes a socialist republic in Tito’s Yugoslavia and one of its richest parts.' },
    { year: '1990', event: 'In a plebiscite on 23 December about 88% of voters back independence.' },
    { year: '1991', event: 'Slovenia declares independence on 25 June; the ten-day war with the Yugoslav army follows, with few casualties.' },
    { year: '2004', event: 'Slovenia joins NATO and the European Union.' },
    { year: '2007', event: 'It adopts the euro, the first former communist state to do so, and joins the Schengen area.' },
    { year: '2021', event: 'Slovenia takes the EU Council presidency; Ljubljana’s Plečnik works join the World Heritage list.' },
    { year: '2023', event: 'The worst floods in the country’s history hit in August.' },
    { year: '2026', event: 'A near-tie election in March ends with Janez Janša returning as prime minister for a fourth time.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=slovenia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 71, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses are expected to decide and titles matter, a legacy of Habsburg and Yugoslav bureaucracy, though people grumble about the elite.' },
      { id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', example: 'Family, village and club ties are strong; people marry late, live near their parents and join associations such as the fire brigade or the mountaineering society.' },
      { id: 'achievement', name: 'Achievement drive', score: 19, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Modesty and work-life balance count for more than boasting; Slovenes hike, cycle and garden on weekends and keep to a low profile about success.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 88, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Permits, stamps, planning and insurance dominate daily life, and people prefer secure jobs and clear procedures.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 49, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Neither strongly traditional nor strongly pragmatic: families save and own their homes, yet tradition and the Catholic calendar still shape the year.' },
      { id: 'indulgence', name: 'Indulgence', score: 48, low: 'Restrained', high: 'Enjoys life freely', example: 'Neither restrained nor indulgent: café life, wine and outdoor leisure are valued, with a strong work ethic.' },
      {
        id: 'trust',
        example: 'One in four says most people can be trusted, a level in the middle of southern and eastern Europe, well below Scandinavia.',
        name: 'Trust in strangers',
        score: 25,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (25.3%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2017–2022 wave). It was 16.3% in 1993 and 21.1% in 2010.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Order and tidiness', text: 'Villages, gardens and the capital are kept immaculate; Ljubljana won the European Green Capital title in 2016 and bans cars from its centre.' },
      { title: 'Love of the mountains', text: 'Climbing Triglav is a national rite of passage; hiking huts, mountain rescue and the Alpine Association are national institutions.' },
      { title: 'Reserved but hospitable', text: 'Slovenes can seem shy at first, then are generous hosts, with homemade schnapps, honey and dishes pressed on guests.' },
      { title: 'A nation of beekeepers', text: 'Beekeeping is a national passion, with the Carniolan bee, a UN World Bee Day on 20 May started by Slovenia in 2017, and painted hive panels.' },
      { title: 'Poetry and language pride', text: 'The national poet France Prešeren is on the 2-euro coin and the culture holiday on 8 February; the language is guarded as the core of identity.' },
      { title: 'Small-country pragmatism', text: 'A population of two million, long under larger empires, makes people practical, flexible and wary of showing off.' },
    ],
  },
};
