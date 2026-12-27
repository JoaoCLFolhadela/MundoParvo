import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import cidadevelha from './heritage/cidadevelha.jpg';
import fogo from './heritage/fogo.jpg';
import tarrafal from './heritage/tarrafal.jpg';
import pedradelume from './heritage/pedradelume.jpg';
import saofilipe from './heritage/saofilipe.jpg';
import novasintra from './heritage/novasintra.jpg';

const LIST = { name: 'Wikipedia: List of World Heritage Sites in Cabo Verde', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Cabo_Verde' };

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'Cidade Velha is the only listed site; the others shown are notable places, most of them proposed for the list.', source: LIST, sites: [
{ name: 'Cidade Velha', place: 'Santiago', inscribed: '2009', image: cidadevelha, imageCredit: 'Cayambe, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cidade_Velha_Pelourinho_square_b_2011.jpg', detail: 'The first capital, a port of the Atlantic slave trade, with a marble pillory, old streets and a hilltop fort.', wiki: 'https://en.wikipedia.org/wiki/Cidade_Velha' },
{ name: 'Fogo Natural Park', place: 'Fogo', inscribed: 'Not inscribed', image: fogo, imageCredit: 'Cayambe, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cape_Verde_Pico_do_Fogo_b.jpg', detail: 'The great volcano, its crater floor of lava and the villages that rebuild on it.', wiki: 'https://en.wikipedia.org/wiki/Pico_do_Fogo' },
{ name: 'Tarrafal camp', place: 'Santiago', inscribed: 'Not inscribed', image: tarrafal, imageCredit: 'Gagum, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tarrafal_Concentration_Camp_-_inside.jpg', detail: 'A colonial prison camp for political prisoners, now a museum of resistance.', wiki: 'https://en.wikipedia.org/wiki/Tarrafal_camp' },
{ name: 'Pedra de Lume salt works', place: 'Sal', inscribed: 'Not inscribed', image: pedradelume, imageCredit: 'Catiaritaferreira, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Salinas_-_Pedra_Lume.JPG', detail: 'Bright salt pans inside an old crater, reached by a tunnel.', wiki: 'https://en.wikipedia.org/wiki/Pedra_de_Lume' },
{ name: 'São Filipe historic centre', place: 'Fogo', inscribed: 'Not inscribed', image: saofilipe, imageCredit: 'Otimarte at Portuguese Wikipedia, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jardim_Florido,_S._Filipe._Fogo,_Cape_Verde_-_1997.jpg', detail: 'A hillside town of colourful colonial mansions above a black beach.', wiki: 'https://en.wikipedia.org/wiki/S%C3%A3o_Filipe,_Cape_Verde' },
{ name: 'Nova Sintra', place: 'Brava', inscribed: 'Not inscribed', image: novasintra, imageCredit: 'Ingo Wölbern, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Vila_Nova_Sintra.jpg', detail: 'A small flower-filled town high on the greenest of the southern islands.', wiki: 'https://en.wikipedia.org/wiki/Nova_Sintra' },
] };
