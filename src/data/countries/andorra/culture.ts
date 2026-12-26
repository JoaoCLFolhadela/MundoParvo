import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
import { dishes, drinks } from './food';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      { label: 'Languages', value: 'Catalan', note: 'The only official language. Spanish is heard almost as much at home, and Portuguese and French are common.', confidence: 'official' },
      { label: 'National day', value: '8 September', note: 'Our Lady of Meritxell, patron of Andorra.', confidence: 'official' },
      { label: 'UNESCO World Heritage sites', value: '1', year: '2026', confidence: 'official', note: 'The Madriu-Perafita-Claror Valley (2004, extended 2006).', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ad' } },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Catalan mountain cooking with French and Italian touches: cabbage and potatoes, pork, game, river trout and mountain cheeses.',
    ranking: {
      hidden: true,
      rank: 100,
      of: 100,
      score: 3.5,
      edition: '2026/27',
      source: { name: 'TasteAtlas', url: 'https://www.tasteatlas.com' },
    },
    dishes,
    drinks,
  },
  music: [
    { name: 'El Gran Carlemany', detail: 'The national anthem, adopted in 1914 on the feast of Meritxell; the country speaks as a daughter of Charlemagne.' },
    { name: 'Contrapàs and marratxa', detail: 'Old circle and line dances of the valleys, kept alive above all in Sant Julià de Lòria.' },
    { name: 'Sardana', detail: 'The Catalan ring dance, danced hand in hand at festivals.' },
    { name: 'Ball de Santa Anna', detail: 'The Saint Anne’s dance of Escaldes-Engordany, performed for the local feast.' },
    { name: 'Jazz festival', detail: 'Escaldes-Engordany hosts an international jazz festival each summer.' },
    { name: 'Persefone', detail: 'A progressive metal band, among the best-known Andorran music abroad.' },
    { name: 'Eurovision', detail: 'Andorra entered six times, 2004 to 2009, singing in Catalan, and never reached the final.' },
  ],
  history: [
    { year: 'About 805', event: 'Legend says Charlemagne granted the valleys their freedom for help against the Moors.' },
    { year: '839', event: 'The parishes of the valleys are named in the consecration record of Urgell cathedral.' },
    { year: '988', event: 'The Count of Urgell hands his rights in Andorra to the Bishop of Urgell.' },
    { year: '1278', event: 'The first pareage makes the Bishop of Urgell and the Count of Foix joint lords.' },
    { year: '1419', event: 'The Council of the Land, forerunner of today’s parliament, is created.' },
    { year: '1607', event: 'An edict passes the Foix share to the head of the French state, alongside the bishop.' },
    { year: '1866', event: 'The New Reform widens who may vote for the General Council.' },
    { year: '1933', event: 'Unrest over voting rights brings French gendarmes; adult men gain the vote.' },
    { year: '1934', event: 'Boris Skossyreff proclaims himself king and is arrested within weeks.' },
    { year: '1970', event: 'Women win the right to vote.' },
    { year: '1982', event: 'The first head of government, Òscar Ribas, takes office, separating government from parliament.' },
    { year: '1993', event: 'A referendum approves the constitution; Andorra joins the United Nations.' },
    { year: '2015', event: 'A personal income tax arrives.' },
    { year: '2025', event: 'Josep-Lluís Serrano succeeds Joan-Enric Vives as bishop and co-prince.' },
    { year: '2026', event: 'An association agreement with the European Union is signed.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor): Spain, used as the proxy for Andorra', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=spain' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 57, low: 'Flat, equal', high: 'Hierarchical', note: 'No Andorra score exists, so Spain’s is used: the closest culture, sharing Catalan ties and many residents.', example: 'Rank is respected, but in a country this small officials are easy to reach.' },
      { id: 'individualism', name: 'Individualism', score: 51, low: 'Group & family first', high: 'Self first', note: 'Spain’s score.', example: 'Old family houses and the parish still shape belonging, beside a fluid population of newcomers.' },
      { id: 'achievement', name: 'Achievement drive', score: 42, low: 'Consensus, quality of life', high: 'Competition, success', note: 'Spain’s score.', example: 'Mountain sport and time outdoors count alongside business success.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 86, low: 'Relaxed with risk', high: 'Needs rules & security', note: 'Spain’s score.', example: 'Who may live, work or buy property here is closely regulated.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 48, low: 'Tradition, quick results', high: 'Pragmatic, saves', note: 'Spain’s score.', example: 'Centuries-old institutions sit beside quick turns in tax and trade rules.' },
      { id: 'indulgence', name: 'Indulgence', score: 44, low: 'Restrained', high: 'Enjoys life freely', note: 'Spain’s score.', example: 'Feast days are lively, while everyday manners stay measured.' },
      {
        id: 'trust', name: 'Trust in strangers', score: 25, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2022',
        note: 'Share of people who say most people can be trusted (Integrated Values Surveys).',
        source: { name: 'Our World in Data, Trust in others', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
        example: 'About one in four say most people can be trusted, a modest level for Western Europe.',
      },
    ],
    traits: [
      { title: 'Catalan at heart', text: 'Catalan is the language of school, law and public life, and pride in it runs high.' },
      { title: 'Many tongues', text: 'Switching between Catalan, Spanish, French and Portuguese is everyday life.' },
      { title: 'Mountain living', text: 'Skiing in winter and hiking in summer are part of ordinary weekends.' },
      { title: 'Parish loyalty', text: 'People identify with their parish, which has its own feasts, council and common land.' },
      { title: 'A careful neutrality', text: 'Long survival between two large neighbours has bred discretion and compromise.' },
      { title: 'A country of newcomers', text: 'More than half the residents are foreign, many of them there to work in tourism.' },
    ],
  },
};
