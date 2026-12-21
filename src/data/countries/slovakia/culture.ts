import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import kapustnica from './dishes/kapustnica.jpg';
import halusky from './dishes/bryndzove-halusky.jpg';
import rozky from './dishes/bratislavske-rozky.jpg';

const FACTBOOK: { name: string; url: string } = {
  name: 'CIA World Factbook (final edition, Jan 2026): Slovakia',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/lo.json',
};

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Slovak',
        note: 'Slovak is the only official language (81.8% in the 2021 census). Hungarian is spoken by 8.5%, mostly in the south along the Danube, Romani by 1.8%; 5.7% gave no answer. Minority languages have official status in municipalities where a group makes up 15% or more.',
        year: '2021',
        confidence: 'official',
        source: FACTBOOK,
      },
      {
        label: 'National day',
        value: '1 September',
        note: 'Constitution Day, for the constitution of 1992 adopted before independence. The state also marks 5 July (Saints Cyril and Methodius), 29 August (the Slovak National Uprising of 1944) and 17 November (the 1989 Velvet Revolution).',
        confidence: 'official',
        source: FACTBOOK,
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '8',
        year: '2026',
        note: '7 cultural and 1 natural in full or in part; three are shared with other countries (the Slovak and Aggtelek karst caves, the Carpathian beech forests and the Danube Limes). The Spiš listing was widened to include Levoča in 2009.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/sk' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Mountain and farm food: bryndzové halušky dumplings with sheep cheese, cabbage soup, game and sweet poppy-seed pastries.',
    ranking: {
      rank: 55,
      of: 100,
      score: 3.9,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas (page blocked: rank, field size and score are a guess, not read from the site)', url: 'https://www.tasteatlas.com/best-rated-cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Kapustnica', detail: 'Sauerkraut soup simmered with smoked sausage, dried mushrooms and plums, and finished with paprika and sour cream; the soup of Christmas Eve and New Year, and the usual cure for a hangover', image: kapustnica, imageCredit: 'Foxburg, public domain' },
      { course: 'main', name: 'Bryndzové halušky', detail: 'The national dish: small potato dumplings tossed in soft sheep cheese (bryndza) and topped with crisp bacon, served in mountain huts and restaurants alike', image: halusky, imageCredit: 'Gregory finster, CC0' },
      { course: 'dessert', name: 'Bratislavské rožky', detail: 'Bratislava crescent rolls: a yeast pastry coiled around a sweet walnut or poppy-seed filling, a speciality of the capital with Habsburg-era roots', image: rozky, imageCredit: 'Bratislavská župa, CC BY 2.0' },
    ],
    drinks: [
      { name: 'Borovička', kind: 'Spirit', detail: 'Juniper spirit, Slovakia\'s gin-like national drink' },
      { name: 'Žinčica', kind: 'Soft drink', detail: 'Sour whey left from sheep cheese making' },
      { name: 'Slovak Tokaj', kind: 'Wine', detail: 'Sweet wine from Slovakia\'s share of the Tokaj region' },
    ],
  },
  music: [
    { name: 'Folk & fujara', detail: 'The fujara, a metre-and-a-half shepherd’s overtone flute from central Slovakia, is on UNESCO’s intangible heritage list (2005) with its music. Violin-and-cimbalom bands play for village dances such as the odzemok.' },
    { name: 'Classical', detail: 'Ján Levoslav Bella composed Slovakia’s first opera, Wieland der Schmied; Eugen Suchoň’s The Whirlpool (1949) is the national opera, and Johann Nepomuk Hummel was born in Pressburg (Bratislava).' },
    { name: 'Folk choirs & song', detail: 'Folk song collections shaped national identity in the 19th century, and ensembles such as SĽUK and Lúčnica keep dance and song on stage.' },
    { name: 'Rock & pop', detail: 'Elán, formed in 1969, are the best-selling Slovak band; Marika Gombitová and Miroslav Žbirka defined Slovak pop in the 1980s.' },
    { name: 'Modern scene', detail: 'Rapper Majk Spirit and Nostalgia, Billy Barman and IMT Smile lead the pop and indie scene. Pohoda in Trenčín, started in 1997, is the country’s largest open-air festival.' },
  ],
  history: [
    { year: '4th c. BC', event: 'Celtic Boii tribes settle the Danube valley and mint coins in the Bratislava area.' },
    { year: '1st–4th c. AD', event: 'Rome holds the Danube frontier at Gerulata (Rusovce); the territory north of it is home to Germanic and Slavic peoples.' },
    { year: '833', event: 'Prince Mojmír I joins the Principality of Nitra to Moravia, founding Great Moravia; in 863 Cyril and Methodius bring the Slavic liturgy.' },
    { year: '907', event: 'Hungarian tribes defeat the Bavarians near Bratislava and take control of the Carpathian Basin; Slovakia becomes part of the Kingdom of Hungary for a thousand years.' },
    { year: '1241', event: 'The Mongols raid Hungary; King Béla IV invites German settlers to rebuild the mining and market towns of upper Hungary.' },
    { year: '1536', event: 'Pressburg (Bratislava) becomes capital of Habsburg Hungary after the Ottoman capture of Buda; kings are crowned there until 1830.' },
    { year: '1787', event: 'Anton Bernolák publishes the first standard written Slovak; Ľudovít Štúr’s codification of 1843 is the basis of today’s language.' },
    { year: '1848', event: 'During the revolution, Slovak leaders around Štúr demand autonomy; they fail to win it and it is crushed in 1849.' },
    { year: '1918', event: 'Czechoslovakia is proclaimed on 28 October; Slovakia leaves Hungary and joins the Czech lands in a new state.' },
    { year: '1939–1945', event: 'A Nazi-aligned Slovak Republic under Jozef Tiso exists; the Slovak National Uprising rises against it in August 1944, and about 58,000 Slovak Jews are deported in 1942.' },
    { year: '1945–1948', event: 'Czechoslovakia is restored; in February 1948 the communists take power, and Slovakia is industrialised under Soviet-style planning.' },
    { year: '1968', event: 'Alexander Dubček of Slovakia leads the Prague Spring reforms; Warsaw Pact tanks end them in August.' },
    { year: '1989', event: 'The Velvet Revolution ends communist rule on 17 November; Dubček returns to politics and Václav Havel becomes president.' },
    { year: '1993', event: 'On 1 January the "Velvet Divorce" splits Czechoslovakia peacefully into Slovakia and the Czech Republic, decided by parliaments with no referendum.' },
    { year: '2004', event: 'Slovakia joins NATO (March) and the European Union (May).' },
    { year: '2009', event: 'Slovakia adopts the euro on 1 January, the second former communist state in the euro area after Slovenia.' },
    { year: '2018', event: 'The murder of journalist Ján Kuciak and his fiancée Martina Kušnírová leads to mass protests and the fall of Prime Minister Robert Fico’s third government.' },
    { year: '2024', event: 'Prime Minister Fico is shot and seriously wounded in Handlová in May; Peter Pellegrini becomes president in June.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor); scores recalled, site not reachable for a re-check', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=slovakia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 100, low: 'Flat, equal', high: 'Hierarchical', example: 'Among the highest scores in the world: bosses and officials are expected to decide, titles matter and many people expect the state to solve problems.' },
      { id: 'individualism', name: 'Individualism', score: 52, low: 'Group & family first', high: 'Self first', example: 'Balanced: the family and close friends are central, but people also expect personal responsibility and a private life.' },
      { id: 'achievement', name: 'Achievement drive', score: 100, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Very competitive and status-minded: success, car brands and career titles are noticed, and people work long hours.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 51, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Middling: rules and paperwork are taken seriously, but personal connections often get things done.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 77, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic and adaptable: Slovakia has adapted to several states in a century and invests in the long term.' },
      { id: 'indulgence', name: 'Indulgence', score: 28, low: 'Restrained', high: 'Enjoys life freely', example: 'Restrained and cynical: complaining is a national pastime, though pubs, wine festivals and village celebrations are lively.' },
      {
        id: 'trust',
        name: 'Trust in strangers',
        score: 22,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        example: 'About one in five trust strangers: among the lowest in the EU, though family and close friends are relied on completely.',
        note: 'Share of people (21.6%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2022). Earlier values were 21% (1993), 26% (1998), 15% (2004) and 12% (2010).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Hospitality and the table', text: 'Guests are offered food and a drink at once, often a shot of slivovica or borovička (juniper spirit); refusing is awkward, and meals are heavy with meat, dumplings and soup.' },
      { title: 'Christmas Eve ritual', text: 'On 24 December families eat kapustnica or fish, start with oplátky wafers and honey, and many keep a coin under the plate for luck.' },
      { title: 'Mountain culture', text: 'Hiking is a national habit: the marked trail network is among the densest in Europe, and huts (chaty) serve halušky and tea at 2,000 m.' },
      { title: 'Folklore and the village', text: 'Embroidery, painted houses (Čičmany), the shepherd’s fujara and folk ensembles are living traditions, and many people keep a village house, a chalupa, to escape the city.' },
      { title: 'Wine and fruit spirits', text: 'The south-west grows white wine in the Little Carpathians and the Tokaj district; each region has its autumn wine festival, and home distilling of plum brandy is common.' },
      { title: 'Ice hockey', text: 'Hockey is the national sport: Slovakia won the 2002 world title, took Olympic bronze in 2022 and fans fill the arenas.' },
    ],
  },
};
