import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import guard from './dress/guard.jpg';
import summer from './dress/summer.jpg';
import colours from './dress/colours.jpg';
import band from './dress/band.jpg';
import change from './dress/change.jpg';
import old from './dress/1906.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`;

// No freely licensed photo of Monégasque folk costume was found; these are the ceremonial uniforms.
export const dress: Dress[] = [
  { name: 'Palace guard, winter dress', region: 'The Rock', image: guard, imageCredit: 'Rundvald, public domain', imagePage: commons('Monaco-Garde-du-Palais-Princier.jpg'), detail: 'A Carabinier in the dark winter uniform with red cuffs and blue helmet, on sentry duty before the palace.', wiki: 'https://en.wikipedia.org/wiki/Compagnie_des_Carabiniers_du_Prince' },
  { name: 'Palace guard, summer whites', region: 'The Rock', image: summer, imageCredit: 'Timothy Titus, GFDL', imagePage: commons('Monaco-military-02.JPG'), detail: 'In the warm months the sentries change into an all-white uniform and white helmet.' },
  { name: 'Carabiniers’ parade dress', region: 'Ceremonies', image: colours, imageCredit: 'Pierre-Yves Beaudouin, CC BY-SA 4.0', imagePage: commons('Bastille Day 2014 Paris - Color guards 032.jpg'), detail: 'White tunic, medals and a plumed helmet, carried here with the colours in the Bastille Day parade in Paris in 2014.' },
  { name: 'Carabiniers’ band', region: 'Palace Square', image: band, imageCredit: 'Iswoar, CC BY-SA 4.0', imagePage: commons('Compagnie des Carabiniers du Prince 02.jpg'), detail: 'The company’s drummers and musicians marching in summer whites past the striped sentry posts.' },
  { name: 'Changing of the guard', region: 'Palace Square', image: change, imageCredit: 'Tangopaso, public domain', imagePage: commons('Changing of the Guard at Monaco.jpg'), detail: 'The daily ceremony shortly before noon, in winter uniform, draws a crowd in front of the palace.' },
  { name: 'Carabiniers in 1906', region: 'The harbour', image: old, imageCredit: 'Eugène Trutat, Bibliothèque de Toulouse, no known restrictions', imagePage: commons('Carabiniers sur le port, Monaco, avril 1906 (5753702711).jpg'), detail: 'An early photograph of the company in the dark uniforms of the period, on the waterfront.' },
];
