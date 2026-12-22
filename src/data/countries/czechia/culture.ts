import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import cesnecka from './dishes/cesnecka.jpg';
import svickova from './dishes/svickova.jpg';
import frgal from './dishes/frgal.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkBecherovka from './drinks/becherovka.jpg';
import drinkKofola from './drinks/kofola.jpg';

const FACTBOOK: { name: string; url: string } = { name: 'CIA World Factbook (final edition, Jan 2026): Czechia', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/ez.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Czech',
        note: 'Czech is the only official language and the mother tongue of about 88% (2021 census). Slovak (1.5%) is the commonest minority tongue and is widely understood; Ukrainian, Russian and Vietnamese are spoken by newcomers. Polish is spoken in Czech Silesia.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '28 October', note: 'Czechoslovak Founding Day, marking the declaration of independent Czechoslovakia in 1918. Statehood day, 28 September (St Wenceslas), is also a holiday.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '17',
        year: '2026',
        note: '16 cultural and 1 natural (a share of the Ancient and Primeval Beech Forests). The newest, Žatec and the Landscape of Saaz Hops, was added in 2023. Two are shared with neighbours: the Erzgebirge mining region with Germany, and the Great Spa Towns of Europe.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/cz' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Hearty Central European cooking: roast pork, dumplings and sauerkraut, beef in cream sauce, and the most beer drunk per capita anywhere.',
    ranking: {
      rank: 35,
      of: 100,
      score: 4.0,
      edition: '2023/24',
      hidden: true,
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank from an expats.cz article; field size and score not read from TasteAtlas)', url: 'https://www.expats.cz/czech-news/article/czechia-has-35th-best-cuisine-in-the-world-says-new-tasteatlas-ranking' },
    },
    dishes: [
      { course: 'starter', name: 'Česnečka', detail: 'Garlic soup in beef or vegetable broth with caraway, potatoes and croutons, often topped with cheese; the classic hangover cure and a TasteAtlas top-100 dish', image: cesnecka, imageCredit: 'Nillerdk, CC BY 3.0' },
      { course: 'main', name: 'Svíčková na smetaně', detail: 'Beef sirloin marinated and braised in a sauce of root vegetables and cream, served with bread dumplings, cranberries and whipped cream; the national Sunday dish', image: svickova, imageCredit: 'Matyáš Havel, CC BY-SA 3.0' },
      { course: 'dessert', name: 'Valašský frgál', detail: 'A huge round pastry from Wallachia in eastern Moravia, topped with poppy seed, plum jam, curd cheese or pear; the best-rated Czech sweet on TasteAtlas and a cousin of the koláč', image: frgal, imageCredit: 'Tombart, CC BY 3.0' },
    ],
    drinks: [
      { name: 'Pilsner Urquell', kind: 'Beer', detail: 'The first pale lager, brewed in Plzeň since 1842' },
      { name: 'Becherovka', kind: 'Liqueur', detail: 'Herbal bitters from Karlovy Vary, its recipe known to two people', image: drinkBecherovka, imageCredit: 'BrokenSphere, CC BY-SA 3.0' },
      { name: 'Kofola', kind: 'Soft drink', detail: 'Herbal cola created in 1960 when Western cola was out of reach', image: drinkKofola, imageCredit: 'Martin Strachoň, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Classical', detail: 'Bedřich Smetana (Má vlast), Antonín Dvořák (the New World Symphony), Leoš Janáček and Bohuslav Martinů made Czech music a pillar of the national revival; the Prague Spring festival, founded in 1946, opens each year with Smetana.' },
    { name: 'Polka and brass', detail: 'The polka was born in 19th-century Bohemia, and brass bands (dechovka) still play at village fairs; Czech beer-hall and folk music has shaped Central European sound.' },
    { name: 'Folk of Moravia', detail: 'Cimbalom bands and singing from Slovácko and Horňácko, with festivals such as Strážnice, carry old songs and dance.' },
    { name: 'Underground & dissident rock', detail: 'The Plastic People of the Universe, jailed in 1976, helped spark Charter 77 and the Velvet Revolution; Karel Kryl wrote protest songs from exile.' },
    { name: 'Pop & modern', detail: 'Karel Gott, called the Golden Voice of Prague, sold millions; today rap, indie and electronic music thrive at festivals like Colours of Ostrava and Rock for People.' },
  ],
  history: [
    { year: '9th–10th century', event: 'The Přemyslid dynasty unites Bohemia around Prague; Prince Wenceslas (St Wenceslas) is killed in 935 and becomes the patron saint.' },
    { year: '1212', event: 'The Golden Bull of Sicily makes Bohemia a hereditary kingdom within the Holy Roman Empire.' },
    { year: '1348', event: 'Charles IV, Holy Roman Emperor, founds Charles University in Prague, the first in Central Europe, and makes the city his capital.' },
    { year: '1415', event: 'The reformer Jan Hus is burned at the stake at Constance; his followers rise in the Hussite Wars (1419–34).' },
    { year: '1526', event: 'The Habsburgs inherit the Bohemian crown and rule it for nearly four centuries.' },
    { year: '1618–1620', event: 'The Defenestration of Prague starts the Thirty Years’ War; the Czech estates lose at White Mountain and Bohemia is Catholicised and Germanised.' },
    { year: '1848', event: 'The Revolutions of 1848 and the Prague Slavic Congress mark the height of the Czech national revival.' },
    { year: '1918', event: 'Czechoslovakia is declared on 28 October from the ruins of Austria-Hungary, with Tomáš Masaryk as first President.' },
    { year: '1938–1939', event: 'The Munich Agreement hands the Sudetenland to Germany; in March 1939 Germany occupies the rest and creates the Protectorate of Bohemia and Moravia.' },
    { year: '1945–1948', event: 'Liberation, the expulsion of about three million Germans, and the Communist coup of February 1948.' },
    { year: '1968', event: 'The Prague Spring reforms of Alexander Dubček end when Warsaw Pact tanks invade in August.' },
    { year: '1989', event: 'The Velvet Revolution topples the Communist regime in November; the dissident Václav Havel becomes President.' },
    { year: '1993', event: 'The Velvet Divorce splits Czechoslovakia peacefully into Czechia and Slovakia on 1 January.' },
    { year: '1999', event: 'Czechia joins NATO.' },
    { year: '2004', event: 'Czechia joins the European Union.' },
    { year: '2023', event: 'General Petr Pavel, a former NATO military chief, is elected President.' },
    { year: '2025', event: 'Andrej Babiš and ANO win the October election and return to government with SPD and the Motorists.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=czech-republic' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 57, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank counts at work and in offices, but Czechs are famously sceptical of authority and quick to joke about it.' },
      { id: 'individualism', name: 'Individualism', score: 58, low: 'Group & family first', high: 'Self first', example: 'People guard privacy and the cottage (chata) weekend with close family and friends, but are less outgoing with strangers.' },
      { id: 'achievement', name: 'Achievement drive', score: 57, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Hard work and craft pride matter, though modesty and a dislike of showing off are strong.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 74, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Rules, forms and planning are valued, but workarounds are a national art, a legacy of the Communist years.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 70, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic and adaptable: Czechs save, repair and improvise, and adjust to new circumstances without much fuss.' },
      { id: 'indulgence', name: 'Indulgence', score: 29, low: 'Restrained', high: 'Enjoys life freely', example: 'A restrained, sceptical mood and dry humour, although the pub and the beer hall are social anchors.' },
      {
        id: 'trust',
        example: 'Only about one in four trust strangers: lower than Germany and far below Scandinavia.',
        name: 'Trust in strangers',
        score: 27,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (27.3%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey, 2022). Earlier readings were 26.8% (1993), 27.2% (1998), 23.4% (2004) and 29.5% (2010).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Beer as a national drink', text: 'Czechs drink more beer per head than any other nation, mostly pale lager. The pub is a social and political space, and Pilsen invented the pilsner in 1842.' },
      { title: 'Cottage culture', text: 'About a quarter of families have a weekend chata or garden cottage, and spend summer weekends mushrooming, hiking and gardening away from the city.' },
      { title: 'Dry, ironic humour', text: 'From Švejk to Cimrman, Czech humour is understated and sceptical, a way of coping with decades of occupation and propaganda.' },
      { title: 'Christmas carp and traditions', text: 'On Christmas Eve families eat fried carp with potato salad, and carp is sold live from tubs in the street; Easter whipping with pomlázka and burning witches on 30 April are also kept.' },
      { title: 'Hiking and tramping', text: 'The marked trail network, started in 1889, is among the densest in the world; “tramping”, a camping and folk-song hiking culture, grew in the 20th century.' },
      { title: 'A secular country', text: 'Less than half of Czechs say they belong to any religion, and Hus and the reformation, not the Church, shape the national memory.' },
    ],
  },
};
