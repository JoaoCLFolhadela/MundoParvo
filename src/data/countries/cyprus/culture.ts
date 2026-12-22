import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import halloumi from './dishes/halloumi.jpg';
import kleftiko from './dishes/kleftiko.jpg';
import loukoumades from './dishes/loukoumades.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkZivania from './drinks/zivania.jpg';

const FACTBOOK: Source = { name: 'CIA World Factbook (final edition, Jan 2026): Cyprus', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/cy.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Greek, Turkish; English widely',
        note: 'Greek and Turkish are the official languages. English is widely spoken in business, law and tourism, a legacy of British rule. Armenian and Cypriot Maronite Arabic are recognised minority languages. In the north, Turkish is used in daily life.',
        confidence: 'official',
        source: FACTBOOK,
      },
      {
        label: 'National day',
        value: '1 October',
        note: 'Independence Day: Cyprus became independent from Britain on 16 August 1960, but the republic marks 1 October (1960 independence declaration). Greek Cypriots also keep 25 March and 28 October as Greek national days; Turkish Cypriots in the north mark 20 July and 15 November.',
        confidence: 'official',
        source: FACTBOOK,
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '3',
        year: '2026',
        note: 'Paphos (1980), the Painted Churches of the Troodos region (1985) and the Neolithic settlement of Choirokoitia (1998). All three are in the government-controlled area; the north has none inscribed.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/cy' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'A Greek and Turkish table of meze: halloumi, grilled souvla, village salads and dips, shared slowly over many small plates.',
    ranking: {
      rank: 38,
      of: 100,
      score: 4.1,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank and score are guesses; TasteAtlas page not readable here)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Halloumi', detail: 'Squeaky brined sheep-and-goat cheese, grilled or fried until golden and eaten with watermelon, lountza (smoked pork loin) or in a meze spread; protected by EU origin status since 2021', image: halloumi, imageCredit: 'J.P.Lon (derivative work Zlerman), public domain' },
      { course: 'main', name: 'Kleftiko', detail: 'Lamb or goat slow-baked for hours with potatoes, lemon, oregano and garlic in a sealed clay oven; said to be named after the “klephts”, hill bandits who cooked meat buried underground', image: kleftiko, imageCredit: 'Lord Mountbatten, CC BY-SA 3.0' },
      { course: 'dessert', name: 'Loukoumades', detail: 'Little fried dough balls soaked in honey or carob syrup and dusted with cinnamon, sold at festivals and church fairs', image: loukoumades, imageCredit: 'avlxyz (Flickr), CC BY-SA 2.0' },
    ],
    drinks: [
      { name: 'Commandaria', kind: 'Wine', detail: 'Sweet dessert wine from sun-dried grapes, called the oldest named wine still made' },
      { name: 'Zivania', kind: 'Spirit', detail: 'Strong pomace spirit, also rubbed on aches as a home remedy', image: drinkZivania, imageCredit: 'Christakis Mina, CC BY-SA 4.0' },
      { name: 'Brandy sour', kind: 'Cocktail', detail: 'Cyprus brandy, lemon and bitters, said to be invented for a young King Farouk' },
    ],
  },
  music: [
    { name: 'Folk dance & dance songs', detail: 'The syrtos, sousta and zeibekiko are danced at weddings and festivals, accompanied by violin, laouto (lute), flute and the tamboutsia drum; the tsifteteli belly dance is shared with Turkish Cypriots.' },
    { name: 'Chattista', detail: 'Improvised rhyming verse duels in Cypriot Greek, sung at village feasts and weddings, a rural tradition that is still performed.' },
    { name: 'Byzantine chant', detail: 'Church music of the Orthodox Church, sung in unison with an ison drone, and a part of the island’s musical life since the Middle Ages.' },
    { name: 'Laiko & pop', detail: 'Greek-language pop dominates, from Anna Vissi (born in Cyprus) and Michalis Hatzigiannis to modern stars, with strong ties to Athens.' },
    { name: 'Turkish Cypriot folk', detail: 'Songs and dances such as the Kıbrıs Karşılama, performed in the north and at shared bi-communal events.' },
  ],
  history: [
    { year: 'c. 7000 BC', event: 'Farmers build the round-house village of Choirokoitia, one of the earliest settlements in the eastern Mediterranean.' },
    { year: 'c. 2500 BC', event: 'The Bronze Age begins; Cyprus becomes the Mediterranean’s main source of copper.' },
    { year: 'c. 1200 BC', event: 'Mycenaean Greeks settle and bring the Greek language and the cult of Aphrodite.' },
    { year: '58 BC', event: 'Rome annexes Cyprus and keeps it as part of the empire; Paul and Barnabas preach on the island in AD 45.' },
    { year: '395', event: 'The island passes to the Eastern (Byzantine) Empire; the Church of Cyprus is declared independent in 431.' },
    { year: '1191', event: 'Richard the Lionheart takes Cyprus on the Third Crusade; the Lusignan dynasty rules for three centuries after it.' },
    { year: '1489', event: 'Venice takes over from the last Lusignan queen, Catherine Cornaro.' },
    { year: '1571', event: 'The Ottomans conquer Cyprus after the siege of Famagusta and settle Turkish farmers on the island.' },
    { year: '1878', event: 'Britain takes over administration under a deal with the Ottomans, and annexes the island in 1914.' },
    { year: '1955–1959', event: 'The EOKA campaign, led by George Grivas and backed by Archbishop Makarios, fights British rule and calls for union with Greece.' },
    { year: '1960', event: 'Cyprus becomes an independent republic, with Makarios as President and a Turkish Cypriot Vice-President, under guarantee from Britain, Greece and Turkey.' },
    { year: '1963–1964', event: 'Fighting between Greek and Turkish Cypriots begins; UN peacekeepers arrive in 1964 and Turkish Cypriots leave state institutions.' },
    { year: '1974', event: 'A Greek junta-backed coup deposes Makarios in July; Turkey invades, takes 36% of the island and divides it.' },
    { year: '1983', event: 'The north declares itself the Turkish Republic of Northern Cyprus; only Turkey recognises it.' },
    { year: '2004', event: 'Greek Cypriots reject the UN Annan plan in a referendum; Cyprus joins the EU on 1 May, with EU law suspended in the north.' },
    { year: '2013', event: 'A banking crisis forces a bailout of €10 bn from the EU and IMF, with a levy on large deposits.' },
    { year: '2017', event: 'The Crans-Montana talks on reunification collapse without agreement.' },
    { year: '2023', event: 'Nikos Christodoulides is elected President with 51.9% in the second round.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor): Cyprus is not scored, so Greece is used', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=greece' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 60, low: 'Flat, equal', high: 'Hierarchical', note: 'Estimate: Cyprus has no Hofstede score, so this is Greece’s (60), the nearest neighbour of the same language and church.', example: 'Titles, family patrons and “who you know” (rousfeti, favours) matter; bosses expect deference.' },
      { id: 'individualism', name: 'Individualism', score: 35, low: 'Group & family first', high: 'Self first', note: 'Estimate: Greece’s score (35).', example: 'The extended family is the safety net: many adults live near or with parents, and family firms are the norm.' },
      { id: 'achievement', name: 'Achievement drive', score: 57, low: 'Consensus, quality of life', high: 'Competition, success', note: 'Estimate: Greece’s score (57).', example: 'Status symbols, such as a good car and a home, count, but long coffee breaks and a late dinner matter too.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 100, low: 'Relaxed with risk', high: 'Needs rules & security', note: 'Estimate: Greece’s score (100), the highest in the Hofstede set.', example: 'Public jobs are prized for security, and detailed bureaucracy is trusted more than informal deals, though in practice rules bend.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 45, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: 'Estimate: Greece’s score (45).', example: 'Tradition, church festivals and honouring the past are strong, and families save for their children’s home and education.' },
      { id: 'indulgence', name: 'Indulgence', score: 50, low: 'Restrained', high: 'Enjoys life freely', note: 'Estimate: Greece’s score (50).', example: 'Meze dinners, coffee in the square and summer festivals are central, with some restraint among the devout.' },
      {
        id: 'trust',
        example: 'Cypriots mostly trust family and neighbours first; strangers are treated warmly but carefully, a pattern like Greece.',
        name: 'Trust in strangers',
        score: 13,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2018',
        note: 'Estimate: no Cyprus reading was found, so Greece’s World Values Survey / European Values Study level (about 13%) is used. Real figure unverified.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Philoxenia', text: 'Hospitality to guests, from offering coffee to meze feasts, is a point of pride across both communities.' },
      { title: 'Meze culture', text: 'A meze is a long table of up to thirty small dishes, shared slowly with wine, zivania or Keo beer.' },
      { title: 'The church in daily life', text: 'Name days, Easter, saints’ festivals and the Orthodox calendar organise the year; the Church of Cyprus is also a major landowner.' },
      { title: 'Coffee and backgammon', text: 'Men in village cafés play tavli (backgammon) over Cypriot coffee, which is often brewed in a small pot called a briki.' },
      { title: 'A divided island, shared habits', text: 'Greek and Turkish Cypriots share dishes (halloumi, hellim), words and olive-green folk songs, even though crossing the Green Line was barred for decades before 2003.' },
      { title: 'Tourism and the sea', text: 'Over four million visitors come each year, the sea and sun shape work and weekends, and many foreigners now live on the island.' },
    ],
  },
};
