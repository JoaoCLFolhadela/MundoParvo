import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
import fergese from './dishes/fergese.jpg';
import taveKosi from './dishes/tave-kosi.jpg';
import baklava from './dishes/baklava.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkBirraKorca from './drinks/birra-korca.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Albanian',
        note: 'Albanian is the only official language (Tosk-based standard; Gheg in the north). Minority tongues include Greek, Macedonian, Romani, Vlach (Aromanian), Turkish and others. In the 2023 census 91.1% gave Albanian as their mother tongue; 5.6% have no data.',
        confidence: 'official',
        source: { name: 'INSTAT, Census of Population and Housing 2023, main results', url: 'https://www.instat.gov.al/media/14303/cens-2023.pdf' },
      },
      { label: 'National day', value: '28 November', note: 'Marks the 1912 declaration of independence (Independence Day) in Vlorë by Ismail Qemali. Liberation Day (29 November) follows, a second holiday for the end of German occupation in 1944.', confidence: 'official' },
      {
        label: 'UNESCO World Heritage sites',
        value: '4',
        year: '2019',
        confidence: 'official',
        note: 'Butrint, Berat and Gjirokastra, the Ohrid region and the Beech Forests; two are cultural, one mixed and one natural, and the Ohrid and beech listings are shared. Latest year checked is the 2019 Ohrid extension and the 2021 beech extension.',
        source: { name: 'UNESCO World Heritage Centre: Albania', url: 'https://whc.unesco.org/en/statesparties/AL' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Mediterranean and Ottoman roots: olive oil, lamb, yoghurt and garden vegetables, slow-baked in clay pots and eaten from long shared tables.',
    ranking: {
      rank: 70,
      of: 100,
      score: 3.9,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas, rank NOT read from the site (guess; page blocked)', url: 'https://www.tasteatlas.com/albania' },
    },
    dishes: [
      { course: 'starter', name: 'Fërgesë', detail: 'A baked dish of peppers and tomatoes with curd cheese (gjizë), traditional in Tirana, often eaten with bread. Variants add liver or meat', image: fergese, imageCredit: 'Rrezjaediellit, CC BY-SA 4.0' },
      { course: 'main', name: 'Tavë kosi', detail: 'Lamb baked under a thick custard of yoghurt and eggs, often called the national dish. Of Elbasan origin, served with rice', image: taveKosi, imageCredit: 'MirelaAndoni, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Bakllava', detail: 'Thin pastry layers with walnuts and syrup, made for holidays across Albania. A shared Ottoman-era sweet, in Albania typically with 30 or more layers', image: baklava, imageCredit: 'BlerimBalaj, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Raki', kind: 'Spirit', detail: 'Clear grape or mulberry brandy, poured for every guest and every toast' },
      { name: 'Dhallë', kind: 'Soft drink', detail: 'Salted yoghurt and water, the summer drink beside grilled meat' },
      { name: 'Birra Korça', kind: 'Beer', detail: 'Lager from Korçë, brewed since 1928 by the country\'s oldest brewery', image: drinkBirraKorca, imageCredit: 'Karelj, CC BY-SA 4.0' },
    ],
  },
  music: [
    { name: 'Iso-polyphony', detail: 'Group singing in the south (Labëria) with a drone and several voices, on the UNESCO intangible heritage list since 2005.' },
    { name: 'Lahuta', detail: 'Epic songs of the northern highlands sung to a one-string fiddle, telling of heroes such as the Kreshniks.' },
    { name: 'Qifteli & saze', detail: 'Folk songs for the two-string çifteli, and the saze bands of clarinet and accordion at weddings.' },
    { name: 'Pop & hip-hop', detail: 'A big diaspora scene: Dua Lipa, Rita Ora, Bebe Rexha and Ava Max are of Albanian descent, while Albania itself sends Festivali i Këngës winners to Eurovision.' },
    { name: 'Festivali i Këngës', detail: 'The annual song contest run by public broadcaster RTSH since 1962, the country\'s Eurovision selection.' },
  ],
  history: [
    { year: 'c. 700 BC', event: 'Greek colonies Epidamnos (Durrës) and Apollonia are founded on the coast, in the land of the Illyrians.' },
    { year: '168 BC', event: 'Rome conquers the Illyrian kingdom; the Via Egnatia crosses the territory.' },
    { year: '1190', event: 'The Principality of Arbër, the first Albanian state, is formed in Krujë.' },
    { year: '1443', event: 'Skanderbeg raises a revolt against the Ottomans and holds them off for 25 years.' },
    { year: '1479', event: 'The Ottomans take Shkodër; Albania stays under Ottoman rule for over 400 years.' },
    { year: '1912', event: 'Ismail Qemali declares independence in Vlorë on 28 November.' },
    { year: '1928', event: 'Ahmet Zogu is crowned King Zog I of the Albanians.' },
    { year: '1939', event: 'Italy invades and occupies Albania; German occupation follows in 1943.' },
    { year: '1944', event: 'Communist partisans under Enver Hoxha take power.' },
    { year: '1967', event: 'Religion is banned; the 1976 constitution makes Albania the first officially atheist state.' },
    { year: '1985', event: 'Enver Hoxha dies; his regime keeps isolating the country until 1990.' },
    { year: '1991', event: 'The communist rule ends and the first multi-party elections are held.' },
    { year: '1997', event: 'Pyramid investment schemes collapse and spark an uprising with about 2,000 dead.' },
    { year: '2009', event: 'Albania joins NATO.' },
    { year: '2014', event: 'The EU grants Albania candidate status.' },
    { year: '2022', event: 'EU accession talks are formally opened.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=albania' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 90, low: 'Flat, equal', high: 'Hierarchical', example: 'Power is expected to be concentrated: one leader has governed for thirteen years, and people expect bosses and officials to decide.' },
      { id: 'individualism', name: 'Individualism', score: 27, low: 'Group & family first', high: 'Self first', example: 'The extended family comes first: elders live with their children, and the kin network is the main safety net, helped by remittances from abroad.' },
      { id: 'achievement', name: 'Achievement drive', score: 80, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Status, success and a visible home matter, and many young people leave to make a career abroad.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 70, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'People rely on personal contacts rather than institutions, which distrust and a history of upheaval have made weak.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 56, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Families invest in a house and in children\'s education abroad, a long-term bet, alongside strong respect for tradition.' },
      { id: 'indulgence', name: 'Indulgence', score: 15, low: 'Restrained', high: 'Enjoys life freely', example: 'A restrained, cynical outlook, but cafés and the evening stroll (xhiro) are central to social life.' },
      {
        id: 'trust',
        example: 'Very few say most people can be trusted; trust runs through family and clan ties, not strangers.',
        name: 'Trust in strangers',
        score: 3,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (2.8%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, latest wave).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Besa', text: 'The code of honour and keeping one\'s word, famous from World War II when many Albanians sheltered Jews. A promise is binding on a family.' },
      { title: 'Hospitality', text: 'The old Kanun says a guest is "of God and of the house"; visitors are given coffee, raki and the best seat.' },
      { title: 'Family above all', text: 'Households often span generations, and families still decide on marriages and property. Many families rely on money sent from abroad.' },
      { title: 'The head nod', text: 'Albanians shake the head for yes and nod for no, the reverse of most countries, which confuses visitors.' },
      { title: 'Coffee and the evening stroll', text: 'Cafés are everywhere in Tirana, and families and friends walk the boulevard (xhiro) at dusk.' },
      { title: 'Religious tolerance', text: 'Muslims, Catholics and Orthodox live side by side and often intermarry, a legacy of the atheist decades.' },
    ],
  },
};
