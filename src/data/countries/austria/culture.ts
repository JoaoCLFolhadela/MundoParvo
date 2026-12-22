import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import frittatensuppe from './dishes/frittatensuppe.jpg';
import schnitzel from './dishes/schnitzel.jpg';
import kaiserschmarrn from './dishes/kaiserschmarrn.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkWienerMelange from './drinks/wiener-melange.jpg';
import drinkAlmdudler from './drinks/almdudler.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'German; Croatian, Slovene, Hungarian, Czech, Slovak, Romani',
        note: 'German is the official language. Burgenland Croatian, Slovene (in Carinthia and Styria) and Hungarian are regional official languages; Czech, Slovak and Romani are recognised minority languages. The Factbook lists Turkish and Serbian as the largest immigrant languages.',
        confidence: 'official',
        source: { name: 'CIA World Factbook, Austria (final edition, Jan 2026)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/au.json' },
      },
      { label: 'National day', value: '26 October, Neutrality Day', note: 'Marks the 1955 law on permanent neutrality, passed after the last Allied troops left.', confidence: 'official' },
      {
        label: 'UNESCO World Heritage sites',
        value: '12',
        year: '2026',
        note: 'Among them Schönbrunn, Salzburg, Hallstatt, the Wachau and, since 2021, the Great Spa Towns of Europe (Baden bei Wien) and the Danube Limes. Count not re-checked against a possible 2026 listing.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/at' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Habsburg crossroads cooking: schnitzel from Vienna, goulash from Hungary, dumplings from Bohemia, and a café culture built around cake.',
    ranking: {
      hidden: true,
      rank: 24,
      of: 100,
      score: 4.24,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank and score not re-checked)', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Frittatensuppe', detail: 'Beef broth with strips of pancake (Frittaten) and chives; a Viennese classic at Sunday lunch', image: frittatensuppe, imageCredit: 'RobertK, CC BY-SA 2.5' },
      { course: 'main', name: 'Wiener Schnitzel', detail: 'Veal cutlet pounded thin, breaded and fried in lard or butter, served with potato salad and lemon; Austria\'s national dish and a TasteAtlas top Austrian dish', image: schnitzel, imageCredit: 'Kobako, CC BY-SA 2.5' },
      { course: 'dessert', name: 'Kaiserschmarrn', detail: 'The "emperor\'s pancake": a fluffy shredded pancake with raisins, dusted with sugar and served with plum compote or apple sauce', image: kaiserschmarrn, imageCredit: 'Takeaway, CC BY-SA 4.0' },
    ],
    drinks: [
      { name: 'Grüner Veltliner', kind: 'Wine', detail: 'Peppery dry white, Austria\'s own grape and its most planted' },
      { name: 'Wiener Melange', kind: 'Hot drink', detail: 'Espresso with steamed milk and foam, served on a silver tray with water in Viennese cafés', image: drinkWienerMelange, imageCredit: 'Rüdiger Wölk, CC BY-SA 2.0 de' },
      { name: 'Almdudler', kind: 'Soft drink', detail: 'Herbal lemonade made since 1957, mixed with white wine as a spritzer', image: drinkAlmdudler, imageCredit: 'Loimo, CC BY-SA 4.0' },
    ],
  },
  music: [
    { name: 'Classical tradition', detail: 'Haydn, Mozart, Beethoven (who lived in Vienna), Schubert, Bruckner, Mahler and Schoenberg. The Vienna Philharmonic plays the New Year\'s Concert, broadcast worldwide.' },
    { name: 'Waltz & operetta', detail: 'Johann Strauss II made the waltz the sound of 19th-century Vienna ("The Blue Danube"); operetta (Die Fledermaus, Lehár) is still sung on Vienna stages.' },
    { name: 'Volksmusik & yodel', detail: 'Alpine folk music with zither, accordion and yodelling, still played in inns and at festivals; Tyrol and Salzburg are its heartlands.' },
    { name: 'Austropop', detail: 'German-dialect pop from the 1970s. Falco\'s "Rock Me Amadeus" topped the US charts in 1986; Wolfgang Ambros and STS are classics.' },
    { name: 'Modern scene', detail: 'Vienna\'s downtempo electronic scene (Kruder & Dorfmeister) and pop today. Conchita Wurst won Eurovision in 2014 and JJ in 2025, so Vienna hosted the 2026 contest.' },
  ],
  history: [
    { year: '15 BC', event: 'Romans conquer the Alpine kingdom of Noricum; Vindobona (Vienna) later becomes a Danube fortress.' },
    { year: '976', event: 'The Babenberg dynasty is made margraves of the eastern march; "Ostarrichi" is first written in 996.' },
    { year: '1156', event: 'Austria becomes a duchy, with Vienna as capital.' },
    { year: '1273–1278', event: 'Rudolf of Habsburg is elected king and defeats Ottokar of Bohemia; the Habsburgs take Austria and rule it for 640 years.' },
    { year: '1529', event: 'First Ottoman siege of Vienna; the second, in 1683, ends in a relief victory led by Poland\'s King John III Sobieski.' },
    { year: '1740–1780', event: 'Maria Theresa reigns, modernising the state with schools, an army and a bureaucracy.' },
    { year: '1815', event: 'The Congress of Vienna redraws Europe after Napoleon; Austria leads the German Confederation.' },
    { year: '1848', event: 'Revolution shakes the empire; Franz Joseph becomes emperor and reigns until 1916.' },
    { year: '1867', event: 'The Compromise creates Austria-Hungary, a dual monarchy.' },
    { year: '1914–1918', event: 'The assassination at Sarajevo starts the First World War; the empire collapses and the Republic is proclaimed on 12 November 1918.' },
    { year: '1938', event: 'Nazi Germany annexes Austria (Anschluss) on 12–13 March.' },
    { year: '1945', event: 'Austria is liberated, divided into four Allied occupation zones and the Second Republic is formed.' },
    { year: '1955', event: 'The State Treaty restores full sovereignty; Parliament declares permanent neutrality on 26 October.' },
    { year: '1995', event: 'Austria joins the European Union.' },
    { year: '2002', event: 'The euro replaces the schilling in cash.' },
    { year: '2025', event: 'A three-party coalition of ÖVP, SPÖ and NEOS takes office on 3 March after the longest government formation in the Second Republic.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=austria' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 11, low: 'Flat, equal', high: 'Hierarchical', example: 'The lowest in the world: bosses are approachable and the unions, chambers and employers negotiate as equals, though titles like "Herr Doktor" still matter.' },
      { id: 'individualism', name: 'Individualism', score: 55, low: 'Group & family first', high: 'Self first', example: 'A middle position: people value privacy and independence, but family, clubs and local societies are strong.' },
      { id: 'achievement', name: 'Achievement drive', score: 79, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Status and success count, from academic titles to the ski slope, though Austrians pair them with good living.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 70, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Rules, permits and insurance are valued, and Austria has a famously detailed administration and social safety net.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 60, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Apprenticeships, family firms and long-lived traditions point to steady, patient planning.' },
      { id: 'indulgence', name: 'Indulgence', score: 63, low: 'Restrained', high: 'Enjoys life freely', example: 'Coffee houses, wine taverns (Heuriger) and a packed ball and festival calendar show a love of enjoying life.' },
      {
        id: 'trust',
        example: 'About half trust strangers: more than in Germany or southern Europe, less than in Scandinavia.',
        name: 'Trust in strangers',
        score: 50,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (49.8%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2017–2022 wave). For comparison: Germany 42%.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Coffee-house culture', text: 'The Viennese coffee house, where one coffee buys hours at a marble table with newspapers, is on UNESCO\'s intangible heritage list (2011).' },
      { title: 'Ball season', text: 'From November to Ash Wednesday hundreds of formal balls are held, with a waltz at midnight; the tradition has been UNESCO intangible heritage since 2016.' },
      { title: 'Titles and manners', text: 'Academic and professional titles (Mag., Dr., Ing.) go on letters, doorbells and bank cards, and "Grüß Gott" or "Servus" is the usual greeting.' },
      { title: 'Sunday rest', text: 'Almost all shops are closed on Sundays and public holidays, and quiet hours are respected in apartment buildings.' },
      { title: 'Schmäh', text: 'Viennese dry, teasing humour ("Wiener Schmäh") and a talent for gentle grumbling (the "Raunzen") are part of the national character.' },
    ],
  },
};
