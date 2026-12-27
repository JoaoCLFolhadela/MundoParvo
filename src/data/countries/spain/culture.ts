import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import gazpacho from './dishes/gazpacho.jpg';
import paella from './dishes/paella.jpg';
import cremaCatalana from './dishes/crema-catalana.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkHorchata from './drinks/horchata.jpg';
import drinkRioja from './drinks/rioja.jpg';
import drinkSherry from './drinks/sherry.jpg';

const FACTBOOK = { name: 'CIA World Factbook (final edition, Jan 2026): Spain', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/sp.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Spanish, Catalan, Galician, Basque',
        note: 'Castilian Spanish is the official language of the state (about 74% native). Catalan (17%), Galician (7%) and Basque (2%) are co-official in their regions; Catalan is also official in the Balearic Islands and Valencia, and Aranese in part of Catalonia. Aragonese and Asturian are recognised regional languages.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '12 October', note: 'Fiesta Nacional de España, also Hispanic Day, marks Columbus’s arrival in the Americas in 1492.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '50',
        year: '2026',
        note: '44 cultural, 4 natural and 2 mixed. Only Italy, China, Germany and France have more. The newest, Talayotic Menorca, was added in 2023.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/es' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Olive oil, jamón and fish, regional rice dishes and stews, and a habit of sharing small plates of tapas late at night.',
    ranking: {
      rank: 5,
      of: 100,
      score: 4.48,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank and score as reported by Le Petit Journal Madrid; TasteAtlas page not readable here)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Gazpacho', detail: 'Cold Andalusian soup of ripe tomatoes, cucumber, pepper, garlic, olive oil and sherry vinegar, served in summer, sometimes with diced vegetables on top', image: gazpacho, imageCredit: 'Haydn Blackey, CC BY-SA 2.0' },
      { course: 'main', name: 'Paella valenciana', detail: 'Saffron rice cooked in a wide pan over a wood fire with chicken, rabbit, green beans and white beans; the socarrat, a toasted crust, is prized. Born in the Albufera rice fields near Valencia', image: paella, imageCredit: 'Jan Harenburg, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Crema catalana', detail: 'Egg-yolk custard flavoured with cinnamon and lemon zest, topped with sugar burnt with a hot iron; the dish of Catalonia’s Sant Josep day, 19 March', image: cremaCatalana, imageCredit: 'Popo le Chien, CC0' },
    ],
    drinks: [
      { name: 'Rioja', kind: 'Wine', detail: 'Oak-aged Tempranillo reds from northern Spain', imageCredit: 'Xemenendura, CC BY-SA 3.0', image: drinkRioja },
      { name: 'Sherry', kind: 'Wine', detail: 'Fortified wine of Jerez, from bone-dry fino to sweet', imageCredit: 'Nigab Pressbilder, CC BY 2.0', image: drinkSherry },
      { name: 'Horchata', kind: 'Soft drink', detail: 'Cold tiger nut milk from Valencia', image: drinkHorchata, imageCredit: 'Photocapy, CC BY-SA 2.0' },
    ],
  },
  music: [
    { name: 'Flamenco', detail: 'Cante, guitar and dance from Andalusia, shaped by Roma, Moorish and Jewish traditions; Paco de Lucía and Camarón de la Isla changed it, and Rosalía mixed it with pop. On UNESCO’s intangible heritage list since 2010.' },
    { name: 'Classical & guitar', detail: 'Manuel de Falla, Isaac Albéniz, Enrique Granados and Joaquín Rodrigo, whose Concierto de Aranjuez (1939) is among the best-known guitar works. Pablo Casals and Plácido Domingo carried Spanish music abroad.' },
    { name: 'Zarzuela', detail: 'Spain’s own form of musical theatre mixing song and speech, popular since the 17th century and celebrated at the Teatro de la Zarzuela in Madrid.' },
    { name: 'Regional folk', detail: 'The Aragonese jota, Galician gaita (bagpipe), the Basque txalaparta and trikitixa, and the Catalan sardana, danced in a circle in town squares.' },
    { name: 'Pop & rock', detail: 'La Movida in 1980s Madrid, Mecano, Alejandro Sanz, Enrique Iglesias, Rosalía and C. Tangana. Spain also hosts Primavera Sound, Benicàssim and Sónar.' },
  ],
  history: [
    { year: '218–19 BC', event: 'Rome invades Hispania in the Second Punic War and takes two centuries to conquer the peninsula; Trajan and Hadrian are born here.' },
    { year: '711', event: 'Muslim armies from North Africa cross the Strait of Gibraltar and defeat the Visigoths; Al-Andalus rises, and Córdoba becomes one of Europe’s greatest cities.' },
    { year: '1469–1492', event: 'Isabella of Castile and Ferdinand of Aragon marry; in 1492 they take Granada, the last Muslim kingdom, and sponsor Columbus’s voyage.' },
    { year: '1516–1556', event: 'Charles I, a Habsburg, inherits Castile and Aragon and becomes Holy Roman Emperor Charles V; American silver builds a global empire.' },
    { year: '1808–1814', event: 'Napoleon invades; the Spanish War of Independence gives the world the word guerrilla, and the 1812 Constitution of Cádiz is written.' },
    { year: '1936–1939', event: 'A military coup against the Republic starts a civil war; Franco wins and rules as dictator until his death in 1975.' },
    { year: '1978', event: 'Voters approve a democratic Constitution; Spain becomes a constitutional monarchy and gives regions autonomy.' },
    { year: '1986', event: 'Spain joins the European Economic Community, and NATO membership is confirmed by referendum.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=spain' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 57, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses and officials are respected, but people argue, strike and take to the streets readily.' },
      { id: 'individualism', name: 'Individualism', score: 51, low: 'Group & family first', high: 'Self first', example: 'Family ties remain strong, with young people living at home well into their twenties, yet city life is increasingly independent.' },
      { id: 'achievement', name: 'Achievement drive', score: 42, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Time with family and friends outranks the career: long lunches, late dinners, and the street is the living room.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 86, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Paperwork, notaries and civil-service posts are prized for security, though schedules are famously flexible.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 48, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Neither strictly traditional nor future-driven: customs, saints’ days and local fiestas matter, but people adapt quickly.' },
      { id: 'indulgence', name: 'Indulgence', score: 44, low: 'Restrained', high: 'Enjoys life freely', example: 'Fiestas, tapas and nightlife are central, though the figure sits mid-scale: leisure is social rather than hedonistic.' },
      {
        id: 'trust',
        example: 'About four in ten trust strangers, higher than in Portugal but well below Scandinavia.',
        name: 'Trust in strangers',
        score: 41,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (41.0%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). Earlier readings: 29% (1998), 35% (2004), 28% (2010) and 19% (2014).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Life lived outdoors', text: 'Plazas, terraces and tapas bars are an extension of the home; the paseo, the evening stroll, and la sobremesa, lingering at table after a meal, are daily rituals.' },
      { title: 'Late hours', text: 'Lunch is at two or three, dinner at nine or ten and nights out start after midnight. The schedule is a legacy of Franco-era time zones and long midday breaks.' },
      { title: 'Fiestas for everything', text: 'Every town has a patron saint and a fiesta: Las Fallas in Valencia, La Tomatina in Buñol, Semana Santa processions, and San Fermín in Pamplona.' },
      { title: 'Regional identities', text: 'Catalans, Basques, Galicians and Andalusians keep distinct languages, foods and symbols; many feel their region first and Spain second.' },
      { title: 'Football and bulls', text: 'Real Madrid–Barcelona, El Clásico, stops the country. Bullfighting divides opinion and Catalonia banned it in 2010 (struck down in 2016), but football is the shared passion.' },
      { title: 'Family at the centre', text: 'Grandparents help raise children, and Sunday lunch is a family event; young adults leave home later than in most of Europe, partly because of housing costs.' },
    ],
  },
};
