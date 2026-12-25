import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import ouropreto from './heritage/ouropreto.jpg';
import olinda from './heritage/olinda.jpg';
import salvador from './heritage/salvador.jpg';
import iguacu from './heritage/iguacu.jpg';
import brasilia from './heritage/brasilia.jpg';
import saoluis from './heritage/saoluis.jpg';
import rio from './heritage/rio.jpg';
import lencois from './heritage/lencois.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 26, note: 'No yearly visitor counts were checked.', source: { name: 'Wikipedia: List of World Heritage Sites in Brazil', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Brazil' }, sites: [
{ name: 'Historic Town of Ouro Preto', place: 'Minas Gerais', inscribed: '1980', image: ouropreto, imageCredit: 'Raquel Mendes Silva, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Conjunto_arquitet%C3%B4nico_e_urban%C3%ADstico_de_Ouro_Preto.JPG', detail: 'A gold-rush town of steep streets and baroque churches.', wiki: 'https://en.wikipedia.org/wiki/Ouro_Preto' },
{ name: 'Historic Centre of Olinda', place: 'Pernambuco', inscribed: '1982', image: olinda, imageCredit: 'Valdiney Pimenta, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Convento_de_S%C3%A3o_Francisco_-_Olinda_-_Pernambuco_-_Brasil.jpg', detail: 'Colourful houses and churches on hills above the sea, rebuilt after Dutch attack in the 1600s.', wiki: 'https://en.wikipedia.org/wiki/Olinda' },
{ name: 'Historic Centre of Salvador da Bahia', place: 'Bahia', inscribed: '1985', image: salvador, imageCredit: 'Paul R. Burley, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Centro_Hist%C3%B3rico_Salvador_Vista_A%C3%A9rea_2021-0933.jpg', detail: 'The old first capital, with painted houses and rich baroque churches, at the heart of Afro-Brazilian culture.', wiki: 'https://en.wikipedia.org/wiki/Pelourinho' },
{ name: 'Iguaçu National Park', place: 'Paraná', inscribed: '1986', image: iguacu, imageCredit: 'Mariordo (Mario Roberto Durán Ortiz), CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg', detail: 'Rainforest around one of the widest waterfall systems in the world, shared with Argentina.', wiki: 'https://en.wikipedia.org/wiki/Iguazu_Falls' },
{ name: 'Brasília', place: 'Federal District', inscribed: '1987', image: brasilia, imageCredit: 'Arturdiasr, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Planalto_Central_(cropped).jpg', detail: 'A planned capital of the 1950s by Lúcio Costa and Oscar Niemeyer.', wiki: 'https://en.wikipedia.org/wiki/Bras%C3%ADlia' },
{ name: 'Historic Centre of São Luís', place: 'Maranhão', inscribed: '1997', image: saoluis, imageCredit: 'Lechenet.com, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:S%C3%A3o_Lu%C3%ADs_A%C3%A9rea.jpg', detail: 'An old port town known for house fronts covered in tiles.', wiki: 'https://en.wikipedia.org/wiki/S%C3%A3o_Lu%C3%ADs,_Maranh%C3%A3o' },
{ name: 'Rio de Janeiro: Carioca Landscapes', place: 'Rio de Janeiro', inscribed: '2012', image: rio, imageCredit: 'Arne Müseler, CC BY-SA 3.0 de', imagePage: 'https://commons.wikimedia.org/wiki/File:P%C3%A3o_de_A%C3%A7ucar_-_Sugarloaf_Mountain_-_Zuckerhut_-_2022.jpg', detail: 'Mountains, forest and bay around the city, from Sugarloaf to Corcovado.', wiki: 'https://en.wikipedia.org/wiki/Sugarloaf_Mountain' },
{ name: 'Lençóis Maranhenses National Park', place: 'Maranhão', inscribed: '2024', image: lencois, imageCredit: 'Julius Dadalti, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Len%C3%A7%C3%B3is_Maranhenses_2018.jpg', detail: 'White dunes dotted with rainwater lagoons.', wiki: 'https://en.wikipedia.org/wiki/Len%C3%A7%C3%B3is_Maranhenses_National_Park' },
] };
