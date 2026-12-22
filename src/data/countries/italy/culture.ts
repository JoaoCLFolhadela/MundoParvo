import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import caprese from './dishes/caprese.jpg';
import pizza from './dishes/pizza-margherita.jpg';
import tiramisu from './dishes/tiramisu.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkEspresso from './drinks/espresso.jpg';
import drinkChianti from './drinks/chianti.jpg';

const FACTBOOK = { name: 'CIA World Factbook (final edition, Jan 2026): Italy', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/it.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Italian',
        note: 'Italian is the only official language nationally, with co-official German in South Tyrol, French in Aosta Valley and Slovene in the Trieste area. Twelve historic minority languages are protected, including Sardinian, Friulian and Ladin. Regional languages and dialects such as Neapolitan, Sicilian and Venetian are still widely spoken at home.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '2 June', note: 'Republic Day marks the 1946 referendum in which Italians chose a republic over the monarchy.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '62',
        year: '2026',
        note: 'The most of any country, according to the Italian foreign ministry\u2019s count after the July 2026 inscription of the \u2018condominium theatres\u2019 as the 62nd site. The split between cultural and natural sites was not checked.',
        confidence: 'official',
        source: { name: 'Italian Ministry of Foreign Affairs (esteri.it): UNESCO inscription of the condominium theatres, 62 sites (Jul 2026)', url: 'https://www.esteri.it/en/sala_stampa/archivionotizie/comunicati/2026/07/patrimonio-mondiale-unesco-con-liscrizione-dei-teatri-condominiali-litalia-consolida-il-primato-mondiale-con-62-siti-iscritti-tajani-italia-super-potenza-culturale/' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Regional above all: pasta and pizza in the south, risotto and butter in the north, with seasonal produce and simple recipes.',
    ranking: {
      rank: 1,
      of: 100,
      score: 4.65,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World (rank and score from Greek Reporter, 16 Dec 2026)', url: 'https://greekreporter.com/2026/12/16/greek-cuisine-second-world/' },
    },
    dishes: [
      { course: 'starter', name: 'Insalata caprese', detail: 'Sliced tomatoes, fresh mozzarella and basil with olive oil, the red, white and green of the flag; from Capri, and eaten as an antipasto all over Italy', image: caprese, imageCredit: 'Popo le Chien, CC BY-SA 4.0' },
      { course: 'main', name: 'Pizza napoletana', detail: 'A soft, blistered, wood-fired base with tomato, mozzarella and basil; the Margherita, named for a queen in 1889, is the classic. The art of the Neapolitan pizzaiuolo is on UNESCO\u2019s intangible heritage list (2017)', image: pizza, imageCredit: 'stu_spivack, CC BY-SA 2.0' },
      { course: 'dessert', name: 'Tiramisù', detail: 'Layers of coffee-soaked savoiardi biscuits and mascarpone cream dusted with cocoa; a 20th-century dessert from the Veneto, now the world\u2019s best-known Italian sweet', image: tiramisu, imageCredit: 'Elke Wetzig, CC BY 2.5' },
    ],
    drinks: [
      { name: 'Espresso', kind: 'Hot drink', detail: 'Short strong coffee drunk standing at the bar; Italy made the machine', image: drinkEspresso, imageCredit: 'Lemone, CC BY-SA 4.0' },
      { name: 'Chianti', kind: 'Wine', detail: 'Sangiovese red from the hills of Tuscany', image: drinkChianti, imageCredit: 'giulio nepi, CC BY 2.0' },
      { name: 'Limoncello', kind: 'Liqueur', detail: 'Lemon peel liqueur from the Amalfi coast, served ice cold' },
    ],
  },
  music: [
    { name: 'Opera', detail: 'Born in Florence around 1600; Monteverdi, Rossini, Verdi and Puccini wrote its greatest works, and La Scala in Milan and the Fenice in Venice are its temples.' },
    { name: 'Baroque & classical', detail: 'Vivaldi, Corelli and Scarlatti shaped the concerto and sonata; Italian terms such as allegro and piano are still the language of every score.' },
    { name: 'Canzone & Sanremo', detail: 'The Sanremo Festival, held since 1951, launched Domenico Modugno\u2019s Volare and inspired Eurovision; the cantautori Lucio Dalla, Fabrizio De Andr\u00e9 and Lucio Battisti wrote the modern songbook.' },
    { name: 'Film music', detail: 'Ennio Morricone, Nino Rota and Piero Piccioni scored the Italian cinema, from Fellini to the spaghetti westerns.' },
    { name: 'Folk & modern pop', detail: 'The southern tarantella and pizzica, Neapolitan song (\u2018O sole mio), and today\u2019s pop and rock: M\u00e5neskin won Eurovision in 2021, and Laura Pausini, Eros Ramazzotti and Andrea Bocelli sell worldwide.' },
  ],
  history: [
    { year: '753 BC', event: 'Traditional date of the founding of Rome by Romulus.' },
    { year: '509 BC', event: 'The Romans expel their last king and found the Republic.' },
    { year: '27 BC', event: 'Octavian becomes Augustus, first emperor; Rome rules the Mediterranean.' },
    { year: '476', event: 'The last western emperor, Romulus Augustulus, is deposed; Italy is ruled by Goths, Byzantines and Lombards.' },
    { year: '800', event: 'Charlemagne is crowned emperor in Rome by the Pope; the Papal States grow around the city.' },
    { year: '1300s\u20131500s', event: 'The Renaissance begins in Florence; city-states such as Venice, Milan and Genoa grow rich on trade and banking.' },
    { year: '1494', event: 'French invasion begins the Italian Wars; for three centuries foreign powers dominate the peninsula.' },
    { year: '1815', event: 'The Congress of Vienna restores the old states under Austrian influence; the Risorgimento movement for unity grows.' },
    { year: '1861', event: 'Victor Emmanuel II is proclaimed King of Italy after Garibaldi\u2019s Thousand conquer the south.' },
    { year: '1870', event: 'Italian troops take Rome, which becomes the capital; the Pope withdraws into the Vatican.' },
    { year: '1915\u20131918', event: 'Italy joins the Allies in the First World War; over 600,000 soldiers die.' },
    { year: '1922', event: 'Mussolini\u2019s March on Rome brings Fascism to power; he rules as Il Duce for 21 years.' },
    { year: '1943', event: 'The Allies land in Sicily; Mussolini falls, and the Resistance fights Germany until liberation in April 1945.' },
    { year: '1946', event: 'On 2 June Italians vote to abolish the monarchy; women vote nationally for the first time.' },
    { year: '1957', event: 'Italy signs the Treaty of Rome, founding the European Economic Community.' },
    { year: '1992\u20131994', event: 'The Mani Pulite corruption inquiries destroy the old party system; Berlusconi enters politics.' },
    { year: '2002', event: 'The euro replaces the lira in cash.' },
    { year: '2022', event: 'Giorgia Meloni becomes Italy\u2019s first woman Prime Minister.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=italy' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 50, low: 'Flat, equal', high: 'Hierarchical', example: 'Titles and seniority matter in firms and the state, yet Italians distrust authority and work around it.' },
      { id: 'individualism', name: 'Individualism', score: 76, low: 'Group & family first', high: 'Self first', example: 'Personal style and independence are prized, though family remains the core safety net: many adults live with parents into their thirties.' },
      { id: 'achievement', name: 'Achievement drive', score: 70, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Status, design and success are on display, from sports cars to fashion, while a good lunch is non-negotiable.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 75, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Elaborate rules and paperwork coexist with improvisation (the art of arrangiarsi), and formal laws are often bent informally.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 61, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Italians save heavily and hold property for generations, and adapt pragmatically when circumstances change.' },
      { id: 'indulgence', name: 'Indulgence', score: 30, low: 'Restrained', high: 'Enjoys life freely', example: 'A relatively restrained score despite the cliché of la dolce vita: duty, family and appearance weigh on leisure.' },
      {
        id: 'trust',
        example: 'Roughly one in four trust strangers: well below Scandinavia and Germany, with trust placed in family and close friends first.',
        name: 'Trust in strangers',
        score: 27,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2018',
        note: 'Estimate of the share of people who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey, wave 7, around 2018). The exact value could not be read from the Our World in Data series during this review, so the figure is a rounded estimate and should be checked.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Campanilismo', text: 'Loyalty to one\u2019s own bell tower: identity is local first, a Neapolitan, Sicilian or Venetian before an Italian, and rivalry between towns is a sport.' },
      { title: 'The table is sacred', text: 'Meals are long, regional and seasonal; Italians argue about the right way to cook carbonara, and a coffee after lunch is for espresso, never cappuccino.' },
      { title: 'La bella figura', text: 'Dressing well and presenting oneself with style is a social duty, which feeds a world-famous fashion and design industry.' },
      { title: 'Family at the centre', text: 'Multi-generation households, Sunday lunches and strong ties to mothers and grandmothers hold society together, especially where the state is weak.' },
      { title: 'Football and the Church', text: 'Calcio is a near-religion, with four World Cup titles, while Catholic feasts, saints\u2019 days and processions still shape the calendar even as church attendance falls.' },
      { title: 'Gestures and arrangiarsi', text: 'Expressive hand gestures, a talent for improvising, and a wry scepticism toward institutions are common to the whole peninsula.' },
    ],
  },
};
