import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import chamussas from './dishes/chamussas.jpg';
import matapa from './dishes/matapa.jpg';
import bolopolana from './dishes/bolopolana.jpg';
import beer from './drinks/beer.jpg';
import tipotinto from './drinks/tipotinto.jpg';
import maheu from './drinks/maheu.jpg';

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Portuguese', note: 'The official language. Most people speak it as a second language, if at all; Makhuwa, Tsonga, Sena, Lomwe and many others are spoken at home.', confidence: 'official', source: { name: 'CIA World Factbook: Mozambique', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mz.json' } },
{ label: 'National day', value: '25 June', note: 'Independence from Portugal in 1975.', confidence: 'official', source: { name: 'CIA World Factbook: Mozambique', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mz.json' } },
{ label: 'UNESCO World Heritage sites', value: '2', year: '2026', note: 'The Island of Mozambique and, since 2025, Maputo National Park.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Mozambique', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Mozambique' } },
] }, heritage: heritage, dress: dress, gastronomy: { about: 'Built on maize, cassava, coconut, peanuts and seafood, with Portuguese, Arab and Indian touches and a taste for piri-piri.', ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Chamussas', detail: 'Crisp fried triangles filled with spiced meat or seafood, of Indian origin.', image: chamussas, imageCredit: 'Moheen Reeyad, CC BY-SA 4.0' },
{ course: 'main', name: 'Matapa', detail: 'Pounded cassava leaves stewed with ground peanuts and coconut milk, often with prawns or crab.', image: matapa, imageCredit: 'PrestigiousSwazi, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Bolo polana', detail: 'A rich cake of cashew nuts and mashed potato, named after a district of Maputo.', image: bolopolana, imageCredit: 'CREDIT_bolopolana' },
], drinks: [
{ name: '2M', kind: 'Beer', detail: 'A popular lager brewed in Maputo.', image: beer, imageCredit: 'Andrew Moore from Johannesburg, South Africa, CC BY-SA 2.0' },
{ name: 'Tipo Tinto', kind: 'Spirit', detail: 'A local dark rum.', image: tipotinto, imageCredit: 'CREDIT_tipotinto' },
{ name: 'Maheu', kind: 'Soft drink', detail: 'A thick, mildly sour drink made from maize meal.', image: maheu, imageCredit: 'Garble at English Wikipedia, Public domain' },
] }, music: [
{ name: 'Marrabenta', detail: 'The lively guitar dance music of Maputo and the south.' },
{ name: 'Timbila', detail: 'Chopi orchestras of wooden xylophones, on UNESCO’s list of intangible heritage.' },
{ name: 'Tufo', detail: 'Women’s song and drum dance of the northern coast.' },
{ name: 'Mapiko', detail: 'Drumming for the Makonde masked dance.' },
{ name: 'Pandza', detail: 'A young urban sound mixing marrabenta and ragga.' },
{ name: 'Jazz and fusion', detail: 'Musicians such as Moreira Chonguiça blend local rhythms with jazz.' },
], history: [
{ year: '900s', event: 'Swahili and Arab trade links Sofala’s coast to the gold of the interior.' },
{ year: '1498', event: 'Vasco da Gama calls at the Island of Mozambique on the way to India.' },
{ year: '1895', event: 'Portugal defeats the Gaza kingdom and captures its ruler, Gungunhana.' },
{ year: '1964', event: 'Frelimo begins the armed struggle for independence.' },
{ year: '1975', event: 'Independence, with Samora Machel as first president.' },
{ year: '1992', event: 'A peace agreement in Rome ends a long civil war with Renamo.' },
{ year: '2017', event: 'An insurgency breaks out in the northern province of Cabo Delgado.' },
{ year: '2024', event: 'A disputed election sets off months of unrest.' },
], behaviour: { source: { name: 'The Culture Factor (Hofstede), country comparison', url: 'https://www.theculturefactor.com/country-comparison-tool' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 85, low: 'Flat, equal', high: 'Hierarchical', example: 'Elders and officials are treated with marked respect.' },
{ id: 'individualism', name: 'Individualism', score: 15, low: 'Group & family first', high: 'Self first', example: 'Relatives are expected to support one another.' },
{ id: 'achievement', name: 'Achievement drive', score: 38, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Getting along often counts for more than standing out.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 44, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Plans stay flexible and people improvise.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 11, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and present needs come first.' },
{ id: 'indulgence', name: 'Indulgence', score: 80, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, dancing and celebrations are a big part of life.' },
{ id: 'trust', name: 'Trust in strangers', score: 8, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Trust rests first on family, neighbours and faith communities.', year: '2004', note: 'No survey found covers Mozambique; this is neighbouring Tanzania’s share who say most people can be trusted (7.7%, Integrated Values Surveys).', source: { name: 'Our World in Data, Trust in others (Tanzania)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
], traits: [
{ title: 'Greetings', text: 'Taking time to greet properly and ask after the family matters.' },
{ title: 'Family', text: 'Wide family networks share child care, money and housing.' },
{ title: 'Music and dance', text: 'Songs and drums mark weddings, funerals and public events.' },
{ title: 'Many tongues', text: 'Switching between Portuguese and home languages is everyday life.' },
{ title: 'Faith', text: 'Churches, mosques and ancestral customs often sit side by side.' },
{ title: 'Resilience', text: 'Communities rebuild again and again after storms and war.' },
] } };
