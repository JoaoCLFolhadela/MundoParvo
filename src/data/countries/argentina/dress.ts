import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gaucho from './dress/gaucho.jpg';
import chamame from './dress/chamame.jpg';
import tango from './dress/tango.jpg';

export const dress: Dress[] = [
{ name: "Gaucho dress", region: "The Pampas", image: gaucho, imageCredit: 'Eugenio Courret, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Gaucho1868b.jpg', detail: "Loose trousers, boots, wide belt, neckerchief and poncho of the cattle herders." },
{ name: "Chamamé dress", region: "Corrientes", image: chamame, imageCredit: 'Antonio Constantino Ferraro, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Experiencia-Chamam%C3%A9.jpg', detail: "Country dress worn to dance to the accordion music of the north-east." },
{ name: "Tango dress", region: "Buenos Aires", image: tango, imageCredit: 'Coquimbo58, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tango_dancers_in_Montevideo.png', detail: "Sharp suits and hats for men, slit dresses and heels for women." },
];
