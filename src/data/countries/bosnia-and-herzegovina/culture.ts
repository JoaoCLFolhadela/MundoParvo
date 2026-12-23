import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import burek from './dishes/burek.jpg';
import cevapi from './dishes/cevapi.jpg';
import tufahija from './dishes/tufahija.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkBosnianCoffee from './drinks/bosnian-coffee.jpg';
import drinkSljivovica from './drinks/sljivovica.jpg';
import drinkBoza from './drinks/boza.jpg';

const FACTBOOK: { name: string; url: string } = {
  name: 'CIA World Factbook (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bk.json',
};

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Bosnian, Serbian, Croatian',
        note: 'All three are official and largely mutually intelligible. Mother tongues in the 2013 census: Bosnian 52.9%, Serbian 30.8%, Croatian 14.6%, other 1.6%. Latin and Cyrillic scripts are both used; the Latin dominates in the Federation and the Cyrillic in Republika Srpska.',
        confidence: 'official',
        year: '2013',
        source: FACTBOOK,
      },
      {
        label: 'National day',
        value: 'No single state holiday',
        confidence: 'estimate',
        note: 'The entities mark different days. The Federation keeps Independence Day (1 March, the 1992 referendum) and Statehood Day (25 November, 1943); Republika Srpska keeps Victory Day (9 May) and Dayton Agreement Day (21 November) and a Republika Srpska Day on 9 January that the Constitutional Court ruled unconstitutional. The Factbook lists the first four.',
        source: FACTBOOK,
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '5',
        year: '2024',
        confidence: 'official',
        note: 'Three cultural (Mostar bridge, Višegrad bridge, stećci) and two natural (Janj beech forest, Vjetrenica cave). Sarajevo and eight other places are on the tentative list.',
        source: { name: 'Wikipedia: List of World Heritage Sites in Bosnia and Herzegovina', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Bosnia_and_Herzegovina' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Ottoman kitchen meets Balkan grill: ćevapi in flatbread, burek, stuffed vegetables and slow pots of meat and vegetables.',
    ranking: {
      rank: 40,
      of: 100,
      score: 4.1,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank, field size and score are a guess, not read from TasteAtlas)', url: 'https://www.tasteatlas.com/best/cuisines' },
      hidden: true,
    },
    dishes: [
      { course: 'starter', name: 'Pita (burek, sirnica, zeljanica)', detail: 'Thin filo dough rolled around minced beef (burek), cheese (sirnica), spinach (zeljanica) or potato and baked in a coil; here the big spiral and the small rolls. In Bosnia only the meat version is called burek. Eaten for breakfast with sour yoghurt', image: burek, imageCredit: 'BosnianGourmet, CC BY-SA 4.0' },
      { course: 'main', name: 'Ćevapi', detail: 'Small grilled sausages of minced beef (sometimes mixed with lamb), served in fresh somun flatbread with chopped raw onion, kajmak cream and ajvar. The Sarajevo style is the best known, Banja Luka and Travnik have their own', image: cevapi, imageCredit: 'BiHVolim, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Tufahija', detail: 'A whole apple, poached in sugar syrup, stuffed with walnuts and topped with whipped cream, an Ottoman-era dessert of Sarajevo and Mostar, often served after a meal with Bosnian coffee', image: tufahija, frame: 'top', imageCredit: 'Pavouk, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Bosnian coffee', kind: 'Hot drink', detail: 'Boiled in a copper džezva and sipped slowly with sugar cubes and rahat lokum', image: drinkBosnianCoffee, imageCredit: 'Eaeeae, CC BY-SA 3.0' },
      { name: 'Šljivovica', kind: 'Spirit', detail: 'Plum brandy, distilled at home in most villages', image: drinkSljivovica, imageCredit: 'Chr, Public domain' },
      { name: 'Boza', kind: 'Soft drink', detail: 'Thick, sweet fermented corn drink sold in Sarajevo\'s old bazaar', image: drinkBoza, imageCredit: 'FoPen, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Sevdalinka', detail: 'The sad love songs of Bosnia, born in Ottoman towns and sung to the saz or the accordion; Himzo Polovina and Safet Isović are classic voices. Often called the Bosnian blues.' },
    { name: 'Ganga & ravne pjesme', detail: 'Rough, shouted polyphonic singing of the Herzegovina and western Bosnia highlands, often by men in a group; ravna pjesma means "flat song".' },
    { name: 'Kolo & folk dance', detail: 'Circle dances of the Serb, Croat and Bosniak villages, played on the accordion, with clarinet and drums at weddings.' },
    { name: 'Rock & pop', detail: 'Bijelo Dugme, the biggest Yugoslav rock band of the 1970s and 80s, came from Sarajevo; so did Indexi, Zabranjeno Pušenje and Dino Merlin.' },
    { name: 'Goran Bregović & film music', detail: 'The Sarajevo-born composer scored Emir Kusturica\'s films, and mixed Balkan brass and rock into a worldwide folk-rock sound.' },
  ],
  history: [
    { year: '1180', event: 'Ban Kulin rules Bosnia as an independent state; the Charter of Ban Kulin (1189) is among the earliest Bosnian documents.' },
    { year: '1377', event: 'Tvrtko I is crowned King of Bosnia, at the peak of the medieval kingdom.' },
    { year: '1463', event: 'The Ottomans conquer Bosnia; Herzegovina falls in 1482.' },
    { year: '1566', event: 'Stari Most is built at Mostar, and the Višegrad bridge is finished in 1577.' },
    { year: '1878', event: 'The Congress of Berlin gives Austria-Hungary the right to occupy Bosnia and Herzegovina.' },
    { year: '1908', event: 'Austria-Hungary annexes Bosnia and Herzegovina.' },
    { year: '1914', event: 'Gavrilo Princip shoots Archduke Franz Ferdinand in Sarajevo, setting off the First World War.' },
    { year: '1918', event: 'Bosnia becomes part of the Kingdom of Serbs, Croats and Slovenes, later Yugoslavia.' },
    { year: '1943', event: 'The AVNOJ meeting at Jajce lays the base of socialist Yugoslavia; Bosnia and Herzegovina is made one of its six republics.' },
    { year: '1984', event: 'Sarajevo hosts the Winter Olympics.' },
    { year: '1992', event: 'Independence after a referendum (1 March); the war begins and the siege of Sarajevo starts in April.' },
    { year: '1995', event: 'Srebrenica genocide (July). The Dayton Agreement is signed (21 November, in force 14 December) and ends the war.' },
    { year: '1997', event: 'The Bonn powers give the High Representative the right to impose laws and remove officials; the currency board starts in 1998.' },
    { year: '2004', event: 'Stari Most reopens, rebuilt after its destruction in 1993.' },
    { year: '2014', event: 'The worst floods in a century hit the Sava and Bosna valleys; protests in Tuzla and Sarajevo against unemployment and corruption.' },
    { year: '2022', event: 'The EU grants candidate status in December; the High Representative imposes changes to the election law in 2022.' },
    { year: '2026', event: 'Christian Schmidt steps down as High Representative; general elections on 4 October give the first Presidency with two women (they take office on 17 November).' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor): no Bosnia and Herzegovina scores; estimated from Serbia and Croatia', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=serbia%2Ccroatia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', note: 'Estimate: average of Serbia (86) and Croatia (73). Hofstede has no Bosnia and Herzegovina score.', example: 'Titles, patronage and party connections matter for jobs and permits; authority is rarely questioned openly.' },
      { id: 'individualism', name: 'Individualism', score: 29, low: 'Group & family first', high: 'Self first', note: 'Estimate: average of Serbia (25) and Croatia (33).', example: 'Family, clan and neighbourhood come first: relatives help find jobs and housing, and weddings and funerals are large.' },
      { id: 'achievement', name: 'Achievement drive', score: 42, low: 'Consensus, quality of life', high: 'Competition, success', note: 'Estimate: average of Serbia (43) and Croatia (40).', example: 'Life, time with friends and a long coffee count for more than a career; modest success is preferred to showing off.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 86, low: 'Relaxed with risk', high: 'Needs rules & security', note: 'Estimate: average of Serbia (92) and Croatia (80).', example: 'People prize secure public-sector jobs and fear change; paperwork, stamps and permits are a part of daily life.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 55, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: 'Estimate: average of Serbia (52) and Croatia (58).', example: 'Households save in foreign currency and in property, and build family homes, often with help from relatives working abroad.' },
      { id: 'indulgence', name: 'Indulgence', score: 31, low: 'Restrained', high: 'Enjoys life freely', note: 'Estimate: average of Serbia (28) and Croatia (33).', example: 'Cafés are full all day, but people are cautious about the future and slow to spend.' },
      {
        id: 'trust',
        example: 'Fewer than one in ten say most people can be trusted, among the lowest in Europe, a legacy of war and of politics divided along ethnic lines.',
        name: 'Trust in strangers',
        score: 10,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (9.6%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study). It was 25.6% in 2010.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Hospitality', text: 'Guests are offered coffee, sweets and food on arrival, and refusing is awkward. Bosnian coffee is a ritual, not a drink on the run.' },
      { title: 'Kafana and café culture', text: 'People spend long hours in cafés, often over one coffee, and the daily "ćejf" (a relaxed pleasure) is a national value.' },
      { title: 'Mixed neighbourhoods and divided schools', text: 'Before the war many towns were ethnically mixed; today many are divided, with separate schools, media and, in places, "two schools under one roof".' },
      { title: 'Family first', text: 'Extended families live close, and relatives abroad (a study found more than half of people of Bosnian origin live abroad) send money and visit in summer.' },
      { title: 'Dark humour', text: 'Jokes about Mujo and Haso, two Bosnian everymen, and about politics and the war are the usual way to cope with hardship.' },
      { title: 'Neighbourliness and the "komšiluk"', text: 'The idea of komšiluk, good relations between neighbours of any faith, is still treasured even where politics divides.' },
    ],
  },
};
