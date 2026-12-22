import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import moulesFrites from './dishes/moules-frites.jpg';
import carbonade from './dishes/carbonade.jpg';
import liegeWaffle from './dishes/liege-waffle.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkTrappist from './drinks/trappist.jpg';
import drinkGueuze from './drinks/gueuze.jpg';
import drinkJenever from './drinks/jenever.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Dutch, French, German',
        note: 'All three are official. Dutch is spoken by about 60% (Flanders), French by about 40% (Wallonia and most of Brussels, which is officially bilingual) and German by under 1% in the east. Language shapes politics, schooling and media.',
        confidence: 'official',
        source: { name: 'CIA World Factbook (final edition, Jan 2026): Belgium', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/be.json' },
      },
      { label: 'National day', value: '21 July', note: 'Marks the oath of Leopold I as first King of the Belgians in 1831.', confidence: 'official', source: { name: 'CIA World Factbook (final edition, Jan 2026): Belgium', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/be.json' } },
      {
        label: 'UNESCO World Heritage sites',
        value: '16',
        year: '2026',
        note: '15 cultural and 1 natural (a share of the Ancient Beech Forests). The newest, the First World War funerary and memorial sites of the Western Front, was added in 2023.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/be' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'French finesse with Flemish appetite: mussels and fries, beef stewed in beer, waffles, pralines and the world\'s most varied beer.',
    ranking: {
      rank: 25,
      of: 100,
      score: 4.24,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Moules-frites', detail: 'Mussels steamed in white wine, celery and onion, served with a cone of twice-fried frites and mayonnaise; the classic seaside and brasserie dish', image: moulesFrites, imageCredit: 'Edward, CC BY-SA 4.0' },
      { course: 'main', name: 'Carbonade flamande', detail: 'Flemish beef stew slow-cooked in dark Belgian beer with onions, mustard and gingerbread, eaten with frites or bread', image: carbonade, imageCredit: 'Jiel Beaumadier, CC BY-SA 4.0' },
      { course: 'dessert', name: 'Gaufre de Liège', detail: 'Liège waffle: a dense, chewy yeast dough with pearl sugar that caramelises on the iron, eaten warm from street stalls', image: liegeWaffle, imageCredit: 'Valereee, CC0' },
    ],
    drinks: [
      { name: 'Trappist ale', kind: 'Beer', detail: 'Strong ales brewed inside monasteries such as Westmalle and Chimay; Belgian beer culture is UNESCO heritage', image: drinkTrappist, imageCredit: 'Philip Rowlands, CC BY-SA 4.0' },
      { name: 'Gueuze', kind: 'Beer', detail: 'Sour blend of wild-fermented lambics, made only around Brussels', image: drinkGueuze, imageCredit: 'Dirk Van Esbroeck, CC BY-SA 3.0' },
      { name: 'Jenever', kind: 'Spirit', detail: 'Juniper malt spirit, the ancestor of gin; Hasselt is its capital', image: drinkJenever, imageCredit: 'Unknown author, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Violin school & classical', detail: 'Eugène Ysaÿe, Henri Vieuxtemps and César Franck; the Queen Elisabeth Competition in Brussels, founded in 1937, is one of the world’s top music contests.' },
    { name: 'Chanson', detail: 'Jacques Brel, born in Brussels, made the French chanson a world art form; Salvatore Adamo and Stromae followed in the same tradition.' },
    { name: 'Jazz', detail: 'Django Reinhardt was born in Liberchies, and Toots Thielemans made the harmonica a jazz solo instrument. Adolphe Sax of Dinant invented the saxophone in the 1840s.' },
    { name: 'Electronic & New Beat', detail: 'New Beat grew out of Belgian clubs in the late 1980s; Front 242 shaped industrial music, and Tomorrowland in Boom is one of the world’s largest dance festivals.' },
    { name: 'Modern scene', detail: 'Stromae, Angèle and Hooverphonic lead French- and Dutch-language pop; Belgian rock has a long festival tradition at Rock Werchter.' },
  ],
  history: [
    { year: '57–51 BC', event: 'Julius Caesar conquers Gaul; he writes that the Belgae are the bravest of its peoples.' },
    { year: '843', event: 'The Treaty of Verdun splits Charlemagne’s empire; the Low Countries are divided between the Frankish kingdoms.' },
    { year: '1302', event: 'Flemish guild militias defeat French knights at the Battle of the Golden Spurs near Kortrijk.' },
    { year: '1477', event: 'The Burgundian Netherlands pass to the Habsburgs through Mary of Burgundy’s marriage; Flanders’ cloth cities are among Europe’s richest.' },
    { year: '1585', event: 'Spain retakes Antwerp, and the Dutch revolt splits the Low Countries: the north becomes the Dutch Republic, the south stays Habsburg.' },
    { year: '1795', event: 'Revolutionary France annexes the southern Netherlands, ending Habsburg rule.' },
    { year: '1815', event: 'Napoleon is defeated at Waterloo, south of Brussels; the territory is joined to the Netherlands under William I.' },
    { year: '1830', event: 'A revolution in Brussels (4 October) ends Dutch rule; Belgium declares independence.' },
    { year: '1831', event: 'Leopold I is sworn in as first King of the Belgians on 21 July.' },
    { year: '1885', event: 'The Berlin Conference gives King Leopold II the Congo as a personal possession; Belgium takes it over as a colony in 1908.' },
    { year: '1914–1918', event: 'Germany invades neutral Belgium; the Western Front stalls at Ypres and the Yser for four years.' },
    { year: '1940–1944', event: 'Germany invades again in May 1940 and occupies the country until its liberation in September 1944.' },
    { year: '1957', event: 'Belgium is a founding member of the European Economic Community; Brussels later becomes the EU and NATO capital.' },
    { year: '1960', event: 'The Congo becomes independent; Belgian rule ends in Africa.' },
    { year: '1993', event: 'State reforms that began in 1970 make Belgium a federation of Regions and Communities.' },
    { year: '2002', event: 'The euro replaces the Belgian franc in cash.' },
    { year: '2010–2011', event: 'A record 541 days pass without a new federal government after the June 2010 election.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=belgium' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 65, low: 'Flat, equal', high: 'Hierarchical', example: 'Decisions often rest with a few leaders and the state is central to many things, yet unions and employers bargain together on pay.' },
      { id: 'individualism', name: 'Individualism', score: 81, low: 'Group & family first', high: 'Self first', example: 'People value privacy and personal choice, though family and the neighbourhood remain strong.' },
      { id: 'achievement', name: 'Achievement drive', score: 54, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Neither win-at-all-costs nor purely relaxed: good food, leisure and social life count as much as career.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 94, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Among the highest in the world: detailed rules, planning, paperwork and a strong social safety net, but improvisation is also a national skill.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 61, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic and adaptable: people save, and compromise comes easily to a country built from several communities.' },
      { id: 'indulgence', name: 'Indulgence', score: 57, low: 'Restrained', high: 'Enjoys life freely', example: 'Beer, chocolate, long meals and festivals are taken seriously, with some restraint in public life.' },
      {
        id: 'trust',
        example: 'About one in three trust strangers: lower than Germany and far below Scandinavia.',
        name: 'Trust in strangers',
        score: 36,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2010',
        note: 'Share of people (35.7%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2010). Belgium has no newer reading in the series; earlier values were 25% (1984), 31% (1993) and 29% (2004).',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Compromise as a way of life', text: 'Several languages, regions and parties mean almost nothing passes without a deal; the "Belgian compromise" is both a joke and a skill.' },
      { title: 'Beer culture', text: 'Belgian beer culture, from Trappist monks to neighbourhood cafés and lambic brewers, is on UNESCO’s list of intangible heritage (2016).' },
      { title: 'Frites, chocolate and waffles', text: 'Frites with mayonnaise from the street-corner frietkot, pralines and waffles are daily staples; the fry-shop tradition is on Flanders’ intangible heritage list.' },
      { title: 'Self-mocking humour', text: 'Surrealism (Magritte), the comic strip (Tintin, the Smurfs, Lucky Luke) and Brussels zwanze humour all share a taste for the absurd and a dislike of pomposity.' },
      { title: 'Cycling and carnival', text: 'Spring cycling classics such as the Tour of Flanders draw huge roadside crowds, and every town seems to have a carnival, a giant or a procession.' },
      { title: 'Two sides, one table', text: 'Flemish and francophone Belgians have separate media, parties and school systems, but share cuisine, football (the Red Devils) and a fondness for understatement.' },
    ],
  },
};
