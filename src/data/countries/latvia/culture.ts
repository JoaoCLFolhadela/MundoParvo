import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import piragi from './dishes/piragi.jpg';
import greyPeas from './dishes/grey-peas.jpg';
import rupjmaizes from './dishes/rupjmaizes-kartojums.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkRigaBlackBalsam from './drinks/riga-black-balsam.jpg';
import drinkKvass from './drinks/kvass.jpg';
import drinkKefir from './drinks/kefir.jpg';

const FACTBOOK: { name: string; url: string } = { name: 'CIA World Factbook (final edition, Jan 2026): Latvia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lg.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Latvian',
        note: 'Latvian is the sole official language, one of two living Baltic languages. At home, 56.3% speak Latvian and 33.8% Russian (2011 census). Since 2022 Russian has lost its status in schools and public services, and language tests apply to many residents.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '18 November', note: 'Proclamation of the Republic of Latvia in 1918. Latvia also marks 4 May (1990) as the Restoration of Independence from the USSR.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '3',
        year: '2026',
        note: 'All three are cultural: the Historic Centre of Riga (1997), the Struve Geodetic Arc (2005, shared with nine other countries) and the Old Town of Kuldīga (2023).',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/lv' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Rye bread, grey peas with bacon, smoked fish and dairy, with summer Jāņi cheese and caraway in almost everything.',
    ranking: {
      hidden: true,
      rank: 100,
      of: 100,
      score: 3.79,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank NOT verified: Latvia is absent from ranks 1–72, which was all that could be read; score 3.79 is from TasteAtlas’s 2023 European map)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Pīrāgi (spekrauši)', detail: 'Crescent-shaped yeast buns filled with smoked bacon and onion, baked until golden. A holiday and party staple, served warm with beer or tea, and rated among TasteAtlas’s top Latvian dishes.', image: piragi, imageCredit: 'Sara McCleary, CC BY-SA 4.0' },
      { course: 'main', name: 'Pelēkie zirņi ar speķi', detail: 'Grey peas simmered until soft and served with fried bacon and onion, often with kefir. A national dish and a traditional Christmas Eve meal.', image: greyPeas, imageCredit: 'JIP, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Rupjmaizes kārtojums', detail: 'Layered dessert of crumbled dark rye bread, whipped cream and berry jam, often lingonberry or cranberry. A sweet version of the bread that is Latvia’s everyday staple.', image: rupjmaizes, imageCredit: 'Krists Luhaers, CC BY 2.0' },
    ],
    drinks: [
      { name: 'Riga Black Balsam', kind: 'Liqueur', detail: 'Black herbal bitters in a clay bottle, made in Riga since 1752', image: drinkRigaBlackBalsam, imageCredit: 'Turaids, CC BY-SA 4.0' },
      { name: 'Kvass', kind: 'Soft drink', detail: 'Fermented rye bread drink, sold in summer', image: drinkKvass, imageCredit: 'Mr.Icon (Mricon), CC BY-SA 3.0' },
      { name: 'Kefir', kind: 'Soft drink', detail: 'Sour fermented milk, drunk daily', image: drinkKefir, imageCredit: 'Quijote at Russian Wikipedia, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Dainas & folk song', detail: 'About 1.2 million short folk verses called dainas were collected by Krišjānis Barons from the 1890s; they carry Baltic myth and are the root of Latvian identity. The kokle, a plucked zither, is the national instrument.' },
    { name: 'Choral singing', detail: 'Latvia’s choirs, from the State Choir Latvija to the Riga Cathedral Boys’ Choir, are world-class, and the Song Celebration has gathered tens of thousands of singers since 1873.' },
    { name: 'Classical', detail: 'Conductors Mariss Jansons and Andris Nelsons and violinist Gidon Kremer came from Riga, and composers Pēteris Vasks and Ēriks Ešenvalds have an international following.' },
    { name: 'Pop & Eurovision', detail: 'Brainstorm, a leading Latvian band, sang "My Star" at Eurovision 2000; Marie N won in 2002 for Latvia and held the contest in Riga in 2003. Aminata sang for Latvia in 2015.' },
    { name: 'Rock & electronic', detail: 'Folk metal such as Skyforger, and the Positivus festival in Salacgrīva, make the coast a summer music hub; Latvian musicians have a growing indie scene.' },
  ],
  history: [
    { year: '1201', event: 'Bishop Albert of Riga founds the city; German crusaders conquer the lands of the Baltic tribes (Livonia).' },
    { year: '1282', event: 'Riga joins the Hanseatic League and becomes one of the main trading ports of the Baltic.' },
    { year: '1561', event: 'The Livonian Order dissolves; the Duchy of Courland and Semigallia is created under Polish-Lithuanian rule, and Livonia goes to Poland-Lithuania.' },
    { year: '1621', event: 'Sweden captures Riga; Livonia stays Swedish until 1721.' },
    { year: '1721', event: 'The Treaty of Nystad gives Livonia to Russia; Courland follows in 1795, and Latvia is a Russian province.' },
    { year: '1862', event: 'Krišjānis Valdemārs and others found the first Latvian newspaper Pēterburgas Avīzes, sparking the National Awakening.' },
    { year: '1873', event: 'The first Latvian Song Festival is held in Riga.' },
    { year: '1918', event: 'Latvia proclaims independence on 18 November, then fights wars against the Bolsheviks and Germans until 1920.' },
    { year: '1934', event: 'Prime Minister Kārlis Ulmanis seizes power in a coup and rules as an authoritarian leader.' },
    { year: '1940', event: 'The USSR occupies and annexes Latvia under the Molotov–Ribbentrop pact of 1939; Soviet deportations begin in June 1941.' },
    { year: '1941–1944', event: 'Nazi Germany occupies Latvia; about 70,000 Latvian Jews are murdered in the Holocaust.' },
    { year: '1949', event: 'Mass deportation of about 42,000 people to Siberia on 25 March 1949.' },
    { year: '1989', event: 'On 23 August two million people join the Baltic Way, a human chain from Tallinn to Vilnius.' },
    { year: '1991', event: 'Latvia declares independence restored on 21 August; the USSR collapses in December.' },
    { year: '2004', event: 'Latvia joins NATO on 29 March and the EU on 1 May.' },
    { year: '2014', event: 'Latvia adopts the euro on 1 January.' },
    { year: '2022', event: 'Russia’s invasion of Ukraine reshapes Latvian security; the Saeima declares Russia a state sponsor of terrorism.' },
    { year: '2025', event: 'Latvia leaves the Russian-controlled power grid and joins continental Europe’s in February.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (Hofstede Insights country comparison; scores recalled from the published Latvia profile, the site could not be opened here)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=latvia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 44, low: 'Flat, equal', high: 'Hierarchical', note: 'Hofstede score for Latvia; recalled from the published profile, not re-verified.', example: 'Moderate: first-name basis at work and a blunt style with bosses, but little faith in politicians.' },
      { id: 'individualism', name: 'Individualism', score: 70, low: 'Group & family first', high: 'Self first', note: 'Hofstede score for Latvia; recalled, not re-verified.', example: 'People value private space, a country house and self-reliance, a legacy of both farm life and Soviet distrust of the collective.' },
      { id: 'achievement', name: 'Achievement drive', score: 9, low: 'Consensus, quality of life', high: 'Competition, success', note: 'Hofstede score for Latvia; recalled, not re-verified. Among the lowest in the world.', example: 'Modesty, nature and work-life balance matter more than status; boasting is frowned on.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 63, low: 'Relaxed with risk', high: 'Needs rules & security', note: 'Hofstede score for Latvia; recalled, not re-verified.', example: 'Rules and paperwork are taken seriously, and people like predictability after decades of upheaval.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 69, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: 'Hofstede score for Latvia; recalled, not re-verified.', example: 'Pragmatic and thrifty: people save, adapt and expect hard work to pay off over time.' },
      { id: 'indulgence', name: 'Indulgence', score: 13, low: 'Restrained', high: 'Enjoys life freely', note: 'Hofstede score for Latvia; recalled, not re-verified.', example: 'Reserved in public and pessimistic by habit, though Midsummer (Jāņi) is a night of fires, songs and beer.' },
      {
        id: 'trust',
        example: 'About one in five trust strangers: far below the Nordic countries and below the EU average.',
        name: 'Trust in strangers',
        score: 22,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (22.2%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). Earlier values were 19% (1993), 24% (1998), 17% (2004) and 25% (2010).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Reserved, then warm', text: 'Latvians are quiet and slow to open up, but loyal friends; small talk with strangers is rare, and silence is not rude.' },
      { title: 'Song as national glue', text: 'The Singing Revolution of the late 1980s and the Song Celebration made choral singing a political act; most schoolchildren have sung in a choir.' },
      { title: 'Midsummer (Jāņi)', text: 'On 23–24 June Latvians go to the countryside, wear flower and oak-leaf wreaths, light bonfires, sing and drink beer and eat caraway cheese. It is the biggest holiday of the year.' },
      { title: 'Life near the forest', text: 'More than half the land is forest, and foraging mushrooms and berries, a sauna and a summer cottage (vasarnīca) are part of normal life.' },
      { title: 'Two communities', text: 'About a third of people speak Russian at home. Language and history remain sensitive, particularly since 2022, but daily life is largely shared in cities.' },
      { title: 'Rye bread and herbal balm', text: 'Dark rye bread is the national staple, and Riga Black Balsam, a bitter herbal liqueur, is the national drink given to guests and visitors.' },
    ],
  },
};
