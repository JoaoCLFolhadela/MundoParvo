import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import bitterballen from './dishes/bitterballen.jpg';
import stamppot from './dishes/stamppot.jpg';
import stroopwafel from './dishes/stroopwafel.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkJenever from './drinks/jenever.jpg';
import drinkAdvocaat from './drinks/advocaat.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Dutch; Frisian, Low Saxon, Limburgish',
        note: 'Dutch is the national language; Frisian is official in Friesland. Low Saxon, Limburgish, Romani and Yiddish have protected status. On the Caribbean islands, English (Saba, Sint Eustatius) and Papiamento (Bonaire) are recognised too.',
        confidence: 'official',
        source: { name: 'CIA World Factbook (final edition, Jan 2026), Netherlands', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/nl.json' },
      },
      { label: 'National day', value: '27 April, King’s Day', note: 'The king’s birthday (Koningsdag), celebrated in orange with street markets. Liberation Day on 5 May marks the end of the German occupation in 1945.', confidence: 'official' },
      {
        label: 'UNESCO World Heritage sites',
        value: '13',
        year: '2026',
        note: '12 cultural and 1 natural (the Wadden Sea, shared with Germany and Denmark). Includes the historic centre of Willemstad in Curaçao, a country of the Kingdom.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/nl' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Simple, filling food: stamppot mash, pea soup, raw herring, cheese, and sweets such as stroopwafels and hagelslag.',
    ranking: {
      rank: 38,
      of: 100,
      score: 4.17,
      edition: '2026/27',
      source: { name: 'TasteAtlas, 100 Best Cuisines in the World', url: 'https://www.tasteatlas.com/best/cuisines' },
    },
    dishes: [
      { course: 'starter', name: 'Bitterballen', detail: 'Crisp deep-fried balls of beef ragout, served in dozens with mustard at bars and receptions; the classic borrel snack', image: bitterballen, imageCredit: 'Takeaway, CC BY-SA 3.0, via Wikimedia Commons' },
      { course: 'main', name: 'Boerenkool stamppot', detail: 'Mashed potatoes with kale, a winter dish eaten with smoked rookworst sausage and a well of gravy; Dutch one-pot comfort food', image: stamppot, imageCredit: 'M.Minderhoud, CC BY-SA 3.0, via Wikimedia Commons' },
      { course: 'dessert', name: 'Stroopwafel', detail: 'Two thin waffle wafers sandwiching caramel syrup, from Gouda, best warmed on a cup of tea; a TasteAtlas "must try" at 4.2', image: stroopwafel, imageCredit: 'Takeaway, CC BY-SA 3.0, via Wikimedia Commons' },
    ],
    drinks: [
      { name: 'Jenever', kind: 'Spirit', detail: 'Juniper spirit, drunk from a brim-full tulip glass', image: drinkJenever, imageCredit: 'Unknown author, CC BY-SA 3.0' },
      { name: 'Advocaat', kind: 'Liqueur', detail: 'Thick egg and brandy liqueur, often eaten with a spoon', image: drinkAdvocaat, imageCredit: 'Sebastian Koppehel, CC BY 4.0' },
      { name: 'Heineken', kind: 'Beer', detail: 'Amsterdam lager sold in nearly every country' },
    ],
  },
  music: [
    { name: 'Classical tradition', detail: 'From Sweelinck’s organ music in the Golden Age to the Royal Concertgebouw Orchestra, one of the world’s top orchestras, in Amsterdam’s Concertgebouw since 1888. Carillons ring from church towers across the country.' },
    { name: 'Electronic dance music', detail: 'Tiësto, Armin van Buuren, Martin Garrix and Hardwell topped DJ polls; the Amsterdam Dance Event is the biggest club festival in the world.' },
    { name: 'Dutch-language pop', detail: 'Levenslied and Nederpop: sentimental singalongs by André Hazes, the Dutch rock of Golden Earring, and brass-band tunes at carnival in the south.' },
    { name: 'Rock and symphonic metal', detail: 'Focus ("Hocus Pocus"), Golden Earring ("Radar Love") and later Within Temptation and Epica.' },
    { name: 'Eurovision and rap', detail: 'The Netherlands has won Eurovision five times (1957, 1959, 1969, 1975 and 2019 with Duncan Laurence). Dutch-language rap leads streaming charts.' },
  ],
  history: [
    { year: 'c. 50', event: 'Rome fixes its northern frontier on the Rhine (the Lower German Limes); the Batavians and Frisians live on its edge.' },
    { year: '1421', event: 'The St Elizabeth flood drowns much of the delta and creates the Biesbosch.' },
    { year: '1568–1648', event: 'Eighty Years’ War: the northern provinces revolt against Spain; Spain recognises them in 1648.' },
    { year: '1581', event: 'The Act of Abjuration declares independence from Philip II of Spain; the Dutch Republic follows.' },
    { year: '1602', event: 'The Dutch East India Company (VOC) is founded and soon becomes the first publicly traded company.' },
    { year: '1600s', event: 'The Golden Age: Amsterdam is Europe’s trading hub; Rembrandt, Vermeer and Huygens work.' },
    { year: '1795–1813', event: 'French-backed Batavian Republic, then French annexation, ending the old Republic.' },
    { year: '1815', event: 'The Kingdom of the Netherlands is founded under William I, with a constitution of 24 August 1815.' },
    { year: '1848', event: 'A new constitution by Thorbecke makes ministers answerable to parliament: the start of parliamentary democracy.' },
    { year: '1919', event: 'Women gain the vote after universal male suffrage in 1917 and proportional representation.' },
    { year: '1940–1945', event: 'German occupation; Rotterdam is bombed in May 1940; liberation comes on 5 May 1945. About 102,000 Jews are deported and killed.' },
    { year: '1949', event: 'The Netherlands recognises Indonesia’s independence after a colonial war; Suriname follows in 1975.' },
    { year: '1953', event: 'The North Sea flood kills 1,836 people and leads to the Delta Works, completed in 1986.' },
    { year: '1957', event: 'A founding member of the European Economic Community (now the EU) under the Treaty of Rome.' },
    { year: '2001–2002', event: 'First country to allow same-sex marriage (2001) and, in 2002, euthanasia under strict rules; the euro replaces the guilder.' },
    { year: '2013', event: 'Willem-Alexander becomes king after Queen Beatrix abdicates.' },
    { year: '2026', event: 'Rob Jetten, the youngest Dutch prime minister, leads a minority cabinet of D66, VVD and CDA.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=netherlands' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 38, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses and ministers are called by first name and are expected to listen: "doe maar gewoon, dan doe je al gek genoeg."' },
      { id: 'individualism', name: 'Individualism', score: 80, low: 'Group & family first', high: 'Self first', example: 'People plan their own lives early and move out young, yet clubs, unions and cycling groups are everywhere.' },
      { id: 'achievement', name: 'Achievement drive', score: 14, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Among the lowest scores in the world: modesty, work–life balance and consensus decisions (the "polder model") come before competition.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 53, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Moderate: agendas and plans matter, but the country tolerates drugs, euthanasia and unusual ideas.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 67, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic planners with a long horizon: 800 years of water boards, a large pension system and decades-long Delta Plans.' },
      { id: 'indulgence', name: 'Indulgence', score: 68, low: 'Restrained', high: 'Enjoys life freely', example: 'Relaxed attitudes to leisure, with festivals, birthdays and terrace culture, while thrift is still prized.' },
      {
        id: 'trust',
        example: 'Almost six in ten trust strangers: well above Germany, France or Spain.',
        name: 'Trust in strangers',
        score: 57,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2022',
        note: 'Share of people (57.0%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2017–2022 wave). For comparison: Germany 42%, Spain 41%, Portugal 17%.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Part-time nation', text: 'Close to four in ten workers aged 20–64 (38.9%) work part-time, the highest share in the EU and more than double the EU average of 17.0% (Eurostat, 2025).' },
      { title: 'Cycling', text: 'The bicycle is the default for short trips, with dedicated lanes and parking everywhere; there are more bikes than people, and children bike to school from primary age.' },
      { title: 'Directness', text: 'People say plainly what they think, often bluntly. It is meant as honest and efficient, not rude.' },
      { title: 'Polder model', text: 'Governments, unions and employers decide by long consultation and compromise, a habit from centuries of keeping the land dry together.' },
      { title: 'Gedogen: tolerance', text: 'Rules are applied pragmatically. Soft drugs, sex work and euthanasia are regulated rather than banned, and refugees and minorities were absorbed in earlier centuries too.' },
      { title: 'Thrift and "gezelligheid"', text: 'Dutch people split the bill, bargain-hunt and dislike show, but put high value on gezelligheid: cosy, convivial time with friends, over coffee, at the pub or on a birthday circle.' },
    ],
  },
};
