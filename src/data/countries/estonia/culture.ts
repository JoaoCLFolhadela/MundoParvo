import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import kiluvoileib from './dishes/kiluvoileib.jpg';
import mulgipuder from './dishes/mulgipuder.jpg';
import kama from './dishes/kama.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkKali from './drinks/kali.jpg';
import drinkBirchSap from './drinks/birch-sap.jpg';

const FACTBOOK: { name: string; url: string } = { name: 'CIA World Factbook (final edition, Jan 2026): Estonia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/en.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Estonian',
        note: 'Estonian is the only official language and belongs to the Finnic family, close to Finnish and unrelated to Latvian or Russian. In the 2021 census 67.2% named it as their first language and 28.5% Russian, mostly in Tallinn and the north-east.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '24 February', note: 'Independence Day, marking the declaration of independence in 1918. Estonia also marks 20 August, the restoration of independence in 1991.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        year: '2026',
        note: 'Both are cultural: the Historic Centre of Tallinn (1997) and the Struve Geodetic Arc (2005, shared with nine countries).',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ee' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Black rye bread on every table, with pork, smoked fish, sprats, porridges and berries and mushrooms from the forest.',
    ranking: {
      hidden: true,
      rank: 85,
      of: 100,
      score: 3.9,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank NOT read: Estonia is absent from ranks 1–72, the part that could be read, so 85 is an estimate; score 3.90 and 34th in Europe are from TasteAtlas’s map of European cuisines)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Kiluvõileib', detail: 'Open sandwich of dark rye bread with a spiced sprat or Baltic herring fillet, egg and dill, eaten at parties and at the Tallinn Old Town café. A taste of the sea in every bite', image: kiluvoileib, imageCredit: 'Ave Maria Mõistlik, CC BY-SA 3.0' },
      { course: 'main', name: 'Mulgipuder', detail: 'Mulgi porridge of mashed potato and barley groats, topped with crisp bacon or pork fat; a farmhouse dish from the Mulgimaa region, served with sour milk or sauerkraut', image: mulgipuder, imageCredit: 'M0d3M, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Kama', detail: 'A fine flour of roasted barley, rye, oat and pea, stirred into buttermilk, kefir or yoghurt, often with berries or whipped cream; a simple old farm dessert and breakfast', image: kama, imageCredit: 'Mmh, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Vana Tallinn', kind: 'Liqueur', detail: 'Dark rum liqueur with vanilla and citrus, made since 1960' },
      { name: 'Kali', kind: 'Soft drink', detail: 'Estonian kvass from fermented rye bread', image: drinkKali, imageCredit: 'Mr.Icon (Mricon), CC BY-SA 3.0' },
      { name: 'Birch sap', kind: 'Soft drink', detail: 'Tapped in April and drunk fresh as a spring tonic', image: drinkBirchSap, imageCredit: 'R adept, CC BY-SA 4.0' },
    ],
  },
  music: [
    { name: 'Song Festival (Laulupidu)', detail: 'Held since 1869 and every five years now, with up to 30,000 singers on stage before a crowd of 100,000 in Tallinn. It was the heart of the Singing Revolution, and with the Latvian and Lithuanian celebrations it is on UNESCO’s intangible heritage list.' },
    { name: 'Arvo Pärt & classical', detail: 'Pärt’s sparse "tintinnabuli" style made him one of the most performed living composers; Veljo Tormis, Erkki-Sven Tüür and conductors Neeme and Paavo Järvi come from the same small country.' },
    { name: 'Runic song & Seto leelo', detail: 'Old runic songs in the regilaul metre and the Seto polyphonic leelo, sung by women’s choirs, are among Europe’s oldest living traditions.' },
    { name: 'Singing Revolution', detail: 'In 1987–1991 mass singing of banned patriotic songs, such as "Mu isamaa on minu arm", helped Estonia regain independence without bloodshed.' },
    { name: 'Pop, rock & electronic', detail: 'Tanel Padar and Dave Benton won Eurovision in 2001 and Estonia hosted it in 2002; Metsatöll mix metal with folk instruments, and Tallinn’s startup scene has a lively electronic club culture.' },
  ],
  history: [
    { year: 'c. 9000 BC', event: 'Hunters and fishers settle after the last Ice Age.' },
    { year: '1219', event: 'Danish king Valdemar II lands at Lindanise (Tallinn); the Danes and the Livonian Order conquer the pagan Estonians in the northern crusade by 1227.' },
    { year: '1285', event: 'Tallinn (Reval) joins the Hanseatic League and grows rich on trade between Russia and the West.' },
    { year: '1343–1345', event: 'The St George’s Night Uprising against Baltic German landlords ends with the Danes selling northern Estonia to the Teutonic Order.' },
    { year: '1561', event: 'Northern Estonia submits to Sweden during the Livonian War; Tartu University is founded in 1632 under Swedish rule.' },
    { year: '1710', event: 'Russia conquers Estonia in the Great Northern War, formally confirmed in 1721.' },
    { year: '1816–1819', event: 'Serfdom is abolished in the Estonian provinces, decades before Russia itself.' },
    { year: '1869', event: 'The first national Song Festival is held in Tartu, a high point of the national awakening.' },
    { year: '1918', event: 'Estonia declares independence on 24 February; the War of Independence follows against Soviet Russia.' },
    { year: '1920', event: 'The Treaty of Tartu: Soviet Russia recognises Estonia’s independence.' },
    { year: '1940', event: 'After the Molotov–Ribbentrop pact the Soviet Union occupies and annexes Estonia; Germany occupies it in 1941–1944.' },
    { year: '1949', event: 'On 25 March more than 20,000 people are deported to Siberia in one night, part of mass repression under Stalin.' },
    { year: '1987–1991', event: 'The Singing Revolution: a mass movement of song and protest leads to the restoration of independence on 20 August 1991.' },
    { year: '1989', event: 'The Baltic Way on 23 August links two million people in a 675-km human chain from Tallinn to Vilnius.' },
    { year: '1994', event: 'The last Russian troops leave Estonia.' },
    { year: '2004', event: 'Estonia joins NATO (March) and the European Union (May).' },
    { year: '2007', event: 'Moving the Bronze Soldier Soviet monument triggers riots and one of the first major cyberattacks on a state.' },
    { year: '2011', event: 'Estonia adopts the euro.' },
    { year: '2022', event: 'Russia’s full-scale invasion of Ukraine prompts a surge in defence spending and aid to Ukraine, one of the largest per head in Europe.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=estonia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 40, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses are approachable and first names are the norm; most government services are online and citizens expect officials to be accountable.' },
      { id: 'individualism', name: 'Individualism', score: 62, low: 'Group & family first', high: 'Self first', example: 'Self-reliance is prized: people value private space, and a summer cottage in the forest is a common retreat.' },
      { id: 'achievement', name: 'Achievement drive', score: 30, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Modesty and a low-key style are admired more than boasting, though the startup scene is ambitious.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 60, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'A taste for clear rules and planning, yet the state is a world leader in trying new digital services.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 71, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic and thrifty: people adapt, save and plan ahead, shaped by centuries of foreign rule.' },
      { id: 'indulgence', name: 'Indulgence', score: 16, low: 'Restrained', high: 'Enjoys life freely', example: 'Among the most restrained societies in Europe: reserved, quiet in public and cautious about showing emotion.' },
      {
        id: 'trust',
        example: 'About one in three trust strangers: below the Nordics but above most of Eastern Europe.',
        name: 'Trust in strangers',
        score: 34,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (33.9%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). Earlier readings: 21% (1998), 22% (2004), 32% (2010) and 39% (2014).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'A singing nation', text: 'Choirs and the five-yearly Song Festival hold the nation together; Estonians say they sang their way to freedom.' },
      { title: 'Digital by default', text: 'Estonians vote online (since 2005), sign contracts with a digital ID, and file taxes in minutes; the state offers e-residency to people abroad.' },
      { title: 'Silence and space', text: 'Estonians are quiet in public, value personal space and tolerate long pauses; small talk is not expected.' },
      { title: 'Sauna and forest', text: 'The sauna is a weekly ritual and a place for family and business talk; mushroom and berry picking in the woods is a national pastime.' },
      { title: 'Midsummer and the white nights', text: 'Jaanipäev (23–24 June) is the year’s biggest holiday, with bonfires, wreaths and a flight to the countryside as the sun barely sets.' },
      { title: 'Two communities', text: 'Estonian and Russian speakers go to separate schools and watch different media, a divide that war in Ukraine has sharpened.' },
    ],
  },
};
