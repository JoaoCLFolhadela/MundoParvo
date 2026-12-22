import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import ajvar from './dishes/ajvar.jpg';
import tavceGravce from './dishes/tavce-gravce.jpg';
import tulumba from './dishes/tulumba.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkVranec from './drinks/vranec.jpg';
import drinkSkopsko from './drinks/skopsko.jpg';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): North Macedonia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mk.json',
};

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Macedonian, Albanian',
        note: 'Both are official: Macedonian (Cyrillic) is spoken by 61.4% and Albanian by 24.3% (2021 census), with Turkish 3.4%, Romani 1.7% and others (Aromanian, Bosnian, Serbian). Albanian became official nationally under the 2001 Ohrid Agreement and a 2019 law.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '8 September', note: 'Independence Day: the 1991 referendum for independence from Yugoslavia. Ilinden on 2 August, the 1903 uprising against the Ottomans, is a second major holiday; Orthodox Christmas (7 January) and Eid are also public holidays.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        year: '2026',
        note: 'The mixed Natural and Cultural Heritage of the Ohrid region (1979, extended into Albania in 2019) and the Ancient and Primeval Beech Forests (2021, the Dlaboka valley in Mavrovo).',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/mk' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Balkan and Ottoman: tavče gravče bean bake, ajvar pepper relish, stuffed peppers and grilled meat, eaten with white cheese.',
    ranking: {
      rank: 60,
      of: 100,
      score: 3.9,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank, field size and score are a guess: the page is blocked here and no snippet was found)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Ajvar with lepinja', detail: 'A relish of roasted red peppers and aubergine, cooked down with oil and garlic each autumn in a family ritual, and spread on flatbread (lepinja) or served beside grilled meat', image: ajvar, imageCredit: 'Mila Atkovska, cropped by Off-shell, CC BY-SA 4.0' },
      { course: 'main', name: 'Tavče gravče', detail: 'Baked white beans in a clay dish with onion, paprika and mint, served bubbling hot; widely regarded as the national dish', image: tavceGravce, imageCredit: 'Oliver Manev, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Tulumba', detail: 'Fried batter fingers soaked in sugar syrup, a sweet shared with Turkey and the Balkans, sold at street stalls and bakeries', image: tulumba, imageCredit: 'Risteristevski at English Wikipedia, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Vranec', kind: 'Wine', detail: 'Dark red from the Tikveš region, the country\'s signature grape', image: drinkVranec, imageCredit: 'User:Agne27, CC BY-SA 3.0' },
      { name: 'Mastika', kind: 'Spirit', detail: 'Anise spirit from Strumica' },
      { name: 'Skopsko', kind: 'Beer', detail: 'Lager brewed in Skopje since 1924', image: drinkSkopsko, imageCredit: 'Sandor Diego Weijn, CC BY 2.0' },
    ],
  },
  music: [
    { name: 'Čalgija', detail: 'Urban Ottoman-era ensemble music of Skopje and Bitola, with clarinet, violin, kanun and darbuka; Macedonian and Albanian musicians share its repertoire.' },
    { name: 'Zurla and tapan', detail: 'The shawm and big drum that open weddings and festivals, such as the Galičnik Wedding and the Ilinden celebrations.' },
    { name: 'Folk dance: oro', detail: 'Circle dances in 7/8 and 11/16 time, such as Pajduško and Teškoto, danced at every wedding and village fair.' },
    { name: 'Esma Redžepova and Romani brass', detail: 'Esma Redžepova, the "Queen of Gypsy music" from Skopje, took Romani song worldwide, and Šuto Orizari near Skopje is a municipality with a Romani majority and Romani as an official local language. Brass and Romani music define weddings.' },
    { name: 'Pop and rock', detail: 'Toše Proeski, the best-loved pop star, died in a car crash in 2007; rock bands such as Leb i Sol date from the Yugoslav era. The Ohrid Summer Festival, held every July and August, brings classical music to the lakeside.' },
  ],
  history: [
    { year: '4th century BC', event: 'Philip II of Macedon takes in Lyncestis and Paeonia, the lands around Bitola, Ohrid and Skopje; today\'s country is named after historic Macedonia but covers only part of it.' },
    { year: '148 BC', event: 'Rome makes Macedonia a province; Stobi and Heraclea Lyncestis flourish along the Via Egnatia.' },
    { year: '9th century', event: 'Cyril and Methodius spread Slavic literacy; their pupils Clement and Naum found a school at Ohrid.' },
    { year: '1014', event: 'Byzantine emperor Basil II defeats Tsar Samuel of Ohrid at Kleidion, ending the First Bulgarian Empire.' },
    { year: '1392', event: 'Skopje falls to the Ottomans; the region stays under Ottoman rule for over five centuries.' },
    { year: '1903', event: 'The Ilinden–Preobrazhenie Uprising against the Ottomans is crushed; the Krushevo Republic lasts ten days.' },
    { year: '1912–1913', event: 'The Balkan Wars divide Macedonia between Serbia, Greece and Bulgaria; most of today\'s country goes to Serbia.' },
    { year: '1944', event: 'The People\'s Republic of Macedonia is founded within Yugoslavia on 2 August, after the antifascist assembly at Prohor Pčinjski.' },
    { year: '1963', event: 'A devastating earthquake destroys most of Skopje and kills over 1,000 people; the world helps rebuild it.' },
    { year: '1991', event: 'A referendum on 8 September approves independence; Yugoslav troops leave without a war.' },
    { year: '1993', event: 'The country joins the UN as "the former Yugoslav Republic of Macedonia" after Greece objects to the name.' },
    { year: '2001', event: 'Albanian insurgents fight the army; the Ohrid Agreement gives Albanians more rights and ends the conflict.' },
    { year: '2005', event: 'The country becomes an EU candidate.' },
    { year: '2018–2019', event: 'The Prespa Agreement with Greece renames the country North Macedonia and lifts the Greek veto on NATO.' },
    { year: '2020', event: 'North Macedonia becomes the 30th member of NATO on 27 March.' },
    { year: '2022', event: 'EU accession talks open in July, with the Bulgarian veto lifted on condition of constitutional changes that never came.' },
    { year: '2025', event: 'A nightclub fire in Kočani on 16 March kills 62 people and triggers protests over corruption and safety bribes.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor), estimate from memory for North Macedonia: needs checking', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=north+macedonia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 90, low: 'Flat, equal', high: 'Hierarchical', note: 'Estimate: Hofstede\'s figures for North Macedonia could not be confirmed in this session and are given from memory.', example: 'Bosses and officials expect deference and decide most things; people look to patrons and connections to get things done.' },
      { id: 'individualism', name: 'Individualism', score: 22, low: 'Group & family first', high: 'Self first', note: 'Estimate: from memory, to be checked.', example: 'The extended family, godparents and neighbours decide much of daily life, from weddings to jobs.' },
      { id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', note: 'Estimate: from memory, to be checked.', example: 'Neither fiercely competitive nor purely relaxed: status matters, but time with family and friends comes first.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 87, low: 'Relaxed with risk', high: 'Needs rules & security', note: 'Estimate: from memory, to be checked.', example: 'People favour stable jobs in the state or big firms and detailed procedures, yet workarounds are common.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 62, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: 'Estimate: from memory, to be checked.', example: 'Pragmatic about hard times: households save, build homes with family help and send relatives abroad to earn.' },
      { id: 'indulgence', name: 'Indulgence', score: 35, low: 'Restrained', high: 'Enjoys life freely', note: 'Estimate: from memory, to be checked.', example: 'Leisure is plentiful but the mood is often sceptical and restrained; cafés are full, however.' },
      {
        id: 'trust',
        example: 'About one in seven trusts strangers: well below Western Europe and below the Balkan average.',
        name: 'Trust in strangers',
        score: 15,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (15.1%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey, 2022). Earlier readings: 7.5% (1998), 13.1% (2004) and 17.5% (2010).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Family and godparenthood', text: 'Weddings, baptisms and the kum (godfather) bind families for generations; a new house or business is blessed by relatives and neighbours.' },
      { title: 'Coffee and the café', text: 'Strong Turkish-style coffee and long hours in the café are the centre of social life, from Skopje\'s old bazaar to every village square.' },
      { title: 'Rakija and the table', text: 'Rakija, the fruit brandy, opens every meal and sealing a deal; ajvar, grilled meat, white cheese and wine from the Tikveš region follow.' },
      { title: 'Saints, slava and churches', text: 'Orthodox customs such as Easter eggs, Vasilica and the family patron saint\'s day matter to the Macedonian majority, while Albanians and Turks follow Eid and Bayram.' },
      { title: 'Two communities, shared streets', text: 'Macedonians and Albanians keep separate media, parties and often schools, but share cafés, markets and bakeries; mixed relations are better in the south than in the north-west.' },
      { title: 'Emigration', text: 'Many families have relatives abroad, in Germany, Switzerland, Australia and Italy. Remittances were 2.7% of GDP in 2024 (Factbook), and weddings and holidays bring the diaspora home in summer.' },
    ],
  },
};
