import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gomesi from './dress/gomesi.jpg';
import kanzu from './dress/kanzu.jpg';
import mushanana from './dress/mushanana.jpg';

export const dress: Dress[] = [
{ name: 'Gomesi', region: 'Buganda and the south', image: gomesi, imageCredit: 'sarahemcc, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Gomesi.jpg', detail: 'A floor-length dress with pointed shoulders, a square neck and a wide sash, worn by women at weddings and ceremonies.' },
{ name: 'Kanzu', region: 'Nationwide', image: kanzu, imageCredit: 'sarahemcc, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kanzu.jpg', detail: 'A long white or cream tunic for men, often worn with a suit jacket at ceremonies.' },
{ name: 'Mushanana', region: 'The southwest', image: mushanana, imageCredit: 'Fanny Schertzer, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Rwandan_dancers.jpg', detail: 'A gathered wrap skirt with a sash over one shoulder, worn by women for celebrations.' },
];
