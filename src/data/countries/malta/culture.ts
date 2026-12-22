import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import pastizzi from './dishes/pastizzi.jpg';
import stuffat from './dishes/stuffat-tal-fenek.jpg';
import imqaret from './dishes/imqaret.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkKinnie from './drinks/kinnie.jpg';
import drinkCisk from './drinks/cisk.jpg';

const FACTBOOK: { name: string; url: string } = { name: 'CIA World Factbook (final edition, Jan 2026): Malta', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mt.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Maltese, English',
        note: 'Both are official. Maltese, a Semitic language written in Latin script with heavy Italian and English borrowing, is the national language; nearly everyone speaks English, and Italian is widely understood. Nearly all schooling is bilingual.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '21 September', note: 'Independence Day, marking independence from Britain in 1964. Republic Day (13 December, 1974), Freedom Day (31 March, 1979, when British forces left) and Victory Day (8 September) are also public holidays.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '3',
        year: '2026',
        note: 'All cultural: the City of Valletta (1980), the Ħal Saflieni Hypogeum (1980) and the Megalithic Temples of Malta (1980, extended 1992), a group of seven temples on Malta and Gozo.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/mt' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Sicilian, Arab and British traces: rabbit stew, pastizzi, fish soups and ħobż bread with tomato and capers.',
    ranking: {
      rank: 94,
      of: 100,
      score: 3.5,
      edition: '2025/26',
      hidden: true,
      source: { name: 'TasteAtlas, 100 Best Cuisines; rank from a Guide Me Malta press report (84th the year before), score not read', url: 'https://www.guidememalta.com/en/do-you-agree-maltese-food-ranked-94th-best-in-the-world' },
    },
    dishes: [
      { course: 'starter', name: 'Pastizzi', detail: 'Flaky, diamond-shaped pastry parcels filled with ricotta or mushy peas, baked and eaten warm from hole-in-the-wall pastizzerias at any hour; TasteAtlas rates the pastizz the best-rated Maltese food', image: pastizzi, imageCredit: 'Kritzolina, CC BY-SA 4.0' },
      { course: 'main', name: 'Stuffat tal-fenek', detail: 'Rabbit stewed slowly in red wine, garlic, tomato and bay, often with peas, served with spaghetti first and the meat after; the centrepiece of the fenkata, a family rabbit feast regarded as the national dish', image: stuffat, imageCredit: 'Renata Apan, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Imqaret', detail: 'Deep-fried pastry sticks filled with spiced date paste and flavoured with aniseed and orange, sold hot from street stalls at festas and outside Valletta’s gates, often with ice cream', image: imqaret, imageCredit: 'Simon Cutajar, CC BY-SA 4.0' },
    ],
    drinks: [
      { name: 'Kinnie', kind: 'Soft drink', detail: 'Bittersweet orange and herb soda created in Malta in 1952', image: drinkKinnie, imageCredit: 'Rhododendrites, CC BY-SA 4.0' },
      { name: 'Cisk', kind: 'Beer', detail: 'Maltese lager brewed since 1928', image: drinkCisk, imageCredit: 'Flazaza, CC BY-SA 4.0' },
      { name: 'Bajtra', kind: 'Liqueur', detail: 'Sweet prickly pear liqueur' },
    ],
  },
  music: [
    { name: 'Għana', detail: 'Folk singing of the countryside: a sung improvised duel of verse (spirtu pront), accompanied by guitar, often at village festas and Mnarja.' },
    { name: 'Brass bands and festa music', detail: 'Every parish has a band club. Marches and opera transcriptions play on the feast of the patron saint, with fireworks, in a tradition that runs through the summer.' },
    { name: 'Opera and classical', detail: 'Malta’s Manoel Theatre (1732) is one of Europe’s oldest working theatres. Composer Carmelo Pace and tenor Joseph Calleja carried the island’s name abroad; Calleja is among the best-known opera singers.' },
    { name: 'Eurovision', detail: 'Malta has entered since 1971 and has finished second twice, in 2002 and 2005, a national passion every spring through the Malta Eurovision Song Contest.' },
    { name: 'Modern scene', detail: 'Pop acts such as Ira Losco and Destiny, and summer open-air festivals such as the Farsons Great Beer Festival and Isle of MTV.' },
  ],
  history: [
    { year: 'c. 5900 BC', event: 'The first farmers reach the islands from Sicily.' },
    { year: 'c. 3600–2500 BC', event: 'Temple builders raise Ġgantija, Ħaġar Qim and Tarxien, among the oldest free-standing stone buildings in the world.' },
    { year: 'c. 800 BC', event: 'Phoenicians settle the islands, followed by Carthaginians, who bring a Semitic language.' },
    { year: '218 BC', event: 'Rome takes Malta in the Second Punic War; in AD 60 St Paul is shipwrecked here, according to the Acts of the Apostles.' },
    { year: '870', event: 'Arabs from North Africa capture the islands; they leave the roots of the Maltese language.' },
    { year: '1091', event: 'Count Roger the Norman takes Malta from the Arabs and makes it part of the Kingdom of Sicily.' },
    { year: '1530', event: 'Emperor Charles V gives the islands to the Order of St John, the Knights Hospitaller, expelled from Rhodes.' },
    { year: '1565', event: 'The Great Siege: the Knights and Maltese hold out against an Ottoman fleet for almost four months; Valletta is founded the next year.' },
    { year: '1798', event: 'Napoleon takes Malta on his way to Egypt; Maltese revolt and then ask Britain for help, ousting the French in 1800.' },
    { year: '1814', event: 'The Treaty of Paris confirms British rule; Malta becomes a naval base and Crown Colony.' },
    { year: '1940–1942', event: 'Axis air forces bomb the island for months; King George VI awards the George Cross to the people of Malta in April 1942.' },
    { year: '1964', event: 'Independence from Britain on 21 September, as a dominion under the Queen.' },
    { year: '1974', event: 'Malta becomes a republic within the Commonwealth.' },
    { year: '1979', event: 'The last British troops leave on 31 March, now celebrated as Freedom Day.' },
    { year: '2004', event: 'Malta joins the European Union on 1 May.' },
    { year: '2008', event: 'The euro replaces the Maltese lira on 1 January.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=malta' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 56, low: 'Flat, equal', high: 'Hierarchical', example: 'Respect for authority and the Church is strong, and political patronage still matters, though people are quick to tease their leaders.' },
      { id: 'individualism', name: 'Individualism', score: 59, low: 'Group & family first', high: 'Self first', example: 'Family ties are close: grandparents, cousins and the parish are part of daily life, but Maltese also prize personal initiative.' },
      { id: 'achievement', name: 'Achievement drive', score: 47, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Neither driven nor idle: people work hard, but long lunches, festas and family time hold their ground.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 96, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Among the highest in the world: a strong preference for rules, planning and security, though improvisation, queue-jumping and “it will be fixed tomorrow” are national habits too.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 47, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and the Church matter, but the island adapts fast when it must: it has changed rulers, languages and trades many times.' },
      { id: 'indulgence', name: 'Indulgence', score: 66, low: 'Restrained', high: 'Enjoys life freely', example: 'Festas, food, feasts, the sea and the summer are taken seriously.' },
      {
        id: 'trust',
        example: 'About one in five trust strangers: well below Scandinavia and Germany, in line with southern Europe.',
        name: 'Trust in strangers',
        score: 21,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2010',
        note: 'Share of people (21.3%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2010). Malta has no newer reading in the series; earlier values were 9% (1984), 23% (1993) and 20% (2004).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'The parish and the festa', text: 'Every town and village has its patron saint, its band club and its rival neighbours. The summer festa, with decorated streets, fireworks and a statue carried through the streets, is the island’s social calendar.' },
      { title: 'Devout, with limits', text: 'Malta is among the most Catholic countries in the EU, with churches everywhere. Yet it has legalised divorce (2011), civil unions and same-sex marriage (2017), and a one-way softening of old taboos.' },
      { title: 'Everyone knows everyone', text: 'With 590,000 people, connections matter. Knowing the right person can ease a bureaucratic request, which critics see as both warmth and patronage.' },
      { title: 'Many tongues at once', text: 'People move between Maltese and English in a single sentence, and many also understand Italian, thanks to history and Italian television.' },
      { title: 'Politics as team sport', text: 'Labour and Nationalist loyalties pass down families like football teams, and turnout is often above 85%, among the highest in the world.' },
      { title: 'Food and the sea', text: 'Sunday lunch with family, pastizzi at a corner shop, rabbit stew on feast days and swimming off the rocks from May to November hold daily life together.' },
    ],
  },
};
