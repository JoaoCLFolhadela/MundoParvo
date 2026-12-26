import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import guard from './dress/guard.jpg';
import summer from './dress/summer.jpg';
import colours from './dress/colours.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`;

// No freely licensed photo of Monégasque folk costume was found; these are the ceremonial uniforms.
export const dress: Dress[] = [
  { name: 'Palace guard, winter dress', region: 'The Rock', image: guard, imageCredit: 'Rundvald, public domain', imagePage: commons('Monaco-Garde-du-Palais-Princier.jpg'), detail: 'A Carabinier in the dark winter uniform with red cuffs and blue helmet, on sentry duty before the palace.', wiki: 'https://en.wikipedia.org/wiki/Compagnie_des_Carabiniers_du_Prince' },
  { name: 'Palace guard, summer whites', region: 'The Rock', image: summer, imageCredit: 'Timothy Titus, GFDL', imagePage: commons('Monaco-military-02.JPG'), detail: 'In the warm months the sentries change into an all-white uniform and white helmet.' },
  { name: 'Carabiniers’ parade dress', region: 'Ceremonies', image: colours, imageCredit: 'Pierre-Yves Beaudouin, CC BY-SA 4.0', imagePage: commons('Bastille Day 2014 Paris - Color guards 032.jpg'), detail: 'White tunic, medals and a plumed helmet, carried here with the colours in the Bastille Day parade in Paris in 2014.' },
];
