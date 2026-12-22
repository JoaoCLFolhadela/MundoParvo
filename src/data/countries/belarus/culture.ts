import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import polendvitsa from './dishes/polendvitsa.jpg';
import draniki from './dishes/draniki.jpg';
import kissel from './dishes/kissel.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkBirchSap from './drinks/birch-sap.jpg';
import drinkKvass from './drinks/kvass.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Belarusian and Russian (both official)',
        note: 'In the 2019 census, 71.4% said they speak Russian at home and 26% Belarusian (Factbook). Belarusian is the older national language but Russian dominates daily life, media and schools. Small Polish- and Ukrainian-speaking minorities exist.',
        confidence: 'official',
        source: { name: 'CIA World Factbook, Belarus (final edition, Jan 2026)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bo.json' },
      },
      { label: 'National day', value: '3 July, Independence Day', note: 'Marks the liberation of Minsk from German troops in 1944; independence from the Soviet Union (25 August 1991) is not the date celebrated.', confidence: 'official', source: { name: 'CIA World Factbook, Belarus', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bo.json' } },
      {
        label: 'UNESCO World Heritage sites',
        value: '4',
        year: '2026',
        note: 'Three cultural (Mir Castle 2000, Nesvizh 2005, Struve Geodetic Arc 2005, the last shared with nine other countries) and one natural (Białowieża Forest, shared with Poland).',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre, Belarus', url: 'https://whc.unesco.org/en/statesparties/by' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'A potato country: draniki pancakes, dumplings, mushrooms from the forests and rye bread, almost always with sour cream.',
    ranking: {
      hidden: true,
      rank: 90,
      of: 100,
      score: 3.9,
      edition: '2026/27',
      source: { name: 'TasteAtlas, Belarusian cuisine (rank not read from the site; placeholder guess)', url: 'https://www.tasteatlas.com/belarus' },
    },
    dishes: [
      { course: 'starter', name: 'Polendvitsa', detail: 'Cured and smoked pork loin, sliced thin and served cold with horseradish or mustard, a traditional Belarusian meat delicacy for festive tables', image: polendvitsa, imageCredit: 'Eugene Zelenko, CC BY-SA 4.0' },
      { course: 'main', name: 'Draniki', detail: 'Crisp pancakes of grated potato, fried in oil and served with sour cream, often with mushrooms, bacon or minced meat; the national dish of a country that eats more potatoes than almost any other', image: draniki, imageCredit: 'Dina Panayotis, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Kisiel (kissel)', detail: 'A thick, sweet fruit jelly made from berries thickened with starch and served warm or cold, a common Slavic dessert at Belarusian family tables', image: kissel, imageCredit: 'Wikimedia Commons, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Krambambula', kind: 'Liqueur', detail: 'Spiced honey vodka of the old Lithuanian gentry, drunk warm in winter' },
      { name: 'Birch sap', kind: 'Soft drink', detail: 'Tapped from trees each spring and drunk fresh or fermented', image: drinkBirchSap, imageCredit: 'R adept, CC BY-SA 4.0' },
      { name: 'Kvass', kind: 'Soft drink', detail: 'Lightly fermented rye bread drink, sold from street tanks in summer', image: drinkKvass, imageCredit: 'Mr.Icon (Mricon), CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Folk music', detail: 'Songs tied to the farming year, such as the Kupalle midsummer rites and the winter Kaliada; instruments include the fiddle, accordion, dudka pipe, cymbals (cimbaly) and the zhaleika horn.' },
    { name: 'Pesniary & VIA', detail: 'The ensemble Pesniary (from 1969) and other Soviet-era "vocal-instrumental ensembles" turned Belarusian folk song into pop and were loved across the USSR.' },
    { name: 'Classical & opera', detail: 'The Bolshoi Opera and Ballet Theatre in Minsk, Stanislaw Moniuszko (born near Minsk in 1819) and the National Academic Symphony Orchestra.' },
    { name: 'Rock & independent', detail: 'Bands such as N.R.M., Lyapis Trubetskoy and Pesniary’s heirs sing in Belarusian or Russian; many artists have left or been restricted since 2020.' },
    { name: 'Slavianski Bazaar', detail: 'An annual arts festival in Vitebsk since 1992, the main summer pop and folk event, which also staged a song contest.' },
  ],
  history: [
    { year: '9th–12th c.', event: 'East Slavic tribes form the Principality of Polotsk, the first state on Belarusian lands, and take up Christianity from Kyiv.' },
    { year: '13th–14th c.', event: 'The lands join the Grand Duchy of Lithuania, in which Old Belarusian ("Ruthenian") becomes the chancery language.' },
    { year: '1569', event: 'Union of Lublin merges the Grand Duchy with Poland into the Polish–Lithuanian Commonwealth.' },
    { year: '1517–1519', event: 'Francysk Skaryna prints the first books in an East Slavic language in Prague and Vilnius.' },
    { year: '1772–1795', event: 'The three partitions of Poland give the lands to the Russian Empire.' },
    { year: '1863', event: 'The January Uprising against Russian rule, led in Belarus by Kastus Kalinouski, is crushed.' },
    { year: '1918', event: 'The short-lived Belarusian People’s Republic is proclaimed on 25 March; the Bolsheviks soon take Minsk.' },
    { year: '1919–1921', event: 'The Belarusian Soviet Republic is founded; the Treaty of Riga splits the lands between Poland and Soviet Russia.' },
    { year: '1941–1944', event: 'German occupation: about a quarter of the population dies, including most Jews, and over 9,000 villages are burned.' },
    { year: '1986', event: 'The Chornobyl accident in Ukraine contaminates about a fifth of the territory.' },
    { year: '1991', event: 'Belarus declares independence on 25 August; the Belovezha Accords dissolving the USSR are signed in its forest.' },
    { year: '1994', event: 'A new constitution creates the presidency, and Alexander Lukashenko wins the first election.' },
    { year: '1996–1999', event: 'A referendum expands presidential powers; the Union State treaty with Russia is signed in 1999.' },
    { year: '2004', event: 'A referendum removes the presidential term limit.' },
    { year: '2020', event: 'A disputed presidential election is followed by mass protests and a crackdown; Western sanctions begin.' },
    { year: '2022', event: 'A referendum adopts a new constitution; Belarus allows Russian forces to use its territory for the invasion of Ukraine.' },
    { year: '2025', event: 'Lukashenko wins a seventh term in January; in December the US lifts potash sanctions as Belarus frees 123 prisoners.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor), Russia used as the nearest country', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=russia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 93, low: 'Flat, equal', high: 'Hierarchical', year: '2026', note: 'Estimate: Belarus has no Hofstede score, so Russia’s is used as the nearest neighbour with the same Soviet legacy.', example: 'Authority is rarely questioned in public; officials, bosses and teachers are addressed by name and patronymic.' },
      { id: 'individualism', name: 'Individualism', score: 39, low: 'Group & family first', high: 'Self first', year: '2026', note: 'Estimate from Russia (no Belarus score).', example: 'Family and close friends come first, and dachas and kitchen-table gatherings anchor social life.' },
      { id: 'achievement', name: 'Achievement drive', score: 36, low: 'Consensus, quality of life', high: 'Competition, success', year: '2026', note: 'Estimate from Russia (no Belarus score).', example: 'Modesty and stable jobs are preferred to open competition.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 95, low: 'Relaxed with risk', high: 'Needs rules & security', year: '2026', note: 'Estimate from Russia (no Belarus score).', example: 'Strong preference for rules, paperwork and predictability; the state’s role in daily life is large.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 81, low: 'Tradition, quick results', high: 'Pragmatic, saves', year: '2026', note: 'Estimate from Russia (no Belarus score).', example: 'Households save and adapt to hard times: gardens, preserves and the dacha are a cushion.' },
      { id: 'indulgence', name: 'Indulgence', score: 20, low: 'Restrained', high: 'Enjoys life freely', year: '2026', note: 'Estimate from Russia (no Belarus score).', example: 'Public manners are reserved; people save celebration for the home table.' },
      {
        id: 'trust',
        example: 'Four in ten trust strangers, similar to Poland and more than in Russia.',
        name: 'Trust in strangers',
        score: 40,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (40.0%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey wave 7, 2022). Earlier waves: 25.0% in 1993, 41.3% in 2010.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'The potato nation', text: 'Potatoes are in everything from draniki to babka; Belarusians are among the world’s biggest potato eaters, and the dish is part of the national self-image.' },
      { title: 'The dacha and the garden', text: 'Many urban families keep a village house or plot for vegetables, berries and mushrooms; autumn mushroom picking is a national pastime.' },
      { title: 'Memory of the war', text: 'The country lost about a quarter of its people in 1941–1944; Victory Day on 9 May, memorials at Khatyn and the Brest Fortress and the Great Patriotic War are central to civic culture.' },
      { title: 'Hospitality and the table', text: 'Guests are fed generously and toasts are customary; towels (rushnyk) with embroidered ornament are used for welcomes and weddings.' },
      { title: 'Language and identity', text: 'Russian is the everyday tongue for most, while Belarusian is promoted by cultural groups; the language question remains political.' },
      { title: 'Reserve in public', text: 'Reserved manners and caution with officials are common, and many people avoid talking about politics with strangers.' },
    ],
  },
};
