import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import baiana from './dress/baiana.jpg';
import vaqueiro from './dress/vaqueiro.jpg';
import frevo from './dress/frevo.jpg';

export const dress: Dress[] = [
{ name: 'Baiana dress', region: 'Bahia', image: baiana, imageCredit: 'Jofrigerio, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bahianat%C3%ADpica.JPG', detail: 'Full white skirts, lace, turban and bead necklaces, tied to Afro-Brazilian religion and street food sellers.' },
{ name: 'Vaqueiro leathers', region: 'The northeastern backlands', image: vaqueiro, imageCredit: 'Antônio Coelho, CC BY-SA 4.0, cropped', imagePage: 'https://commons.wikimedia.org/wiki/File:Vaqueiro_baiano,_ano_1903,_Riach%C3%A3o_do_Jacu%C3%ADpe,_Bahia.jpg', detail: 'A full suit of leather that shields cowboys from thorny scrub.' },
{ name: 'Frevo costume', region: 'Pernambuco', image: frevo, imageCredit: 'Prefeitura de Olinda, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Passistas_de_Frevo.jpg', detail: 'Bright shirts and a tiny umbrella for a fast, leaping carnival dance.' },
];
