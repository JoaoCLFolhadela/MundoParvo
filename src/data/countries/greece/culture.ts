import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import horiatiki from './dishes/horiatiki.jpg';
import moussaka from './dishes/moussaka.jpg';
import loukoumades from './dishes/loukoumades.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkFrappe from './drinks/frappe.jpg';
import drinkRetsina from './drinks/retsina.jpg';

const FACTBOOK: { name: string; url: string } = { name: 'CIA World Factbook (final edition, Jan 2026): Greece', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/gr.json' };

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Greek',
        note: 'Greek is the official language and the mother tongue of about 99% of residents; minority languages include Turkish and Pomak in Thrace, Arvanitika (Albanian), Aromanian (Vlach) and Slavic dialects in the north. Modern Greek descends in an unbroken line from the language of Homer and uses the Greek alphabet.',
        confidence: 'official',
        source: FACTBOOK,
      },
      { label: 'National day', value: '25 March', note: 'Independence Day, marking the start of the 1821 revolution against Ottoman rule; it falls on the Feast of the Annunciation. 28 October (Ochi Day) marks the refusal of Mussolini’s ultimatum in 1940.', confidence: 'official', source: FACTBOOK },
      {
        label: 'UNESCO World Heritage sites',
        value: '20',
        year: '2026',
        note: '18 cultural and 2 mixed (Mount Athos and Meteora). The newest, the Minoan Palatial Centres of Crete (including Knossos), was added in 2025; Zagori followed in 2023.',
        confidence: 'official',
        source: { name: 'Wikipedia: List of World Heritage Sites in Greece (UNESCO World Heritage Centre data)', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Greece' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Olive oil, vegetables, pulses, fish and lamb, with feta and herbs: the classic Mediterranean diet, listed by UNESCO.',
    ranking: {
      rank: 2,
      of: 100,
      score: 4.6,
      edition: '2026/27',
      hidden: true,
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Horiatiki', detail: 'The village salad: ripe tomatoes, cucumber, onion, olives and a slab of feta, dressed with olive oil and oregano, with no lettuce; the staple of every taverna table', image: horiatiki, imageCredit: 'pastitio (Flickr), CC BY 2.0, Wikimedia Commons: Greek_salad.jpg' },
      { course: 'main', name: 'Moussaka', detail: 'Layers of fried aubergine and spiced minced lamb or beef under a thick béchamel, baked until golden; the Greek form was fixed by the chef Nikolaos Tselementes in the 1920s', image: moussaka, imageCredit: 'Cifo Buscemi, CC BY 3.0, Wikimedia Commons: Moussaka.jpg' },
      { course: 'dessert', name: 'Loukoumades', detail: 'Small fried dough balls, crisp outside and soft within, soaked in honey and scattered with cinnamon and walnuts; said to descend from the honey fritters given to winners in ancient Olympic contests', image: loukoumades, imageCredit: 'avlxyz (Flickr), CC BY-SA 2.0, Wikimedia Commons: Loukoumades.jpg' },
    ],
    drinks: [
      { name: 'Ouzo', kind: 'Spirit', detail: 'Anise spirit that turns milky with water, sipped with meze' },
      { name: 'Frappé', kind: 'Cold drink', detail: 'Shaken iced instant coffee, invented in Thessaloniki in 1957', image: drinkFrappe, imageCredit: 'philleb, CC0' },
      { name: 'Retsina', kind: 'Wine', detail: 'White wine flavoured with pine resin, an ancient habit', image: drinkRetsina, imageCredit: 'Nsaa, CC BY 2.5' },
    ],
  },
  music: [
    { name: 'Rebetiko', detail: 'Urban "Greek blues" born in the ports of Piraeus, Smyrna and Thessaloniki in the 1920s–30s, played on the bouzouki and baglamas and sung about hashish, prison and love; added to UNESCO’s intangible heritage list in 2017.' },
    { name: 'Laiko and entekhno', detail: 'Manos Hadjidakis and Mikis Theodorakis brought poetry and orchestral writing to popular song in the 1960s; Theodorakis’s score for Zorba the Greek made the sirtaki a world dance.' },
    { name: 'Demotic folk music', detail: 'Mainland village songs with clarinet and violin, strongest in Epirus, and the kleftiko songs of the mountain outlaws who fought the Ottomans; danced in open circles such as the kalamatianos and tsamikos.' },
    { name: 'Cretan lyra', detail: 'The three-stringed lyra and the laouto drive Crete’s mantinades, improvised rhyming couplets, and fast pentozali dances; Nikos Xylouris and Psarantonis are the best-known names.' },
    { name: 'Byzantine chant', detail: 'Unaccompanied sung liturgy of the Orthodox Church, in eight modes, with a history of more than a thousand years; the foundation of much Greek melody.' },
    { name: 'Modern scene', detail: 'Singers such as Maria Callas (opera), Nana Mouskouri, Vangelis (film scores) and Demis Roussos achieved world fame, and contemporary Greek pop, hip-hop and laiko dominate the clubs.' },
  ],
  history: [
    { year: 'c. 2000 BC', event: 'The Minoan palaces of Crete flourish, followed by the Mycenaean kingdoms of the mainland from about 1600 BC.' },
    { year: '776 BC', event: 'Traditional date of the first Olympic Games at Olympia; city-states such as Athens, Sparta and Corinth grow across the Greek world.' },
    { year: '508 BC', event: 'Cleisthenes reforms Athens, founding the first democracy in which citizens vote directly on the laws.' },
    { year: '490–479 BC', event: 'Greek city-states repel two Persian invasions at Marathon, Salamis and Plataea.' },
    { year: '447–432 BC', event: 'The Parthenon is built under Pericles at the height of Athens’s power, the "golden age" of philosophy and drama.' },
    { year: '336–323 BC', event: 'Alexander the Great of Macedon conquers Persia and spreads Greek language and culture as far as India.' },
    { year: '146 BC', event: 'Rome conquers Greece, but Greek remains the language of culture and the eastern empire.' },
    { year: '330 AD', event: 'Constantine founds Constantinople, capital of the Greek-speaking Byzantine Empire, which lasts until 1453.' },
    { year: '1453', event: 'The Ottomans take Constantinople; most Greeks live under Ottoman rule for nearly four centuries.' },
    { year: '1821', event: 'The Greek War of Independence begins on 25 March; Britain, France and Russia help win the sea battle of Navarino in 1827.' },
    { year: '1830', event: 'The London Protocol recognises an independent Greek kingdom, with Athens as its capital from 1834.' },
    { year: '1922', event: 'Defeat by Turkey ends a Greek campaign in Anatolia; about 1.2 million Orthodox Greeks leave Turkey in a compulsory population exchange.' },
    { year: '1941–1944', event: 'Germany, Italy and Bulgaria occupy Greece; a famine kills tens of thousands and the resistance grows.' },
    { year: '1946–1949', event: 'A civil war between the government and Communists ends in the Communists’ defeat.' },
    { year: '1967–1974', event: 'A military junta rules; it falls after the failed coup in Cyprus and the Turkish invasion of the island in 1974.' },
    { year: '1981', event: 'Greece joins the European Community; it adopts the euro in 2001 and hosts the Olympics in Athens in 2004.' },
    { year: '2010–2018', event: 'A debt crisis forces three bailout programmes, deep austerity and a quarter fall in GDP; Greece exits the last programme in August 2018.' },
    { year: '2024', event: 'Parliament legalises same-sex civil marriage, the first Orthodox-majority country to do so.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=greece' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 60, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses and officials are expected to decide, and family and patronage ties shape careers, yet Greeks argue loudly with authority.' },
      { id: 'individualism', name: 'Individualism', score: 35, low: 'Group & family first', high: 'Self first', example: 'The extended family is the safety net: grandparents mind children, relatives lend money, and Sunday lunch is rarely missed.' },
      { id: 'achievement', name: 'Achievement drive', score: 57, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Status and success are admired and show matters, but time for coffee and friends is not given up for work.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 100, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'The highest score in the world: a love of detailed laws and formal structure, matched by a habit of improvising around them.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 45, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Respect for tradition and the Church, and for the ancient past, outweighs long-range saving.' },
      { id: 'indulgence', name: 'Indulgence', score: 50, low: 'Restrained', high: 'Enjoys life freely', example: 'Neither restrained nor free: long meals, festivals and late nights sit beside a strong sense of duty and honour.' },
      {
        id: 'trust',
        example: 'Fewer than one in ten trust strangers, one of the lowest levels in Europe, after a drop from about one in five in 2010.',
        name: 'Trust in strangers',
        score: 8,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (8.4%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey, 2022). Earlier readings were 20.5% (2004) and 20.7% (2010); the fall followed the debt crisis.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Philoxenia', text: 'Hospitality to strangers is an ancient virtue, "love of the guest": a visitor is offered coffee, a spoon sweet or a meal before being asked a question.' },
      { title: 'The kafeneio and the paréa', text: 'Life revolves around the coffee house and the circle of friends (paréa); people linger over a frappé or a Greek coffee for hours and argue about politics and football.' },
      { title: 'Name days and Easter', text: 'People celebrate their saint’s name day more than their birthday, and Orthodox Easter, with its midnight candle and roast lamb, is the main family festival.' },
      { title: 'Dancing and glendi', text: 'A glendi, a feast with live music, often ends in circle dances; plate smashing is now mostly a tourist custom, but dancing is for everyone.' },
      { title: 'Family first', text: 'Adult children often live near or with their parents, and family businesses, from taverns to shipping, make up much of the economy.' },
      { title: 'Argument as sport', text: 'Greeks say "ti na kanoume" with a shrug, and public debate is loud and passionate; strikes and demonstrations are routine.' },
      { title: 'The sea and the island', text: 'Greeks are seafarers: a large share of the world’s ships are Greek-owned, and "going to the island" for summer is a national habit.' },
    ],
  },
};
