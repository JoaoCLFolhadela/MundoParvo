import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import bouneschlupp from './dishes/bouneschlupp.jpg';
import judd from './dishes/judd.jpg';
import quetschentaart from './dishes/quetschentaart.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkCremant from './drinks/cremant.jpg';
import drinkBofferding from './drinks/bofferding.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Luxembourgish, French, German',
        note: 'Luxembourgish is the national language (1984 law); French, German and Luxembourgish are all administrative languages. French is used for laws and most written business, German for much of the press, and English is common in finance. Portuguese is widely spoken at home.',
        confidence: 'official',
      },
      {
        label: 'National day',
        value: '23 June, Grand Duke’s official birthday',
        note: 'Celebrated since 1961 with a torchlight procession on the eve, a Te Deum and a military parade. The reigning Grand Duke’s real birthday is not the date.',
        confidence: 'official',
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        year: '2026',
        confidence: 'official',
        note: 'The City of Luxembourg: its Old Quarters and Fortifications (1994).',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/lu' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'A French and German blend: smoked pork with broad beans, potato fritters, Moselle fish and fine pastries.',
    ranking: {
      hidden: true,
      rank: 125,
      of: 125,
      score: 3.76,
      edition: '2026/27',
      source: { name: 'TasteAtlas, Luxembourg (country page: #125 in the world; field size not published)', url: 'https://www.tasteatlas.com/luxembourg' },
    },
    dishes: [
      { course: 'starter', name: 'Bouneschlupp', detail: 'Green bean soup with potato, bacon and cream, a summer staple of the countryside', image: bouneschlupp, imageCredit: 'SITCK, CC BY-SA 3.0' },
      { course: 'main', name: 'Judd mat Gaardebounen', detail: 'Smoked collar of pork served with broad beans in a cream sauce, widely called the national dish', image: judd, imageCredit: 'Jpatokal, CC BY-SA 3.0, via Wikimedia Commons' },
      { course: 'dessert', name: 'Quetschentaart', detail: 'Damson plum tart, baked in late summer and autumn when the Quetsch plums ripen', image: quetschentaart, imageCredit: 'Joel Bez, CC BY 2.5' },
    ],
    drinks: [
      { name: 'Crémant de Luxembourg', kind: 'Wine', detail: 'Sparkling wine of the Moselle, made like Champagne', image: drinkCremant, imageCredit: 'bgvjpe, CC BY 2.0' },
      { name: 'Mirabelle', kind: 'Spirit', detail: 'Eau-de-vie distilled from small yellow plums' },
      { name: 'Bofferding', kind: 'Beer', detail: 'The country\'s best-selling lager, brewed since 1842', image: drinkBofferding, imageCredit: 'Bdx, CC BY-SA 4.0' },
    ],
  },
  music: [
    { name: 'Ons Heemecht', detail: 'National anthem since 1895, words by Michel Lentz and music by Jean-Antoine Zinnen. Its famous patriotic line, "Mir wëlle bleiwe wat mir sinn" ("We want to remain what we are"), comes from Lentz’s 1859 song "De Feierwon".' },
    { name: 'Brass bands and choirs', detail: 'Around 340 music societies and over 17,000 members belong to the national federation Union Grand-Duc Adolphe. Village bands play at every festival.' },
    { name: 'Echternach hopping procession', detail: 'Hundreds of dancers hop to a polka-like tune through the streets each Whit Tuesday. UNESCO intangible heritage since 2010. Echternach Abbey was a church-music centre from the 8th century.' },
    { name: 'Philharmonie and Philharmonic Orchestra', detail: 'The Orchestre philharmonique du Luxembourg, founded in 1933 as the RTL orchestra, has played at the Philharmonie hall in Kirchberg since 2005.' },
    { name: 'Eurovision', detail: 'Luxembourg won the Eurovision Song Contest five times (1961, 1965, 1972, 1973, 1983), almost always with French or other foreign singers, including France Gall’s "Poupée de cire, poupée de son". It returned in 2024 after 31 years away.' },
    { name: 'Rock and pop scene', detail: 'The Rockhal at Belval hosts big international acts, and Rock um Knuedler is a summer festival in the capital. Radio Luxembourg beamed pop across Europe for decades.' },
  ],
  history: [
    { year: '963', event: 'Count Siegfried acquires the Lucilinburhuc ("little castle") on the Bock rock, the origin of the city and the country.' },
    { year: '1354', event: 'Emperor Charles IV raises the County of Luxembourg to a duchy.' },
    { year: '1443', event: 'Burgundy takes the duchy, followed by the Habsburgs from 1477 to 1795.' },
    { year: '1795', event: 'French Revolutionary forces take the fortress after a long siege; Luxembourg becomes part of France.' },
    { year: '1815', event: 'The Congress of Vienna makes it a Grand Duchy in personal union with the Dutch king.' },
    { year: '1839', event: 'Treaty of London: the western, French-speaking part goes to Belgium, and the rest becomes a sovereign state.' },
    { year: '1867', event: 'A second Treaty of London declares Luxembourg permanently neutral and has its great fortress dismantled.' },
    { year: '1890', event: 'The Dutch line ends and the grand duchy passes to the House of Nassau-Weilburg, separating it from the Netherlands.' },
    { year: '1914–1918', event: 'First German occupation. The country is occupied again from 1940 to 1944, and neutrality ends.' },
    { year: '1944', event: 'Allied forces liberate the capital on 10 September; the Battle of the Bulge brings fighting back to the north that winter.' },
    { year: '1948–1949', event: 'Joins the Benelux customs union and, as a founder, NATO.' },
    { year: '1957', event: 'Founding member of the European Economic Community with the Treaty of Rome.' },
    { year: '1985', event: 'The Schengen Agreement on open borders is signed on a boat on the Moselle at Schengen.' },
    { year: '1995', event: 'Jacques Santer becomes President of the European Commission, followed by Jean-Claude Juncker in 2014.' },
    { year: '2009', event: 'Euthanasia becomes legal after the Grand Duke’s power to refuse laws is removed from the constitution.' },
    { year: '2025', event: 'Grand Duke Henri abdicates on 3 October and his son Guillaume V takes the throne.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor): Belgium, used as the proxy for Luxembourg', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=belgium' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 65, low: 'Flat, equal', high: 'Hierarchical', note: 'Estimate. Hofstede has no Luxembourg score, so Belgium’s (65) is used as the nearest large neighbour that shares its language mix and institutions.', example: 'Formal titles and respect for rank in offices and ministries, tempered by short chains of command in a small country.' },
      { id: 'individualism', name: 'Individualism', score: 75, low: 'Group & family first', high: 'Self first', note: 'Estimate, Belgium’s score.', example: 'Residents expect personal privacy and independence, though family and village clubs remain strong.' },
      { id: 'achievement', name: 'Achievement drive', score: 54, low: 'Consensus, quality of life', high: 'Competition, success', note: 'Estimate, Belgium’s score.', example: 'Careers and wealth matter, but compromise and consensus decide politics in a country that is always governed by coalitions.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 94, low: 'Relaxed with risk', high: 'Needs rules & security', note: 'Estimate, Belgium’s score.', example: 'Detailed regulation, notaries and written agreements everywhere, and a strong appetite for secure public-sector and finance jobs.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 82, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: 'Estimate, Belgium’s score.', example: 'Adaptive and pragmatic: a country that has switched from iron to steel to finance to space, and saves heavily in state funds.' },
      { id: 'indulgence', name: 'Indulgence', score: 57, low: 'Restrained', high: 'Enjoys life freely', note: 'Estimate, Belgium’s score.', example: 'Wine, beer and long meals are part of life, within a polite and orderly public manner.' },
      {
        id: 'trust',
        example: 'About three in ten say most people can be trusted, a middling figure for Western Europe, far below Denmark but above Portugal.',
        name: 'Trust in strangers',
        score: 31,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2010',
        note: 'Share of people (31.4%) who say "most people can be trusted" rather than "you need to be very careful" (Integrated Values Surveys, 2010, the latest Luxembourg reading in the series). It was 24.9% in 2004.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Three languages in one day', text: 'Children are schooled in Luxembourgish, German and French, and English follows. Switching language mid-conversation is normal.' },
      { title: 'Small country, short chains', text: 'Ministers and CEOs are easy to reach, and almost everyone knows someone who knows the person they need.' },
      { title: 'Cross-border life', text: 'Hundreds of thousands cross to work or shop every day, so lunch may be in Luxembourg, groceries in France and a house in Belgium.' },
      { title: 'Discreet and polite', text: 'Residents are reserved about money and privacy, and a handshake and a formal greeting open every meeting.' },
      { title: 'Festivals and clubs', text: 'Village brass bands, wine fairs, the Schueberfouer funfair in the capital and the Echternach procession keep traditions alive.' },
      { title: 'A migrant nation', text: 'Almost half the residents are foreign nationals, so Portuguese, French and Italian sit alongside Luxembourgish in shops, schools and the pub.' },
    ],
  },
};
