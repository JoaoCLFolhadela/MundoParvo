import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gaucho from './dress/gaucho.jpg';
import chacarera from './dress/chacarera.jpg';
import chamame from './dress/chamame.jpg';
import tango from './dress/tango.jpg';
import murga from './dress/murga.jpg';
import alpargatas from './dress/alpargatas.jpg';

export const dress: Dress[] = [
{ name: "Gaucho dress", region: "The Pampas", image: gaucho, imageCredit: 'Eugenio Courret, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Gaucho1868b.jpg', detail: "Loose trousers, boots, wide belt, neckerchief and poncho of the cattle herders." },
{ name: "Chacarera dance dress", region: "Santiago del Estero", image: chacarera, imageCredit: 'Анастасия Ротарь, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chacarera_in_Saint_Petersburg.jpg', detail: "Full skirts for women and gaucho clothes for men in a lively folk dance." },
{ name: "Chamamé dress", region: "Corrientes", image: chamame, imageCredit: 'Antonio Constantino Ferraro, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Experiencia-Chamam%C3%A9.jpg', detail: "Country dress worn to dance to the accordion music of the north-east." },
{ name: "Tango dress", region: "Buenos Aires", image: tango, imageCredit: 'Coquimbo58, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tango_dancers_in_Montevideo.png', detail: "Sharp suits and hats for men, slit dresses and heels for women." },
{ name: "Murga costume", region: "Buenos Aires", image: murga, imageCredit: 'Wikimedia Commons, CC BY 3.0 br', imagePage: 'https://commons.wikimedia.org/wiki/File:Murgas_(Vazquez,_Marzo_2005_-1).jpg', detail: "Shiny frock coats and top hats of the carnival street troupes." },
{ name: "Alpargatas", region: "Countryside", image: alpargatas, imageCredit: 'Cantabrucu, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Alpargatas_oliva.jpg', detail: "Canvas shoes with rope soles, worn daily on farms." },
];
