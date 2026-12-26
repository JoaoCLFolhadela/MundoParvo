import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import soupe from './dishes/soupe-oignon.jpg';
import bourguignon from './dishes/boeuf-bourguignon.jpg';
import brulee from './dishes/creme-brulee.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkChampagne from './drinks/champagne.jpg';
import drinkCognac from './drinks/cognac.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'French',
        note: 'French is the sole official language (Constitution, Article 2). France has signed but never ratified the European Charter for Regional or Minority Languages, so regional languages have no official status; around 75 languages are spoken in metropolitan and overseas France, from Tahitian to Kanak languages. Breton, Occitan, Alsatian, Corsican, Basque and Catalan are the best-known regional languages.',
        confidence: 'official',
        source: { name: 'Council of Europe, Charter for Regional or Minority Languages: France', url: 'https://www.coe.int/en/web/european-charter-regional-or-minority-languages/france' },
      },
      { label: 'National day', value: '14 July, Bastille Day', note: 'Marks the storming of the Bastille in 1789 and the Fête de la Fédération of 1790. A military parade runs down the Champs-Élysées.', confidence: 'official' },
      {
        label: 'UNESCO World Heritage sites',
        value: '56',
        year: '2026',
        note: 'The newest, added in 2026, are the D-Day landing beaches of Normandy and the royal fortresses of Languedoc.',
        confidence: 'official',
        source: { name: 'French Ministry of Culture: D-Day beaches and Languedoc fortresses join the list', url: 'https://www.culture.gouv.fr/actualites/les-plages-du-debarquement-et-les-forteresses-royales-du-languedoc-a-l-unesco' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'The model of Western cooking: regional dishes, sauces, bread, hundreds of cheeses and wine, with the gastronomic meal listed by UNESCO.',
    ranking: {
      rank: 7,
      of: 100,
      score: 4.4,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Soupe à l’oignon gratinée', detail: 'Onions slowly browned in butter, simmered in beef stock and topped with a toasted slice of bread and melted Gruyère; the classic late-night soup of the old Paris market of Les Halles', image: soupe, imageCredit: 'Arnaud 25, CC BY-SA 4.0, via Wikimedia Commons' },
      { course: 'main', name: 'Bœuf bourguignon', detail: 'Beef braised for hours in red Burgundy wine with bacon, pearl onions and mushrooms, served with potatoes or noodles; a pillar of regional home cooking', image: bourguignon, imageCredit: 'Arnaud 25, CC BY-SA 3.0' },
      { course: 'dessert', name: 'Crème brûlée', detail: 'A chilled vanilla custard under a thin crust of caramelised sugar, cracked with the spoon', image: brulee, imageCredit: 'Anagoria, CC BY 3.0, via Wikimedia Commons' },
    ],
    drinks: [
      { name: 'Champagne', kind: 'Wine', detail: 'Sparkling wine made only in Champagne, the drink of celebrations everywhere', image: drinkChampagne, imageCredit: 'bgvjpe, CC BY 2.0' },
      { name: 'Bordeaux', kind: 'Wine', detail: 'Red blends from the Gironde, home of the most famous châteaux' },
      { name: 'Cognac', kind: 'Spirit', detail: 'Double-distilled brandy from Charente, aged years in oak', image: drinkCognac, imageCredit: 'Didier Descouens, CC BY-SA 3.0' },
    ],
  },
  music: [
    { name: 'Chanson française', detail: 'Songs where the words come first: Édith Piaf, Charles Aznavour, Georges Brassens, Barbara and Serge Gainsbourg. Piaf’s "La Vie en rose" (1947) is its best-known song.' },
    { name: 'Classical & impressionist', detail: 'Berlioz, Bizet and Saint-Saëns, then Debussy and Ravel, who gave music its colour and haze. Paris was the capital of opera and ballet for three centuries.' },
    { name: 'French touch & electronic', detail: 'Daft Punk, Air, Justice and David Guetta turned house music into a Paris export from the late 1990s.' },
    { name: 'Hip-hop & modern pop', detail: 'French-language rap tops the charts and is among the biggest scenes outside the United States. Stars include MC Solaar, Aya Nakamura and Jul.' },
    { name: 'Regional & folk', detail: 'Breton bagpipes and the fest-noz night dances (UNESCO heritage since 2012), Auvergne bourrée, Occitan songs, Basque chant and Corsican polyphony.' },
    { name: 'Fête de la Musique', detail: 'Born in France in 1982: every 21 June amateurs and professionals play free in streets and squares. It now runs in over 120 countries.' },
  ],
  history: [
    { year: '52 BC', event: 'Julius Caesar defeats the Gaulish chief Vercingetorix at Alesia; Gaul becomes Roman for five centuries.' },
    { year: '496', event: 'Clovis, king of the Franks, is baptised at Reims: the start of Frankish rule over Gaul.' },
    { year: '800', event: 'Charlemagne, king of the Franks, is crowned emperor in Rome.' },
    { year: '987', event: 'Hugh Capet is elected king; his dynasty rules France for most of the next 800 years.' },
    { year: '1337–1453', event: 'The Hundred Years’ War with England; Joan of Arc lifts the siege of Orléans in 1429.' },
    { year: '1539', event: 'The Ordinance of Villers-Cotterêts makes French the language of law and administration.' },
    { year: '1643–1715', event: 'Louis XIV, the Sun King, reigns for 72 years and moves the court to Versailles; France is Europe’s leading power.' },
    { year: '1789', event: 'The Revolution begins; the Bastille falls on 14 July and the Declaration of the Rights of Man follows in August.' },
    { year: '1793', event: 'Louis XVI is guillotined and the Terror begins; the First Republic had been proclaimed in 1792.' },
    { year: '1804', event: 'Napoleon crowns himself emperor; his Civil Code (1804) still shapes law across the world. He falls at Waterloo in 1815.' },
    { year: '1870–1871', event: 'Defeat by Prussia ends the Second Empire; the Third Republic is proclaimed and lasts until 1940.' },
    { year: '1914–1918', event: 'The First World War: about 1.4 million French soldiers die, and much of the north is devastated.' },
    { year: '1940', event: 'France falls to Germany in six weeks; Pétain’s Vichy regime collaborates while de Gaulle calls for resistance from London on 18 June.' },
    { year: '1944–1946', event: 'Paris is liberated in August 1944; women vote for the first time in 1945 and the Fourth Republic is founded in 1946.' },
    { year: '1957', event: 'France is a founding member of the European Economic Community by the Treaty of Rome.' },
    { year: '1958', event: 'De Gaulle returns and founds the Fifth Republic, with a strong directly elected president (from 1962).' },
    { year: '1962', event: 'Algeria wins independence after eight years of war; about a million settlers and Algerians who sided with France come to France.' },
    { year: '1968', event: 'Student protests and a general strike in May bring the country to a halt and shake de Gaulle’s rule.' },
    { year: '1981', event: 'François Mitterrand is elected, the first Socialist president of the Fifth Republic; the death penalty is abolished.' },
    { year: '2002', event: 'The euro replaces the franc in cash.' },
    { year: '2015', event: 'Terror attacks hit Paris: Charlie Hebdo in January and the Bataclan and other sites on 13 November, killing 130.' },
    { year: '2019', event: 'Notre-Dame cathedral burns on 15 April; it reopens in December 2024 after a five-year restoration.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=france' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 68, low: 'Flat, equal', high: 'Hierarchical', example: 'A centralised state and strong bosses: decisions flow from the top, yet citizens protest loudly when they disagree.' },
      { id: 'individualism', name: 'Individualism', score: 71, low: 'Group & family first', high: 'Self first', example: 'Personal opinion is prized and debate is a sport, though family meals and the welfare state keep ties strong.' },
      { id: 'achievement', name: 'Achievement drive', score: 43, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Quality of life comes before career: long lunches, five weeks of paid holiday and a legal right to disconnect after work.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 86, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Paperwork, rules and the protective state matter; changes to pensions or labour law meet street protests.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 63, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'The French save heavily and plan for the long term in public projects such as nuclear power and high-speed rail.' },
      { id: 'indulgence', name: 'Indulgence', score: 48, low: 'Restrained', high: 'Enjoys life freely', example: 'Pleasure at the table is cultivated, but with a reserved, pessimistic streak in public mood.' },
      {
        id: 'trust',
        example: 'About one in four trusts strangers: below Germany and far below Scandinavia, about the same as Italy.',
        name: 'Trust in strangers',
        score: 26,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (26.3%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2017–2022 wave). For comparison: Germany 42%, Spain 41%, Portugal 17%.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'La bise and bonjour', text: 'Greeting is a rule: say "bonjour" on entering any shop, and friends kiss on the cheek (la bise), two to four times depending on the region. Skipping the greeting is rude.' },
      { title: 'The protest tradition', text: 'Strikes and street marches (manifestations) are a normal way of bargaining with the state, from the Revolution to 1968 and the pension protests of 2023.' },
      { title: 'The gastronomic meal', text: 'UNESCO added "the gastronomic meal of the French" to its intangible heritage list in 2010. Lunch is a sit-down affair of several courses and the pause is protected.' },
      { title: 'Laïcité', text: 'The 1905 law separated church and state; religion is private, and religious symbols are banned in state schools. It is central to how the French see public life.' },
      { title: 'Short week, long holidays', text: 'The legal working week is 35 hours (since 2000) and employees get five weeks of paid leave by law; August is traditionally a month when much of the country shuts down.' },
      { title: 'Vous and tu', text: 'Adults address strangers and colleagues as "vous" until invited to say "tu"; formality and clear manners ease social life.' },
    ],
  },
};
