import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import baiana from './dress/baiana.jpg';
import gaucho from './dress/gaucho.jpg';
import vaqueiro from './dress/vaqueiro.jpg';
import frevo from './dress/frevo.jpg';
import maracatu from './dress/maracatu.jpg';
import bumbameuboi from './dress/bumbameuboi.jpg';

export const dress: Dress[] = [
{ name: 'Baiana dress', region: 'Bahia', image: baiana, imageCredit: 'Rodrigues Pozzebom, CC BY 3.0 br', imagePage: 'https://commons.wikimedia.org/wiki/File:Baiana-acaraj%C3%A9-Salvador.jpg', detail: 'Full white skirts, lace, turban and bead necklaces, tied to Afro-Brazilian religion and street food sellers.' },
{ name: 'Gaucho dress', region: 'Rio Grande do Sul', image: gaucho, imageCredit: 'Eugenio Courret, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Gaucho1868b.jpg', detail: 'Baggy trousers, boots, neckerchief and hat of the southern cattle herders.' },
{ name: 'Vaqueiro leathers', region: 'The northeastern backlands', image: vaqueiro, imageCredit: 'James Walker, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Vaqueros.jpg', detail: 'A full suit of leather that shields cowboys from thorny scrub.' },
{ name: 'Frevo costume', region: 'Pernambuco', image: frevo, imageCredit: 'Prefeitura de Olinda, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Passistas_de_Frevo.jpg', detail: 'Bright shirts and a tiny umbrella for a fast, leaping carnival dance.' },
{ name: 'Maracatu court dress', region: 'Pernambuco', image: maracatu, imageCredit: 'Tetraktys, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bloco_de_maracatu_-_olinda.jpg', detail: 'Royal robes, crowns and capes worn in drum processions of African origin.' },
{ name: 'Bumba meu boi costume', region: 'Maranhão', image: bumbameuboi, imageCredit: 'CDI Europe, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bumba_meu_boi_-_Maranh%C3%A3o,_Brasil.jpg', detail: 'Feathered headdresses and embroidered velvet for a festival telling the story of an ox.' },
];
