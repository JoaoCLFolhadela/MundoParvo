import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import paodequeijo from './dishes/paodequeijo.jpg';
import feijoada from './dishes/feijoada.jpg';
import brigadeiro from './dishes/brigadeiro.jpg';
import cachaca from './drinks/cachaca.jpg';
import caipirinha from './drinks/caipirinha.jpg';
import guarana from './drinks/guarana.jpg';
import chimarrao from './drinks/chimarrao.jpg';

const FB: Source = { name: 'CIA World Factbook: Brazil', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/br.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Portuguese', note: 'The official language, spoken by nearly everyone. Many Indigenous languages survive, and German and Italian are kept in parts of the south.', confidence: 'official', source: FB },
{ label: 'National day', value: '7 September', note: 'Independence Day, marking the break with Portugal in 1822.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '26', year: '2026', note: 'The newest, the Amazonian theatres, was listed in 2026.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Brazil', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Brazil' } },
] },
heritage,
dress,
gastronomy: {
about: 'Built on Indigenous cassava, Portuguese cooking and African flavours, with rice and beans at the daily table and strong regional differences.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Pão de queijo', detail: 'Chewy little cheese rolls made with cassava starch, from Minas Gerais.', image: paodequeijo, imageCredit: 'Murilo manzini, CC BY-SA 4.0' },
{ course: 'main', name: 'Feijoada', detail: 'A slow stew of black beans and pork, served with rice, greens and orange.', image: feijoada, imageCredit: 'Adrião, CC BY 3.0' },
{ course: 'dessert', name: 'Brigadeiro', detail: 'Soft balls of condensed milk and cocoa rolled in sprinkles, a party favourite.', image: brigadeiro, imageCredit: 'User Mayra (Maych) on Flickr, CC BY-SA 2.0' },
],
drinks: [
{ name: 'Cachaça', kind: 'Spirit', detail: 'Distilled from fresh sugarcane juice.', image: cachaca, imageCredit: 'Tom Tom at German Wikipedia, CC BY-SA 3.0' },
{ name: 'Caipirinha', kind: 'Cocktail', detail: 'Cachaça with crushed lime, sugar and ice.', image: caipirinha, imageCredit: 'rawpixel.com, CC0' },
{ name: 'Guaraná', kind: 'Soft drink', detail: 'A sweet fizzy drink flavoured with an Amazon fruit rich in caffeine.', image: guarana, imageCredit: 'Sprucecopse, CC BY-SA 4.0' },
{ name: 'Chimarrão', kind: 'Hot drink', detail: 'Bitter mate shared from a gourd in the south.', image: chimarrao, imageCredit: 'No machine-readable author provided. Jorgealfonso assumed (b, CC BY-SA 2.5' },
],
},
music: [
{ name: 'Samba', detail: 'The beat of Rio’s carnival and the best-known Brazilian sound.' },
{ name: 'Bossa nova', detail: 'Quiet, jazzy songs of late 1950s Rio by João Gilberto and Tom Jobim.' },
{ name: 'MPB', detail: 'Popular song in the line of Caetano Veloso, Gilberto Gil and Chico Buarque.' },
{ name: 'Forró', detail: 'Accordion dance music from the northeast.' },
{ name: 'Sertanejo', detail: 'Country-style duos, hugely popular today.' },
{ name: 'Funk carioca', detail: 'Heavy electronic beats born in the favelas of Rio.' },
{ name: 'Classical', detail: 'Heitor Villa-Lobos wove folk tunes into concert music.' },
],
history: [
{ year: 'Before 1500', event: 'Millions of Indigenous people live across the land.' },
{ year: '1500', event: 'Pedro Álvares Cabral reaches the coast and claims it for Portugal.' },
{ year: '1549', event: 'Salvador is founded as the first capital.' },
{ year: '1690s', event: 'Gold is found in Minas Gerais, drawing a great rush inland.' },
{ year: '1808', event: 'The Portuguese court moves to Rio, fleeing Napoleon.' },
{ year: '1822', event: 'Dom Pedro declares independence and becomes emperor.' },
{ year: '1888', event: 'The Golden Law abolishes slavery, the last country in the Americas to do so.' },
{ year: '1889', event: 'The monarchy falls and Brazil becomes a republic.' },
{ year: '1930', event: 'Getúlio Vargas takes power, which he holds until 1945.' },
{ year: '1960', event: 'Brasília becomes the capital.' },
{ year: '1964', event: 'A military coup begins 21 years of dictatorship.' },
{ year: '1985', event: 'Civilian rule returns.' },
{ year: '1988', event: 'A new democratic constitution is adopted.' },
{ year: '1994', event: 'The Real Plan tames very high inflation.' },
{ year: '2003', event: 'Lula takes office and expands social programmes.' },
{ year: '2016', event: 'President Dilma Rousseff is removed by impeachment.' },
{ year: '2023', event: 'Supporters of Jair Bolsonaro storm government buildings in Brasília.' },
{ year: '2025', event: 'The Supreme Court convicts Jair Bolsonaro of plotting a coup.' },
{ year: '2026', event: 'Lula wins a fourth term.' },
],
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 69, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank and titles carry weight at work.' },
{ id: 'individualism', name: 'Individualism', score: 38, low: 'Group & family first', high: 'Self first', example: 'Family and personal networks help with jobs and favours.' },
{ id: 'achievement', name: 'Achievement drive', score: 49, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Ambition is balanced by care for relationships.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 76, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Many detailed rules, and clever ways around them.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 44, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and present needs both count.' },
{ id: 'indulgence', name: 'Indulgence', score: 59, low: 'Restrained', high: 'Enjoys life freely', example: 'Parties, music and time with friends are openly enjoyed.' },
{ id: 'trust', name: 'Trust in strangers', score: 7, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2018', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', example: 'Very few say most people can be trusted, among the lowest shares surveyed.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Warmth', text: 'Hugs, kisses on the cheek and first names come quickly.' },
{ title: 'Football', text: 'The national passion; the country has won five World Cups.' },
{ title: 'Jeitinho', text: 'The knack of finding a friendly way round a rule or obstacle.' },
{ title: 'Carnival', text: 'Before Lent, streets and samba schools take over many cities.' },
{ title: 'Faith', text: 'Catholic feasts, fast-growing evangelical churches and Afro-Brazilian religions live side by side.' },
{ title: 'Beach life', text: 'On the long coast the beach is a shared public living room.' },
],
},
};
