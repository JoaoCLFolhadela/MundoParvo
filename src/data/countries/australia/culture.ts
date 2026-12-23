import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited beside each
import soup from './dishes/soup.jpg';
import pie from './dishes/pie.jpg';
import lamington from './dishes/lamington.jpg';
import flatwhite from './drinks/flatwhite.jpg';
import wine from './drinks/wine.jpg';
import lager from './drinks/lager.jpg';
import rum from './drinks/rum.jpg';

const FACTBOOK = { name: 'CIA World Factbook: Australia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/as.json' };
const UNESCO = { name: 'UNESCO World Heritage Centre: Australia', url: 'https://whc.unesco.org/en/statesparties/au' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      { label: 'Languages', value: 'English', note: 'The national language, though no law makes it official. At home 72% use only English (2021 census); Mandarin, Arabic, Vietnamese and Cantonese follow. Many Aboriginal and Torres Strait Islander languages are still spoken.', confidence: 'official', source: FACTBOOK },
      { label: 'National day', value: '26 January', note: 'Australia Day marks the arrival of the First Fleet in 1788. Many Aboriginal people call it Invasion Day, and whether to move it is debated. Anzac Day, 25 April, is the main day of remembrance.', confidence: 'official', source: FACTBOOK },
      { label: 'UNESCO World Heritage sites', value: '21', year: '2026', note: 'Five cultural, twelve natural and four mixed. The newest is the Murujuga rock art landscape (2025).', confidence: 'official', source: UNESCO },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'British roots, reshaped by migrants from the Mediterranean and Asia and by local produce: seafood, beef, lamb and the barbecue.',
    ranking: {
      rank: 40, of: 100, score: 4.0, edition: '2026/27', hidden: true,
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (not checked, not shown)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Pumpkin soup', detail: 'A thick, sweet soup of roasted pumpkin, a household and café staple', image: soup, imageCredit: "PattayaPatrol, CC BY-SA 4.0" },
      { course: 'main', name: 'Meat pie', detail: 'A hand-sized pastry pie of minced beef in gravy, topped with tomato sauce and eaten at football matches', image: pie, imageCredit: "Finbar.concaig, CC BY-SA 4.0" },
      { course: 'dessert', name: 'Lamington', detail: 'Squares of sponge cake dipped in chocolate icing and rolled in coconut, sometimes filled with jam or cream', image: lamington, imageCredit: "Zeitgeistlondon, CC BY-SA 3.0" },
    ],
    drinks: [
      { name: 'Flat white', kind: 'Hot drink', detail: 'Espresso with finely steamed milk; New Zealand also claims to have invented it', image: flatwhite, imageCredit: "GeorgeMichaelFarewell, CC BY-SA 4.0" },
      { name: 'Shiraz', kind: 'Wine', detail: 'Full red wine, the signature grape of the Barossa Valley in South Australia', image: wine, imageCredit: "Ben Novakovic, CC BY-SA 2.0" },
      { name: 'Lager', kind: 'Beer', detail: 'Served very cold, in glass sizes whose names change from state to state', image: lager, imageCredit: 'Uttamstef12, CC BY-SA 3.0' },
      { name: 'Bundaberg Rum', kind: 'Spirit', detail: 'Rum made from Queensland sugar cane molasses since 1888', image: rum, imageCredit: 'Bundabergrum, CC BY 3.0' },
    ],
  },
  music: [
    { name: 'Aboriginal song', detail: 'Song cycles with clapsticks and, in the north, the didgeridoo, carrying law and stories of country.' },
    { name: 'Bush ballads', detail: 'Songs of drovers and swagmen; “Waltzing Matilda” is the unofficial anthem.' },
    { name: 'Rock', detail: 'AC/DC, INXS, Midnight Oil and Cold Chisel grew out of a hard-working pub circuit.' },
    { name: 'Pop', detail: 'Kylie Minogue, the Bee Gees (raised in part in Queensland), Sia and Troye Sivan found audiences worldwide.' },
    { name: 'Classical and opera', detail: 'Sopranos Nellie Melba and Joan Sutherland and composer Peter Sculthorpe.' },
    { name: 'Country', detail: 'Slim Dusty built a home-grown style celebrated each January at the Tamworth festival.' },
  ],
  history: [
    { year: 'c. 50,000 BC', event: 'People are living on the continent by this time, ancestors of today’s Aboriginal peoples.' },
    { year: '1606', event: 'The Dutch navigator Willem Janszoon makes the first recorded European landing, on Cape York.' },
    { year: '1770', event: 'James Cook charts the east coast and claims it for Britain.' },
    { year: '1788', event: 'The First Fleet founds a British penal colony at Sydney Cove. Disease and frontier violence devastate Aboriginal peoples.' },
    { year: '1851', event: 'Gold rushes in New South Wales and Victoria bring a flood of migrants.' },
    { year: '1868', event: 'The last convict ship arrives in Western Australia.' },
    { year: '1901', event: 'Six colonies federate as the Commonwealth of Australia; the White Australia policy begins.' },
    { year: '1915', event: 'Australian and New Zealand troops land at Gallipoli.' },
    { year: '1942', event: 'Japan bombs Darwin; Australia turns to the United States as its main ally.' },
    { year: '1967', event: 'Voters overwhelmingly agree to count Aboriginal people in the population and let federal laws be made for them.' },
    { year: '1973', event: 'The last traces of the White Australia policy are removed.' },
    { year: '1986', event: 'The Australia Acts end the last legal powers of the British Parliament over Australia.' },
    { year: '1992', event: 'The High Court’s Mabo ruling recognises native title to land.' },
    { year: '1999', event: 'Voters reject becoming a republic.' },
    { year: '2008', event: 'The government apologises to the Stolen Generations, Aboriginal children taken from their families.' },
    { year: '2023', event: 'Voters reject an Indigenous “Voice” to Parliament.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=australia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 38, low: 'Flat, equal', high: 'Hierarchical', example: 'First names are used with bosses and politicians, and putting on airs is frowned on.' },
      { id: 'individualism', name: 'Individualism', score: 73, low: 'Group & family first', high: 'Self first', example: 'People are expected to stand on their own feet, though loyalty to mates is prized.' },
      { id: 'achievement', name: 'Achievement drive', score: 61, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Sport and work are competitive, but boasting about success invites teasing.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 51, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'A relaxed manner sits alongside many safety rules, such as compulsory bike helmets.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 56, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'A middle position: compulsory retirement saving sits beside a taste for spending now.' },
      { id: 'indulgence', name: 'Indulgence', score: 71, low: 'Restrained', high: 'Enjoys life freely', example: 'Leisure matters: beaches, sport, barbecues and long holidays.' },
      { id: 'trust', name: 'Trust in strangers', score: 49, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022', note: 'Share who say “most people can be trusted” in the latest survey wave: high by world standards.', source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' }, example: 'About half say most people can be trusted, far above the world norm.' },
    ],
    traits: [
      { title: 'The fair go', text: 'A strong belief that everyone deserves an equal chance and that nobody is above anyone else.' },
      { title: 'Mateship', text: 'Loyalty to friends in hard times, a theme from the bush and the war memorials alike.' },
      { title: 'Informality and teasing', text: 'First names, nicknames, shortened words such as “arvo” for afternoon, and friendly mockery.' },
      { title: 'The barbecue', text: 'The usual way to gather; guests often bring their own drinks and a dish to share.' },
      { title: 'Life outdoors and sport', text: 'Swimming, surf lifesaving, cricket and several codes of football shape weekends.' },
      { title: 'Acknowledging country', text: 'Public events often open by recognising the Aboriginal owners of the land.' },
    ],
  },
};
