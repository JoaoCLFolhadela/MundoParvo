import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import siziba from './dress/siziba.jpg';
import musisi from './dress/musisi.jpg';
import chitenge from './dress/chitenge.jpg';

export const dress: Dress[] = [
{ name: 'Siziba', region: 'Western Province', image: siziba, imageCredit: '', imagePage: '', detail: 'The Lozi man’s outfit of shirt and knee-length pleated skirt, often with a sleeveless jacket and a red beret.' },
{ name: 'Musisi', region: 'Western Province', image: musisi, imageCredit: '', imagePage: '', detail: 'The Lozi woman’s full, many-layered satin dress, perhaps shaped by the gowns of missionaries’ wives.' },
{ name: 'Chitenge', region: 'All over the country', image: chitenge, imageCredit: 'Fanny Schertzer, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kitenge.jpg', detail: 'A bright printed cloth wrapped as a skirt, tied as a baby sling or sewn into dresses and shirts.' },
];
