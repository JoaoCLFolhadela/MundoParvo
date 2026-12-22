import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import gibanica from './dishes/gibanica.jpg';
import cevapi from './dishes/cevapi.jpg';
import tulumba from './dishes/tulumba.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkSljivovica from './drinks/sljivovica.jpg';
import drinkBermet from './drinks/bermet.jpg';
import drinkSerbianCoffee from './drinks/serbian-coffee.jpg';

const FACTBOOK: { name: string; url: string } = { name: 'CIA World Factbook (final edition, Jan 2026): Serbia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ri.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Serbian',
        note: 'Serbian is the official language, written in Cyrillic and Latin alike (Cyrillic is the constitutional script). Hungarian (3.4%), Bosnian (1.9%) and Romani (1.4%) follow in the 2011 census. Vojvodina also has Slovak, Romanian, Croatian and Rusyn as official provincial languages.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '15 February', note: 'Statehood Day, marking the first constitution of 1835 (the Sretenje Constitution). Vidovdan on 28 June, the Kosovo battle of 1389, is a major commemoration but not the national day.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '5',
        year: '2026',
        note: 'All five are cultural: Stari Ras and Sopoćani, Studenica, the Medieval Monuments in Kosovo, Gamzigrad-Romuliana and the Stećci graveyards (2016, shared with three other countries). Kosovo is administered separately from Serbia.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/rs' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'A grill culture: ćevapčići, pljeskavica and roast pork, with kajmak cream, ajvar, stuffed cabbage and burek.',
    ranking: {
      rank: 15,
      of: 100,
      score: 4.4,
      edition: '2024/25',
      hidden: true,
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank from a Serbian press article, score a guess; not read from TasteAtlas)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Gibanica', detail: 'Layered pie of thin filo pastry, white cheese and eggs, baked until golden and eaten warm as a savoury starter or breakfast', image: gibanica, imageCredit: 'Arousing Appetites, CC BY-SA 3.0' },
      { course: 'main', name: 'Ćevapi', detail: 'Small skinless minced-meat sausages grilled over charcoal, served with chopped onion, flatbread (lepinja) and kajmak cream; shared across the Balkans, with a strong Serbian version', image: cevapi, imageCredit: 'Nenad Stojkovic, CC BY 2.0' },
      { course: 'dessert', name: 'Tulumba', detail: 'Fried choux-pastry fingers soaked in sugar syrup, a sweet of Ottoman origin sold warm in every bakery', image: tulumba, imageCredit: 'Risteristevski, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Šljivovica', kind: 'Spirit', detail: 'Plum brandy; its making in Serbia is UNESCO heritage since 2022', image: drinkSljivovica, imageCredit: 'Chr, Public domain' },
      { name: 'Bermet', kind: 'Wine', detail: 'Spiced dessert wine from Fruška Gora', image: drinkBermet, imageCredit: 'SofijaSimunovic, CC BY-SA 4.0' },
      { name: 'Serbian coffee', kind: 'Hot drink', detail: 'Boiled coffee in a small pot, at the centre of social life', image: drinkSerbianCoffee, imageCredit: 'Eaeeae, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Gusle & epic song', detail: 'A singer accompanies heroic poems about Kosovo and the medieval heroes on the one-stringed gusle; the tradition is on UNESCO\u2019s intangible heritage list (2018).' },
    { name: 'Kolo', detail: 'The circle dance, danced with no musical stops at weddings and festivals; \u201cthe Kolo, traditional folk dance\u201d was inscribed by UNESCO in 2017.' },
    { name: 'Brass bands', detail: 'The Guča Trumpet Festival, held every August since 1961, draws hundreds of thousands to hear the fast Balkan brass sound; Boban Marković is its best-known leader.' },
    { name: 'Classical', detail: 'Stevan Mokranjac, the founder of modern Serbian choral music, and composers such as Petar Konjović; the Belgrade Philharmonic dates from 1923.' },
    { name: 'Pop, rock & turbo-folk', detail: 'Rock bands Riblja Čorba and Partibrejkers, and the popular turbo-folk of Ceca; Marija Šerifović won Eurovision 2007 with \u201cMolitva\u201d, held in Belgrade the next year.' },
  ],
  history: [
    { year: '7th century', event: 'Slavic tribes settle the Balkans; Serbs organise principalities under Byzantine influence.' },
    { year: '1166', event: 'Stefan Nemanja takes power in Raška and founds the Nemanjić dynasty that rules for two centuries.' },
    { year: '1219', event: 'Saint Sava wins the independence of the Serbian Orthodox Church (archbishopric).' },
    { year: '1346', event: 'Stefan Dušan is crowned emperor of the Serbs and Greeks; his empire is the largest in the medieval Balkans.' },
    { year: '1389', event: 'The Battle of Kosovo: the Ottomans defeat Prince Lazar\u2019s army, a defeat that became the central national legend.' },
    { year: '1459', event: 'The fall of Smederevo ends the Serbian Despotate; Ottoman rule lasts more than three centuries.' },
    { year: '1804', event: 'Karađorđe Petrović leads the First Serbian Uprising against the Ottomans.' },
    { year: '1815', event: 'The Second Serbian Uprising under Miloš Obrenović wins autonomy for the Principality of Serbia.' },
    { year: '1878', event: 'The Congress of Berlin recognises Serbia as an independent state.' },
    { year: '1914\u20131918', event: 'Austria-Hungary declares war after Sarajevo; Serbia loses about a fifth of its people and joins the new Kingdom of Serbs, Croats and Slovenes in 1918.' },
    { year: '1941\u20131945', event: 'Axis occupation; partisans under Josip Broz Tito win the war and found socialist Yugoslavia, with Serbia as a republic.' },
    { year: '1991\u20131999', event: 'Yugoslavia breaks up in wars; NATO bombs Serbia in 1999 over Kosovo, and the province is placed under UN administration.' },
    { year: '2000', event: 'Mass protests topple Slobodan Milošević after a disputed election; Zoran Đinđić leads a reformist government until his assassination in 2003.' },
    { year: '2006', event: 'Montenegro leaves the state union and Serbia becomes an independent state again.' },
    { year: '2008', event: 'Kosovo declares independence, which Serbia rejects; talks continue in an EU-led dialogue.' },
    { year: '2012', event: 'Serbia becomes an EU candidate country; the Serbian Progressive Party takes power and Vučić becomes president in 2017.' },
    { year: '2024', event: 'The collapse of a canopy at Novi Sad railway station kills 16 people on 1 November and sparks student-led anti-corruption protests.' },
    { year: '2026', event: 'Vučić resigns in September to run for prime minister, and the Student List wins the 25 October election with 140 of 250 seats.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=serbia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 86, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses and officials are expected to lead, and people defer to rank, which makes the student movement\u2019s leaderless, assembly-based style all the more striking.' },
      { id: 'individualism', name: 'Individualism', score: 25, low: 'Group & family first', high: 'Self first', example: 'Family, godparents and neighbours come first; loyalty to the group matters more than the individual.' },
      { id: 'achievement', name: 'Achievement drive', score: 43, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Quality of life, long coffees and time with friends outweigh winning at work.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 92, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'People dislike ambiguity and like fixed rules and plans, though they often find an informal way around them.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 52, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'A mixed score: respect for tradition, but a practical streak and a habit of saving.' },
      { id: 'indulgence', name: 'Indulgence', score: 28, low: 'Restrained', high: 'Enjoys life freely', example: 'A restrained, sceptical outlook despite a lively cafe and music culture.' },
      {
        id: 'trust',
        example: 'Only about one in six trust strangers, among the lowest levels in Europe; trust is placed in family and friends instead.',
        name: 'Trust in strangers',
        score: 16,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (16.3%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). It was 28.4% in 1998, 18.3% in 2004 and 12.6% in 2010.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Hospitality', text: 'A guest is greeted with slatko (a spoon of fruit preserve) and water, then coffee and rakija; refusing food is close to an insult.' },
      { title: 'Slava', text: 'Each family celebrates the feast day of its patron saint with a ritual loaf, wheat and a table for guests; the Slava is on UNESCO\u2019s intangible list (2014).' },
      { title: 'Kafana culture', text: 'Cafes and taverns are the living room of social life: hours of coffee, politics, music and football over rakija.' },
      { title: 'Dark humour', text: 'Irony and self-mockery carry people through hard decades, from sanctions to inflation; jokes about politicians are a national sport.' },
      { title: 'Sport', text: 'Novak Djokovic, Nikola Jokić and the water polo and volleyball teams make a small country a sporting power; basketball and football fill the cafes.' },
      { title: 'Protest', text: 'Large civic protests in 1996\u201397, 2000 and since November 2024 show a strong tradition of street politics, now led by students.' },
    ],
  },
};
