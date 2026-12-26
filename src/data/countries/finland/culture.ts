import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import karjalanpiirakka from './dishes/karjalanpiirakka.jpg';
import lohikeitto from './dishes/lohikeitto.jpg';
import runeberg from './dishes/runeberg.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkCoffee from './drinks/coffee.jpg';
import drinkLonkero from './drinks/lonkero.jpg';
import drinkSalmiakkiKoskenkorva from './drinks/salmiakki-koskenkorva.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Finnish, Swedish',
        note: 'Both are national languages with equal legal status. Mother tongues: Finnish 85.9%, Swedish 5.2%, Russian 1.7% (2022); Sámi languages (about 2,000 speakers) are recognised in the north and Finnish Sign Language in law.',
        confidence: 'official',
        source: { name: 'CIA World Factbook (final edition, Jan 2026)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/fi.json' },
      },
      { label: 'National day', value: '6 December', note: 'Marks the 1917 declaration of independence (Independence Day) from Russia. Families light two blue-and-white candles in the window and the president hosts a reception at the Presidential Palace.', confidence: 'official' },
      {
        label: 'UNESCO World Heritage sites',
        value: '8',
        year: '2026',
        confidence: 'official',
        note: 'Seven cultural and one natural. The newest, the Aalto Works (13 buildings and sites by the Aalto architects), was added in 2026.',
        source: { name: 'Wikipedia: List of World Heritage Sites in Finland', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Finland' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Forest and lake food: rye bread, salmon and vendace, reindeer, berry porridges and Karelian pies with egg butter.',
    ranking: {
      hidden: true,
      rank: 63,
      of: 100,
      score: 4.1,
      edition: '2026/27',
      source: { name: 'TasteAtlas, Finnish cuisine (rated from 893 votes)', url: 'https://www.tasteatlas.com/finland' },
    },
    dishes: [
      { course: 'starter', name: 'Karjalanpiirakka', detail: 'Karelian pasties: thin rye crusts crimped around rice porridge, eaten warm with egg butter (munavoi). A speciality of Karelia, now protected as a traditional speciality of the EU', image: karjalanpiirakka, imageCredit: 'Jarno Elonen, public domain' },
      { course: 'main', name: 'Lohikeitto', detail: 'Creamy salmon soup with potatoes, leeks and dill, a staple of Finnish winters and market halls. Salmon, rye bread and root vegetables are everyday Nordic fare', image: lohikeitto, imageCredit: 'aiko99ann, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Runebergintorttu', detail: 'A small almond and rum cake topped with raspberry jam and sugar ring, eaten on 5 February in honour of the national poet Johan Ludvig Runeberg, whose wife is said to have invented it', image: runeberg, imageCredit: 'Ville Koistinen, modified by Majestic, CC BY 2.5' },
    ],
    drinks: [
      { name: 'Coffee', kind: 'Hot drink', detail: 'Finns drink the most coffee in the world, light-roasted and often', image: drinkCoffee, imageCredit: 'Bex Walton, CC BY 2.0' },
      { name: 'Lonkero', kind: 'Long drink', detail: 'Gin and grapefruit soda, created for the 1952 Helsinki Olympics', image: drinkLonkero, imageCredit: 'Edsel L, CC BY-SA 2.0' },
      { name: 'Salmiakki Koskenkorva', kind: 'Spirit', detail: 'Black salty liquorice vodka, a Finnish acquired taste', image: drinkSalmiakkiKoskenkorva, imageCredit: 'Superbass, CC BY-SA 4.0' },
    ],
  },
  music: [
    { name: 'Kantele & runo songs', detail: 'The plucked kantele zither and chanted Kalevala poems (runolaulu) of Karelia, the oldest layer of Finnish folk music.' },
    { name: 'Classical: Sibelius', detail: 'Jean Sibelius (1865-1957) wrote "Finlandia" (1899) and seven symphonies; his music is a symbol of independence. Finnish conductors and opera singers are prominent worldwide.' },
    { name: 'Tango', detail: 'Finnish tango, in a minor key and mournful, arrived in the 1910s and became hugely popular; the Seinäjoki Tangomarkkinat festival has been held since 1985.' },
    { name: 'Heavy metal', detail: 'Finland has more metal bands per person than any other country: Nightwish, Children of Bodom, HIM, Lordi, Apocalyptica and Sonata Arctica.' },
    { name: 'Eurovision', detail: 'Lordi won in 2006 with "Hard Rock Hallelujah", the only Finnish win; Finland is a Eurovision success of the metal kind.' },
    { name: 'Folk & pop', detail: 'Kaustinen holds a big folk-music festival each July, and Finnish pop ranges from Käärijä (second at Eurovision 2023) to Haloo Helsinki.' },
  ],
  history: [
    { year: 'c. 9000 BC', event: 'After the ice sheet retreats, hunter-gatherers settle the coast and lakes of what is now Finland.' },
    { year: '1155', event: 'Swedish crusade: Finland is gradually drawn into the Swedish kingdom and the Catholic church.' },
    { year: '1323', event: 'Treaty of Nöteborg sets the first border between Sweden and Novgorod in Karelia.' },
    { year: '1548', event: 'Mikael Agricola translates the New Testament and so creates written Finnish.' },
    { year: '1640', event: 'The Royal Academy of Turku is founded, the first university in Finland.' },
    { year: '1809', event: 'Sweden loses the Finnish War; Finland becomes an autonomous Grand Duchy of the Russian Empire.' },
    { year: '1812', event: 'Helsinki is made capital instead of Turku, and rebuilt in a neoclassical style.' },
    { year: '1835', event: 'Elias Lönnrot publishes the Kalevala, the national epic.' },
    { year: '1906', event: 'Finland becomes the first European country to give women the vote and the right to stand in elections.' },
    { year: '1917', event: 'Finland declares independence on 6 December, after the Russian Revolution.' },
    { year: '1918', event: 'A civil war between Reds and Whites ends in a White victory and some 36,000 deaths.' },
    { year: '1939', event: 'The Soviet Union attacks in the Winter War; Finland holds out until March 1940 but cedes Karelia.' },
    { year: '1944', event: 'After the Continuation War, an armistice with the USSR and a war against German forces in Lapland.' },
    { year: '1948', event: 'The Treaty of Friendship with the USSR begins a policy of neutrality.' },
    { year: '1995', event: 'Finland joins the European Union; it adopts the euro in 1999.' },
    { year: '2023', event: 'Finland joins NATO on 4 April, ending decades of military non-alignment.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor), as published; the site was not reachable this session', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=finland' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 33, low: 'Flat, equal', high: 'Hierarchical', example: 'Presidents and prime ministers are addressed by first name and cycle to work; bosses expect employees to disagree.' },
      { id: 'individualism', name: 'Individualism', score: 63, low: 'Group & family first', high: 'Self first', example: 'Children move out early, are taught to be independent, and the welfare state frees people from family dependency.' },
      { id: 'achievement', name: 'Achievement drive', score: 26, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Work-life balance matters, with long summer holidays, and boasting is frowned upon (the Law of Jante is mirrored by modesty).' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 59, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Clear rules and strong institutions are trusted, though Finns also bring "sisu", tough practicality, to crises.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 38, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'A normative culture: people value tradition and the truth and expect quick results more than long-term saving.' },
      { id: 'indulgence', name: 'Indulgence', score: 57, low: 'Restrained', high: 'Enjoys life freely', example: 'Free time, nature, saunas and summer cottages matter; Finns mix restraint in public with release in the sauna and at Midsummer.' },
      {
        id: 'trust',
        example: 'Strangers are trusted to follow the rules, and lost wallets are often returned; but conversation with strangers is rare.',
        name: 'Trust in strangers',
        score: 64,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, latest wave). The exact Finnish figure was not re-read this session, so about two in three is an estimate from the published chart.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Sisu', text: 'A grim, stubborn persistence in the face of adversity, often cited as the core of the national character and forged in the wars and hard winters.' },
      { title: 'Quiet and personal space', text: 'Finns are comfortable with silence, avoid small talk and keep a larger distance from strangers; a joke says an extrovert Finn looks at your shoes.' },
      { title: 'Sauna', text: 'The sauna is a home ritual and a social leveller, where business and family issues are settled; there are about three million for 5.6 million people.' },
      { title: 'Nature and the right to roam', text: 'Everyone may walk, ski and pick berries and mushrooms on any land (jokamiehenoikeus), and summer cottages by lakes are a way of life.' },
      { title: 'Honesty and trust in institutions', text: 'Finland ranks among the least corrupt countries and people trust police, courts and teachers highly.' },
      { title: 'Modesty and equality', text: 'Showing off is frowned upon, flat hierarchies, informal address, and high gender equality, including a long tradition of women in work.' },
    ],
  },
};
