import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import borscht from './dishes/borscht.jpg';
import pelmeni from './dishes/pelmeni.jpg';
import medovik from './dishes/medovik.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkTea from './drinks/tea.jpg';
import drinkMors from './drinks/mors.jpg';

const UNESCO = { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ru' };
const FACTBOOK = { name: 'CIA World Factbook (final edition, Jan 2026): Russia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/rs.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Russian',
        note: 'Russian is the state language everywhere, spoken by about 97% of residents; the republics have their own official languages, including Tatar, Bashkir, Chechen, Chuvash, Yakut and Tuvan, and over 100 languages are spoken in all. Cyrillic is the official script.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '12 June', note: 'Russia Day, marking the 1990 declaration of state sovereignty of the Russian republic within the USSR; a public holiday since 1992. Many people also keep 9 May, Victory Day, as the main patriotic holiday.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '33',
        year: '2026',
        note: '22 cultural and 11 natural. The newest are the Shulgan-Tash Cave rock paintings (2025) and Kenozero Lake landscape (2024). Chersonesos in Crimea is listed under Ukraine, and UNESCO does not count it for Russia.',
        confidence: 'official',
        source: UNESCO,
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Soups and dumplings: borscht and shchi, pelmeni, blini with caviar, salted fish and pickles, built to last long winters.',
    ranking: {
      rank: 56,
      of: 100,
      score: 3.9,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank and score are a guess: TasteAtlas page not readable here)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Borscht', detail: 'Beetroot soup with cabbage, potato, carrot and beef, served hot with sour cream (smetana) and dark bread; also claimed by Ukraine, which has it on UNESCO’s urgent safeguarding list (2022)', image: borscht, imageCredit: 'Vyacheslav Argenberg, CC BY 4.0' },
      { course: 'main', name: 'Pelmeni', detail: 'Small dumplings of minced meat in thin dough, boiled and eaten with butter, vinegar or sour cream; a staple of Siberia and the Urals, traditionally frozen outdoors for winter', image: pelmeni, imageCredit: 'Eugene Kim, CC BY 2.0' },
      { course: 'dessert', name: 'Medovik', detail: 'Russian honey cake of thin honey-flavoured layers sandwiched with sour cream or condensed-milk cream and left to soften overnight; a classic of birthdays and tea tables', image: medovik, imageCredit: 'Edinburgh blog, CC BY 2.0' },
    ],
    drinks: [
      { name: 'Vodka', kind: 'Spirit', detail: 'Drunk neat and cold, always with a toast and food' },
      { name: 'Tea', kind: 'Hot drink', detail: 'Brewed strong and diluted from the samovar, with jam or lemon', image: drinkTea, imageCredit: 'Boris Kustodiev, Public domain' },
      { name: 'Mors', kind: 'Soft drink', detail: 'Berry drink of lingonberry or cranberry', image: drinkMors, imageCredit: 'Schekinov Alexey Victorovich, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Classical', detail: 'Tchaikovsky, Rachmaninoff, Stravinsky, Prokofiev and Shostakovich; the Bolshoi and Mariinsky theatres lead Russian ballet and opera.' },
    { name: 'Folk & church song', detail: 'The balalaika, the accordion and polyphonic folk songs such as Kalinka; Orthodox choral singing has a world-famous bass tradition.' },
    { name: 'Soviet song & bards', detail: 'Vladimir Vysotsky and Bulat Okudzhava turned guitar poetry into the voice of the 1960s–70s; Soviet marches and film songs remain well known.' },
    { name: 'Rock & pop', detail: 'Kino with Viktor Tsoi, Aquarium and DDT shaped Russian rock in the 1980s; Alla Pugacheva dominated pop for decades.' },
    { name: 'Modern scene', detail: 'Hip-hop, electronic and indie artists work in a market where many performers were banned or went abroad after 2022.' },
  ],
  history: [
    { year: '862', event: 'The legendary call of the Varangian prince Rurik to Novgorod, traditionally the start of Russian statehood.' },
    { year: '988', event: 'Prince Vladimir of Kyiv is baptised and adopts Orthodox Christianity for Kievan Rus.' },
    { year: '1240', event: 'The Mongols capture Kyiv; most Rus principalities pay tribute to the Golden Horde for over two centuries.' },
    { year: '1480', event: 'Ivan III of Moscow stops paying tribute to the Horde, the end of the Tatar yoke.' },
    { year: '1547', event: 'Ivan IV (the Terrible) is crowned the first Tsar of Russia.' },
    { year: '1613', event: 'The Romanov dynasty takes the throne after the Time of Troubles.' },
    { year: '1703', event: 'Peter the Great founds Saint Petersburg; in 1721 Russia becomes an empire.' },
    { year: '1812', event: 'Napoleon invades Russia, takes Moscow and retreats with his army destroyed.' },
    { year: '1861', event: 'Alexander II abolishes serfdom.' },
    { year: '1917', event: 'The February revolution topples the Tsar; the Bolsheviks seize power in October. In 1922 the Soviet Union is formed.' },
    { year: '1941–1945', event: 'The Soviet Union is invaded by Germany; the war on the Eastern Front costs the USSR around 27 million lives.' },
    { year: '1961', event: 'Yuri Gagarin of the USSR becomes the first person in space.' },
    { year: '1991', event: 'The Soviet Union dissolves on 26 December; the Russian Federation becomes its main successor state.' },
    { year: '1999–2000', event: 'Vladimir Putin becomes Prime Minister, then acting president on 31 December 1999 and president in 2000.' },
    { year: '2014', event: 'Russia annexes Crimea, which Ukraine and the UN General Assembly reject; fighting begins in the Donbas.' },
    { year: '2022', event: 'Russia launches a full-scale invasion of Ukraine on 24 February; sanctions follow.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=russia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 93, low: 'Flat, equal', high: 'Hierarchical', example: 'Authority is expected to be strong and centralised; people tend to wait for those at the top to decide.' },
      { id: 'individualism', name: 'Individualism', score: 39, low: 'Group & family first', high: 'Self first', example: 'Family, friends and close circles matter most; people help those they know and are wary of those they do not.' },
      { id: 'achievement', name: 'Achievement drive', score: 36, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Status and modesty both count; people value relationships and personal time over openly competing.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 95, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Among the highest in the world: detailed rules and paperwork, though people often bend them informally.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 81, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic and adaptable: people adjust to change and prepare for hardship, often through savings and home-grown food.' },
      { id: 'indulgence', name: 'Indulgence', score: 20, low: 'Restrained', high: 'Enjoys life freely', example: 'A restrained, pessimistic tone in public, with enjoyment kept for the home, the dacha and friends.' },
      {
        id: 'trust',
        example: 'Roughly one in four trusts strangers: low even by European standards, and well below Scandinavia.',
        name: 'Trust in strangers',
        score: 25,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2017',
        note: 'Estimated share of people who say "most people can be trusted" (World Values Survey, wave 7, 2017). The exact figure was not re-read from the OWID series, so it is flagged as an estimate; earlier waves gave 24–28%.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Hospitality with guests', text: 'Guests are fed generously with tea, pies and zakuski (cold appetisers); visitors often take their shoes off at the door, and gifts and toasts are a ritual.' },
      { title: 'Reserved in public, warm in private', text: 'Strangers rarely smile or chat on the street, but once friendship is made it is deep and long-lasting.' },
      { title: 'The dacha', text: 'Around half of households have a country cottage or garden plot where families spend summer growing vegetables and relaxing.' },
      { title: 'Superstition and ritual', text: 'People sit down briefly before a journey, avoid shaking hands across a threshold and never give an even number of flowers except at funerals.' },
      { title: 'New Year and Victory Day', text: 'New Year is the main family holiday with the decorated tree and Olivier salad, followed by Orthodox Christmas on 7 January; 9 May commemorates the victory in the Second World War, called the Great Patriotic War.' },
      { title: 'Banya and tea', text: 'The steam bath (banya) and the samovar are old social rituals; tea with jam or sweets is the usual gesture of welcome.' },
    ],
  },
};
