import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import schwarzwaelder from './dishes/schwarzwaelder.jpg';
import zwiebelrostbraten from './dishes/zwiebelrostbraten.jpg';
import weisswurst from './dishes/weisswurst.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkWeissbier from './drinks/weissbier.jpg';
import drinkApfelschorle from './drinks/apfelschorle.jpg';

export const culture: Culture = {
    customs: {
      title: 'Customs',
      stats: [
        {
          label: 'Languages',
          value: 'German; Danish, Sorbian, Frisian, Romani, Low German',
          note: 'Protected under the European Charter for Regional or Minority Languages (in force 1999): Danish, Upper and Lower Sorbian, North and Saterland Frisian, Romani (minority languages) and Low German (regional language).',
          confidence: 'official',
          source: { name: 'Council of Europe, European Charter for Regional or Minority Languages', url: 'https://rm.coe.int/revised-table-languages-covered-english/1680a7659a' },
        },
        { label: 'National day', value: '3 October, German Unity Day', note: 'Marks reunification in 1990.', confidence: 'official' },
        {
          label: 'UNESCO World Heritage sites',
          value: '55',
          year: '2026',
          note: 'The newest, the Palaces of King Ludwig II, was added in 2025.',
          confidence: 'official',
          source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/de' },
        },
      ],
    },
    heritage,
    dress,
    gastronomy: {
      about: 'Bread, sausage and potato at heart, with strong regional kitchens from Bavarian roasts to Swabian noodles and North Sea fish.',
      ranking: {
        rank: 23,
        of: 100,
        score: 4.26,
        edition: '2026/27',
        source: { name: 'TasteAtlas, 100 Best Cuisines in the World', url: 'https://www.tasteatlas.com/best/cuisines' },
      },
      dishes: [
        { course: 'starter', name: 'Weißwurst & Brezel', detail: 'Munich\'s white veal sausage with sweet mustard and a pretzel, eaten before noon', image: weisswurst, imageCredit: 'Rainer Zenz, CC BY-SA 3.0' },
        { course: 'main', name: 'Zwiebelrostbraten', detail: 'Swabian roast beef with fried onions and gravy, served with Spätzle or fried potatoes; a TasteAtlas "must try" dish for German cuisine', image: zwiebelrostbraten, imageCredit: '4028mdk09, CC BY-SA 3.0' },
        { course: 'dessert', name: 'Schwarzwälder Kirschtorte', detail: 'Black Forest gâteau: chocolate sponge, cherries, cream and kirsch; No. 42 in TasteAtlas\'s 100 Best Cakes', image: schwarzwaelder, imageCredit: 'Mikelo, CC BY-SA 2.0' },
      ],
      drinks: [
        { name: 'Weißbier', kind: 'Beer', detail: 'Bavarian wheat beer, cloudy and fruity, poured into tall glasses', image: drinkWeissbier, imageCredit: 'Takeaway, CC BY-SA 3.0' },
        { name: 'Riesling', kind: 'Wine', detail: 'White wine of the Rhine and Mosel valleys, from dry to lusciously sweet' },
        { name: 'Apfelschorle', kind: 'Soft drink', detail: 'Apple juice mixed with sparkling water, the everyday German drink', image: drinkApfelschorle, imageCredit: 'Bundesstefan, Public domain' },
      ],
    },
    music: [
      { name: 'Classical tradition', detail: 'Bach, Beethoven, Brahms, Handel, Wagner and Schumann. Organ building and organ music became UNESCO intangible heritage in 2017.' },
      { name: 'Volksmusik & Schlager', detail: 'Folk tunes and sentimental pop sung in German, still huge on TV and at festivals. Stars: Helene Fischer, Andrea Berg.' },
      { name: 'Krautrock & electronic', detail: 'Experimental rock of the 1970s (Can, Neu!, Tangerine Dream). Kraftwerk from Düsseldorf shaped electronic pop, hip-hop and techno worldwide.' },
      { name: 'Berlin techno', detail: 'Grew in empty buildings after the Wall fell, with clubs such as Tresor and Berghain. Added to Germany\'s national list of intangible cultural heritage in 2024.' },
      { name: 'Modern scene', detail: 'German-language rap leads the charts; Rammstein is the biggest rock export. Lena won Eurovision in 2010.' },
    ],
    history: [
      { year: '9', event: 'Germanic tribes destroy three Roman legions in the Teutoburg Forest; Rome stops at the Rhine.' },
      { year: '800', event: 'Charlemagne, ruling from Aachen, is crowned emperor in Rome.' },
      { year: '962', event: 'Otto I is crowned emperor: start of the Holy Roman Empire, which lasts until 1806.' },
      { year: 'c. 1450', event: 'Johannes Gutenberg prints with movable type in Mainz.' },
      { year: '1517', event: 'Martin Luther\'s 95 Theses start the Protestant Reformation.' },
      { year: '1618–1648', event: 'Thirty Years\' War devastates the German lands; a large share of the population dies.' },
      { year: '1871', event: 'Unification under Prussia; the German Empire is proclaimed, with Bismarck as chancellor.' },
      { year: '1914–1918', event: 'Defeat in the First World War; the emperor abdicates and the Weimar Republic is founded.' },
      { year: '1933', event: 'Hitler comes to power and sets up the Nazi dictatorship.' },
      { year: '1939–1945', event: 'Nazi Germany starts the Second World War and carries out the Holocaust, murdering six million Jews and millions of others. Ends in total defeat.' },
      { year: '1949', event: 'Germany is split: the democratic Federal Republic in the west, the communist GDR in the east.' },
      { year: '1957', event: 'West Germany is a founding member of the European Economic Community (now the EU).' },
      { year: '1961', event: 'The GDR builds the Berlin Wall.' },
      { year: '1989–1990', event: 'Peaceful revolution in the GDR; the Wall falls on 9 November 1989 and Germany reunites on 3 October 1990.' },
      { year: '2002', event: 'The euro replaces the Deutsche Mark in cash.' },
    ],
    behaviour: {
      source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=germany' },
      dimensions: [
        { id: 'powerDistance', name: 'Power distance', score: 35, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses are expected to be competent rather than obeyed for rank, and workers sit on company boards (Mitbestimmung).' },
        { id: 'individualism', name: 'Individualism', score: 79, low: 'Group & family first', high: 'Self first', example: 'Privacy, personal responsibility and direct, frank speech are the norm.' },
        { id: 'achievement', name: 'Achievement drive', score: 66, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Pride in doing the job well and in engineering quality; performance is judged on results.' },
        { id: 'uncertainty', name: 'Uncertainty avoidance', score: 65, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Planning, punctuality and clear rules are prized: there is a norm (DIN) for almost everything.' },
        { id: 'longTerm', name: 'Long-term orientation', score: 57, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Germans save a lot and favour long apprenticeships and steady investment over quick wins.' },
        { id: 'indulgence', name: 'Indulgence', score: 40, low: 'Restrained', high: 'Enjoys life freely', example: 'Leisure is protected (quiet Sundays, long holidays), but restraint and order still shape public life.' },
        {
          id: 'trust',
          example: 'About four in ten trust strangers: higher than southern Europe, well below Scandinavia.',
          name: 'Trust in strangers',
          score: 42,
          low: 'Careful with strangers',
          high: 'Most people can be trusted',
          year: '2022',
          note: 'Share of people (41.6%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2017–2022 wave). For comparison: Spain 41%, France 26%, Portugal 17%.',
          source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
        },
      ],
      traits: [
        { title: 'Short working hours', text: 'Workers put in about 1,332 hours a year (OECD, 2025), among the fewest in the OECD and far below the average of 1,736.' },
        { title: 'Ordnung and punctuality', text: 'Rules and order are respected, from waiting at red lights to quiet hours in apartment buildings. Being late without warning is seen as rude.' },
        { title: 'Sunday rest', text: 'Most shops are closed on Sundays, a day of rest protected by the constitution.' },
        { title: 'Recycling', text: 'Waste is sorted into several bins, and a deposit (Pfand) on bottles and cans has applied since 2003.' },
        { title: 'Direct communication', text: 'People say what they mean; frank criticism is meant as useful, not personal.' },
      ],
    },
  };
