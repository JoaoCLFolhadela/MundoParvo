import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import biltong from './dishes/biltong.jpg';
import bobotie from './dishes/bobotie.jpg';
import melktert from './dishes/melktert.jpg';
import rooibos from './drinks/rooibos.jpg';
import pinotage from './drinks/pinotage.jpg';
import umqombothi from './drinks/umqombothi.jpg';
import amarula from './drinks/amarula.jpg';

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: '12 official', note: 'Zulu, Xhosa, Afrikaans, Sepedi, Setswana, English, Sesotho, Xitsonga, siSwati, Tshivenda, isiNdebele and South African Sign Language (added in 2023).', confidence: 'official', source: { name: 'Wikipedia: Languages of South Africa', url: 'https://en.wikipedia.org/wiki/Languages_of_South_Africa' } },
{ label: 'National day', value: '27 April', note: 'Freedom Day, marking the first election open to all in 1994.', confidence: 'official', source: { name: 'CIA World Factbook: South Africa', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sf.json' } },
{ label: 'UNESCO World Heritage sites', value: '12', year: '2026', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in South Africa', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_South_Africa' } },
] }, heritage, dress, gastronomy: { about: 'A mix of African, Cape Malay, Dutch, British and Indian cooking, with maize porridge at many tables and the braai, or barbecue, as a shared ritual.', ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Biltong', detail: 'Strips of spiced, air-dried beef or game.', image: biltong, imageCredit: 'Delia du Plessis, CC BY-SA 3.0' },
{ course: 'main', name: 'Bobotie', detail: 'Curried minced meat baked under an egg custard, from Cape cooking.', image: bobotie, imageCredit: 'Olga Ernst, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Melktert', detail: 'A milk custard tart dusted with cinnamon.', image: melktert, imageCredit: 'DimiTalen, CC BY-SA 3.0' },
], drinks: [
{ name: 'Rooibos', kind: 'Hot drink', detail: 'A caffeine-free tea from a shrub that grows in the Cederberg.', image: rooibos, imageCredit: 'soultea.de/André Helbig, CC BY-SA 3.0' },
{ name: 'Pinotage', kind: 'Wine grape', detail: 'A red grape bred in South Africa in 1925.', image: pinotage, imageCredit: 'Please note: This photo can be reproduced. Please quote the , CC BY-SA 4.0' },
{ name: 'Umqombothi', kind: 'Beer', detail: 'A thick, sour home-brewed beer of maize and sorghum.', image: umqombothi, imageCredit: 'Ntentema, CC BY-SA 4.0' },
{ name: 'Amarula', kind: 'Liqueur', detail: 'A cream liqueur made with the fruit of the marula tree.', image: amarula, imageCredit: 'WebGap, CC BY-SA 4.0' },
] }, music: [
{ name: 'Mbaqanga', detail: 'Driving township pop of the 1960s.' },
{ name: 'Kwaito', detail: 'Slowed-down house music of 1990s Soweto.' },
{ name: 'Amapiano', detail: 'A log-drum dance style now heard worldwide.' },
{ name: 'Isicathamiya', detail: 'Unaccompanied Zulu male choirs such as Ladysmith Black Mambazo.' },
{ name: 'Cape jazz', detail: 'The sound of Abdullah Ibrahim.' },
{ name: 'Gqom', detail: 'Dark, raw electronic music from Durban.' },
], history: [
{ year: 'Before 300', event: 'San hunters and Khoekhoe herders live across the land.' },
{ year: '300s', event: 'Bantu-speaking farmers settle the east.' },
{ year: '1220s', event: 'The kingdom of Mapungubwe flourishes near the Limpopo.' },
{ year: '1488', event: 'Bartolomeu Dias rounds the Cape.' },
{ year: '1652', event: 'The Dutch East India Company founds a supply station at Table Bay.' },
{ year: '1806', event: 'Britain takes the Cape for good.' },
{ year: '1820s', event: 'The Zulu kingdom expands under Shaka amid great upheaval.' },
{ year: '1834', event: 'Slavery is abolished in the Cape; the Great Trek of Boers follows.' },
{ year: '1867', event: 'Diamonds are found near the Orange River.' },
{ year: '1886', event: 'Gold is found on the Witwatersrand.' },
{ year: '1899', event: 'The South African War between Britain and the Boer republics begins.' },
{ year: '1910', event: 'The Union of South Africa is formed.' },
{ year: '1913', event: 'The Natives Land Act confines Black ownership to a small share of the land.' },
{ year: '1948', event: 'The National Party wins power and builds apartheid.' },
{ year: '1960', event: 'Police kill 69 protesters at Sharpeville.' },
{ year: '1976', event: 'The Soweto uprising of school pupils is met with force.' },
{ year: '1990', event: 'Nelson Mandela is freed after 27 years.' },
{ year: '1994', event: 'The first election open to all makes Mandela president.' },
{ year: '1996', event: 'A new constitution is adopted.' },
{ year: '2010', event: 'South Africa hosts the first football World Cup in Africa.' },
{ year: '2018', event: 'Jacob Zuma resigns and Cyril Ramaphosa becomes president.' },
{ year: '2024', event: 'The ANC loses its majority and forms a coalition.' },
], behaviour: { source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 49, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank matters, but can be questioned.' },
{ id: 'individualism', name: 'Individualism', score: 65, low: 'Group & family first', high: 'Self first', example: 'The survey sample was mostly white; many communities put the group first.' },
{ id: 'achievement', name: 'Achievement drive', score: 63, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Success and sporting victory are prized.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 49, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'A middle position on rules and risk.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 34, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition carries weight and saving is low.' },
{ id: 'indulgence', name: 'Indulgence', score: 63, low: 'Restrained', high: 'Enjoys life freely', example: 'Music, sport and gatherings are openly enjoyed.' },
{ id: 'trust', name: 'Trust in strangers', score: 23, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Under a quarter say most people can be trusted.', year: '2014', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
], traits: [
{ title: 'Ubuntu', text: 'The idea that a person is a person through other people.' },
{ title: 'Braai', text: 'Cooking over an open fire brings friends and families together.' },
{ title: 'Sport', text: 'Rugby, football and cricket; the Springboks have won four Rugby World Cups.' },
{ title: 'Many tongues', text: 'People often switch between several languages in one conversation.' },
{ title: 'Faith and ancestors', text: 'Churches are full, and many also honour their ancestors.' },
{ title: 'Humour', text: 'Slang and self-mockery help people talk about hard things.' },
] } };
