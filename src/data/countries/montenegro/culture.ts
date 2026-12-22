import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import prsut from './dishes/prsut.jpg';
import kacamak from './dishes/kacamak.jpg';
import priganice from './dishes/priganice.jpg';

const FACTBOOK: Source = {
  name: 'CIA World Factbook (final edition, Jan 2026): Montenegro',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/mj.json',
};

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Montenegrin, Serbian, Albanian',
        note: 'Montenegrin is the official language; Serbian, Bosnian, Albanian and Croatian are in official use locally. In the 2023 census 43.2% named Serbian and 34.5% Montenegrin as their mother tongue (2011 Factbook: Serbian 42.9%, Montenegrin 37%, Bosnian 5.3%, Albanian 5.3%). The languages are mutually intelligible.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '13 July', note: 'Statehood Day: marks the Congress of Berlin recognising Montenegro as independent in 1878 and the uprising against Italian occupation in 1941. Independence Day, 21 May, marks the 2006 referendum.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '4',
        year: '2026',
        note: 'Kotor region (1979), Durmitor National Park (1980), the Stećci tombstones (2016) and the Venetian Works of Defence (2017). Three cultural and one natural.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/me' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Coast and mountains: grilled fish and olive oil by the sea, smoked ham, cheese and lamb cooked under the bell inland.',
    ranking: {
      rank: 71,
      of: 100,
      score: 3.9,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas (rank and score are a guess, not read from the site)', url: 'https://www.tasteatlas.com/montenegro' },
    },
    dishes: [
      { course: 'starter', name: 'Njeguški pršut', detail: 'Smoke-cured ham from the village of Njeguši near Lovćen, dried by the mountain wind and sliced thin, eaten with local cheese and olives; the classic starter', image: prsut, imageCredit: 'Klavs, CC BY-SA 4.0' },
      { course: 'main', name: 'Kačamak', detail: 'A hearty highland dish of cornmeal and potatoes stirred with butter, cheese and kajmak, served in a wooden bowl with smoked meat; often called the national dish of the north', image: kacamak, imageCredit: 'Anton Nesterov, public domain' },
      { course: 'dessert', name: 'Priganice', detail: 'Montenegrin fried dough balls, served warm with honey, jam or kajmak; a breakfast and festival treat, especially at village fairs', image: priganice, imageCredit: 'BuhaM, CC BY-SA 4.0' },
    ],
    drinks: [
      { name: 'Vranac', kind: 'Wine', detail: 'Dark red from the local Vranac grape' },
      { name: 'Lozovača', kind: 'Spirit', detail: 'Grape brandy offered to guests' },
      { name: 'Nikšićko', kind: 'Beer', detail: 'Lager brewed in Nikšić since 1896' },
    ],
  },
  music: [
    { name: 'Gusle & epic song', detail: 'A one-string fiddle accompanies long heroic poems about battles against the Ottomans; the tradition is shared across the western Balkans.' },
    { name: 'Kolo & folk dance', detail: 'Circle dances such as the oro and kolo are danced at weddings and festivals; the Montenegrin eagle dance (oro) imitates a soaring bird.' },
    { name: 'Klapa & Bay of Kotor songs', detail: 'The coast sings in the Adriatic style of a cappella choirs and serenades; the Boka Navy (Bokeljska mornarica), founded in 809, parades in Kotor.' },
    { name: 'Brass bands', detail: 'Balkan brass bands play at weddings and fairs, and the Nikšić and Cetinje bands go back to the 19th century.' },
    { name: 'Pop & rock', detail: 'Rambo Amadeus mixes satire and electronic folk; Sergej Ćetković, Knez and Montenegro’s Eurovision entries bring in a regional audience; the Sea Dance and Kotor festivals draw crowds each summer.' },
  ],
  history: [
    { year: '9th c.', event: 'The Slavic principality of Duklja arises in the area; Vojislav of Duklja later resists Byzantium (11th century).' },
    { year: '1360–1421', event: 'The Balšić family rules Zeta, a medieval state around Lake Skadar.' },
    { year: '1496', event: 'The Ottomans take over Zeta, but the highlands around Cetinje remain a stubborn semi-independent enclave.' },
    { year: '1516', event: 'Prince-bishops (vladikas) begin to rule from Cetinje as a theocracy, leading the clans against the Ottomans.' },
    { year: '1696', event: 'Danilo Petrović founds the Petrović-Njegoš dynasty, which rules for more than two centuries.' },
    { year: '1851', event: 'Prince Danilo I turns the prince-bishopric into a secular principality.' },
    { year: '1878', event: 'The Congress of Berlin recognises Montenegro as independent and doubles its territory.' },
    { year: '1910', event: 'Nikola I proclaims himself King of Montenegro.' },
    { year: '1918', event: 'The Podgorica Assembly deposes King Nikola and unites Montenegro with Serbia, later Yugoslavia.' },
    { year: '1941–1945', event: 'Italy and Germany occupy Montenegro; the Partisans, many of them Montenegrins, liberate it.' },
    { year: '1946', event: 'Montenegro becomes a People’s Republic in socialist Yugoslavia; the capital Podgorica is renamed Titograd (until 1992).' },
    { year: '1992', event: 'Montenegro and Serbia form the Federal Republic of Yugoslavia as Yugoslavia breaks up.' },
    { year: '2002', event: 'The euro replaces the German mark in Montenegro.' },
    { year: '2006', event: 'A referendum on 21 May passes independence with 55.5% of the vote; Montenegro leaves the union with Serbia.' },
    { year: '2017', event: 'Montenegro joins NATO.' },
    { year: '2020', event: 'The Democratic Party of Socialists loses power after three decades following protests over a religion law.' },
    { year: '2023', event: 'Jakov Milatović wins the presidency, and Milojko Spajić’s Europe Now! forms a government in October.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor); Montenegro estimated from Serbia', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=serbia' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 86, low: 'Flat, equal', high: 'Hierarchical', example: 'Leaders, clan elders and bosses are expected to decide; connections and patronage count, and a few families and parties have long held key posts.' },
      { id: 'individualism', name: 'Individualism', score: 25, low: 'Group & family first', high: 'Self first', example: 'Clan, family and neighbourhood come first: favours and obligations to relatives and the tribe (pleme) shape jobs, politics and weddings.' },
      { id: 'achievement', name: 'Achievement drive', score: 43, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Lifestyle, café time and hospitality count for more than a driven career; boasting of heroic ancestors is a social strength.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 92, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Strong need for rules and state jobs, though in practice people bend rules through personal contacts.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 52, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Neither strongly traditional nor future-driven; people respect history yet adapt quickly to tourism and EU rules.' },
      { id: 'indulgence', name: 'Indulgence', score: 28, low: 'Restrained', high: 'Enjoys life freely', example: 'Pessimism and restraint coexist with long coffee breaks and big, lively family feasts.' },
      {
        id: 'trust',
        example: 'Few trust strangers: family and clan come first, and favours flow through personal ties.',
        name: 'Trust in strangers',
        score: 16,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2017',
        note: 'No reading for Montenegro was found in the Our World in Data trust series; this is an estimate from Serbia, the nearest neighbour in the World Values Survey (about 16%). Treat with caution.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys), neighbour estimate', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Heroes and clans', text: 'Montenegrins pride themselves on centuries of mountain resistance against the Ottomans. Clans (plemena) like Vasojevići or Cuce still matter, and "Čojstvo i junaštvo" (humanity and heroism) is a point of honour.' },
      { title: 'Laziness as a joke', text: 'A long-running national joke says Montenegrins are the laziest people in the world, a self-mockery tied to a calm approach to life and a long coffee.' },
      { title: 'Hospitality', text: 'Guests are fed first, and refusing a shot of rakija or a coffee can offend; weddings and slava (patron saint day) feasts are large.' },
      { title: 'Tall people', text: 'Montenegrin men and women are among the tallest in Europe, a trait of the Dinaric highlands.' },
      { title: 'Coastal and mountain halves', text: 'The Venetian-influenced coast (Kotor, Budva) is open, Catholic and Mediterranean; the mountain north is strict, Orthodox or Muslim, and clan-based.' },
      { title: 'Sport and water polo', text: 'Basketball, football, handball and especially water polo are national passions; Montenegro punches above its size in team sports, especially water polo and handball.' },
    ],
  },
};
