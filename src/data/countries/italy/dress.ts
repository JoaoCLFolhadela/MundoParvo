import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import venice from './dress/venice-carnival.jpg';
import palio from './dress/palio-siena.jpg';
import sardinia from './dress/sardinia.jpg';
import ivrea from './dress/ivrea.jpg';
import pulcinella from './dress/pulcinella.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Sardinian costume',
    region: 'Sardinia',
    image: sardinia,
    imageCredit: 'Thomas Quine, CC BY 2.0',
    imagePage: commons('Sardinian_folk_costume_(15964873482).jpg'),
    detail: 'Every Sardinian town has its own costume, still worn at feasts such as the Sant\u2019Efisio procession in Cagliari. Men wear a black felt cap or beret, a white linen shirt, a velvet bodice and a black wool skirt-like kilt over white trousers, and women wear embroidered bodices, pleated skirts and veils. Colours and cuts tell which village the wearer comes from.',
    wiki: 'https://en.wikipedia.org/wiki/Sardinian_clothing',
  },
  {
    name: 'Venetian Carnival costume',
    region: 'Venice, Veneto',
    image: venice,
    imageCredit: 'Alejandro Caserio, CC BY-SA 4.0',
    imagePage: commons('Carnevale_di_Venezia_03-03-2014_13.jpg'),
    detail: 'For two weeks before Lent the city fills with masked figures in 18th-century silks, brocade and lace. The classic pieces are the white bauta mask with tricorn and black cloak, the plague doctor\u2019s long beak, the moretta and the colombina half-masks. Masks once hid class and identity so that nobles and commoners could mix.',
    wiki: 'https://en.wikipedia.org/wiki/Carnival_of_Venice',
  },
  {
    name: 'Palio di Siena contrade',
    region: 'Siena, Tuscany',
    image: palio,
    imageCredit: 'Janus Kinase, CC BY-SA 2.0',
    imagePage: commons('Palio_di_Siena_-_Assunta_2011_-_Istrice_2.jpg'),
    detail: 'Each of the 17 districts (contrade) of Siena has its own medieval-style livery in its colours and emblem. Pages, standard bearers and drummers parade in velvet, tights and plumed caps in the Corteo Storico before the bareback horse race held in the Piazza del Campo on 2 July and 16 August.',
    wiki: 'https://en.wikipedia.org/wiki/Palio_di_Siena',
  },
  {
    name: 'Battle of the Oranges',
    region: 'Ivrea, Piedmont',
    image: ivrea,
    imageCredit: 'Attilios, CC BY-SA 3.0',
    imagePage: commons('Ivrea_carnevale.jpg'),
    detail: 'In the Carnival of Ivrea, teams of orange throwers on foot in tunics, red caps and protective masks and helmets pelt carts carrying "Napoleonic" soldiers with oranges, recalling a medieval revolt against a tyrant. The red Phrygian cap, a symbol of liberty, is worn by everyone taking part. The photo is an older, low-quality scan.',
    wiki: 'https://en.wikipedia.org/wiki/Carnival_of_Ivrea',
  },
  {
    name: 'Pulcinella',
    region: 'Naples, Campania',
    image: pulcinella,
    imageCredit: 'Unknown author, 19th-century print, public domain',
    imagePage: commons('Pulcinella_-_stampa_ottocento.jpg'),
    detail: 'The best-known mask of Neapolitan commedia dell\u2019arte: a loose white smock and trousers, a conical white hat and a black half-mask with a hooked nose. Pulcinella is the poor, quick-witted servant who outsmarts his masters, and the character became Punch in Britain. This is an old print, because the costume is now mostly seen in theatre and carnival.',
    wiki: 'https://en.wikipedia.org/wiki/Pulcinella',
  },
];
